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
      {/* "skip to content" for keyboard users: hidden above the screen until it gets focus */}
      <a href="#main" className="fixed top-3 right-3 z-[100] -translate-y-[200%] rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white focus:translate-y-0">
        تخطَّ إلى المحتوى
      </a>
      <TatreezBand />
      <Navbar />
      <main id="main">
        <Hero />
        <Campaigns />
        <HowItWorks />
        <About />
        <Stats />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
