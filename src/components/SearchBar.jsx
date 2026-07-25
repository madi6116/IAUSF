import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchIndex } from '../search/searchIndex.js'
// SF-specific search index
import './SearchBar.css'

function fuzzySearch(query, items) {
  if (!query.trim()) return []
  const q = query.toLowerCase()
  return items
    .map(item => {
      const titleMatch = item.title.toLowerCase().includes(q)
      const descMatch  = item.desc.toLowerCase().includes(q)
      const catMatch   = item.category.toLowerCase().includes(q)
      const score = titleMatch ? 3 : descMatch ? 2 : catMatch ? 1 : 0
      return { ...item, score }
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
}

export default function SearchBar() {
  const [open, setOpen]     = useState(false)
  const [query, setQuery]   = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  useEffect(() => {
    setResults(fuzzySearch(query, searchIndex))
  }, [query])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const goTo = useCallback((path) => {
    setOpen(false)
    setQuery('')
    if (path.startsWith('http')) {
      window.open(path, '_blank', 'noreferrer')
    } else {
      navigate(path)
    }
  }, [navigate])

  return (
    <>
      <button
        className="search-trigger"
        onClick={() => setOpen(true)}
        aria-label="Search"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </button>

      {open && (
        <div className="search-overlay" onClick={() => setOpen(false)}>
          <div className="search-modal" onClick={e => e.stopPropagation()}>
            <div className="search-input-wrap">
              <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="search-input"
                placeholder={('search.placeholder')}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && results.length > 0) goTo(results[0].path)
                }}
              />
              <button className="search-close" onClick={() => setOpen(false)}>✕</button>
            </div>

            <div className="search-results">
              {query && results.length === 0 && (
                <div className="search-empty">
                  <p>{('search.noresults')} "<strong>{query}</strong>"</p>
                  <p className="search-tip">{('search.try')}</p>
                </div>
              )}
              {!query && (
                <div className="search-empty">
                  <p className="search-tip">{('search.try')}</p>
                </div>
              )}
              {results.map((r, i) => (
                <button key={i} className="search-result" onClick={() => goTo(r.path)}>
                  <div className="sr-top">
                    <span className="sr-title">{r.title}</span>
                    <span className="sr-cat">{r.category}</span>
                  </div>
                  <p className="sr-desc">{r.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
