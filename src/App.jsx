import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { watchSectionLinks } from './utils/smoothScroll'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Marquee from './components/ui/Marquee'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Packages from './components/sections/Packages'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import QuickContact from './components/layout/QuickContact'
import Cursor from './components/ui/Cursor'

const App = () => {
  useEffect(watchSectionLinks, [])
  return (
  <MotionConfig reducedMotion="user">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Experience />
      <Marquee items={['WordPress', 'WooCommerce', 'Shopify', 'React', 'AI Chatbots', 'Automation']} />
      <Packages />
      <Education />
      <Contact />
    </main>
    <Footer />
    <QuickContact />
    <Cursor />
  </MotionConfig>
  )
}

export default App
