import Profile from './components/layout/Profile'
import Navigation from './components/layout/Navigation'
import Intro from './components/sections/Intro'
import About from './components/sections/About'
import Resume from './components/sections/Resume'
import Services from './components/sections/Services'
import Skills from './components/sections/Skills'
import Portfolio from './components/sections/Portfolio'
import WhyMe from './components/sections/WhyMe'
import Pricing from './components/sections/Pricing'
import Contact from './components/sections/Contact'
import Cursor from './components/ui/Cursor'

const App = () => (
  <>
    <Profile />
    <Navigation />
    <main className="layout">
      <Intro />
      <About />
      <Resume />
      <Services />
      <Skills />
      <Portfolio />
      <WhyMe />
      <Pricing />
      <Contact />
    </main>
    <Cursor />
  </>
)

export default App
