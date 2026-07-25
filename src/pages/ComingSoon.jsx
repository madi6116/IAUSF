import PageShell from '../components/PageShell.jsx'

export function ComingSoon({ title, eyebrow, iauUrl }) {
  return (
    <PageShell eyebrow={eyebrow} title={title}>
      <section className="section section--white">
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', padding: '48px 24px' }}>
          {iauUrl && (
            <div style={{ background: 'var(--blue-pale)', border: '1.5px solid rgba(26,100,183,.15)', borderRadius: 12, padding: '12px 20px', marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <p style={{ fontSize: 13, color: 'var(--blue-dark)', margin: 0 }}>For complete information, visit the full page on iaula.edu.</p>
              <a href={iauUrl} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue)', whiteSpace: 'nowrap' }}>View on iaula.edu →</a>
            </div>
          )}
          <div style={{ fontSize: 52, marginBottom: 20 }}></div>
          <h2 style={{ color: 'var(--blue-dark)', marginBottom: 12 }}>Coming Soon</h2>
          <p style={{ fontSize: 15, color: 'var(--gray-dk)', lineHeight: 1.75, marginBottom: 28 }}>
            This page is being developed for IAU San Francisco. Contact us for more information.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+15109362880" className="btn btn-primary">Call IAUSF: (510) 936-2880</a>
            <a href="mailto:info@sf.iaula.edu" className="btn btn-outline-blue">Email Us</a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
