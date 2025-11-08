import Hero from '../components/Hero.jsx'
import CibilCheck from '../components/CibilCheck.jsx'
import LoansSection from '../components/LoansSection.jsx'
import AdsSection from '../components/AdsSection.jsx'
import FAQ from '../components/FAQ.jsx'
import './Home.css'

function Home() {
  return (
    <div className="home-page">
      <Hero />
      <CibilCheck />
      <LoansSection />
      <AdsSection />
      <FAQ />
    </div>
  )
}

export default Home

