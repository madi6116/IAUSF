import { useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import './ContactPage.css'

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)
  const handle = e => setForm({...form, [e.target.name]: e.target.value})
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <PageShell eyebrow="Contact" title="Get In Touch" subtitle="Our team at IAU San Francisco is here to help. Reach out with questions about admissions, programs, or campus life.">

      <section className="section section--white">
        <div className="inner contact-layout">
          <div className="contact-info-col">
            <div className="contact-block-card">
              <h2>IAU San Francisco (IAUSF)</h2>
              <div className="contact-details">
                <div className="cdet"><span className="cdet-label">Address</span><div><strong>Address</strong><p>1 Embarcadero Center<br/>San Francisco, CA 94111, USA</p></div></div>
                <div className="cdet"><span className="cdet-label">Phone</span><div><strong>Phone</strong><p><a href="tel:+15109362880">+1 (510) 936-2880</a></p></div></div>
                <div className="cdet"><span className="cdet-label">Hours</span><div><strong>Office Hours</strong><p>Monday – Friday<br/>8:30 AM – 8:00 PM PST<br/><em>*Except Observed Holidays</em></p></div></div>
                <div className="cdet"><span className="cdet-label">Email</span><div><strong>General</strong><p><a href="mailto:info@sf.iaula.edu">info@sf.iaula.edu</a></p></div></div>
              </div>
            </div>

            <div className="contact-block-card" style={{ marginTop:20 }}>
              <h2>IAU Main Office</h2>
              <div className="contact-details">
                <div className="cdet"><span className="cdet-label">Address</span><div><strong>Headquarters</strong><p>3435 Wilshire Blvd #1785<br/>Los Angeles, CA 90010, USA</p></div></div>
                <div className="cdet"><span className="cdet-label">Phone</span><div><strong>Phone</strong><p><a href="tel:+12132623939">(213) 262-3939</a></p></div></div>
                <div className="cdet"><span className="cdet-label">Email</span><div><strong>Admissions</strong><p><a href="mailto:adm@iaula.edu">adm@iaula.edu</a></p></div></div>
              </div>
              <a href="https://iaula.edu/contact/" target="_blank" rel="noreferrer" className="map-btn">Full IAU Contact Directory →</a>
            </div>
          </div>

          <div className="contact-form-col">
            {sent ? (
              <div className="form-success">
                <span className="form-success-check">&#10003;</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. The IAU San Francisco team will get back to you shortly.</p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <h2>Send a Message</h2>
                <div className="form-row">
                  <div className="form-group"><label>Full Name *</label><input name="name" type="text" placeholder="Your full name" value={form.name} onChange={handle} required /></div>
                  <div className="form-group"><label>Email *</label><input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handle} required /></div>
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <select name="subject" value={form.subject} onChange={handle} required>
                    <option value="">Select a subject...</option>
                    <option>Admissions Inquiry</option>
                    <option>Program Information</option>
                    <option>F-1 Visa / Immigration</option>
                    <option>Financial Aid &amp; Scholarships</option>
                    <option>Campus Visit</option>
                    <option>Tuition &amp; Payments</option>
                    <option>Media &amp; Press</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group"><label>Message *</label><textarea name="message" rows={5} placeholder="Write your message here..." value={form.message} onChange={handle} required /></div>
                <button type="submit" className="btn-submit">Send Message →</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="inner">
          <div className="section-head"><span className="eyebrow">Quick Access</span><h2>Student Portals &amp; Resources</h2></div>
          <div className="portals-grid">
            {[
              { name:'IAUonline',  href:'https://iauonline.net',  desc:'Online learning portal' },
              { name:'myIAU',      href:'https://iau.ampeducator.com/web/home/dashboard/prepare', desc:'Student portal' },
              { name:'LIRN',       href:'https://proxy.lirn.net/IntlAmerUniv', desc:'Digital library' },
              { name:'Payments',   href:'/payments', desc:'Pay tuition & fees' },
              { name:'Job Board',  href:'https://jobs.iaula.edu', desc:'Career opportunities' },
              { name:'Downloads',  href:'https://iaula.edu/downloads/', desc:'Forms & documents' },
            ].map(p => (
              <a key={p.name} href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="portal-card">
                <strong>{p.name}</strong>
                <span className="portal-desc">{p.desc}</span>
                <span className="portal-cta">Access</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
