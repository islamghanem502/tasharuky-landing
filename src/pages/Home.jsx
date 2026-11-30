import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TatreezBand from '../components/TatreezBand'
import About from '../sections/About/About'
import Campaigns from '../sections/Campaigns/Campaigns'
import FinalCta from '../sections/FinalCta/FinalCta'
import Hero from '../sections/Hero/Hero'
import HowItWorks from '../sections/HowItWorks/HowItWorks'
import Stats from '../sections/Stats/Stats'

// The landing page, top to bottom.
export default function Home() {
  return (
    <>
      <title>تشاركي — منصة رقمية للعمل الإنساني</title>
      <a href="#main" className="skip">
        تخطَّ إلى المحتوى
      </a>
      <TatreezBand />
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Campaigns />
        <HowItWorks />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
