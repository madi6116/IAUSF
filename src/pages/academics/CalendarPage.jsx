import { useState, useMemo } from 'react'
import PageShell from '../../components/PageShell.jsx'

const FALL = 'var(--blue-dark)'
const SPRING = 'var(--blue-mid)'
const SUMMER = 'var(--orange-dk)'

// Flattened event map, keyed "Y-M-D" (M is 1-indexed). Each entry can hold
// multiple events for the same day (e.g. two deadlines landing together).
const EVENTS = {
  // ---- Fall Session 1 (Sep 2 - Oct 26, 2025) ----
  '2025-7-14':  [{ t: 'Class Registration Opens (Grad) — FAL1', c: FALL }],
  '2025-7-28':  [{ t: 'Class Registration Opens (UG) — FAL1', c: FALL }],
  '2025-8-18':  [{ t: 'Admissions Deadline* — FAL1', c: FALL }],
  '2025-8-25':  [{ t: 'Class Registration Deadline — FAL1', c: FALL }],
  '2025-9-1':   [{ t: 'No Class | Labor Day Holiday', c: FALL, holiday: true }],
  '2025-9-2':   [{ t: 'Classes Begin — FAL1', c: FALL, begin: true }],
  '2025-9-8':   [{ t: 'Graduation Petition Deadline — FAL1', c: FALL }, { t: 'Class Registration Opens (Grad) — FAL2', c: FALL }],
  '2025-9-10':  [{ t: 'September Tuition Installment — FAL1', c: FALL }],
  '2025-9-15':  [{ t: 'Withdraw from Course (W) — FAL1', c: FALL }],
  '2025-9-19':  [{ t: 'CPT Application Deadline — FAL1', c: FALL }],
  '2025-9-22':  [{ t: 'Class Registration Opens (UG) — FAL2', c: FALL }],
  '2025-10-10': [{ t: 'October Tuition Installment — FAL1', c: FALL }],
  '2025-10-13': [{ t: "No Class | Indigenous Peoples' Day Holiday", c: FALL, holiday: true }],
  '2025-10-14': [{ t: 'Withdraw from Course (F) — FAL1', c: FALL }, { t: 'Admissions Deadline* — FAL2', c: FALL }],
  '2025-10-20': [{ t: 'Class Registration Deadline — FAL2', c: FALL }],
  '2025-10-26': [{ t: 'Classes End — FAL1', c: FALL }],
  '2025-10-27': [{ t: 'Classes Begin — FAL2', c: FALL, begin: true }, { t: 'Graduation Petition Deadline — FAL2', c: FALL }],
  '2025-11-2':  [{ t: 'Grades Received for FAL1', c: FALL }],
  '2025-11-10': [{ t: 'Withdraw from Course (W) — FAL2', c: FALL }, { t: 'November Tuition Installment — FAL2', c: FALL }, { t: 'Class Registration Opens (Grad) — SPR1', c: SPRING }],
  '2025-11-11': [{ t: 'No Class | Veterans Day Holiday', c: FALL, holiday: true }],
  '2025-11-14': [{ t: 'CPT Application Deadline — FAL2', c: FALL }, { t: 'Last Day to Appeal Grade — FAL1', c: FALL }],
  '2025-11-15': [{ t: 'FAL1 Graduation', c: FALL, grad: true }],
  '2025-11-24': [{ t: 'Class Registration Opens (UG) — SPR1', c: SPRING }],
  '2025-11-27': [{ t: 'No Class | Thanksgiving Holiday', c: FALL, holiday: true }],
  '2025-11-28': [{ t: 'No Class | Thanksgiving Holiday', c: FALL, holiday: true }],
  '2025-11-29': [{ t: 'No Class | Thanksgiving Holiday', c: FALL, holiday: true }],
  '2025-12-8':  [{ t: 'Withdraw from Course (F) — FAL2', c: FALL }],
  '2025-12-10': [{ t: 'December Tuition Installment — FAL2', c: FALL }],
  '2025-12-15': [{ t: 'Admissions Deadline* — SPR1', c: SPRING }],
  '2025-12-21': [{ t: 'Classes End — FAL2', c: FALL }],
  '2025-12-22': [{ t: 'Class Registration Deadline — SPR1', c: SPRING }],
  '2025-12-28': [{ t: 'Grades Received for FAL2', c: FALL }],
  // ---- Spring Session 1 (Jan 5 - Mar 1, 2026) ----
  '2026-1-5':   [{ t: 'Classes Begin — SPR1', c: SPRING, begin: true }, { t: 'Graduation Petition Deadline — SPR1', c: SPRING }],
  '2026-1-9':   [{ t: 'Last Day to Appeal Grade — FAL2', c: FALL }],
  '2026-1-10':  [{ t: 'January Tuition Installment — SPR1', c: SPRING }],
  '2026-1-12':  [{ t: 'Class Registration Opens (Grad) — SPR2', c: SPRING }],
  '2026-1-15':  [{ t: 'FAL2 Graduation', c: FALL, grad: true }],
  '2026-1-19':  [{ t: 'No Class | Martin Luther King Jr. Day Holiday', c: SPRING, holiday: true }],
  '2026-1-20':  [{ t: 'Withdraw from Course (W) — SPR1', c: SPRING }],
  '2026-1-23':  [{ t: 'CPT Application Deadline — SPR1', c: SPRING }],
  '2026-1-26':  [{ t: 'Class Registration Opens (UG) — SPR2', c: SPRING }],
  '2026-2-10':  [{ t: 'February Tuition Installment — SPR1', c: SPRING }],
  '2026-2-16':  [{ t: "No Class | President's Day Holiday", c: SPRING, holiday: true }],
  '2026-2-17':  [{ t: 'Withdraw from Course (F) — SPR1', c: SPRING }, { t: 'Admissions Deadline* — SPR2', c: SPRING }],
  '2026-2-23':  [{ t: 'Class Registration Deadline — SPR2', c: SPRING }],
  '2026-3-1':   [{ t: 'Classes End — SPR1', c: SPRING }],
  '2026-3-2':   [{ t: 'Classes Begin — SPR2', c: SPRING, begin: true }, { t: 'Graduation Petition Deadline — SPR2', c: SPRING }],
  '2026-3-8':   [{ t: 'Grades Received for SPR1', c: SPRING }],
  '2026-3-10':  [{ t: 'March Tuition Installment — SPR2', c: SPRING }],
  '2026-3-15':  [{ t: 'SPR1 Graduation', c: SPRING, grad: true }],
  '2026-3-16':  [{ t: 'Withdraw from Course (W) — SPR2', c: SPRING }, { t: 'Class Registration Opens (Grad) — SUM1', c: SUMMER }],
  '2026-3-20':  [{ t: 'Last Day to Appeal Grade — SPR1', c: SPRING }, { t: 'CPT Application Deadline — SPR2', c: SPRING }],
  '2026-3-30':  [{ t: 'Class Registration Opens (UG) — SUM1', c: SUMMER }],
  '2026-4-10':  [{ t: 'April Tuition Installment — SPR2', c: SPRING }],
  '2026-4-13':  [{ t: 'Withdraw from Course (F) — SPR2', c: SPRING }],
  '2026-4-20':  [{ t: 'Admissions Deadline* — SUM1', c: SUMMER }],
  '2026-4-26':  [{ t: 'Classes End — SPR2', c: SPRING }],
  '2026-4-27':  [{ t: 'Class Registration Deadline — SUM1', c: SUMMER }],
  '2026-5-3':   [{ t: 'Grades Received for SPR2', c: SPRING }],
  // ---- Summer Session 1 (May 4 - Jun 28, 2026) ----
  '2026-5-4':   [{ t: 'Classes Begin — SUM1', c: SUMMER, begin: true }, { t: 'Graduation Petition Deadline — SUM1', c: SUMMER }],
  '2026-5-10':  [{ t: 'May Tuition Installment — SUM1', c: SUMMER }],
  '2026-5-11':  [{ t: 'Class Registration Opens (Grad) — SUM2', c: SUMMER }],
  '2026-5-15':  [{ t: 'SPR2 Graduation', c: SPRING, grad: true }, { t: 'Last Day to Appeal Grade — SPR2', c: SPRING }],
  '2026-5-18':  [{ t: 'Withdraw from Course (W) — SUM1', c: SUMMER }],
  '2026-5-22':  [{ t: 'CPT Application Deadline — SUM1', c: SUMMER }],
  '2026-5-25':  [{ t: 'No Class | Memorial Day Holiday', c: SUMMER, holiday: true }],
  '2026-5-26':  [{ t: 'Class Registration Opens (UG) — SUM2', c: SUMMER }],
  '2026-6-10':  [{ t: 'June Tuition Installment — SUM1', c: SUMMER }],
  '2026-6-15':  [{ t: 'Withdraw from Course (F) — SUM1', c: SUMMER }, { t: 'Admissions Deadline* — SUM2', c: SUMMER }],
  '2026-6-19':  [{ t: 'No Class | Juneteenth Holiday', c: SUMMER, holiday: true }],
  '2026-6-22':  [{ t: 'Class Registration Deadline — SUM2', c: SUMMER }],
  '2026-6-28':  [{ t: 'Classes End — SUM1', c: SUMMER }],
  // ---- Summer Session 2 (Jun 29 - Aug 23, 2026) ----
  '2026-6-29':  [{ t: 'Classes Begin — SUM2', c: SUMMER, begin: true }, { t: 'Graduation Petition Deadline — SUM2', c: SUMMER }],
  '2026-7-3':   [{ t: 'No Class | Independence Day Holiday', c: SUMMER, holiday: true }],
  '2026-7-4':   [{ t: 'No Class | Independence Day Holiday', c: SUMMER, holiday: true }],
  '2026-7-5':   [{ t: 'Grades Received for SUM1', c: SUMMER }],
  '2026-7-10':  [{ t: 'July Tuition Installment — SUM2', c: SUMMER }],
  '2026-7-13':  [{ t: 'Withdraw from Course (W) — SUM2', c: SUMMER }],
  '2026-7-15':  [{ t: 'SUM1 Graduation', c: SUMMER, grad: true }],
  '2026-7-17':  [{ t: 'CPT Application Deadline — SUM2', c: SUMMER }, { t: 'Last Day to Appeal Grade — SUM1', c: SUMMER }],
  '2026-8-10':  [{ t: 'August Tuition Installment — SUM2', c: SUMMER }, { t: 'Withdraw from Course (F) — SUM2', c: SUMMER }],
  '2026-8-23':  [{ t: 'Classes End — SUM2', c: SUMMER }],
  '2026-8-30':  [{ t: 'Grades Received for SUM2', c: SUMMER }],
  '2026-9-11':  [{ t: 'Last Day to Appeal Grade — SUM2', c: SUMMER }],
  '2026-9-15':  [{ t: 'SUM2 Graduation', c: SUMMER, grad: true }],
}

const BREAKS = [
  { label: 'Fall Break',   start: '2025-12-22', end: '2026-1-4',  color: FALL },
  { label: 'Spring Break', start: '2026-4-27',  end: '2026-5-3',  color: SPRING },
  { label: 'Summer Break', start: '2026-8-24',  end: '2026-8-30', color: SUMMER },
]

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
const WEEKDAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

// Quick-jump targets: [label, year, month(0-indexed), color]
const SESSION_JUMPS = [
  ['Fall Session 1',   2025, 8,  FALL],
  ['Fall Session 2',   2025, 9,  FALL],
  ['Spring Session 1', 2026, 0,  SPRING],
  ['Spring Session 2', 2026, 2,  SPRING],
  ['Summer Session 1', 2026, 4,  SUMMER],
  ['Summer Session 2', 2026, 5,  SUMMER],
]

function dateKey(y, m, d) { return `${y}-${m + 1}-${d}` } // m is 0-indexed here

function toEpochDay(key) {
  const [y, m, d] = key.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000)
}

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

function breakForDay(epoch) {
  return BREAKS.find(b => epoch >= toEpochDay(b.start) && epoch <= toEpochDay(b.end))
}

const navBtnStyle = {
  width: 36, height: 36, borderRadius: '50%', border: '1.5px solid rgba(26,100,183,.2)',
  background: '#fff', color: 'var(--blue-dark)', fontSize: 18, fontWeight: 700, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}

function InteractiveCalendar() {
  const [year, setYear] = useState(2026)
  const [month, setMonth] = useState(6) // July 2026, 0-indexed

  const cells = useMemo(() => buildMonthGrid(year, month), [year, month])

  function shiftMonth(delta) {
    let m = month + delta, y = year
    if (m < 0) { m = 11; y -= 1 }
    if (m > 11) { m = 0; y += 1 }
    setMonth(m); setYear(y)
  }

  function jumpTo(y, m) { setYear(y); setMonth(m) }

  return (
    <div style={{ background: '#fff', border: '1.5px solid rgba(26,100,183,.1)', borderRadius: 16, padding: '28px 32px', boxShadow: 'var(--sh)', marginBottom: 24 }}>

      {/* legend */}
      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 20 }}>
        {[['Fall', FALL], ['Spring', SPRING], ['Summer', SUMMER]].map(([label, color]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--gray-dk)' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block' }} />
            {label}
          </div>
        ))}
      </div>

      {/* month nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, gap: 12, flexWrap: 'wrap' }}>
        <button onClick={() => shiftMonth(-1)} aria-label="Previous month" style={navBtnStyle}>‹</button>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--blue-dark)', margin: 0 }}>{MONTH_NAMES[month]} {year}</h3>
        <button onClick={() => shiftMonth(1)} aria-label="Next month" style={navBtnStyle}>›</button>
      </div>

      {/* session quick-jump */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22, justifyContent: 'center' }}>
        {SESSION_JUMPS.map(([label, y, m, color]) => (
          <button
            key={label}
            onClick={() => jumpTo(y, m)}
            style={{
              fontSize: 12, fontWeight: 700, padding: '6px 12px', borderRadius: 999,
              border: `1.5px solid ${year === y && month === m ? color : 'rgba(26,100,183,.15)'}`,
              background: year === y && month === m ? color : 'var(--bg-light)',
              color: year === y && month === m ? '#fff' : 'var(--gray-dk)',
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* weekday header */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginBottom: 6 }}>
        {WEEKDAYS.map(w => (
          <div key={w} style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--gray-mid)', padding: '4px 0' }}>{w}</div>
        ))}
      </div>

      {/* day grid — events are printed directly in each cell so the whole month reads at a glance */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, alignItems: 'stretch' }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />
          const key = dateKey(year, month, d)
          const events = EVENTS[key]
          const brk = breakForDay(toEpochDay(key))

          let bg = 'var(--bg-light)'
          if (events) bg = 'color-mix(in srgb, ' + events[0].c + ' 8%, white)'
          else if (brk) bg = 'color-mix(in srgb, ' + brk.color + ' 6%, white)'

          return (
            <div
              key={i}
              style={{
                border: '1.5px solid ' + (events ? 'color-mix(in srgb, ' + events[0].c + ' 25%, white)' : 'rgba(26,100,183,.06)'),
                background: bg, borderRadius: 10, padding: '6px 6px 8px', minHeight: 92,
                display: 'flex', flexDirection: 'column', gap: 3,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--blue-dark)' }}>{d}</span>
              {brk && !events && (
                <span style={{ fontSize: 9, fontWeight: 700, color: brk.color, fontStyle: 'italic' }}>{brk.label}</span>
              )}
              {events && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {events.map((e, idx) => (
                    <span
                      key={idx}
                      title={e.t}
                      style={{
                        fontSize: 9.5, fontWeight: 700, lineHeight: 1.25, color: e.c,
                        background: 'color-mix(in srgb, ' + e.c + ' 12%, white)',
                        borderRadius: 5, padding: '2px 4px',
                        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {e.t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function CalendarPage() {
  return (
    <PageShell eyebrow="Academics" title="Academic Calendar" subtitle="IAU San Francisco Campus academic schedule and important dates.">
      <section className="section section--white">
        <div className="inner" style={{ maxWidth:800 }}>

          <div style={{ background:'var(--blue-pale)', border:'1.5px solid rgba(26,100,183,.15)', borderRadius:12, padding:'12px 20px', marginBottom:32, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
            <p style={{ fontSize:13, color:'var(--blue-dark)', margin:0 }}>For the complete IAU academic calendar, visit the full page on iaula.edu.</p>
            <a href="https://iaula.edu/calendar/" target="_blank" rel="noreferrer" style={{ fontSize:13, fontWeight:700, color:'var(--blue)', whiteSpace:'nowrap' }}>Full Calendar on iaula.edu →</a>
          </div>

          <p style={{ textAlign:'center', fontSize:13, color:'var(--gray-mid)', marginBottom:24 }}>
            Students are responsible for all deadlines. Contact <a href="mailto:ssp@iaula.edu">ssp@iaula.edu</a> for more information regarding the dates listed.
          </p>

          <InteractiveCalendar />

          {/* Break banners */}
          <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:24 }}>
            {BREAKS.map(b => (
              <div
                key={b.label}
                style={{
                  padding:'12px 24px', borderRadius:10, display:'flex', justifyContent:'space-between',
                  alignItems:'center', flexWrap:'wrap', gap:8,
                  background: 'linear-gradient(90deg, color-mix(in srgb, ' + b.color + ' 12%, white), color-mix(in srgb, ' + b.color + ' 4%, white))',
                }}
              >
                <span style={{ fontWeight:700, color:'var(--blue-dark)', fontSize:14 }}>{b.label}</span>
                <span style={{ fontSize:13, color:'var(--blue-mid)' }}>
                  {b.start.split('-').reverse().join('/')} – {b.end.split('-').reverse().join('/')}
                </span>
              </div>
            ))}
          </div>

          <p style={{ fontSize:12, color:'var(--gray-mid)', marginTop:8 }}>
            * Late Application for Admissions Fee ($350)
          </p>

        </div>
      </section>
    </PageShell>
  )
}