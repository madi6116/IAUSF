import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { StatCounter } from '../components/StatCounter.jsx'
import './Home.css'

/* Page layout follows the IAU Bordeaux campus page (iaula.edu/iaubdx/).
   All text and photos below are IAU San Francisco's own. */

const HERO_IMG   = 'https://iaula.edu/wp-content/uploads/2026/06/sf_header.webp'
const FOOTER_IMG = 'https://iaula.edu/wp-content/uploads/2026/06/sf_footer.webp'

const campusPhotos = [
  'https://iaula.edu/wp-content/uploads/2026/06/iausf1.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf2.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf3.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf_facilities1.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf_facilities2.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf4.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf_facilities3.webp',
  'https://iaula.edu/wp-content/uploads/2026/06/iausf5.webp',
]

const attractions = [
  { name:'Golden Gate Bridge',    desc:"One of the world's most iconic landmarks — a masterpiece of engineering spanning the Golden Gate Strait with breathtaking bay views.",    url:'https://www.goldengate.org/',            img:'https://iaula.edu/wp-content/uploads/2026/06/sj_goldengatebridge-1024x558.webp' },
  { name:"Fisherman's Wharf",     desc:'A vibrant waterfront neighborhood famous for fresh seafood, sea lions at Pier 39, street performers, and stunning bay views.',            url:'https://www.fishermanswharf.org/',        img:'https://iaula.edu/wp-content/uploads/2026/06/sj_fishermanswharf-1024x558.webp' },
  { name:'Alcatraz Island',       desc:"The infamous former federal penitentiary in San Francisco Bay — now a national park and one of the most visited sites in the entire US.",  url:'https://www.nps.gov/alca/',             img:'https://iaula.edu/wp-content/uploads/2026/06/sj_alcatrazisland-1024x558.webp' },
  { name:'The Ferry Building',    desc:'A beloved SF landmark on the Embarcadero, home to a world-famous farmers market, artisan food vendors, and spectacular bay views.',          url:'https://www.ferrybuildingmarketplace.com/', img:'https://iaula.edu/wp-content/uploads/2026/06/sj_ferrybuilding-1024x558.webp' },
  { name:'Chinatown SF',          desc:"The oldest Chinatown in North America — one of SF's most densely populated and culturally rich neighborhoods, full of history and food.", url:'https://www.sanfranciscochinatown.com/',  img:null },
  { name:'Union Square',          desc:'The premier shopping, dining, and entertainment hub of downtown SF — surrounded by luxury retailers, art galleries, and world-class restaurants.', url:'https://www.unionsquaresf.com/',     img:null },
  { name:'Oracle Park — Giants',  desc:"Home of the San Francisco Giants — one of MLB's most beautiful ballparks with stunning bay views. Catch a game right in the heart of SF!", url:'https://www.mlb.com/giants/ballpark', img:null },
]

const tuition = [
  { prog:'Associate of Science in Business Administration (ABA)', type:'Undergraduate', perUnit:'$350', units:60,  total:'$21,225' },
  { prog:'Bachelor of Business Administration (BBA)',             type:'Undergraduate', perUnit:'$350', units:120, total:'$42,225' },
  { prog:'Bachelor of Information Technology (BIT)',              type:'Undergraduate', perUnit:'$350', units:120, total:'$42,225', stem:true },
  { prog:'Master Degree (MBA, MBA-BAn, MBA-MIS)',                 type:'Graduate',      perUnit:'$430', units:36,  total:'$15,705', stem:true },
  { prog:'Doctor of Business Administration (DBA)',               type:'Graduate',      perUnit:'$500', units:60,  total:'$30,225' },
  { prog:'Doctor of Management (DM)',                             type:'Graduate',      perUnit:'$550', units:42,  total:'$23,325' },
]

const otherCampuses = [
  { name:'Bordeaux, France (IAUBDX)',             url:'https://iaula.edu/iaubdx/' },
  { name:'Ho Chi Minh, Vietnam (IAU-DHV)',        url:'https://iaula.edu/iauhcm/' },
  { name:'Kathmandu, Nepal (IAUNP)',              url:'https://iaula.edu/iaunp/' },
  { name:'LA International Airport, CA (IAULAX)', url:'https://iaula.edu/iaulax/' },
  { name:'Los Angeles, CA (IAULA)',               url:'https://iaula.edu/iaula/' },
  { name:'Miami, FL (IAUMIA)',                    url:'https://iaula.edu/iaumia/' },
  { name:'Orange County, CA (IAUOC)',             url:'https://iaula.edu/iauoc/' },
  { name:'Ras Al Khaimah, UAE (IAURAK)',          url:'https://iaula.edu/iaurak/' },
  { name:'San Diego, CA (IAUSD)',                 url:'https://iaula.edu/iausd/' },
  { name:'San Jose, CA (IAUSJ)',                  url:'https://iaula.edu/iausj/' },
]

/* ── Kingster building blocks ── */
function Title({ caption, title, captionBottom, light, size = 50, children }) {
  const cap = caption && <span className={`k-caption${light ? ' light' : ''}`}>{caption}</span>
  return (
    <div className={`k-title${light ? ' light' : ''}`}>
      {!captionBottom && cap}
      <h2 style={{ fontSize: size }} className={size < 50 ? 'k-title-sm' : undefined}>{title}</h2>
      {captionBottom && cap}
      {children}
    </div>
  )
}

function IconList({ items, light }) {
  return (
    <ul className={`k-icon-list${light ? ' light' : ''}`}>
      {items.map(i => (
        <li key={i.text}>
          <a href={i.href} target={i.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <i className={i.icon} aria-hidden="true" />
            <b>{i.text}</b>
          </a>
        </li>
      ))}
    </ul>
  )
}

const contactItems = [
  { icon:'fa-regular fa-envelope', text:'info@sf.iaula.edu', href:'mailto:info@sf.iaula.edu' },
  { icon:'fa-solid fa-phone',      text:'+1 (510) 936-2880', href:'tel:+15109362880' },
  { icon:'fa-regular fa-map',      text:'One Embarcadero Center, Lobby Level (2nd Floor), San Francisco, CA 94111', href:'https://maps.google.com/?q=One+Embarcadero+Center,+San+Francisco,+CA+94111' },
]

function Slider({ images }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % images.length), 5000)
    return () => clearInterval(t)
  }, [images.length])
  return (
    <div className="k-slider">
      {images.map((src, n) => (
        <img key={src} src={src} alt="IAU San Francisco campus" className={n === i ? 'active' : ''} loading={n ? 'lazy' : 'eager'} />
      ))}
      <button className="k-slider-nav prev" aria-label="Previous photo" onClick={() => setI((i - 1 + images.length) % images.length)}><i className="fa-solid fa-angle-left" /></button>
      <button className="k-slider-nav next" aria-label="Next photo" onClick={() => setI((i + 1) % images.length)}><i className="fa-solid fa-angle-right" /></button>
      <div className="k-slider-dots">
        {images.map((_, n) => <button key={n} className={n === i ? 'active' : ''} aria-label={`Photo ${n + 1}`} onClick={() => setI(n)} />)}
      </div>
    </div>
  )
}

/* Kingster tab style 1 (horizontal) — becomes an accordion on small screens */
function Tabs({ tabs, content }) {
  const [active, setActive] = useState(tabs[0])
  return (
    <div className="k-tabs">
      <div className="k-tabs-bar" role="tablist">
        {tabs.map(t => (
          <button key={t} role="tab" aria-selected={active === t} className={`k-tab${active === t ? ' active' : ''}`} onClick={() => setActive(t)}>{t}</button>
        ))}
      </div>
      <div className="k-tab-panel" key={active}>{content[active]}</div>
    </div>
  )
}

/* Kingster toggle box (box-background style) */
function Toggle({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`k-toggle${open ? ' open' : ''}`}>
      <button className="k-toggle-title" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="k-toggle-icon">{open ? '−' : '+'}</span>{title}
      </button>
      {open && <div className="k-toggle-content">{children}</div>}
    </div>
  )
}

const sfTabs = ['Study in the Financial Capital of the West', 'Finance & Business Careers in SF']

const campusInfoTabs = ['Contacts & Hours', 'Getting Here', 'Campus Safety']
const campusTabContent = {
  'Contacts & Hours': (
    <div className="tab-body">
      <p><strong>Address:</strong> One Embarcadero Center, Lobby Level (2nd Floor), San Francisco, CA 94111</p>
      <p>Main Tel: <a href="tel:+15109362880">+1 (510) 936-2880</a></p>
      <p><strong>Office Hours*:</strong><br/>Monday – Friday<br/><em>8:30 A.M. – 8:00 P.M. PST</em></p>
      <p className="tab-note">*Except Observed Holidays</p>
    </div>
  ),
  'Getting Here': (
    <div className="tab-body">
      <p><strong>BART</strong> — Embarcadero and Montgomery Street stations are minutes away.</p>
      <p><strong>Muni</strong> — Multiple bus and light rail lines serve the Financial District directly.</p>
      <p><strong>Caltrain</strong> — SF Station nearby for South Bay and Peninsula commuters.</p>
      <p><strong>Parking</strong> — Multiple parking garages within walking distance of campus.</p>
    </div>
  ),
  'Campus Safety': (
    <div className="tab-body safety-list">
      <div className="safety-item">
        <strong>Emergency</strong>
        <div className="safety-num notranslate" translate="no">911</div>
        <p>For any emergency at IAU San Francisco, call 911 immediately.</p>
      </div>
      <div className="safety-item">
        <strong>SFPD Non-Emergency</strong>
        <div className="safety-num notranslate" translate="no">415-553-0123</div>
        <p>For non-emergency police matters at IAUSF.</p>
      </div>
      <div className="safety-item">
        <strong>SF Fire Dept.</strong>
        <div className="safety-num notranslate" translate="no">415-558-3300</div>
        <p>San Francisco Fire Department for fire and medical emergencies.</p>
      </div>
    </div>
  ),
}

export default function Home() {
  return (
    <div className="page-wrap home">

      {/* ── HERO: full-bleed photo, bottom gradient, campus name + contact list ── */}
      <section className="k-hero" style={{ backgroundImage: `url(${HERO_IMG})` }}>
        <div className="k-hero-gradient" />
        <div className="inner k-hero-inner">
          <div className="k-hero-left">
            <h1>San Francisco, CA<br/>(IAUSF)</h1>
            <div className="k-divider" />
          </div>
          <div className="k-hero-right">
            <IconList light items={contactItems} />
          </div>
        </div>
      </section>

      {/* ── WELCOME (#f3f3f3): IAU affiliation column + welcome text ── */}
      <section className="k-welcome">
        {/* 2×2 grid: headings share row 1, paragraphs share row 2, so both columns' text starts on the same line */}
        <div className="inner k-welcome-grid">
          <div className="k-affiliation-head">
            <img
              src="https://iaula.edu/wp-content/uploads/2025/07/Logo_Round-Abstract-Blue.png"
              alt="International American University crest"
              className="k-affiliation-crest"
            />
            <span className="k-caption">Part of International American University</span>
          </div>
          <div className="k-welcome-head">
            <Title title={<>Welcome to IAU San Francisco</>} />
          </div>
          <div className="k-affiliation">
            <p>
              IAU San Francisco (IAUSF) is a satellite campus of <strong>International American University</strong>, a
              private university headquartered in Los Angeles, California. IAUSF operates under IAU's institutional
              accreditation (TRACS) and California state approval (BPPE), and is SEVP-certified for F-1 students —
              the same accredited IAU degree, taught locally in San Francisco's Financial District.
            </p>
            <a href="https://iaula.edu/accreditations/" target="_blank" rel="noreferrer" className="btn btn-text">See all IAU accreditations <i className="fa-solid fa-arrow-right" /></a>
            <a href="https://iaula.edu" target="_blank" rel="noreferrer" className="btn btn-text">Visit IAU Main Site <i className="fa-solid fa-arrow-right" /></a>
          </div>
          <div className="k-welcome-text">
            <p>Study in the heart of the Financial District — where global banks, fintech innovators, and investment firms are steps from campus. IAU San Francisco gives you an unmatched environment to build your business career.</p>
            <p>Whether you are pursuing your MBA, DBA, or an undergraduate degree, IAUSF connects you to the West Coast's most powerful financial and business network.</p>
            <div className="k-btn-row">
              <a href="https://iaula.edu/apply" target="_blank" rel="noreferrer" className="btn btn-primary">Apply Now! <i className="fa-solid fa-arrow-right" /></a>
              <Link to="/contact" className="btn btn-outline-blue">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SATELLITE CAMPUS: name block + overlapping photo slider ── */}
      <section className="k-satellite">
        <div className="inner k-satellite-grid">
          <div className="k-satellite-text">
            <Title title="San Francisco" />
            <h5>California</h5>
            <ul className="k-check-list">
              {['Financial District Campus','F-1 Students Welcome','STEM OPT Eligible','Day 1 CPT Available','Affordable Tuition'].map(t => (
                <li key={t}><i className="fa-solid fa-check" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <ul className="k-highlights">
              <li><span>Financial District</span><b>Heart of the West Coast</b></li>
              <li><span>F-1 Students Welcome</span><b>STEM OPT Eligible Programs</b></li>
              <li><span>MBA Programs</span><b className="notranslate" translate="no">Starting at $430/unit</b></li>
            </ul>
          </div>
          <div className="k-satellite-media">
            <Slider images={campusPhotos.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* ── PROGRAMS OFFERED + TUITION (#0068b3) ── */}
      <section className="k-programs">
        <div className="inner">
          <div className="k-programs-head">
            <Title light captionBottom title="Programs Offered" caption="Contact admissions for enrollment details and start dates" />
            <div className="k-btn-row">
              <Link to="/admissions/apply" className="btn btn-outline">Apply</Link>
              <Link to="/academics/calendar" className="btn btn-outline">View Calendar</Link>
            </div>
          </div>

          <div className="k-programs-cols">
            <div>
              <h3 className="k-sub-title">Graduate</h3>
              <Link to="/programs/mba"     className="k-prog-link">Master of Business Administration (MBA)</Link>
              <Link to="/programs/mba-ban" className="k-prog-link">MBA in Business Analytics (MBA-BAn) <span className="k-stem">STEM</span></Link>
              <Link to="/programs/mba-mis" className="k-prog-link">MBA in Management Information Systems (MBA-MIS) <span className="k-stem">STEM</span></Link>
              <Link to="/programs/dba"     className="k-prog-link">Doctor of Business Administration (DBA)</Link>
              <Link to="/programs/dm"      className="k-prog-link">Doctor of Management (DM)</Link>
            </div>
            <div>
              <h3 className="k-sub-title">Undergraduate</h3>
              <Link to="/programs/aba" className="k-prog-link">Associate of Science in Business Administration (ABA)</Link>
              <Link to="/programs/bba" className="k-prog-link">Bachelor of Business Administration (BBA)</Link>
              <Link to="/programs/bit" className="k-prog-link">Bachelor of Information Technology (BIT) <span className="k-stem">STEM</span></Link>
              <p className="k-prog-note">F-1 students eligible for Day 1 CPT on graduate programs.</p>
            </div>
          </div>

          <div className="k-tuition">
            <Title light captionBottom title="Tuition & Fees" caption="Competitive tuition with access to one of the most powerful business networks in the world" />
            <Toggle title="Affordable World-Class Education">
              <div className="k-table-wrap">
                <table className="k-table tuition-table">
                  <thead>
                    <tr><th>Program</th><th>Level</th><th>Per Unit</th><th>Total Units</th><th>Total Program Fees</th></tr>
                  </thead>
                  <tbody>
                    {tuition.map(t => (
                      <tr key={t.prog}>
                        <td>{t.prog}{t.stem && <span className="k-stem dark">STEM</span>}</td>
                        <td>{t.type}</td>
                        <td className="notranslate" translate="no">{t.perUnit}</td>
                        <td className="notranslate" translate="no">{t.units}</td>
                        <td className="notranslate" translate="no"><strong>{t.total}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>* Application fee <span className="notranslate" translate="no">$125</span> non-refundable. Student activities <span className="notranslate" translate="no">$50</span>. Grad petition <span className="notranslate" translate="no">$50</span>. Contact admissions for full fee schedule.</p>
            </Toggle>
          </div>
        </div>
      </section>

      {/* ── FACILITIES slot: campus intro, stats, photo gallery ── */}
      <section className="k-facilities">
        <div className="inner">
          <Title caption="Take a Look" title="Our Campus in the Financial District">
            <p className="k-lead">Real photos of IAU San Francisco at One Embarcadero Center</p>
          </Title>
          {/* Stats sit where Bordeaux lists its facilities */}
          <div className="k-facility-stats">
            <div className="stats-row">
              <StatCounter value={4359} suffix="" label="Students" />
              <StatCounter value={1301} suffix="" label="F1 Int'l Students" />
              <StatCounter value={1823} suffix="" label="Veteran Students" />
              <StatCounter value={78}   suffix="" label="Countries Represented" />
              <StatCounter value={8}    suffix="" label="Campus Locations" />
              <StatCounter value={16}   suffix="" label="Programs Offered" />
            </div>
            <div className="stats-row stats-row--secondary">
              <StatCounter value={10} suffix="" label="IAU Campuses (iaula.edu)" />
              <StatCounter value={4}  suffix="" label="Countries with IAU Campuses" />
              <StatCounter value={17} suffix="" label="IAU-Wide Programs" />
            </div>
            <p className="stats-live-note">
              Second row reflects IAU's current university-wide network per iaula.edu.{' '}
              <a href="https://iaula.edu/" target="_blank" rel="noreferrer">See live IAU-wide numbers on iaula.edu →</a>
            </p>
          </div>
          <div className="k-gallery">
            {campusPhotos.map((src, i) => (
              <a key={i} href={src} target="_blank" rel="noreferrer" className="k-gallery-item">
                <img src={src} alt="IAU San Francisco campus" loading="lazy" onError={e => { e.currentTarget.parentElement.style.display = 'none' }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAMPUS INFO TABS ── */}
      <section className="k-campus">
        <div className="inner">
          <Title caption="Campus Info" title="IAU San Francisco Campus" />
          <Tabs tabs={campusInfoTabs} content={campusTabContent} />
        </div>
      </section>

      {/* ── LOCAL ATTRACTIONS ── */}
      <section className="k-section">
        <div className="inner">
          <Title caption="Local Attractions" title="Explore San Francisco">
            <p className="k-lead">One of the world's most vibrant and beautiful cities is your backyard</p>
          </Title>
          <div className="k-attractions">
            {attractions.map(a => (
              <a key={a.name} href={a.url} target="_blank" rel="noreferrer" className="k-attraction">
                {a.img && (
                  <div className="k-attraction-img">
                    <img src={a.img} alt={a.name} loading="lazy" onError={e => { e.currentTarget.parentElement.style.display = 'none' }} />
                  </div>
                )}
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
              </a>
            ))}
          </div>
          <div className="k-center">
            <a href="https://www.sftravel.com/" target="_blank" rel="noreferrer" className="btn btn-primary">SF Travel Guide</a>
          </div>
        </div>
      </section>

      {/* ── COMMUNITY slot: Why San Francisco + Career Opportunities as tabs ── */}
      <section className="k-section k-community">
        <div className="inner">
          <Title title="Why San Francisco?" />
          <Tabs tabs={sfTabs} content={{
            [sfTabs[0]]: (
              <div className="tab-body">
                <p className="k-lead">San Francisco's Financial District is home to the largest concentration of financial institutions on the West Coast — putting IAU students at the center of global commerce.</p>
                <div className="k-service-grid">
                  {[
                    { stat:'$1.8T',  label:'Assets Under Management',     desc:'The Bay Area manages over $1.8 trillion in assets, making it one of the most powerful financial centers in the world.' },
                    { stat:'#3',     label:'Top US Financial Hub',        desc:'SF ranks among the top 3 US financial centers, home to Wells Fargo, Charles Schwab, Visa, and hundreds of investment firms.' },
                    { stat:'500+',   label:'Fintech Companies',           desc:'SF leads global fintech with companies like Stripe, Robinhood, Chime, and Brex redefining how money moves worldwide.' },
                    { stat:'36mo',   label:'STEM OPT Authorization',      desc:"MBA-BAn and MBA-MIS graduates qualify for 36 months of STEM OPT — extended access to SF's booming finance job market." },
                  ].map((c, i) => (
                    <div key={i} className="k-service">
                      <div className="k-service-stat finance-stat notranslate" translate="no">{c.stat}</div>
                      <h4>{c.label}</h4>
                      <p>{c.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="k-badges">
                  {['Wells Fargo','Visa','Salesforce','Stripe','Charles Schwab','DocuSign','Lyft','Airbnb','Coinbase','Chime','Robinhood','Square'].map(c => (
                    <span key={c} className="notranslate" translate="no">{c}</span>
                  ))}
                </div>
                <p className="k-small">Major companies headquartered in San Francisco</p>
              </div>
            ),
            [sfTabs[1]]: (
              <div className="tab-body">
                <p className="k-lead">Studying at IAU San Francisco puts you steps away from the West Coast's most powerful financial institutions</p>
                <div className="k-service-grid">
                  {[
                    { n:'01', title:'Global Banking & Investment',      text:"San Francisco's Financial District is home to major banks, investment firms, and wealth management companies. IAU students network with and intern at leading financial institutions through CPT." },
                    { n:'02', title:'Fintech & Financial Innovation',   text:"SF leads global fintech innovation. Companies like Stripe, Chime, and Coinbase are headquartered here, offering IAU students unparalleled exposure to the future of finance." },
                    { n:'03', title:'Venture Capital & Private Equity', text:"The Bay Area hosts more venture capital investment than anywhere else in the US. IAU students gain exposure to VC networks, angel investors, and private equity firms." },
                    { n:'04', title:'International Finance & Trade',    text:"SF's proximity to Asia-Pacific markets makes it a global trade hub. IAU's international student community aligns perfectly with careers in international finance." },
                  ].map(c => (
                    <div key={c.n} className="k-service">
                      <div className="k-service-stat career-num notranslate" translate="no">{c.n}</div>
                      <h4>{c.title}</h4>
                      <p>{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ),
          }} />
        </div>
      </section>

      {/* ── GET MORE INFO + EXPLORE OTHER CAMPUSES (#021f47) ── */}
      <section className="k-moreinfo">
        <div className="inner k-moreinfo-grid">
          <div className="k-moreinfo-contact">
            <Title light title="Get More Info" />
            <IconList light items={contactItems} />
            <a href="https://iaula.edu/apply" target="_blank" rel="noreferrer" className="btn btn-primary">Apply Now!</a>
          </div>
          <div className="k-moreinfo-img" style={{ backgroundImage: `url(${FOOTER_IMG})` }} />
        </div>
        <div className="inner">
          <Title light size={30} title="Explore Other Campuses" />
          <div className="k-campus-list">
            {otherCampuses.map(c => (
              <a key={c.url} href={c.url} target="_blank" rel="noreferrer">{c.name}</a>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
