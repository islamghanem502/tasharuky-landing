import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TatreezBand from '../components/TatreezBand'
import About from '../sections/About/About'
import Projects from '../sections/Projects/Projects'
import FinalCta from '../sections/FinalCta/FinalCta'
import Hero from '../sections/Hero/Hero'
import HowItWorks from '../sections/HowItWorks/HowItWorks'
import Stats from '../sections/Stats/Stats'

// Landing page.
export default function Home() {
  // scroll to /#section links (key changes on every navigation, so repeats work)
  const { hash, key } = useLocation()
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
  }, [hash, key])

  return (
    <>
      <title>تشاركي — منصة رقمية للعمل الإنساني</title>
      {/* skip link, visible on focus */}
      <a href="#main" className="fixed top-3 right-3 z-[100] -translate-y-[200%] rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white focus:translate-y-0">
        تخطَّ إلى المحتوى
      </a>
      <TatreezBand />
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <HowItWorks />
        <About />
        <Stats />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
