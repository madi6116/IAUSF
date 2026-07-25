import { useState, useEffect } from 'react'
import PageShell from '../../components/PageShell.jsx'
import '../explore/ExplorePage.css'

// Fetches a real photo from Wikipedia's public API for any named place/landmark
// that doesn't already have a hardcoded img — runs in the visitor's browser.
function useWikiThumbnail(title) {
  const [src, setSrc] = useState(null)
  useEffect(() => {
    if (!title) return
    let cancelled = false
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!cancelled && data?.thumbnail?.source) setSrc(data.thumbnail.source)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [title])
  return src
}

function ExploreCard({ item }) {
  const wikiImg = useWikiThumbnail(item.img ? null : item.wikiTitle || item.name)
  const imgSrc = item.img || wikiImg
  return (
    <a href={item.url} target="_blank" rel="noreferrer" className="explore-card">
      {imgSrc && (
        <div className="explore-img-wrap">
          <img src={imgSrc} alt={item.name} onError={e => { e.target.parentElement.style.display = 'none' }} />
        </div>
      )}
      <div className="explore-card-body">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <span className="explore-link">Visit →</span>
      </div>
    </a>
  )
}

const sections = [
  {
    title: 'Iconic Landmarks',
    items: [
      { name: 'Golden Gate Bridge', desc: 'One of the most iconic landmarks in the world — a breathtaking suspension bridge spanning the Golden Gate Strait connecting San Francisco to Marin County.', url: 'https://www.goldengate.org/', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/GoldenGateBridge-001.jpg/1200px-GoldenGateBridge-001.jpg' },
      { name: 'Alcatraz Island', desc: 'The infamous former federal penitentiary on an island in San Francisco Bay — now a national park and one of the most visited sites in the US.', url: 'https://www.nps.gov/alca/index.htm', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Alcatraz_Island_aerial_view.jpg/1200px-Alcatraz_Island_aerial_view.jpg' },
      { name: 'The Ferry Building', desc: 'A beloved SF landmark on the Embarcadero — home to a world-famous farmers market, artisan food vendors, and spectacular bay views. Steps from IAUSF.', url: 'https://www.ferrybuildingmarketplace.com/', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Ferry_Building%2C_San_Francisco.jpg/1200px-Ferry_Building%2C_San_Francisco.jpg' },
      { name: 'Coit Tower', desc: 'A 210-foot tower atop Telegraph Hill offering panoramic views of San Francisco Bay, the bridges, and the city skyline.', url: 'https://sfrecpark.org/destination/coit-tower/', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Coit_Tower_2.jpg/800px-Coit_Tower_2.jpg' },
      { name: 'Lombard Street', desc: 'The world-famous crooked street with eight hairpin turns — one of San Francisco\'s most photographed landmarks.', url: 'https://www.sftravel.com/things-to-do/attractions/iconic-sf/lombard-street', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Lombard_Street_2015.jpg/800px-Lombard_Street_2015.jpg' },
      { name: 'Palace of Fine Arts', desc: 'A stunning Roman-style rotunda and colonnade in the Marina District — a favorite spot for photos and peaceful walks.', url: 'https://palaceoffinearts.com/', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Palace_of_Fine_Arts_02.jpg/1200px-Palace_of_Fine_Arts_02.jpg' },
    ]
  },
  {
    title: 'Famous Museums',
    items: [
      { name: 'California Academy of Sciences', desc: 'A world-class natural history museum in Golden Gate Park featuring an aquarium, planetarium, rainforest, and living roof.', url: 'https://www.calacademy.org/', wikiTitle: 'California Academy of Sciences' },
      { name: 'Exploratorium', desc: 'A pioneering interactive science museum on the Embarcadero — just steps from IAUSF — featuring hundreds of hands-on exhibits.', url: 'https://www.exploratorium.edu/', wikiTitle: 'Exploratorium' },
      { name: 'SFMOMA', desc: 'San Francisco Museum of Modern Art — one of the largest modern and contemporary art museums in the US, featuring over 33,000 works.', url: 'https://www.sfmoma.org/', wikiTitle: 'San Francisco Museum of Modern Art' },
      { name: 'de Young Museum', desc: 'A premier fine arts museum in Golden Gate Park featuring American art, international art, and stunning views from its observation tower.', url: 'https://www.famsf.org/visit/de-young', wikiTitle: 'de Young Museum' },
      { name: 'Asian Art Museum', desc: 'One of the largest museums in the Western world dedicated to Asian art — featuring over 18,000 works spanning 6,000 years of history.', url: 'https://www.asianart.org/', wikiTitle: 'Asian Art Museum (San Francisco)' },
      { name: 'Aquarium of the Bay', desc: 'Located at Pier 39 near Fisherman\'s Wharf, featuring local marine life including sharks, rays, and thousands of Bay Area sea creatures.', url: 'https://www.aquariumofthebay.org/', wikiTitle: 'Aquarium of the Bay' },
    ]
  },
  {
    title: 'Parks, Gardens & Beaches',
    items: [
      { name: 'Golden Gate Park', desc: 'A massive 1,017-acre urban park — larger than Central Park — featuring botanical gardens, museums, lakes, and the famous Japanese Tea Garden.', url: 'https://sfrecpark.org/1116/Golden-Gate-Park-Points-of-Interest', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Conservatory_of_Flowers%2C_San_Francisco.jpg/1200px-Conservatory_of_Flowers%2C_San_Francisco.jpg' },
      { name: 'Crissy Field', desc: 'A restored tidal marsh and beach along the bay with unobstructed views of the Golden Gate Bridge — perfect for walks, cycling, and picnics.', url: 'https://www.nps.gov/prsf/learn/historyculture/crissy-field.htm', wikiTitle: 'Crissy Field' },
      { name: 'The Presidio', desc: 'A stunning 1,500-acre national park at the foot of the Golden Gate Bridge featuring forests, beaches, historic buildings, and bay views.', url: 'https://presidio.gov/', wikiTitle: 'Presidio of San Francisco' },
      { name: 'Dolores Park', desc: 'A beloved neighborhood park in the Mission District — a hub for picnics, street food vendors, and panoramic city views on sunny days.', url: 'https://sfrecpark.org/facilities/facility/details/Mission-Dolores-Park-188', wikiTitle: 'Mission Dolores Park' },
      { name: 'Baker Beach', desc: 'A dramatic sandy beach with stunning views of the Golden Gate Bridge — one of San Francisco\'s most scenic and secluded beaches.', url: 'https://www.sftravel.com/article/guide-to-san-franciscos-baker-beach', wikiTitle: 'Baker Beach' },
    ]
  },
  {
    title: 'Free Festivals & Events',
    items: [
      { name: 'San Francisco Pride', desc: 'One of the world\'s largest LGBTQ+ celebrations — held each June with a massive parade, concerts, and events across the city.', url: 'https://sfpride.org/', wikiTitle: 'San Francisco Pride' },
      { name: 'Hardly Strictly Bluegrass Festival', desc: 'A free three-day music festival in Golden Gate Park featuring world-class bluegrass, folk, and country artists. Completely free to attend.', url: 'https://www.hardlystrictlybluegrass.com/', wikiTitle: 'Hardly Strictly Bluegrass' },
      { name: 'Chinese New Year Parade', desc: 'The largest Chinese New Year parade outside of Asia — a spectacular celebration through the streets of Chinatown and downtown San Francisco.', url: 'https://chineseparade.com/', wikiTitle: 'Chinatown, San Francisco' },
      { name: 'Stern Grove Festival', desc: 'Free outdoor summer concerts in a beautiful redwood grove featuring symphony, opera, jazz, and world music. Running since 1938.', url: 'https://www.sterngrove.org/', wikiTitle: 'Stern Grove Festival' },
      { name: 'Fillmore Jazz Festival', desc: 'One of the largest free jazz festivals in the US — held on Fillmore Street each summer with live music, food, and art.', url: 'https://www.fillmorejazzfest.com/', wikiTitle: 'Fillmore Street' },
    ]
  },
  {
    title: 'Tech & Innovation',
    items: [
      { name: 'Googleplex', desc: 'Tour the famous Google headquarters in Mountain View — colorful outdoor spaces, sculptures, and a glimpse into Silicon Valley tech culture.', url: 'https://visit.withgoogle.com/', wikiTitle: 'Googleplex' },
      { name: 'Apple Park Visitor Center', desc: 'Visit the iconic Apple headquarters in Cupertino featuring exhibits, AR experiences, and the famous ring-shaped campus.', url: 'https://www.apple.com/retail/appleparkvisitorcenter/', wikiTitle: 'Apple Park' },
      { name: 'Salesforce Tower', desc: 'The tallest building in San Francisco at 1,070 feet — home to one of the world\'s most valuable tech companies, headquartered right in the Financial District.', url: 'https://www.salesforce.com/', wikiTitle: 'Salesforce Tower' },
      { name: 'OpenAI', desc: 'The world-leading artificial intelligence company is headquartered in San Francisco\'s Mission District — one of the most transformative tech companies of the modern era.', url: 'https://openai.com/about/' },
      { name: 'Stripe HQ', desc: 'Global fintech leader Stripe is headquartered in San Francisco — one of the world\'s most valuable private companies, redefining how money moves on the internet.', url: 'https://stripe.com/' },
    ]
  },
  {
    title: 'Sports & Entertainment',
    items: [
      { name: 'San Francisco Giants — Oracle Park', desc: 'One of MLB\'s most beautiful ballparks with stunning views of San Francisco Bay. Oracle Park is walking distance from IAUSF — catch a Giants game!', url: 'https://www.mlb.com/giants/ballpark', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Oracle_Park_2019.jpg/1200px-Oracle_Park_2019.jpg' },
      { name: 'Golden State Warriors — Chase Center', desc: 'Home of the NBA\'s Golden State Warriors — one of the most successful franchises in basketball history. Chase Center is a world-class entertainment venue.', url: 'https://www.chasecenter.com/', wikiTitle: 'Chase Center' },
      { name: 'San Francisco 49ers', desc: 'One of the NFL\'s most storied franchises — play at Levi\'s Stadium in Santa Clara, just 45 minutes from IAUSF.', url: 'https://www.49ers.com/', wikiTitle: "Levi's Stadium" },
      { name: 'San Francisco Symphony', desc: 'One of America\'s finest orchestras, performing at Davies Symphony Hall — a world-class cultural institution in the heart of San Francisco.', url: 'https://www.sfsymphony.org/', wikiTitle: 'Davies Symphony Hall' },
      { name: 'Outside Lands Music Festival', desc: 'One of the biggest music festivals in the US — held each August in Golden Gate Park featuring top artists across multiple stages.', url: 'https://www.sfoutsidelands.com/', wikiTitle: 'Outside Lands Music and Arts Festival' },
    ]
  },
  {
    title: 'Visit Northern California',
    items: [
      { name: 'Sausalito', desc: 'A charming waterfront town just across the Golden Gate Bridge — picturesque marinas, art galleries, and stunning views of San Francisco.', url: 'https://visitsausalito.org/', wikiTitle: 'Sausalito, California' },
      { name: 'Muir Woods', desc: 'A breathtaking ancient redwood forest just 30 minutes from San Francisco — towering trees up to 1,000 years old and 258 feet tall.', url: 'https://www.nps.gov/muwo/index.htm', wikiTitle: 'Muir Woods National Monument' },
      { name: 'Napa Valley', desc: 'The world-famous wine country just 90 minutes north — featuring world-class wineries, farm-to-table dining, and stunning vineyard scenery.', url: 'https://www.visitnapavalley.com/', wikiTitle: 'Napa Valley (California)' },
      { name: 'Yosemite National Park', desc: 'America\'s most iconic national park — 3 hours from San Francisco. Hike to Yosemite Falls, Half Dome, and the stunning Yosemite Valley.', url: 'https://www.nps.gov/yose/index.htm', wikiTitle: 'Yosemite National Park' },
      { name: 'Lake Tahoe', desc: 'A stunning alpine lake on the California-Nevada border — 3.5 hours from SF. Year-round skiing, hiking, and water sports.', url: 'https://www.visitinglaketahoe.com/', wikiTitle: 'Lake Tahoe' },
      { name: 'Monterey & Carmel', desc: 'World-famous Monterey Bay Aquarium, the stunning 17-Mile Drive, and the charming village of Carmel-by-the-Sea — 2 hours south of SF.', url: 'https://www.seemonterey.com/', wikiTitle: 'Monterey, California' },
    ]
  },
]

const transit = [
  { name: 'Clipper Card', desc: 'One card for all Bay Area transit — BART, Muni, Caltrain, Golden Gate Ferry, and more.', url: 'https://www.clippercard.com/' },
  { name: 'BART', desc: 'Bay Area Rapid Transit — connects SF to the East Bay, Oakland, Berkeley, and San Jose. Embarcadero and Montgomery stations are steps from IAUSF.', url: 'https://www.bart.gov/' },
  { name: 'Muni (SFMTA)', desc: 'San Francisco\'s bus, light rail, and cable car network — comprehensive coverage across the entire city.', url: 'https://www.sfmta.com/' },
  { name: 'Cable Cars', desc: 'San Francisco\'s iconic cable cars — a historic and fun way to travel between neighborhoods. A must-experience for every student.', url: 'https://www.sfmta.com/getting-around/cable-cars' },
  { name: 'Golden Gate Ferry', desc: 'Ferry service between San Francisco and Marin County — scenic bay crossings from the Ferry Building next to IAUSF.', url: 'https://www.goldengateferry.org/' },
  { name: 'Caltrain', desc: 'Commuter rail from San Francisco to Silicon Valley and the Peninsula — connects to San Jose, Mountain View, and Palo Alto.', url: 'https://www.caltrain.com/' },
  { name: 'SFO International Airport', desc: 'San Francisco International Airport — served by BART for easy access from campus.', url: 'https://www.flysfo.com/' },
]

export default function ExplorePageSF() {
  return (
    <PageShell
      eyebrow="Campus Life"
      title="Explore San Francisco"
      subtitle="Study at IAU San Francisco and discover one of the world's most vibrant, beautiful, and innovative cities."
    >
      <section className="section section--white">
        <div className="inner">
          <div className="explore-intro">
            <p>IAU San Francisco is located at One Embarcadero Center in the heart of the Financial District — steps from the bay, world-class museums, legendary restaurants, and some of the most iconic landmarks on Earth. As an IAUSF student, San Francisco is your campus.</p>
          </div>

          {sections.map(sec => (
            <div key={sec.title} className="explore-section">
              <div className="explore-section-header">
                <h2>{sec.title}</h2>
              </div>
              <div className="explore-grid">
                {sec.items.map(item => <ExploreCard key={item.name} item={item} />)}
              </div>
            </div>
          ))}

          <div className="explore-section">
            <div className="explore-section-header">
              <h2>Getting Around San Francisco</h2>
            </div>
            <p style={{marginBottom:24,color:'var(--gray-mid)',fontSize:15}}>San Francisco and the Bay Area have excellent public transportation. IAUSF is located at One Embarcadero Center — directly served by BART, Muni, and the Golden Gate Ferry.</p>
            <div className="transit-grid">
              {transit.map(t => (
                <a key={t.name} href={t.url} target="_blank" rel="noreferrer" className="transit-card">
                  <strong>{t.name}</strong>
                  <p>{t.desc}</p>
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>
    </PageShell>
  )
}
