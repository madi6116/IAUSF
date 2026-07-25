import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import ContactPage from './pages/ContactPage.jsx'
import PaymentsPage from './pages/PaymentsPage.jsx'
import DownloadsPage from './pages/DownloadsPage.jsx'
import ApplyPage from './pages/admissions/ApplyPage.jsx'
import CalendarPage from './pages/academics/CalendarPage.jsx'
import { ComingSoon } from './pages/ComingSoon.jsx'
import ExternalRedirect from './components/ExternalRedirect.jsx'
import { MBA, MBABan, MBAMis, DBA, DM, ABA, BBA, BIT, ESL, CCA, CFSNE, CBus, Pathway, PDFC } from './pages/programs/AllPrograms.jsx'
import ExplorePage from './pages/explore/ExplorePage.jsx'
import EventsPage from './pages/student-life/EventsPage.jsx'
import HousingPage from './pages/f1/HousingPage.jsx'
import EnglishProficiencyPage from './pages/admissions/EnglishProficiencyPage.jsx'
import SearchBar from './components/SearchBar.jsx'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/student-life/events" element={<EventsPage />} />
      <Route path="/f1/housing" element={<HousingPage />} />
      <Route path="/admissions/english-proficiency" element={<EnglishProficiencyPage />} />
      <Route path="/" element={<Home />} />
      <Route path="/contact"   element={<ContactPage />} />
        <Route path="/payments"  element={<PaymentsPage />} />
        <Route path="/downloads" element={<DownloadsPage />} />
        <Route path="/admissions/apply"    element={<ApplyPage />} />
        <Route path="/academics/calendar"  element={<CalendarPage />} />

        {/* Programs — full pages */}
        <Route path="/programs/mba"     element={<MBA />} />
        <Route path="/programs/mba-ban" element={<MBABan />} />
        <Route path="/programs/mba-mis" element={<MBAMis />} />
        <Route path="/programs/dba"     element={<DBA />} />
        <Route path="/programs/dm"      element={<DM />} />
        <Route path="/programs/aba"    element={<ABA />} />
        <Route path="/programs/bba"     element={<BBA />} />
        <Route path="/programs/bit"     element={<BIT />} />
        <Route path="/programs/esl"     element={<ESL />} />
        <Route path="/programs/cca"     element={<CCA />} />
        <Route path="/programs/cfsne"   element={<CFSNE />} />
        <Route path="/programs/cbus"    element={<CBus />} />
        <Route path="/programs/pathway" element={<Pathway />} />
        <Route path="/programs/pdfc"    element={<PDFC />} />

        {/* About — these are exact duplicates of iaula.edu content, so redirect straight there */}
        <Route path="/about/accreditations" element={<ExternalRedirect to="https://iaula.edu/accreditations/" />} />
        <Route path="/about/staff"          element={<ExternalRedirect to="https://iaula.edu/staff/" />} />
        <Route path="/about/faculty"        element={<ExternalRedirect to="https://iaula.edu/faculty/" />} />
        <Route path="/about/articulation"   element={<ExternalRedirect to="https://iaula.edu/edupartners/articulation/" />} />
        <Route path="/about/study-centers"  element={<ExternalRedirect to="https://iaula.edu/edupartners/study-center/" />} />
        <Route path="/about/recruiters"     element={<ExternalRedirect to="https://iaula.edu/edupartners/recruiters/" />} />
        <Route path="/about/jta"            element={<ExternalRedirect to="https://iaula.edu/edupartners/jta/" />} />
        <Route path="/media-press"          element={<ExternalRedirect to="https://iaula.edu/media-press/" />} />

        {/* Student Life — exact duplicates redirect; Events stays local (unique SF content, defined above) */}
        <Route path="/student-life/news"         element={<ComingSoon title="IAU San Francisco News" eyebrow="Student Life" />} />
        <Route path="/student-life/conduct"      element={<ExternalRedirect to="https://iaula.edu/conduct/" />} />
        <Route path="/student-life/isa"          element={<ExternalRedirect to="https://iaula.edu/isa/" />} />
        <Route path="/student-life/rso"          element={<ExternalRedirect to="https://iaula.edu/rso/" />} />
        <Route path="/student-life/testimonials" element={<ExternalRedirect to="https://iaula.edu/testimonials/" />} />

        {/* F-1 */}
        <Route path="/f1/transportation" element={<ComingSoon title="Transportation" eyebrow="American Life" />} />

        {/* Services */}
        <Route path="/services/*" element={<ComingSoon title="Services" eyebrow="IAUSF Services" />} />

        {/* Admissions — exact duplicate, redirect */}
        <Route path="/admissions/requirements" element={<ExternalRedirect to="https://iaula.edu/admreq/" />} />

        {/* Catch all */}
        <Route path="*" element={<ComingSoon title="Page Coming Soon" eyebrow="IAUSF" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
