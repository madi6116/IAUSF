import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { StatCounter } from '../components/StatCounter.jsx'
import './Home.css'

function useReveal(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(32px)'
    el.style.transition = `opacity .65s ease ${delay}ms, transform .65s ease ${delay}ms`
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return ref
}

const attractions = [
  { name:'Golden Gate Bridge',    desc:"One of the world's most iconic landmarks — a masterpiece of engineering spanning the Golden Gate Strait with breathtaking bay views.",    url:'https://www.goldengate.org/',            img:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/GoldenGateBridge-001.jpg/1200px-GoldenGateBridge-001.jpg' },
  { name:"Fisherman's Wharf",     desc:'A vibrant waterfront neighborhood famous for fresh seafood, sea lions at Pier 39, street performers, and stunning bay views.',            url:'https://www.fishermanswharf.org/',        img:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Pier_39%2C_San_Francisco.jpg/1200px-Pier_39%2C_San_Francisco.jpg' },
  { name:'Chinatown SF',          desc:"The oldest Chinatown in North America — one of SF's most densely populated and culturally rich neighborhoods, full of history and food.", url:'https://www.sanfranciscochinatown.com/',  img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Chinatown_San_Francisco.jpg/1200px-Chinatown_San_Francisco.jpg' },
  { name:'Union Square',          desc:'The premier shopping, dining, and entertainment hub of downtown SF — surrounded by luxury retailers, art galleries, and world-class restaurants.', url:'https://www.unionsquaresf.com/',     img:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Union_Square%2C_San_Francisco.jpg/1200px-Union_Square%2C_San_Francisco.jpg' },
  { name:'Alcatraz Island',       desc:"The infamous former federal penitentiary in San Francisco Bay — now a national park and one of the most visited sites in the entire US.",  url:'https://www.nps.gov/alca/',             img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Alcatraz_Island_aerial_view.jpg/1200px-Alcatraz_Island_aerial_view.jpg' },
  { name:'Oracle Park — Giants',  desc:"Home of the San Francisco Giants — one of MLB's most beautiful ballparks with stunning bay views. Catch a game right in the heart of SF!", url:'https://www.mlb.com/giants/ballpark', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Oracle_Park_2019.jpg/1200px-Oracle_Park_2019.jpg' },
  { name:'The Ferry Building',    desc:'A beloved SF landmark on the Embarcadero, home to a world-famous farmers market, artisan food vendors, and spectacular bay views.',          url:'https://www.ferrybuildingmarketplace.com/', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Ferry_Building%2C_San_Francisco.jpg/1200px-Ferry_Building%2C_San_Francisco.jpg' },
]

function Tabs({ tabs, content }) {
  const [active, setActive] = useState(tabs[0])
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])
  if (isMobile) {
    return (
      <div className="tabs-accordion">
        {tabs.map(t => (
          <div key={t} className="accordion-item">
            <button className={`accordion-trigger${active === t ? ' active' : ''}`} onClick={() => setActive(active === t ? null : t)}>
              {t}<span className="accordion-arrow">{active === t ? '▲' : '▼'}</span>
            </button>
            {active === t && <div className="accordion-panel">{content[t]}</div>}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="tabs-widget">
      <div className="tabs-bar">
        {tabs.map(t => <button key={t} className={`tab-btn${active === t ? ' active' : ''}`} onClick={() => setActive(t)}>{t}</button>)}
      </div>
      <div className="tab-panel" key={active}>{content[active]}</div>
    </div>
  )
}

const campusInfoTabs = ['Contacts & Hours', 'Getting Here', 'Campus Safety']
const campusTabContent = {
  'Contacts & Hours': (
    <div className="tab-body">
      <p><strong>Address:</strong> One Embarcadero Center, Lobby Level (2nd Floor), San Francisco, CA 94111</p>
      <p>Main Tel: <a href="tel:+15109362880">+1 (510) 936-2880</a></p>
      <p style={{marginTop:12}}><strong>Office Hours*:</strong><br/>Monday – Friday<br/><em>8:30 A.M. – 8:00 P.M. PST</em></p>
      <p style={{marginTop:8,fontSize:13,color:'var(--gray-mid)'}}>*Except Observed Holidays</p>
    </div>
  ),
  'Getting Here': (
    <div className="tab-body">
      <p><strong>BART</strong> — Embarcadero and Montgomery Street stations are minutes away.</p>
      <p style={{marginTop:8}}><strong>Muni</strong> — Multiple bus and light rail lines serve the Financial District directly.</p>
      <p style={{marginTop:8}}><strong>Caltrain</strong> — SF Station nearby for South Bay and Peninsula commuters.</p>
      <p style={{marginTop:8}}><strong>Parking</strong> — Multiple parking garages within walking distance of campus.</p>
    </div>
  ),
  'Campus Safety': (
    <div className="tab-body safety-grid">
      <div className="safety-card red">
        <div className="safety-num notranslate" translate="no">911</div>
        <strong>Emergency</strong>
        <p>For any emergency at IAU San Francisco, call 911 immediately.</p>
      </div>
      <div className="safety-card blue">
        <div className="safety-num notranslate" translate="no">415-553-0123</div>
        <strong>SFPD Non-Emergency</strong>
        <p>For non-emergency police matters at IAUSF.</p>
      </div>
      <div className="safety-card orange">
        <div className="safety-num notranslate" translate="no">415-558-3300</div>
        <strong>SF Fire Dept.</strong>
        <p>San Francisco Fire Department for fire and medical emergencies.</p>
      </div>
    </div>
  ),
}

export default function Home() {
  const revFinance     = useReveal(0)
  const revPrograms    = useReveal(0)
  const revAttractions = useReveal(0)

  return (
    <div className="page-wrap home">

      {/* ── HERO ── */}
      <section className="home-hero">
        <div className="hero-bg">
          <div className="hero-orb ho1"/><div className="hero-orb ho2"/>
          <div className="hero-city-lines"/>
        </div>
        <div className="inner hero-inner">
          <div className="hero-left anim-up">
            <div className="hero-campus-tag">
              <span className="campus-dot"/>
              San Francisco, CA (IAUSF) — Satellite Campus
            </div>
            <h1>
              Welcome to<br/>IAU <span className="hero-accent">San Francisco</span>
            </h1>
            <p className="hero-desc">Study in the heart of the Financial District — where global banks, fintech innovators, and investment firms are steps from campus. IAU San Francisco gives you an unmatched environment to build your business career.</p>
            <p className="hero-desc">Whether you are pursuing your MBA, DBA, or an undergraduate degree, IAUSF connects you to the West Coast's most powerful financial and business network.</p>
          <div className="hero-meta">
              <span><a href="tel:+15109362880">+1 (510) 936-2880</a></span>
              <span>One Embarcadero Center, Lobby Level (2nd Floor), San Francisco, CA 94111</span>
            </div>
            <div className="hero-ctas anim-up d2">
              <a href="https://iaula.edu/apply" target="_blank" rel="noreferrer" className="btn btn-gold">Apply Now!</a>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
          <div className="hero-right anim-up d3">
            <div className="hero-badge-stack">
              <div className="hero-badge hb-main">
                <div className="hb-text">
                  <span className="hb-label">Financial District</span>
                  <span className="hb-value">Heart of the West Coast</span>
                </div>
              </div>
              <div className="hero-badge hb-secondary">
                <div className="hb-text">
                  <span className="hb-label">F-1 Students Welcome</span>
                  <span className="hb-value">STEM OPT Eligible Programs</span>
                </div>
              </div>
              <div className="hero-badge hb-secondary">
                <div className="hb-text">
                  <span className="hb-label">MBA Programs</span>
                  <span className="hb-value notranslate" translate="no">Starting at $430/unit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll"><div className="scroll-ball"/><span>Scroll</span></div>
      </section>

      {/* ── HQ PARTNERSHIP ── */}
      <section className="hq-banner">
        <div className="inner hq-banner-inner">
          <img
            src="https://iaula.edu/wp-content/uploads/2025/07/Logo_Round-Abstract-Blue.png"
            alt="International American University crest"
            className="hq-banner-crest"
          />
          <div className="hq-banner-text">
            <span className="hq-banner-eyebrow">Part of International American University</span>
            <p>
              IAU San Francisco (IAUSF) is a satellite campus of <strong>International American University</strong>, a
              private university headquartered in Los Angeles, California. IAUSF operates under IAU's institutional
              accreditation (TRACS) and California state approval (BPPE), and is SEVP-certified for F-1 students —
              the same accredited IAU degree, taught locally in San Francisco's Financial District.{' '}
              <a href="https://iaula.edu/accreditations/" target="_blank" rel="noreferrer">See all IAU accreditations →</a>
            </p>
          </div>
          <a href="https://iaula.edu" target="_blank" rel="noreferrer" className="btn btn-outline-blue hq-banner-btn">
            Visit IAU Main Site →
          </a>
        </div>
      </section>

      {/* ── GOLD STRIP ── */}
      <div className="gold-strip">
        <div className="inner gold-strip-inner">
          {['Financial District Campus','F-1 Students Welcome','STEM OPT Eligible','Day 1 CPT Available','Affordable Tuition'].map(t => (
            <div key={t} className="gold-strip-item">{t}</div>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="stats-section">
        <div className="inner stats-row">
          <StatCounter value={4359} suffix="" label="Students" />
          <StatCounter value={1301} suffix="" label="F1 Int'l Students" />
          <StatCounter value={1823} suffix="" label="Veteran Students" />
          <StatCounter value={78}   suffix="" label="Countries Represented" />
          <StatCounter value={8}    suffix="" label="Campus Locations" />
          <StatCounter value={16}   suffix="" label="Programs Offered" />
        </div>
        <div className="inner stats-row stats-row--secondary">
          <StatCounter value={10} suffix="" label="IAU Campuses (iaula.edu)" />
          <StatCounter value={4}  suffix="" label="Countries with IAU Campuses" />
          <StatCounter value={17} suffix="" label="IAU-Wide Programs" />
        </div>
        <p className="stats-live-note">
          Second row reflects IAU's current university-wide network per iaula.edu.{' '}
          <a href="https://iaula.edu/" target="_blank" rel="noreferrer">See live IAU-wide numbers on iaula.edu →</a>
        </p>
      </section>

      {/* ── WHY SF ── */}
      <section className="section section--navy" ref={revFinance}>
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Why San Francisco?</span>
            <h2>Study in the Financial Capital of the West</h2>
            <p>San Francisco's Financial District is home to the largest concentration of financial institutions on the West Coast — putting IAU students at the center of global commerce.</p>
          </div>
          <div className="finance-grid">
            {[
              { stat:'$1.8T',  label:'Assets Under Management',     desc:'The Bay Area manages over $1.8 trillion in assets, making it one of the most powerful financial centers in the world.' },
              { stat:'#3',     label:'Top US Financial Hub',        desc:'SF ranks among the top 3 US financial centers, home to Wells Fargo, Charles Schwab, Visa, and hundreds of investment firms.' },
              { stat:'500+',   label:'Fintech Companies',           desc:'SF leads global fintech with companies like Stripe, Robinhood, Chime, and Brex redefining how money moves worldwide.' },
              { stat:'36mo',   label:'STEM OPT Authorization',      desc:"MBA-BAn and MBA-MIS graduates qualify for 36 months of STEM OPT — extended access to SF's booming finance job market." },
            ].map((c, i) => (
              <div key={i} className="finance-card">
                <div className="finance-stat notranslate" translate="no">{c.stat}</div>
                <div className="finance-label">{c.label}</div>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="company-badges">
            {['Wells Fargo','Visa','Salesforce','Stripe','Charles Schwab','DocuSign','Lyft','Airbnb','Coinbase','Chime','Robinhood','Square'].map(c => (
              <span key={c} className="company-badge notranslate" translate="no">{c}</span>
            ))}
          </div>
          <p style={{textAlign:'center',fontSize:12,color:'rgba(255,255,255,.3)',marginTop:12}}>Major companies headquartered in San Francisco</p>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="section section--white" ref={revPrograms}>
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Programs Offered</span>
            <h2>Programs at IAU San Francisco</h2>
            <p>Contact admissions for enrollment details and start dates</p>
          </div>
          <div className="programs-two-col">
            <div className="programs-col">
              <div className="prog-col-header">
                <span className="prog-col-badge">Graduate</span>
                <h3>Graduate Programs</h3>
              </div>
              <div className="pg-list">
                <Link to="/programs/mba"     className="pg-item">Master of Business Administration (MBA)</Link>
                <Link to="/programs/mba-ban" className="pg-item pg-item--stem">MBA in Business Analytics (MBA-BAn) <span className="pg-stem">STEM</span></Link>
                <Link to="/programs/mba-mis" className="pg-item pg-item--stem">MBA in Management Information Systems (MBA-MIS) <span className="pg-stem">STEM</span></Link>
                <Link to="/programs/dba"     className="pg-item">Doctor of Business Administration (DBA)</Link>
                <Link to="/programs/dm"      className="pg-item">Doctor of Management (DM)</Link>
              </div>
            </div>
            <div className="programs-col">
              <div className="prog-col-header">
                <span className="prog-col-badge prog-col-badge--ug">Undergraduate</span>
                <h3>Undergraduate Programs</h3>
              </div>
              <div className="pg-list">
                <Link to="/programs/aba" className="pg-item">Associate of Science in Business Administration (ABA)</Link>
                <Link to="/programs/bba"  className="pg-item">Bachelor of Business Administration (BBA)</Link>
                <Link to="/programs/bit"  className="pg-item pg-item--stem">Bachelor of Information Technology (BIT) <span className="pg-stem">STEM</span></Link>
              </div>
              <div className="prog-col-footer">
                <p>F-1 students eligible for Day 1 CPT on graduate programs.</p>
                <a href="https://iaula.edu/apply" target="_blank" rel="noreferrer" className="btn btn-orange" style={{marginTop:16,display:'inline-flex'}}>Apply Now!</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TUITION ── */}
      <section className="section section--light">
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Tuition & Fees</span>
            <h2>Affordable World-Class Education</h2>
            <p>Competitive tuition with access to one of the most powerful business networks in the world</p>
          </div>
          <div className="tuition-cards">
            {[
              { prog:'ABA',   units:60,  perUnit:'$350', total:'$21,225', type:'Undergraduate' },
              { prog:'BBA',    units:120, perUnit:'$350', total:'$42,225', type:'Undergraduate' },
              { prog:'BIT',    units:120, perUnit:'$350', total:'$42,225', type:'Undergraduate', stem:true },
              { prog:'Master Degree (MBA, MBA-BAn, MBA-MIS)', units:36, perUnit:'$430', total:'$15,705', type:'Graduate', stem:true },
              { prog:'DBA',    units:60,  perUnit:'$500', total:'$30,225', type:'Graduate' },
              { prog:'DM',     units:42,  perUnit:'$550', total:'$23,325', type:'Graduate' },
            ].map(t => (
              <div key={t.prog} className="tuition-card">
                <div className="tc-header">
                  <span className={`tc-type tc-type--${t.type.toLowerCase()}`}>{t.type}</span>
                  {t.stem && <span className="tc-stem">STEM</span>}
                </div>
                <h3 className="tc-prog">{t.prog}</h3>
                <div className="tc-row"><span>Per Unit</span><strong className="notranslate" translate="no">{t.perUnit}</strong></div>
                <div className="tc-row"><span>Total Units</span><strong className="notranslate" translate="no">{t.units}</strong></div>
                <div className="tc-total"><span>Total Program Fees</span><strong className="notranslate" translate="no">{t.total}</strong></div>
              </div>
            ))}
          </div>
          <p style={{textAlign:'center',fontSize:12,color:'var(--gray-mid)',marginTop:20}}>* Application fee <span className="notranslate" translate="no">$125</span> non-refundable. Student activities <span className="notranslate" translate="no">$50</span>. Grad petition <span className="notranslate" translate="no">$50</span>. Contact admissions for full fee schedule.</p>
        </div>
      </section>

      {/* ── FINANCE CAREERS ── */}
      <section className="section section--white">
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Career Opportunities</span>
            <h2>Finance &amp; Business Careers in SF</h2>
            <p>Studying at IAU San Francisco puts you steps away from the West Coast's most powerful financial institutions</p>
          </div>
          <div className="career-grid">
            {[
              { n:'01', title:'Global Banking & Investment',      text:"San Francisco's Financial District is home to major banks, investment firms, and wealth management companies. IAU students network with and intern at leading financial institutions through CPT." },
              { n:'02', title:'Fintech & Financial Innovation',   text:"SF leads global fintech innovation. Companies like Stripe, Chime, and Coinbase are headquartered here, offering IAU students unparalleled exposure to the future of finance." },
              { n:'03', title:'Venture Capital & Private Equity', text:"The Bay Area hosts more venture capital investment than anywhere else in the US. IAU students gain exposure to VC networks, angel investors, and private equity firms." },
              { n:'04', title:'International Finance & Trade',    text:"SF's proximity to Asia-Pacific markets makes it a global trade hub. IAU's international student community aligns perfectly with careers in international finance." },
            ].map(c => (
              <div key={c.n} className="career-card">
                <div className="career-num notranslate" translate="no">{c.n}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAMPUS PHOTOS ── */}
      <section className="section section--white campus-gallery">
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Take a Look</span>
            <h2>Our Campus in the Financial District</h2>
            <p>Real photos of IAU San Francisco at One Embarcadero Center</p>
          </div>
          <div className="gallery-grid">
            {[
              'https://iaula.edu/wp-content/uploads/2026/06/iausf1.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf2.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf3.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf_facilities1.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf_facilities2.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf4.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf_facilities3.webp',
              'https://iaula.edu/wp-content/uploads/2026/06/iausf5.webp',
            ].map((src, i) => (
              <div key={i} className="gallery-item">
                <img src={src} alt="IAU San Francisco campus" loading="lazy" onError={e => { e.target.parentElement.style.display = 'none' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAMPUS INFO TABS ── */}
      <section className="section section--light">
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Campus Info</span>
            <h2>IAU San Francisco Campus</h2>
          </div>
          <Tabs tabs={campusInfoTabs} content={campusTabContent} />
        </div>
      </section>

      {/* ── ATTRACTIONS ── */}
      <section className="section section--white" ref={revAttractions}>
        <div className="inner">
          <div className="section-head">
            <span className="eyebrow">Local Attractions</span>
            <h2>Explore San Francisco</h2>
            <p>One of the world's most vibrant and beautiful cities is your backyard</p>
          </div>
          <div className="attractions-grid">
            {attractions.map(a => (
              <a key={a.name} href={a.url} target="_blank" rel="noreferrer" className="attraction-card">
                <div className="attr-img-wrap">
                  <img src={a.img} alt={a.name} onError={e => { e.target.style.display = 'none' }} />
                </div>
                <div className="attr-body">
                  <h3>{a.name}</h3>
                  <p>{a.desc}</p>
                  <span className="attr-cta">Explore →</span>
                </div>
              </a>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:40}}>
            <a href="https://www.sftravel.com/" target="_blank" rel="noreferrer" className="btn btn-primary">SF Travel Guide</a>
          </div>
        </div>
      </section>

    </div>
  )
}