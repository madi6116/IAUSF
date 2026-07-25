import { useEffect } from 'react'

// For routes whose content is an exact duplicate of a page on iaula.edu —
// sends the browser straight to the HQ page instead of showing a local stub.
export default function ExternalRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])

  return (
    <div style={{
      minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: 10, fontFamily: 'var(--font)', color: 'var(--gray-mid)',
      padding: '80px 24px', textAlign: 'center',
    }}>
      <p style={{ fontSize: 14 }}>Redirecting to iaula.edu…</p>
      <a href={to} style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue)' }}>Click here if you are not redirected</a>
    </div>
  )
}
