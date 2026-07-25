import { useState } from 'react'
import PageShell from '../../components/PageShell.jsx'

export default function ApplyPage() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', program:'', citizenship:'', message:'' })
  const [sent, setSent] = useState(false)
  const handle = e => setForm({...form, [e.target.name]: e.target.value})
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <PageShell eyebrow="Admissions" title="Apply to IAU San Francisco" subtitle="Start your application to IAU San Francisco Campus. Our admissions team will contact you within 2 business days.">
      <section className="section section--white">
        <div className="inner" style={{ maxWidth:700 }}>
          {sent ? (
            <div style={{ textAlign:'center', padding:'48px 24px', background:'#fff', borderRadius:20, border:'1.5px solid rgba(26,100,183,.1)', boxShadow:'var(--sh)' }}>
              <div style={{ width:64, height:64, borderRadius:'50%', background:'var(--blue)', color:'#fff', fontSize:28, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>✓</div>
              <h2 style={{ fontSize:24, fontWeight:800, color:'var(--blue-dark)', marginBottom:12 }}>Application Received!</h2>
              <p style={{ fontSize:15, color:'var(--gray-dk)', marginBottom:24 }}>Thank you for your interest in IAU San Francisco. Our admissions team will contact you within 2 business days.</p>
              <button className="btn btn-primary" onClick={() => setSent(false)}>Submit Another</button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ background:'#fff', borderRadius:20, border:'1.5px solid rgba(26,100,183,.1)', padding:40, boxShadow:'var(--sh)' }}>
              <h2 style={{ fontSize:22, fontWeight:800, color:'var(--blue-dark)', marginBottom:28 }}>Admissions Inquiry Form</h2>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  <label style={{ fontSize:13, fontWeight:600, color:'var(--blue-dark)' }}>Full Name *</label>
                  <input name="name" type="text" placeholder="Your full name" value={form.name} onChange={handle} required style={{ padding:'12px 16px', border:'1.5px solid rgba(26,100,183,.2)', borderRadius:10, fontFamily:'var(--font)', fontSize:14, outline:'none' }} />
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  <label style={{ fontSize:13, fontWeight:600, color:'var(--blue-dark)' }}>Email *</label>
                  <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handle} required style={{ padding:'12px 16px', border:'1.5px solid rgba(26,100,183,.2)', borderRadius:10, fontFamily:'var(--font)', fontSize:14, outline:'none' }} />
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  <label style={{ fontSize:13, fontWeight:600, color:'var(--blue-dark)' }}>Phone</label>
                  <input name="phone" type="tel" placeholder="+1 (000) 000-0000" value={form.phone} onChange={handle} style={{ padding:'12px 16px', border:'1.5px solid rgba(26,100,183,.2)', borderRadius:10, fontFamily:'var(--font)', fontSize:14, outline:'none' }} />
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  <label style={{ fontSize:13, fontWeight:600, color:'var(--blue-dark)' }}>Citizenship *</label>
                  <select name="citizenship" value={form.citizenship} onChange={handle} required style={{ padding:'12px 16px', border:'1.5px solid rgba(26,100,183,.2)', borderRadius:10, fontFamily:'var(--font)', fontSize:14, outline:'none' }}>
                    <option value="">Select...</option>
                    <option>U.S. Citizen / Permanent Resident</option>
                    <option>F-1 International Student</option>
                    <option>Other Visa Status</option>
                  </select>
                </div>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:16 }}>
                <label style={{ fontSize:13, fontWeight:600, color:'var(--blue-dark)' }}>Program of Interest *</label>
                <select name="program" value={form.program} onChange={handle} required style={{ padding:'12px 16px', border:'1.5px solid rgba(26,100,183,.2)', borderRadius:10, fontFamily:'var(--font)', fontSize:14, outline:'none' }}>
                  <option value="">Select a program...</option>
                  <option>MBA</option>
                  <option>MBA in Business Analytics (MBA-BAn)</option>
                  <option>MBA in Management Information Systems (MBA-MIS)</option>
                  <option>Doctor of Business Administration (DBA)</option>
                  <option>Doctor of Management (DM)</option>
                  <option>Bachelor of Business Administration (BBA)</option>
                  <option>Bachelor of Information Technology (BIT)</option>
                  <option>Associate of Science in Business Administration (ASBA)</option>
                </select>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:24 }}>
                <label style={{ fontSize:13, fontWeight:600, color:'var(--blue-dark)' }}>Message / Questions</label>
                <textarea name="message" rows={4} placeholder="Any questions or additional information..." value={form.message} onChange={handle} style={{ padding:'12px 16px', border:'1.5px solid rgba(26,100,183,.2)', borderRadius:10, fontFamily:'var(--font)', fontSize:14, outline:'none', resize:'vertical' }} />
              </div>
              <button type="submit" style={{ width:'100%', padding:14, background:'var(--orange)', color:'#fff', border:'none', borderRadius:50, fontFamily:'var(--font)', fontSize:15, fontWeight:700, cursor:'pointer' }}>Submit Application →</button>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  )
}
