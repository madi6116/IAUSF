import PageShell from '../components/PageShell.jsx'

export default function PaymentsPage() {
  return (
    <PageShell eyebrow="Payments" title="Tuition & Payments" subtitle="Pay your application fee or tuition for IAU San Francisco Campus.">
      <section className="section section--white">
        <div className="inner" style={{ maxWidth:800 }}>
          <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
            <div style={{ background:'#fff', border:'1.5px solid rgba(26,100,183,.1)', borderRadius:20, padding:'32px', boxShadow:'var(--sh)' }}>
              <h2 style={{ fontSize:20, fontWeight:800, color:'var(--blue-dark)', marginBottom:8 }}>Application Fee</h2>
              <p style={{ fontSize:14, color:'var(--gray-dk)', marginBottom:20 }}>Pay your one-time non-refundable application fee of <strong>$125</strong> to complete your admissions application.</p>
              <div style={{ background:'var(--bg-light)', borderRadius:12, padding:'16px 20px', marginBottom:20 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:14, color:'var(--gray-dk)' }}>Application Fee</span>
                  <span style={{ fontSize:18, fontWeight:800, color:'var(--blue-dark)' }}>$125</span>
                </div>
                <p style={{ fontSize:12, color:'var(--gray-mid)', marginTop:4, marginBottom:0 }}>Non-refundable</p>
              </div>
              <a href="https://shop.iaula.edu" target="_blank" rel="noreferrer" className="btn btn-orange" style={{ display:'inline-flex' }}>Pay Application Fee →</a>
            </div>

            <div style={{ background:'#fff', border:'1.5px solid rgba(26,100,183,.1)', borderRadius:20, padding:'32px', boxShadow:'var(--sh)' }}>
              <h2 style={{ fontSize:20, fontWeight:800, color:'var(--blue-dark)', marginBottom:8 }}>Tuition Payment</h2>
              <p style={{ fontSize:14, color:'var(--gray-dk)', marginBottom:20 }}>Pay your semester tuition for IAU San Francisco Campus.</p>
              <a href="https://shop.iaula.edu" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display:'inline-flex' }}>Pay Tuition →</a>
            </div>

            <div style={{ background:'var(--blue-pale)', border:'1.5px solid rgba(26,100,183,.15)', borderRadius:12, padding:'16px 20px' }}>
              <p style={{ fontSize:13, color:'var(--blue-dark)', margin:0 }}>
                Questions about payments? Contact us at <a href="mailto:info@sf.iaula.edu" style={{ fontWeight:700, color:'var(--blue)' }}>info@sf.iaula.edu</a> or call <a href="tel:+14150000000" style={{ fontWeight:700, color:'var(--blue)' }}>(415) 000-0000</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
