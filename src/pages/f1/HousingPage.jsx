import PageShell from '../../components/PageShell.jsx'
import '../f1/HousingPage.css'

const housingOptions = [
  {
    name: 'Found Study',
    type: 'Student Residence',
    price: '$1,100 – $2,000 / month',
    walk: '23 min walk / 16 min transit',
    features: ['Student discount available', 'Single and shared rooms', 'Free breakfast and dinner', 'Internet access', 'No minimum stay'],
    url: 'https://www.foundstudy.com/eli',
    note: 'Mention ELI / IAUSF for student discount',
  },
  {
    name: 'Monroe Residence Club',
    type: 'Student Residence',
    price: '$1,200 – $2,200 / month',
    walk: '25 min walk / 18 min transit',
    features: ['Student discount available', 'Single and shared rooms', 'Free breakfast and dinner', 'Internet access', 'No minimum stay'],
    url: 'http://www.monroeresidenceclub.com/',
    note: 'Mention ELI / IAUSF for student discount',
  },
  {
    name: 'Columbus Residence',
    type: 'Student Residence',
    price: '$1,300 / month',
    walk: '10 min walk',
    features: ['Student discount available', 'Single and shared rooms', 'Internet access', 'Nearby market & shopping', 'No minimum stay'],
    url: 'https://www.structureproperties.com/columbusresidences',
    note: 'Mention ELI / IAUSF for student discount',
  },
  {
    name: 'Amsterdam Hostel',
    type: 'Hostel',
    price: '$23 – $250 / night',
    walk: '20 min walk / 18 min transit',
    features: ['Student discount available', 'Single and shared rooms', 'Internet access', 'No minimum stay'],
    url: 'https://www.hostelsf.com/',
    note: 'Mention ELI / IAUSF for student discount',
  },
  {
    name: 'Mithila Hotel',
    type: 'Hotel',
    price: '$65 – $250 / night',
    walk: '23 min walk / 20 min transit',
    features: ['Student discount available', 'Single and shared rooms', 'Internet access'],
    url: 'https://www.mithilahotel.com/',
    note: 'Mention ELI / IAUSF for student discount',
  },
  {
    name: 'Algoroomics Homestay',
    type: 'Homestay',
    price: '$44 – $59 / night',
    walk: 'Multiple locations',
    features: ['Student discount available', 'Homestay experience', 'Internet access', 'No minimum stay'],
    url: 'https://www.algoroomics.com/',
    note: 'Mention ELI / IAUSF for student discount',
  },
  {
    name: 'ITH Pacific Tradewinds Hostel',
    type: 'Hostel',
    price: '$51 – $145 / night',
    walk: '7 min walk',
    features: ['Student discount available', 'Closest to IAUSF campus', 'Internet access', 'No minimum stay'],
    url: 'https://ithhostels.com/location/san-francisco-hostel/',
    note: 'Mention ELI / IAUSF for student discount',
  },
]

export default function HousingPageSF() {
  return (
    <PageShell
      eyebrow="American Life"
      title="Student Housing"
      subtitle="IAU San Francisco has partnered with ELI to provide students with access to exclusive housing discounts near our One Embarcadero Center campus."
    >
      <section className="section section--white">
        <div className="inner" style={{maxWidth:960}}>

          <div style={{background:'var(--blue-pale)',border:'1.5px solid rgba(26,100,183,.2)',borderRadius:2,padding:'24px 28px',marginBottom:40}}>
            <div style={{display:'flex',alignItems:'flex-start',gap:16,flexWrap:'wrap'}}>
              <div style={{flex:1}}>
                <strong style={{fontSize:16,color:'var(--blue-dark)',display:'block',marginBottom:8}}>Housing in Partnership with ELI English Language Institute</strong>
                <p style={{fontSize:14,color:'var(--gray-dk)',lineHeight:1.75,margin:0}}>IAU San Francisco is co-located with <strong>ELI (English Language Institute)</strong> at One Embarcadero Center, Lobby Level, San Francisco, CA 94111. Through this partnership, IAUSF students have access to ELI's network of verified housing providers — all offering <strong>special discounts to ELI/IAUSF students</strong>. When booking, be sure to mention <strong>ELI | English Language Institute</strong> or <strong>IAU San Francisco</strong> to receive your discount.</p>
              </div>
              <a href="https://www.eli.edu/eli-san-francisco-housing" target="_blank" rel="noreferrer" className="btn btn-primary" style={{flexShrink:0}}>View ELI Housing Page</a>
            </div>
          </div>

          <div className="housing-types" style={{gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))'}}>
            {housingOptions.map(h => (
              <div key={h.name} className="housing-type-card">
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:8,flexWrap:'wrap',marginBottom:8}}>
                  <h3 style={{margin:0}}>{h.name}</h3>
                  <span style={{fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'.08em',background:'var(--blue-pale)',color:'var(--blue)',padding:'3px 10px',borderRadius:2,whiteSpace:'nowrap'}}>{h.type}</span>
                </div>
                <div style={{fontSize:15,fontWeight:800,color:'var(--blue-dark)',marginBottom:4}}>{h.price}</div>
                <div style={{fontSize:12,color:'var(--gray-mid)',marginBottom:12}}>{h.walk} from IAUSF</div>
                <ul style={{listStyle:'none',padding:0,margin:'0 0 12px',display:'flex',flexDirection:'column',gap:4}}>
                  {h.features.map(f => (
                    <li key={f} style={{fontSize:12,color:'var(--gray-dk)',display:'flex',alignItems:'center',gap:6}}>
                      <span style={{color:'var(--blue)',fontWeight:700,fontSize:14}}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                {h.note && <p style={{fontSize:11,color:'var(--orange-dk)',fontWeight:700,margin:'0 0 12px',fontStyle:'italic'}}>{h.note}</p>}
                <a href={h.url} target="_blank" rel="noreferrer" className="housing-link" style={{display:'inline-block'}}>Visit Website →</a>
              </div>
            ))}
          </div>

          <div className="housing-types" style={{gridTemplateColumns:'1fr 1fr',marginTop:8}}>
            <div className="housing-type-card">
              <h3>Residence Hotels</h3>
              <p>Similar to living in your own apartment but without the obligation of a long-term lease. Arrangements can be made weekly or monthly. Typically include kitchen access, laundry, Wi-Fi, and some include free breakfast.</p>
            </div>
            <div className="housing-type-card">
              <h3>Homestay</h3>
              <p>A great way to practice English outside the classroom. San Francisco families and individuals enjoy hosting international students. Contact ELI or IAUSF admissions about current Homestay providers.</p>
              <a href="mailto:info@sf.iaula.edu" className="housing-link" style={{display:'inline-block',marginTop:8}}>Contact IAUSF Admissions</a>
            </div>
          </div>

          <div className="housing-tips" style={{marginTop:40}}>
            <h2>Housing Tips for New Students</h2>
            <ol>
              <li><strong>Book early</strong> — San Francisco is one of the most competitive housing markets in the US. Begin your search at least 4–6 weeks before your program start date.</li>
              <li><strong>Mention ELI/IAUSF</strong> — Always mention ELI | English Language Institute or IAU San Francisco when booking to receive your student discount.</li>
              <li><strong>Budget wisely</strong> — Expect to pay $1,100–$2,200/month for student residences, or $23–$250/night for hostels and hotels.</li>
              <li><strong>Use transit</strong> — IAUSF is at One Embarcadero Center, steps from BART, Muni, and the Ferry Building. Most housing options are easily accessible by public transit.</li>
              <li><strong>Connect with classmates</strong> — Many IAUSF students look for roommates. Contact admissions to connect with other students.</li>
            </ol>
          </div>

          <div style={{background:'var(--blue-pale)',borderRadius:2,padding:'20px 24px',marginTop:32}}>
            <p style={{fontSize:14,color:'var(--blue-dark)',margin:0}}>
              <strong>Need assistance?</strong> Contact IAUSF admissions at <a href="mailto:info@sf.iaula.edu" style={{color:'var(--blue)',fontWeight:700}}>info@sf.iaula.edu</a> or call <a href="tel:+15109362880" style={{color:'var(--blue)',fontWeight:700}}>+1 (510) 936-2880</a>. You can also visit the <a href="https://www.eli.edu/eli-san-francisco-housing" target="_blank" rel="noreferrer" style={{color:'var(--blue)',fontWeight:700}}>ELI housing page</a> for additional resources.
            </p>
          </div>

        </div>
      </section>
    </PageShell>
  )
}
