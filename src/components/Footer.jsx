import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main inner">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <img
              src="https://iaula.edu/wp-content/uploads/2026/04/IAU-Logo-with-Text-White.png"
              alt="International American University"
              style={{ height: 44, width: 'auto', marginBottom: 6 }}
            />
          </div>
          <p className="footer-tagline">A Satellite Campus of International American University</p>
          <div className="footer-contact">
            <a href="tel:+15109362880">+1 (510) 936-2880</a>
            <span>One Embarcadero Center, Lobby Level (2nd Floor)<br />San Francisco, CA 94111</span>
            <a href="mailto:info@sf.iaula.edu">info@sf.iaula.edu</a>
            <a href="https://iaula.edu" target="_blank" rel="noreferrer" className="footer-hq-link">Visit IAU Main Site → iaula.edu</a>
          </div>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h4>Information</h4>
            <Link to="/contact">Contact</Link>
            <Link to="/downloads">Downloads</Link>
            <Link to="/about/accreditations">Accreditations</Link>
            <Link to="/about/staff">Administration</Link>
            <Link to="/media-press">Media &amp; Press</Link>
          </div>
          <div className="footer-col">
            <h4>Programs</h4>
            <Link to="/programs/mba">MBA</Link>
            <Link to="/programs/mba-ban">MBA – Business Analytics</Link>
            <Link to="/programs/mba-mis">MBA – MIS</Link>
            <Link to="/programs/dba">DBA</Link>
            <Link to="/programs/dm">Doctor of Management</Link>
          </div>
          <div className="footer-col">
            <h4>Student Life</h4>
            <Link to="/admissions/apply">Apply Now!</Link>
            <Link to="/payments">Payments</Link>
            <a href="https://iaula.edu/events/" target="_blank" rel="noreferrer">Events</a>
          </div>
          <div className="footer-col">
            <h4>Academics</h4>
            <a href="https://iau.ampeducator.com/web/home/dashboard/prepare" target="_blank" rel="noreferrer">myIAU</a>
            <a href="https://iauonline.net" target="_blank" rel="noreferrer">IAUonline</a>
            <a href="https://proxy.lirn.net/IntlAmerUniv" target="_blank" rel="noreferrer">LIRN Library</a>
            <Link to="/academics/calendar">Academic Calendar</Link>
          </div>
        </div>
      </div>

      <div className="footer-copyright">
      <div className="footer-bottom inner">
        <span>© {new Date().getFullYear()} International American University. All rights reserved.</span>
        <div className="footer-legal">
          <a href="https://docs.google.com/document/d/1Lwsv21FOzHiFP_Ii-QvjJ3nJumLGxZadUre5eEKbNUw/edit?usp=sharing" target="_blank" rel="noreferrer">Privacy Policy</a>
          <a href="https://docs.google.com/document/d/15MyKccfSeDqDVAizUt-idy-Ak0zkpA5PxhBYNd0ujDE/edit?usp=sharing" target="_blank" rel="noreferrer">Terms of Use</a>
        </div>
          <div className="footer-social">
          <a href="https://www.facebook.com/IAUedu" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
          </a>
          <a href="https://www.instagram.com/iau.edu" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
          </a>
          <a href="https://www.linkedin.com/school/international-american-university" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7H10v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <a href="https://www.youtube.com/@IAUedu" target="_blank" rel="noreferrer" aria-label="YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg>
          </a>
        </div>

      </div>
      </div>
    </footer>
  )
}
