import { useState } from 'react'
import InnerPage, { ISection, ISectionHead } from '../InnerPage.jsx'
import '../InnerPage.css'
import { Link } from 'react-router-dom'

const otherGrad = [
  { label:'MBA',       to:'/programs/mba' },
  { label:'MBA – Business Analytics', to:'/programs/mba-ban' },
  { label:'MBA – Management Information Systems', to:'/programs/mba-mis' },
  { label:'Doctor of Business Administration (DBA)', to:'/programs/dba' },
  { label:'Doctor of Management (DM)', to:'/programs/dm' },
]
const nonDegreeLinks = [
  { label:'English as a Second Language (ESL)', to:'/programs/esl' },
  { label:'Certificate of Cybersecurity Accelerator (CCA)', to:'/programs/cca' },
  { label:'Certificate of Full Stack Network Engineer (CFSNE)', to:'/programs/cfsne' },
  { label:'Certificate of Business (CBus)', to:'/programs/cbus' },
  { label:'Pathway Programs', to:'/programs/pathway' },
  { label:'Post-Doctoral Fellowship Certificate (PDFC)', to:'/programs/pdfc' },
]
const undergradLinks = [
  { label:'Associate of Science in Business Administration (ABA)', to:'/programs/aba' },
  { label:'Bachelor of Business Administration (BBA)', to:'/programs/bba' },
  { label:'Bachelor of Information Technology (BIT)', to:'/programs/bit' },
]

// ── Reusable English Proficiency Table ────────────────────────────────────────
function EngProfTable({ level }) {
  const rows = {
    pathway:   ['32+','400+','345+','N/A','4.5+','2.5+','30-35','70+','50-59','Level 6'],
    undergrad: ['61+','500+','670+','400/140','5.5+','3.5+','50-53','90+','60-64','Level 6'],
    master:    ['71+','530+','720+','400/140','6.0+','3.7+','54-58','95+','65-69','Level 6'],
    doctor:    ['80+','550+','720+','400/140','6.0+','3.9+','58-61','105+','65-69','Level 6'],
  }
  const labels = ['TOEFL iBT','TOEFL PBT','TOEIC','GRE','IELTS','iTEP','PTE','Duolingo','Lang Cert','ESL']
  const data = rows[level]
  return (
    <div style={{overflowX:'auto',marginTop:16,marginBottom:8,borderRadius:12,border:'1px solid rgba(26,100,183,.1)'}}>
      <table style={{width:'100%',borderCollapse:'collapse',fontSize:12,whiteSpace:'nowrap'}}>
        <thead>
          <tr style={{background:'var(--blue-dark)',color:'#fff'}}>
            {labels.map(h => <th key={h} style={{padding:'8px 12px',fontWeight:700,fontSize:10,textTransform:'uppercase',letterSpacing:'.05em'}}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          <tr style={{background:'#fff'}}>
            {data.map((cell,i) => <td key={i} style={{padding:'9px 12px',textAlign:'center',color:'var(--gray-dk)',borderBottom:'1px solid rgba(26,100,183,.06)'}}>{cell}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

// ── ESL/Pathway Notice ────────────────────────────────────────────────────────
function ESLNotice() {
  return (
    <div style={{background:'var(--blue-pale)',border:'1.5px solid rgba(26,100,183,.15)',borderRadius:12,padding:'14px 18px',marginTop:16,marginBottom:8}}>
      <strong style={{fontSize:13,color:'var(--blue-dark)',display:'block',marginBottom:6}}>
        ESL / Pathway Option — Available after July 2025
      </strong>
      <p style={{fontSize:12,color:'var(--gray-dk)',lineHeight:1.7,margin:0}}>
        IAU San Francisco offers ESL (Levels 1–6, no minimum English requirement) and Pathway (Levels 4–6, minimum TOEFL iBT 32+) programs in partnership with <a href="https://www.eli.edu" target="_blank" rel="noreferrer" style={{color:'var(--blue)',fontWeight:700}}>ELI English Language Institute</a> at One Embarcadero Center. Both options issue an ESL Form I-20. The Pathway program may result in a higher visa approval rate. <em>IAU San Jose ESL/Pathway is not currently available pending SEVIS approval.</em>
      </p>
    </div>
  )
}

function ProgLayout({ sidebar, children }) {
  return (
    <div className="ip-prog-layout">
      <div>{children}</div>
      <aside className="ip-prog-sidebar">{sidebar}</aside>
    </div>
  )
}

function Sidebar({ related }) {
  return (
    <>
      <div className="ip-sidebar-card">
        <h3>Apply Now</h3>
        <p>Ready to start your journey at IAU San Francisco?</p>
        <Link to="/admissions/apply" className="btn btn-orange" style={{display:'block',textAlign:'center',marginTop:14}}>Apply Now!</Link>
      </div>
      {related && (
        <div className="ip-sidebar-card">
          <h3>Related Programs</h3>
          <div className="ip-sidebar-links">
            {related.map(p => <Link key={p.to} to={p.to} className="ip-sidebar-link">{p.label}</Link>)}
          </div>
        </div>
      )}
      <div className="ip-sidebar-card">
        <h3>Contact Admissions</h3>
        <p>Questions about this program?</p>
        <div style={{marginTop:12,display:'flex',flexDirection:'column',gap:8}}>
          <a href="tel:+14150000000" style={{fontSize:14,fontWeight:600,color:'var(--blue-dark)'}}>
            (415) 000-0000
          </a>
          <Link to="/admissions/apply" className="btn btn-primary btn-sm" style={{textAlign:'center'}}>Admissions Info</Link>
        </div>
      </div>
    </>
  )
}

// ── Graduate Programs ─────────────────────────────────────────────────────────

export function MBA() {
  return (
    <InnerPage eyebrow="Graduate Program" title="Master of Business Administration (MBA)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={otherGrad}/>}>
          <div className="ip-meta-bar">
            <div className="ip-meta-item"><span className="ip-meta-label">CIP Code</span><a href="https://nces.ed.gov/ipeds/cipcode/cipdetail.aspx?y=55&cipid=88877" target="_blank" rel="noreferrer" className="ip-meta-val">52.0201</a></div>
            <div className="ip-meta-item"><span className="ip-meta-label">Related Jobs</span><a href="https://www.onetonline.org/crosswalk/CIP?s=52.0201&g=Go" target="_blank" rel="noreferrer" className="ip-meta-val">O*NET</a></div>
            <div className="ip-meta-item"><span className="ip-meta-label">Job Outlook</span><a href="https://www.bls.gov/ooh/field-of-degree/business/business-field-of-degree.htm" target="_blank" rel="noreferrer" className="ip-meta-val">BLS.gov</a></div>
            <Link to="/admissions/apply" className="btn btn-orange btn-sm" style={{marginLeft:'auto'}}>Admissions Requirements</Link>
          </div>
          <div className="ip-prose">
            <p>The Master of Business Administration (MBA) aims to provide the student an opportunity to further enhance their business acumen by tying academic concepts to practical applications relevant to current real-world business challenges. The combination of analytical, quantitative, and strategic skills gained through the program provide a foundation from which multiple professional opportunities can be pursued. The program is designed to serve the needs of both fully employed and full-time students.</p>
            <h2>Program Learning Objectives (PLO)</h2>
            <ol>
              <li>Demonstrate sophisticated written communication. (SLO1)</li>
              <li>Deliver professional oral presentations. (SLO2)</li>
              <li>Apply advanced critical thinking to solve complex business problems. (SLO3)</li>
              <li>Evaluate ethical dilemmas and recommend solutions based on Christian ethical principles. (SLO4)</li>
              <li>Critically evaluate and synthesize diverse business information for strategic decisions. (SLO5)</li>
            </ol>
            <h2>Mode of Instruction</h2>
            <p>Instruction can be completed through classroom-hybrid and/or online instructional methodologies.</p>
            <h2>Completion Time</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Full Time Standard (Yrs)</th><th>Part Time Standard (Yrs)</th><th>Full Time 150% (Yrs)</th><th>Part Time 150% (Yrs)</th></tr></thead>
                <tbody><tr><td className="td-name">MBA</td><td>2</td><td>2</td><td>3</td><td>3</td></tr></tbody>
              </table>
            </div>
            <h2>Graduation Requirements</h2>
            <ol>
              <li>Complete 36 semester units of the prescribed curriculum.</li>
              <li>Complete a minimum of TWO internships.</li>
              <li>Complete all required coursework with a cumulative G.P.A. of 3.0 on a 4.0 scale.</li>
              <li>Apply for graduation and meet all academic and financial requirements.</li>
              <li>F-1 students must maintain lawful status.</li>
            </ol>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="master" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Full Load</th><th>Semester</th><th>Acad. Year</th><th>Program Tuition</th><th>App*</th><th>STRF*</th><th>Activities**</th><th>Grad Petition</th><th>Total Fees</th></tr></thead>
                <tbody>
                  <tr><td className="td-name">Master Degree</td><td>36</td><td>$430</td><td>9</td><td>$3,870</td><td>$7,740</td><td>$15,480</td><td>$125</td><td>$0</td><td>$50</td><td>$50</td><td className="td-total">$15,705</td></tr>
                </tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable. ** Only applicable to campus students.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/mba/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function MBABan() {
  return (
    <InnerPage eyebrow="Graduate Program" title="MBA in Business Analytics (MBA-BAn)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={otherGrad}/>}>
          <div className="ip-meta-bar">
            <div className="ip-meta-item"><span className="ip-meta-label">CIP Code</span><span className="ip-meta-val">52.0201</span></div>
            <div className="ip-meta-item"><span className="ip-meta-label">STEM Eligible</span><span className="ip-meta-val">Yes</span></div>
            <Link to="/admissions/apply" className="btn btn-orange btn-sm" style={{marginLeft:'auto'}}>Admissions Requirements</Link>
          </div>
          <div className="ip-prose">
            <p>The MBA in Business Analytics (MBA-BAn) combines the core competencies of a traditional MBA with a specialization in data-driven decision making. Students learn to leverage analytics tools and methodologies to solve complex business problems, making graduates highly competitive in data-intensive industries across the Financial District and beyond.</p>
            <p>This program qualifies for the <strong>STEM OPT Extension</strong>, giving F-1 graduates up to 36 months of work authorization in the United States.</p>
            <h2>Program Learning Objectives (PLO)</h2>
            <ol>
              <li>Demonstrate sophisticated written communication in business analytics contexts. (SLO1)</li>
              <li>Deliver professional oral presentations supported by data visualization. (SLO2)</li>
              <li>Apply advanced critical thinking and quantitative analysis to solve complex business problems. (SLO3)</li>
              <li>Evaluate ethical dilemmas and recommend solutions based on Christian ethical principles. (SLO4)</li>
              <li>Critically evaluate and synthesize diverse business and data information for strategic decisions. (SLO5)</li>
              <li>Apply statistical tools and data analytics techniques to support organizational decision-making. (SLO6)</li>
            </ol>
            <h2>Mode of Instruction</h2>
            <p>Instruction can be completed through classroom-hybrid and/or online instructional methodologies.</p>
            <h2>Completion Time</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Full Time Standard (Yrs)</th><th>Part Time Standard (Yrs)</th><th>Full Time 150% (Yrs)</th><th>Part Time 150% (Yrs)</th></tr></thead>
                <tbody><tr><td className="td-name">MBA-BAn</td><td>2</td><td>2</td><td>3</td><td>3</td></tr></tbody>
              </table>
            </div>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="master" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Acad. Year</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">MBA-BAn</td><td>36</td><td>$430</td><td>$3,870</td><td>$7,740</td><td>$15,480</td><td>$125</td><td className="td-total">$15,705</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/mba-ban/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function MBAMis() {
  return (
    <InnerPage eyebrow="Graduate Program" title="MBA in Management Information Systems (MBA-MIS)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={otherGrad}/>}>
          <div className="ip-meta-bar">
            <div className="ip-meta-item"><span className="ip-meta-label">CIP Code</span><span className="ip-meta-val">52.1201</span></div>
            <div className="ip-meta-item"><span className="ip-meta-label">STEM Eligible</span><span className="ip-meta-val">Yes</span></div>
            <Link to="/admissions/apply" className="btn btn-orange btn-sm" style={{marginLeft:'auto'}}>Admissions Requirements</Link>
          </div>
          <div className="ip-prose">
            <p>The MBA in Management Information Systems (MBA-MIS) combines core MBA business fundamentals with a specialization in the strategic use of information technology. Students develop the skills to manage information systems, lead digital transformation initiatives, and align technology strategy with organizational goals.</p>
            <p>This program qualifies for the <strong>STEM OPT Extension</strong>, giving F-1 graduates up to 36 months of work authorization in the United States.</p>
            <h2>Program Learning Objectives (PLO)</h2>
            <ol>
              <li>Demonstrate sophisticated written communication in management information systems contexts. (SLO1)</li>
              <li>Deliver professional oral presentations supported by technology tools. (SLO2)</li>
              <li>Apply advanced critical thinking to solve complex technology-related business problems. (SLO3)</li>
              <li>Evaluate ethical dilemmas in IT governance and recommend solutions. (SLO4)</li>
              <li>Synthesize information systems data and business information for strategic decisions. (SLO5)</li>
              <li>Design and manage organizational information systems aligned with business strategy. (SLO6)</li>
            </ol>
            <h2>Mode of Instruction</h2>
            <p>Instruction can be completed through classroom-hybrid and/or online instructional methodologies.</p>
            <h2>Completion Time</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Full Time Standard (Yrs)</th><th>Part Time Standard (Yrs)</th><th>Full Time 150% (Yrs)</th><th>Part Time 150% (Yrs)</th></tr></thead>
                <tbody><tr><td className="td-name">MBA-MIS</td><td>2</td><td>2</td><td>3</td><td>3</td></tr></tbody>
              </table>
            </div>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="master" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Acad. Year</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">MBA-MIS</td><td>36</td><td>$430</td><td>$3,870</td><td>$7,740</td><td>$15,480</td><td>$125</td><td className="td-total">$15,705</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/mba-mis/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function DBA() {
  return (
    <InnerPage eyebrow="Graduate Program" title="Doctor of Business Administration (DBA)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={otherGrad}/>}>
          <div className="ip-prose">
            <p>The Doctor of Business Administration (DBA) is a professional doctorate designed for experienced business leaders seeking to advance their expertise and make significant contributions to the practice of management. The DBA bridges theory and practice, preparing graduates for leadership roles in industry, consulting, and applied research.</p>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="doctor" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">DBA</td><td>60</td><td>$500</td><td>$4,500</td><td>$30,000</td><td>$125</td><td className="td-total">$30,125</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/dba/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function DM() {
  return (
    <InnerPage eyebrow="Graduate Program" title="Doctor of Management (DM)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={otherGrad}/>}>
          <div className="ip-prose">
            <p>The Doctor of Management (DM) is a research-focused doctoral program that equips students with advanced management theory, research methodology, and applied leadership capabilities. Graduates are prepared to contribute to management scholarship and lead complex organizations in a rapidly changing global environment.</p>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="doctor" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">DM</td><td>42</td><td>$550</td><td>$4,950</td><td>$23,100</td><td>$125</td><td className="td-total">$23,225</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/dm/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function ABA() {
  return (
    <InnerPage eyebrow="Undergraduate Program" title="Associate of Science in Business Administration (ABA)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={undergradLinks}/>}>
          <div className="ip-prose">
            <p>The Associate of Science in Business Administration (ABA) provides students with foundational knowledge in core business disciplines including management, marketing, accounting, and economics. Graduates are prepared to enter the workforce or continue their education at the bachelor's level.</p>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="undergrad" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">ABA</td><td>60</td><td>$350</td><td>$3,150</td><td>$21,000</td><td>$125</td><td className="td-total">$21,125</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/aba/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function BBA() {
  return (
    <InnerPage eyebrow="Undergraduate Program" title="Bachelor of Business Administration (BBA)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={undergradLinks}/>}>
          <div className="ip-prose">
            <p>The Bachelor of Business Administration (BBA) offers a comprehensive business education preparing students for professional careers across industries. Students develop expertise in management, finance, marketing, operations, and business strategy.</p>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="undergrad" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">BBA</td><td>120</td><td>$350</td><td>$3,150</td><td>$42,000</td><td>$125</td><td className="td-total">$42,125</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/bba/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function BIT() {
  return (
    <InnerPage eyebrow="Undergraduate Program" title="Bachelor of Information Technology (BIT)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={undergradLinks}/>}>
          <div className="ip-prose">
            <p>The Bachelor of Information Technology (BIT) prepares students to design, implement, and manage information systems and technology solutions for businesses and organizations. This program is STEM-eligible, qualifying graduates for the STEM OPT extension.</p>
            <h2>English Proficiency Requirements</h2>
            <EngProfTable level="undergrad" />
            <ESLNotice />
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322. <a href="https://iaula.edu/admreq/" target="_blank" rel="noreferrer" style={{color:'var(--blue)'}}>Full requirements on iaula.edu →</a></p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">BIT</td><td>120</td><td>$350</td><td>$3,150</td><td>$42,000</td><td>$125</td><td className="td-total">$42,125</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/bit/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

// ── Non-Degree Programs ───────────────────────────────────────────────────────

export function ESL() {
  return (
    <InnerPage eyebrow="Non-Degree Program" title="English as a Second Language (ESL)">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={nonDegreeLinks}/>}>
          <div className="ip-prose">
            <div style={{background:'var(--blue-pale)',border:'1.5px solid rgba(26,100,183,.2)',borderRadius:12,padding:'14px 20px',marginBottom:24}}>
              <strong style={{color:'var(--blue-dark)'}}>Availability — After July 2025</strong>
              <p style={{fontSize:13,marginTop:4,marginBottom:0}}>IAU San Francisco will be able to accept ESL/Pathway students after July 2025 in partnership with <a href="https://www.eli.edu" target="_blank" rel="noreferrer" style={{color:'var(--blue)',fontWeight:700}}>ELI English Language Institute</a> at One Embarcadero Center. ELI is SEVIS-approved and authorized to issue I-20s for international students. IAU San Jose is not currently able to accept ESL/Pathway students as the San Jose Learning Center is not yet SEVIS-approved.</p>
            </div>
            <p>The ESL program (Levels 1–6) is designed for international students who need to improve their English language proficiency before beginning a degree program. Students may enroll <strong>without any minimum English requirement</strong> and, upon successful completion, transition directly into their IAU degree program.</p>
            <p>ESL students are issued an <strong>ESL Form I-20</strong> by our SEVIS-approved partner ELI.</p>
            <h2>Program Overview</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Levels</th><th>Min. English Req.</th><th>I-20 Type</th><th>Transitions To</th></tr></thead>
                <tbody>
                  <tr><td className="td-name">ESL</td><td>1–6</td><td>None</td><td>ESL I-20</td><td>Degree Program</td></tr>
                </tbody>
              </table>
            </div>
            <h2>English Proficiency Requirements for Degree Programs</h2>
            <p>Upon completing ESL, students transition into their degree program. The following scores are required for direct degree admission:</p>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Level</th><th>TOEFL iBT</th><th>TOEFL PBT</th><th>IELTS</th><th>Duolingo</th><th>PTE</th><th>iTEP</th></tr></thead>
                <tbody>
                  <tr><td className="td-name">Pathway</td><td>32+</td><td>400+</td><td>4.5+</td><td>70+</td><td>30-35</td><td>2.5+</td></tr>
                  <tr><td className="td-name">Cert / Assoc / Bachelor</td><td>61+</td><td>500+</td><td>5.5+</td><td>90+</td><td>50-53</td><td>3.5+</td></tr>
                  <tr><td className="td-name">Master</td><td>71+</td><td>530+</td><td>6.0+</td><td>95+</td><td>54-58</td><td>3.7+</td></tr>
                  <tr><td className="td-name">Doctor</td><td>80+</td><td>550+</td><td>6.0+</td><td>105+</td><td>58-61</td><td>3.9+</td></tr>
                </tbody>
              </table>
            </div>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">ESL / Pathway</td><td>36</td><td>$225</td><td>$2,700</td><td>$8,100</td><td>$125</td><td className="td-total">$8,345</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/esl/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function Pathway() {
  return (
    <InnerPage eyebrow="Non-Degree Program" title="Pathway Programs">
      <ISection>
        <ProgLayout sidebar={<Sidebar related={nonDegreeLinks}/>}>
          <div className="ip-prose">
            <div style={{background:'var(--blue-pale)',border:'1.5px solid rgba(26,100,183,.2)',borderRadius:12,padding:'14px 20px',marginBottom:24}}>
              <strong style={{color:'var(--blue-dark)'}}>Availability — After July 2025</strong>
              <p style={{fontSize:13,marginTop:4,marginBottom:0}}>IAU San Francisco will be able to accept ESL/Pathway students after July 2025 in partnership with <a href="https://www.eli.edu" target="_blank" rel="noreferrer" style={{color:'var(--blue)',fontWeight:700}}>ELI English Language Institute</a> at One Embarcadero Center. ELI is SEVIS-approved and authorized to issue I-20s for international students. IAU San Jose is not currently able to accept ESL/Pathway students as the San Jose Learning Center is not yet SEVIS-approved.</p>
            </div>
            <p>The Pathway Program (Levels 4–6) is designed for international students who have some foundational English proficiency and want to prepare for undergraduate or graduate degree programs. Students must meet the minimum English requirement for enrollment.</p>
            <p>Pathway students are issued an <strong>ESL Form I-20</strong>. Because the Pathway program requires demonstrated English proficiency, it may result in a <strong>higher visa approval rate</strong> compared to the standard ESL program.</p>
            <h2>Admission Requirements</h2>
            <EngProfTable level="pathway" />
            <h2>English Proficiency Requirements for Degree Programs</h2>
            <p>Upon completing the Pathway program, students transition into their degree program. The following scores are required for direct degree admission:</p>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Level</th><th>TOEFL iBT</th><th>TOEFL PBT</th><th>IELTS</th><th>Duolingo</th><th>PTE</th><th>iTEP</th></tr></thead>
                <tbody>
                  <tr><td className="td-name">Cert / Assoc / Bachelor</td><td>61+</td><td>500+</td><td>5.5+</td><td>90+</td><td>50-53</td><td>3.5+</td></tr>
                  <tr><td className="td-name">Master</td><td>71+</td><td>530+</td><td>6.0+</td><td>95+</td><td>54-58</td><td>3.7+</td></tr>
                  <tr><td className="td-name">Doctor</td><td>80+</td><td>550+</td><td>6.0+</td><td>105+</td><td>58-61</td><td>3.9+</td></tr>
                </tbody>
              </table>
            </div>
            <p style={{fontSize:12,color:'var(--gray-mid)',marginTop:8}}>TOEFL Code: 1731 | TOEFL PBT: I-4322.</p>
            <h2>Tuition</h2>
            <div className="ip-table-wrap">
              <table className="ip-table">
                <thead><tr><th>Program</th><th>Units</th><th>Per Unit</th><th>Semester</th><th>Program Tuition</th><th>App*</th><th>Total Fees</th></tr></thead>
                <tbody><tr><td className="td-name">ESL / Pathway</td><td>36</td><td>$225</td><td>$2,700</td><td>$8,100</td><td>$125</td><td className="td-total">$8,345</td></tr></tbody>
              </table>
            </div>
            <p className="ip-table-note">* Non-refundable.</p>
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              <a href="https://iaula.edu/program/pathway/" target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}

export function CCA()   { return <ProgStub eyebrow="Certificate Program" title="Certificate of Cybersecurity Accelerator (CCA)" desc="The Certificate of Cybersecurity Accelerator (CCA) provides students with foundational and intermediate skills in cybersecurity, covering network security, ethical hacking, threat analysis, and compliance frameworks." extUrl="https://iaula.edu/program/cca/" related={nonDegreeLinks} /> }
export function CFSNE() { return <ProgStub eyebrow="Certificate Program" title="Certificate of Full Stack Network Engineer (CFSNE)" desc="The Certificate of Full Stack Network Engineer (CFSNE) prepares students for careers in network engineering and IT infrastructure, covering routing, switching, cloud networking, Linux administration, and network automation." extUrl="https://iaula.edu/program/cfsne/" related={nonDegreeLinks} /> }
export function CBus()  { return <ProgStub eyebrow="Certificate Program" title="Certificate of Business (CBus)" desc="The Certificate of Business (CBus) offers an accelerated introduction to the core principles of business administration. Ideal for working professionals, career-changers, or international students preparing for undergraduate business programs." extUrl="https://iaula.edu/program/cbus/" related={nonDegreeLinks} /> }
export function PDFC()  { return <ProgStub eyebrow="Non-Degree Program" title="Post-Doctoral Fellowship Certificate (PDFC)" desc="The Post-Doctoral Fellowship Certificate (PDFC) is designed for individuals who have completed a doctoral degree and wish to deepen their expertise in a specialized area of business or management through applied research and advanced coursework." extUrl="https://iaula.edu/program/pdfc/" related={nonDegreeLinks} /> }

function ProgStub({ eyebrow, title, desc, extUrl, related }) {
  return (
    <InnerPage eyebrow={eyebrow} title={title}>
      <ISection>
        <ProgLayout sidebar={<Sidebar related={related}/>}>
          <div className="ip-prose">
            {desc && <p>{desc}</p>}
            <div className="ip-cta-row">
              <Link to="/admissions/apply" className="btn btn-orange">Apply Now!</Link>
              {extUrl && <a href={extUrl} target="_blank" rel="noreferrer" className="btn btn-outline-blue">Full Program Details on iaula.edu</a>}
            </div>
          </div>
        </ProgLayout>
      </ISection>
    </InnerPage>
  )
}