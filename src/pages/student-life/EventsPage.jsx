import PageShell from '../../components/PageShell.jsx'
import '../explore/ExplorePage.css'
import './EventsPage.css'

const annualEvents = [
  { name: 'ELI Halloween Party', date: 'October 30', location: 'English Language Institute, SF', desc: 'Creative costumes and pumpkin carving at IAU\'s ESL partner ELI. A legendary annual celebration welcoming all students.', url: 'https://www.eli.edu/eli-san-francisco-events' },
  { name: 'Thanksgiving International Potluck', date: 'November', location: 'English Language Institute, SF', desc: 'Share dishes from your home country and around the world. A beloved multicultural celebration at IAUSF\'s ESL partner.', url: 'https://www.eli.edu/eli-san-francisco-events' },
  { name: 'Year End Holiday Party', date: 'December', location: 'English Language Institute, SF', desc: 'Celebrate the end of the semester with fellow students — compete for the ugliest sweater and make lasting memories.', url: 'https://www.eli.edu/eli-san-francisco-events' },
  { name: 'Chinese New Year Parade', date: 'January / February', location: 'Chinatown, San Francisco', desc: 'The largest Chinese New Year parade outside of Asia — a spectacular celebration through the streets of Chinatown and downtown San Francisco.', url: 'https://chineseparade.com/' },
  { name: 'Baker Beach BBQ', date: 'June & September', location: 'Baker Beach, San Francisco', desc: 'Sun, sand, food, friends, and endless views of the Pacific Ocean and Golden Gate Bridge. A classic San Francisco student experience.', url: 'https://www.eli.edu/eli-san-francisco-events' },
  { name: 'Outside Lands Music Festival', date: 'August', location: 'Golden Gate Park, SF', desc: 'One of the biggest music festivals in the US — held in Golden Gate Park featuring top artists across multiple stages.', url: 'https://www.sfoutsidelands.com/' },
  { name: 'San Francisco Pride', date: 'June', location: 'Downtown San Francisco', desc: 'One of the world\'s largest LGBTQ+ celebrations with a massive parade, concerts, and events across the entire city.', url: 'https://sfpride.org/' },
  { name: 'Hardly Strictly Bluegrass', date: 'October', location: 'Golden Gate Park, SF', desc: 'A free three-day music festival in Golden Gate Park featuring world-class artists. Completely free to attend.', url: 'https://www.hardlystrictlybluegrass.com/' },
]

const fieldTrips = [
  { name: 'Exploratorium', loc: 'Pier 15, San Francisco', desc: 'An interactive science museum steps from IAUSF on the Embarcadero — hundreds of hands-on exhibits exploring science, art, and human perception.' },
  { name: 'Oracle Park — Giants Game', loc: 'San Francisco, CA', desc: 'Catch a San Francisco Giants game at one of MLB\'s most beautiful ballparks — walking distance from IAUSF with stunning bay views.' },
  { name: 'Alcatraz Island', loc: 'San Francisco Bay', desc: 'Tour the infamous former federal penitentiary — now a national park and one of the most visited sites in the US.' },
  { name: 'Googleplex', loc: 'Mountain View, CA', desc: 'Tour the famous Google headquarters and experience Silicon Valley tech culture firsthand.' },
  { name: 'Muir Woods', loc: 'Marin County, CA', desc: 'Ancient redwood forests just 30 minutes from SF — towering trees up to 1,000 years old.' },
  { name: 'Napa Valley', loc: 'Napa, CA', desc: 'A scenic day trip through world-famous wine country — beautiful vineyards and farm-to-table dining, 90 minutes from campus.' },
  { name: 'Golden Gate Park', loc: 'San Francisco, CA', desc: 'Explore 1,017 acres of gardens, museums, and green space — including the Japanese Tea Garden and Botanical Garden.' },
  { name: 'Fisherman\'s Wharf & Pier 39', loc: 'San Francisco, CA', desc: 'Fresh seafood, sea lions, street performers, and iconic bay views at one of SF\'s most beloved waterfront destinations.' },
]

export default function EventsPageSF() {
  return (
    <PageShell
      eyebrow="Student Life"
      title="Events & Activities"
      subtitle="Join campus events, explore San Francisco, and build lasting friendships at IAU San Francisco."
    >
      <section className="section section--white">
        <div className="inner">
          <div className="explore-intro">
            <p>At IAU San Francisco, student life extends far beyond the classroom. From campus celebrations with our ESL partner ELI to world-class field trips across the Bay Area, there is always something to discover. IAUSF students are at the center of one of the world's greatest cities.</p>
          </div>

          <div className="explore-section">
            <div className="explore-section-header"><h2>Annual Events in San Francisco</h2></div>
            <div className="events-grid">
              {annualEvents.map(e => (
                <a key={e.name} href={e.url} target="_blank" rel="noreferrer" className="event-card">
                  <div className="event-card-top">
                    <span className="event-date">{e.date}</span>
                    <span className="event-loc">{e.location}</span>
                  </div>
                  <h3>{e.name}</h3>
                  <p>{e.desc}</p>
                  <span className="explore-link">Learn More →</span>
                </a>
              ))}
            </div>
          </div>

          <div className="explore-section">
            <div className="explore-section-header"><h2>Field Trips & Excursions</h2></div>
            <p style={{marginBottom:24,color:'var(--gray-mid)',fontSize:15}}>San Francisco and the Bay Area offer world-class destinations for student excursions. Here are some popular spots for IAUSF students:</p>
            <div className="explore-grid">
              {fieldTrips.map(t => (
                <div key={t.name} className="explore-card">
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:8,flexWrap:'wrap'}}>
                    <h3 style={{flex:1}}>{t.name}</h3>
                    <span style={{fontSize:11,fontWeight:700,color:'var(--blue)',background:'var(--blue-pale)',padding:'2px 10px',borderRadius:50,whiteSpace:'nowrap'}}>{t.loc}</span>
                  </div>
                  <p>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{background:'var(--blue-pale)',borderRadius:16,padding:'28px 32px',marginTop:24,textAlign:'center'}}>
            <h2 style={{fontSize:20,fontWeight:800,color:'var(--blue-dark)',marginBottom:8}}>ELI Events & Activities</h2>
            <p style={{fontSize:14,color:'var(--gray-dk)',marginBottom:20,maxWidth:600,margin:'0 auto 20px'}}>IAU San Francisco partners with ELI (English Language Institute) at One Embarcadero Center. ELI hosts legendary parties, twice-monthly field trips, and excursions across San Francisco and the Bay Area for all students.</p>
            <a href="https://www.eli.edu/eli-san-francisco-events" target="_blank" rel="noreferrer" className="btn btn-primary">View ELI Events Calendar</a>
          </div>

          <div className="events-cta-box" style={{marginTop:24}}>
            <h2>Stay Connected</h2>
            <p>Follow IAU San Francisco on social media for the latest campus events and announcements.</p>
            <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center',marginTop:20}}>
              <a href="https://www.facebook.com/IAUedu" target="_blank" rel="noreferrer" className="btn btn-primary">Facebook</a>
              <a href="https://www.instagram.com/iau.edu" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Instagram</a>
              <a href="https://iaula.edu/events/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">IAU Events Calendar</a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
