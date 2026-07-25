import PageShell from '../components/PageShell.jsx'

export default function DownloadsPage() {
  return (
    <PageShell eyebrow="Downloads" title="Forms & Downloads" subtitle="Access forms, documents, and resources for IAU San Francisco Campus.">
      <section className="section section--white">
        <div className="inner" style={{ maxWidth:800 }}>
          <div style={{ background:'var(--blue-pale)', border:'1.5px solid rgba(26,100,183,.15)', borderRadius:12, padding:'12px 20px', marginBottom:32, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
            <p style={{ fontSize:13, color:'var(--blue-dark)', margin:0 }}>For the complete IAU forms and downloads library, visit iaula.edu.</p>
            <a href="https://iaula.edu/downloads/" target="_blank" rel="noreferrer" style={{ fontSize:13, fontWeight:700, color:'var(--blue)', whiteSpace:'nowrap' }}>All Downloads on iaula.edu →</a>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {[
              { name:'Admissions Application Form',         href:'https://iaula.edu/downloads/' },
              { name:'CPT Application Form',                href:'https://iaula.edu/downloads/' },
              { name:'Reduced Course Load (RCL) Form',      href:'https://iaula.edu/downloads/' },
              { name:'Leave of Absence Form',               href:'https://iaula.edu/downloads/' },
              { name:'Graduation Petition Form',            href:'https://iaula.edu/downloads/' },
              { name:'Address Change Form',                 href:'https://iaula.edu/downloads/' },
              { name:'Transcript Request Form',             href:'https://iaula.edu/downloads/' },
            ].map(d => (
              <a key={d.name} href={d.href} target="_blank" rel="noreferrer"
                style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'#fff', border:'1.5px solid rgba(26,100,183,.1)', borderRadius:12, padding:'16px 20px', transition:'var(--tr)', textDecoration:'none' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--blue)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,100,183,.1)'}
              >
                <span style={{ fontSize:14, fontWeight:600, color:'var(--blue-dark)' }}>📄 {d.name}</span>
                <span style={{ fontSize:13, fontWeight:700, color:'var(--blue)' }}>Download →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
