import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'
import SearchBar from './SearchBar.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
const NAV = [
  {
    label: 'About',
    groups: [
      { title:'General Information', items:[
        { label:'Mission & Objectives',     href:'https://iaula.edu/mission-objectives/' },
        { label:'History',                  href:'https://iaula.edu/history/' },
        { label:'Offices & Administration', to:'/about/staff' },
        { label:'Media & Press Guidelines', to:'/media-press' },
      ]},
      { title:'Educational Power', items:[
        { label:'Accreditations',          to:'/about/accreditations' },
        { label:'Faculty',                 to:'/about/faculty' },
        { label:'Articulation Agreements', to:'/about/articulation' },
        { label:'Authorized Study Centers',to:'/about/study-centers' },
        { label:'Authorized Recruiters',   to:'/about/recruiters' },
        { label:'Joint Teaching Agreement',to:'/about/jta' },
      ]},
    ],
  },
  {
    label: 'Academics',
    groups: [
      { title:'Overview', items:[
        { label:'Schools & Programs',            href:'https://iaula.edu/schools/' },
        { label:'Learning Objectives',           href:'https://iaula.edu/slo/' },
        { label:'Faculty',                       to:'/about/faculty' },
        { label:'Mode of Instruction',           href:'https://iaula.edu/instruction/' },
        { label:'Prior Experiential Learning',   href:'https://iaula.edu/pel/' },
        { label:'Academic Calendar',             to:'/academics/calendar' },
        { label:'Course Descriptions',           href:'https://iaula.edu/course-descriptions/' },
        { label:'Transcripts, Credits & Grades', href:'https://iaula.edu/transcript/' },
      ]},
      { title:'Degree Programs', items:[
        { label:'Associate of Science in Business Administration (ABA)', to:'/programs/aba' },
        { label:'Bachelor of Business Administration (BBA)',              to:'/programs/bba' },
        { label:'Bachelor of Information Technology (BIT)',               to:'/programs/bit' },
        { label:'Master of Business Administration (MBA)',                to:'/programs/mba' },
        { label:'MBA in Business Analytics (MBA-BAn)',                    to:'/programs/mba-ban' },
        { label:'MBA in Management Information Systems (MBA-MIS)',        to:'/programs/mba-mis' },
        { label:'Doctor of Business Administration (DBA)',                to:'/programs/dba' },
        { label:'Doctor of Management (DM)',                              to:'/programs/dm' },
      ]},
    ],
  },
  {
    label: 'Admissions',
    groups: [
      { title:'Admission Flow', items:[
        { label:'To Prospective Students', href:'https://iaula.edu/prospective/' },
        { label:'Admissions Requirements', href:'https://iaula.edu/admreq/' },
        { label:'Admissions Portfolio',    href:'https://iaula.edu/portfolio/' },
        { label:'Admissions Process',      href:'https://iaula.edu/process/' },
        { label:'Apply Now!',              to:'/admissions/apply' },
      ]},
      { title:'F-1 Students', items:[
        { label:'Obtaining Student Visa',           href:'https://iaula.edu/visa/' },
        { label:'Arrival to the U.S.',              href:'https://iaula.edu/arrival/' },
        { label:'Change of Status & Reinstatement', href:'https://iaula.edu/changestatus/' },
        { label:'USCIS Request for Evidence',       href:'https://iaula.edu/rfe/' },
      ]},
      { title:'Financial', items:[
        { label:'Scholarships',              href:'https://iaula.edu/scholarships/' },
        { label:'Military & Veteran Benefit',href:'https://iaula.edu/military/' },
        { label:'Payments',                  to:'/payments' },
      ]},
    ],
  },
  {
    label: 'F-1 Students',
    groups: [
      { title:'Student Employment', items:[
        { label:'Employment Overview',      href:'https://iaula.edu/f1-employment/' },
        { label:'F-1 Internship (CPT)',     href:'https://iaula.edu/cpt/' },
        { label:'F-1 Internship (OPT)',     href:'https://iaula.edu/opt/' },
        { label:'STEM OPT Extension',       href:'https://iaula.edu/stem/' },
        { label:'Severe Economic Hardship', href:'https://iaula.edu/special-cases/' },
      ]},
      { title:'American Life', items:[
        { label:'Housing',                to:'/f1/housing' },
        { label:'Health Insurance',       href:'https://iaula.edu/health-insurance/' },
        { label:'Maintaining F-1 Status', href:'https://iaula.edu/f1status/' },
        { label:'Social Security Number', href:'https://iaula.edu/ssn/' },
        { label:'Taxes & Documents',      href:'https://iaula.edu/other/' },
        { label:'Transportation',         to:'/f1/transportation' },
        { label:'Driver License',         href:'https://iaula.edu/driverlicense/' },
      ]},
    ],
  },
  {
    label: 'Student Life',
    groups: [
      { title:'Community', items:[
        { label:'Code of Conduct',         href:'https://iaula.edu/conduct/' },
        { label:'IAU Student Association', href:'https://iaula.edu/isa/' },
        { label:'Recognized Student Org.', href:'https://iaula.edu/rso/' },
        { label:'Events',                  href:'https://iaula.edu/events/' },
        { label:'Student Testimonials',    href:'https://iaula.edu/testimonials/' },
      ]},
    ],
  },
]

function MegaLink({ item }) {
  if (item.to) return <Link to={item.to} className="mega-link">{item.label}</Link>
  return <a href={item.href} className="mega-link" target="_blank" rel="noreferrer">{item.label}</a>
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobExpanded, setMobExpanded] = useState(null)
  const location = useLocation()

  useEffect(() => { setMobileOpen(false); setActiveMenu(null) }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Top bar (Kingster: navy, right-aligned links + Apply button) ── */}
      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-right">
            <Link to="/contact" className="topbar-link">Contact</Link>
            <a href="https://iaula.edu/downloads/" target="_blank" rel="noreferrer" className="topbar-link">Downloads</a>
            <Link to="/payments" className="topbar-link">Payments</Link>
            <Link to="/about/accreditations" className="topbar-link">Accreditations</Link>
            <a href="https://iaula.edu" target="_blank" rel="noreferrer" className="topbar-link">IAU Main</a>
            <div className="topbar-portal-wrap">
              <span className="topbar-link">Portals <i className="fa fa-angle-down" aria-hidden="true" /></span>
              <div className="portal-dropdown">
                <a href="https://iauonline.net" target="_blank" rel="noreferrer" className="portal-item">IAUonline</a>
                <a href="https://iau.ampeducator.com/web/home/dashboard/prepare" target="_blank" rel="noreferrer" className="portal-item">myIAU</a>
                <a href="https://proxy.lirn.net/IntlAmerUniv" target="_blank" rel="noreferrer" className="portal-item">LIRN</a>
              </div>
            </div>
            <LanguageSwitcher />
            <Link to="/admissions/apply" className="topbar-apply">Apply Now!</Link>
          </div>
        </div>
      </div>

      {/* ── Header (Kingster plain header: logo left, menu right) ── */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="brand">
            <img
              src="https://iaula.edu/wp-content/uploads/2026/04/IAU-Logo-with-Text-Blue.png"
              alt="International American University"
              className="brand-logo-img"
            />
            <span className="brand-campus-suffix">San Francisco</span>
          </Link>

          <div className="desktop-nav" onMouseLeave={() => setActiveMenu(null)}>
            {NAV.map(item => (
              <div
                key={item.label}
                className={`nav-item${activeMenu === item.label ? ' active' : ''}`}
                onMouseEnter={() => setActiveMenu(item.label)}
              >
                <button className="nav-trigger">{item.label}</button>
                {activeMenu === item.label && (
                  <div className={`mega-menu cols-${item.groups.length}`}>
                    {item.groups.map(g => (
                      <div key={g.title} className="mega-col">
                        <div className="mega-col-title">{g.title}</div>
                        {g.items.map(i => <MegaLink key={i.label} item={i} />)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <SearchBar />
          </div>

          <div className="navbar-right">
            <div className="mobile-only"><SearchBar /></div>
            <button className={`hamburger${mobileOpen ? ' open' : ''}`} onClick={() => setMobileOpen(o => !o)} aria-label="Toggle menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile menu (Kingster mmenu: navy panel) ── */}
      <div className={`mobile-nav${mobileOpen ? ' open' : ''}`}>
        <div className="mobile-nav-inner">
          <button className="mob-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">×</button>
          {NAV.map(item => (
            <div key={item.label} className="mob-item">
              <button className="mob-trigger" onClick={() => setMobExpanded(mobExpanded === item.label ? null : item.label)}>
                {item.label}
                <span className={`mob-arrow${mobExpanded === item.label ? ' open' : ''}`}>›</span>
              </button>
              {mobExpanded === item.label && (
                <div className="mob-dropdown">
                  {item.groups.map(g => (
                    <div key={g.title} className="mob-group">
                      <div className="mob-group-title">{g.title}</div>
                      {g.items.map(i => (
                        i.to
                          ? <Link key={i.label} to={i.to} className="mob-link" onClick={() => setMobileOpen(false)}>{i.label}</Link>
                          : <a key={i.label} href={i.href} className="mob-link" target="_blank" rel="noreferrer" onClick={() => setMobileOpen(false)}>{i.label}</a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mob-utility">
            <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
            <a href="https://iaula.edu/downloads/" target="_blank" rel="noreferrer">Downloads</a>
            <Link to="/payments" onClick={() => setMobileOpen(false)}>Payments</Link>
          </div>
          <Link to="/admissions/apply" className="mob-apply" onClick={() => setMobileOpen(false)}>Apply Now!</Link>
        </div>
      </div>
    </>
  )
}
