import { useState, useRef, useEffect, useCallback } from 'react'
import './LanguageSwitcher.css'

const languages = [
  { code: 'en',    label: 'English',                flag: '🇺🇸', googleCode: null,    deeplCode: null },
  { code: 'es',    label: 'Español',                 flag: '🇲🇽', googleCode: 'es',    deeplCode: null },
  { code: 'zh-CN', label: '简体中文 (Simplified)',    flag: '🇨🇳', googleCode: 'zh-CN', deeplCode: null },
  { code: 'zh-TW', label: '繁體中文 (Traditional)',   flag: '🇹🇼', googleCode: null,    deeplCode: 'ZH-HANT' },
  { code: 'vi',    label: 'Tiếng Việt',              flag: '🇻🇳', googleCode: 'vi',    deeplCode: null },
  { code: 'ar',    label: 'العربية',                 flag: '🇸🇦', googleCode: 'ar',    deeplCode: null },
  { code: 'fr',    label: 'Français',                flag: '🇫🇷', googleCode: 'fr',    deeplCode: null },
  { code: 'pt',    label: 'Português',               flag: '🇧🇷', googleCode: 'pt',    deeplCode: null },
  { code: 'ms',    label: 'Bahasa Melayu',           flag: '🇲🇾', googleCode: 'ms',    deeplCode: null },
  { code: 'mn',    label: 'Монгол',                  flag: '🇲🇳', googleCode: 'mn',    deeplCode: null },
  { code: 'ru',    label: 'Русский',                 flag: '🇷🇺', googleCode: 'ru',    deeplCode: null },
  { code: 'ko',    label: '한국어',                   flag: '🇰🇷', googleCode: 'ko',    deeplCode: null },
  { code: 'ja',    label: '日本語',                   flag: '🇯🇵', googleCode: 'ja',    deeplCode: null },
]

// ── Google Translate helpers ──────────────────────────────────────────────────
function setGoogTransCookie(langCode) {
  const val = langCode ? `/en/${langCode}` : ''
  const hostname = window.location.hostname
  const domains = [
    `; path=/`,
    `; path=/; domain=localhost`,
    `; path=/; domain=${hostname}`,
    `; path=/; domain=.${hostname}`,
    `; path=/; domain=sf.iaula.edu`,
    `; path=/; domain=.sf.iaula.edu`,
    `; path=/; domain=.iaula.edu`,
  ]
  domains.forEach(d => {
    if (val) {
      document.cookie = `googtrans=${val}${d}`
    } else {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC${d}`
      document.cookie = `googtrans=; max-age=0${d}`
    }
  })
}

function readGoogTransCookie() {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/)
  if (!match) return null
  try { return decodeURIComponent(match[1]) } catch { return match[1] }
}

// ── DeepL helpers ─────────────────────────────────────────────────────────────
// NOTE: When deploying SF site, set up proxy.cjs + pm2 on VPS same as SJ
// and add VITE_DEEPL_KEY to .env — then change DEEPL_URL production value to '/api/translate'
const DEEPL_KEY = import.meta.env.VITE_DEEPL_KEY
const DEEPL_URL = import.meta.env.DEV
  ? 'http://localhost:3001'
  : '/api/translate'

const CACHE_KEY = 'iau_sf_zh_tw_cache'

function getCache() {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') } catch { return {} }
}
function setCache(data) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)) } catch {}
}

function getTextNodes() {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement
        if (!parent) return NodeFilter.FILTER_REJECT
        const tag = parent.tagName?.toLowerCase()
        if (['script','style','noscript','iframe','code','pre'].includes(tag)) return NodeFilter.FILTER_REJECT
        if (parent.closest('.lang-switcher')) return NodeFilter.FILTER_REJECT
        if (parent.closest('.search-modal')) return NodeFilter.FILTER_REJECT
        const text = node.textContent?.trim()
        if (!text || text.length < 2) return NodeFilter.FILTER_REJECT
        return NodeFilter.FILTER_ACCEPT
      }
    }
  )
  const nodes = []
  let node
  while ((node = walker.nextNode())) nodes.push(node)
  return nodes
}

async function translateToTraditional() {
  if (!DEEPL_KEY) {
    console.warn('VITE_DEEPL_KEY not set — Traditional Chinese requires DeepL API key')
    alert('Traditional Chinese translation requires deployment setup. Please contact the administrator.')
    return
  }
  const cache = getCache()
  const nodes = getTextNodes()
  const toTranslate = []
  const nodeMap = []

  nodes.forEach(node => {
    const text = node.textContent.trim()
    if (cache[text]) {
      node.textContent = cache[text]
    } else {
      toTranslate.push(text)
      nodeMap.push(node)
    }
  })

  if (toTranslate.length === 0) return

  const BATCH = 50
  const newCache = { ...cache }

  for (let i = 0; i < toTranslate.length; i += BATCH) {
    const batch = toTranslate.slice(i, i + BATCH)
    const batchNodes = nodeMap.slice(i, i + BATCH)

    try {
      const params = new URLSearchParams()
      params.append('target_lang', 'ZH-HANT')
      params.append('source_lang', 'EN')
      batch.forEach(t => params.append('text', t))

      const res = await fetch(DEEPL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      })

      if (!res.ok) {
        console.error('DeepL error:', res.status, await res.text())
        continue
      }

      const data = await res.json()
      data.translations.forEach((t, idx) => {
        batchNodes[idx].textContent = t.text
        newCache[batch[idx]] = t.text
      })
    } catch (err) {
      console.error('DeepL fetch error:', err)
    }
  }

  setCache(newCache)
}

// ── localStorage helpers ──────────────────────────────────────────────────────
function getStoredLang() {
  try { return localStorage.getItem('iau_sf_lang') || 'en' } catch { return 'en' }
}
function storeLang(code) {
  try { localStorage.setItem('iau_sf_lang', code) } catch {}
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function LanguageSwitcher() {
  const stored = getStoredLang()
  const [current, setCurrent] = useState(
    languages.find(l => l.code === stored) || languages[0]
  )
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const cookieVal = readGoogTransCookie()
    if (cookieVal) {
      const parts = cookieVal.split('/')
      const langCode = parts[parts.length - 1]
      const matched = languages.find(l => l.googleCode === langCode)
      if (matched) { setCurrent(matched); storeLang(matched.code) }
    } else {
      const storedLang = languages.find(l => l.code === stored)
      if (storedLang) setCurrent(storedLang)
    }

    if (stored === 'zh-TW') {
      setTimeout(() => translateToTraditional(), 500)
    }
  }, [])

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const select = useCallback(async (lang) => {
    setOpen(false)

    if (current.code === 'zh-TW' && lang.code !== 'zh-TW') {
      storeLang(lang.code)
      if (lang.googleCode) setGoogTransCookie(lang.googleCode)
      else setGoogTransCookie(null)
      window.location.reload()
      return
    }

    setCurrent(lang)
    storeLang(lang.code)

    if (!lang.googleCode && !lang.deeplCode) {
      setGoogTransCookie(null)
      setTimeout(() => { window.location.href = window.location.href.split('?')[0] }, 100)
      return
    }

    if (lang.deeplCode === 'ZH-HANT') {
      setLoading(true)
      setGoogTransCookie(null)
      await translateToTraditional()
      setLoading(false)
      return
    }

    setGoogTransCookie(lang.googleCode)
    setTimeout(() => window.location.reload(), 150)
  }, [current])

  return (
    <div className="lang-switcher" ref={ref}>
      <button className="lang-trigger" onClick={() => setOpen(o => !o)} disabled={loading}>
        <span className="lang-flag">{current.flag}</span>
        <span className="lang-code">
          {loading ? '...' : current.code.toUpperCase().slice(0, 2)}
        </span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="lang-dropdown">
          {languages.map(l => (
            <button
              key={l.code}
              className={`lang-option${l.code === current.code ? ' active' : ''}`}
              onClick={() => select(l)}
            >
              <span className="lang-flag">{l.flag}</span>
              <span>{l.label}</span>
              {l.code === 'zh-TW' && !import.meta.env.VITE_DEEPL_KEY && (
                <span style={{fontSize:9,color:'var(--orange)',marginLeft:'auto'}}>needs setup</span>
              )}
              {l.code === current.code && <span className="lang-check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}