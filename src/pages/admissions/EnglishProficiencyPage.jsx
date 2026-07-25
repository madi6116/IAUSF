import PageShell from '../../components/PageShell.jsx'

export default function EnglishProficiencyPage() {
  return (
    <PageShell
      eyebrow="Admissions"
      title="English Proficiency Policy"
      subtitle="IAU requires all applicants whose native language is not English to demonstrate English proficiency prior to enrollment."
    >
      <section className="section section--white">
        <div className="inner" style={{maxWidth:900}}>

          <p style={{fontSize:15,color:'var(--gray-dk)',lineHeight:1.8,marginBottom:32}}>
            Proficiency in reading, writing, speaking, and understanding English is essential to the student's success at IAU. Since classes are taught in English, the student must demonstrate the ability to read, write and speak English. If English is not the applicant's native language, they will be required to provide proof of English proficiency.
          </p>

          <h2 style={{fontSize:20,fontWeight:800,color:'var(--blue-dark)',marginBottom:20}}>Standardized English Exam / Scores Chart</h2>
          <div style={{overflowX:'auto',borderRadius:16,border:'1px solid rgba(26,100,183,.1)',boxShadow:'var(--sh)',marginBottom:12}}>
            <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,whiteSpace:'nowrap'}}>
              <thead>
                <tr style={{background:'var(--blue-dark)',color:'#fff'}}>
                  {['Program','TOEFL iBT','TOEFL (PBT)','TOEIC','GRE','IELTS','iTEP','PTE Academic','Duolingo','Language Cert','ESL Level'].map(h => (
                    <th key={h} style={{padding:'12px 14px',textAlign:'left',fontSize:11,textTransform:'uppercase',letterSpacing:'.05em'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Pathway','32+','400+','345+','N/A','4.5+','2.5+','30-35','70+','50-59','Level 6'],
                  ['Certificate, Associate, Bachelor','61+','500+','670+','400/140','5.5+','3.5+','50-53','90+','60-64','Level 6'],
                  ['Master','71+','530+','720+','400/140','6.0+','3.7+','54-58','95+','65-69','Level 6'],
                  ['Doctor','80+','550+','720+','400/140','6.0+','3.9+','58-61','105+','65-69','Level 6'],
                  ['Institutional Code','1731','I-4322','N/A','N/A','N/A','N/A','N/A','N/A','N/A','N/A'],
                ].map((row,i) => (
                  <tr key={i} style={{background:i%2===0?'#fff':'var(--bg-light)',borderBottom:'1px solid rgba(26,100,183,.06)'}}>
                    <td style={{padding:'12px 14px',fontWeight:700,color:'var(--blue-dark)'}}>{row[0]}</td>
                    {row.slice(1).map((cell,j) => <td key={j} style={{padding:'12px 14px',textAlign:'center',color:'var(--gray-dk)'}}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{fontSize:12,color:'var(--gray-mid)',marginBottom:40}}>TOEFL Institutional Code: 1731 | TOEFL PBT Code: I-4322</p>

          <h2 style={{fontSize:20,fontWeight:800,color:'var(--blue-dark)',marginBottom:16}}>Alternative Evidence of English Proficiency</h2>
          <p style={{fontSize:14,color:'var(--gray-dk)',marginBottom:20,lineHeight:1.75}}>If a student has NOT taken an English Proficiency Examination, evidence may also be shown through one of the following:</p>
          <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:40}}>
            {[
              { title:'1. High School Diploma', desc:'For undergraduate applicants only, provide evidence of a high school or secondary diploma where the medium of instruction is English.' },
              { title:'2. Credit Hours in English', desc:'Undergrad: at least 12 semester / 18 quarter hours / 180 contact hours. Graduate: at least 9 semester / 13.5 quarter hours / 135 contact hours. Must be from an accredited institution where English was the language of instruction, average grade "C" or higher. Units from English language training institutions do not count.' },
              { title:'3. Alternative Standardized Exams', desc:'SAT Evidence-Based Reading and Writing score of 570+ or ACT English score of 20+. Other exams (NCLEX, CPA, MCAT) reviewed case-by-case.' },
            ].map(item => (
              <div key={item.title} style={{background:'var(--bg-light)',borderRadius:12,padding:'18px 22px',border:'1.5px solid rgba(26,100,183,.08)'}}>
                <strong style={{fontSize:14,color:'var(--blue-dark)',display:'block',marginBottom:8}}>{item.title}</strong>
                <p style={{fontSize:13,color:'var(--gray-dk)',lineHeight:1.75,margin:0}}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div style={{background:'var(--blue-pale)',borderRadius:12,padding:'20px 24px'}}>
            <p style={{fontSize:14,color:'var(--blue-dark)',margin:0}}>
              Questions? Contact admissions at <a href="mailto:info@sf.iaula.edu" style={{color:'var(--blue)',fontWeight:700}}>info@sf.iaula.edu</a>. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)',fontWeight:700}}>View full requirements on iaula.edu →</a>
            </p>
          </div>

        </div>
      </section>
    </PageShell>
  )
}
