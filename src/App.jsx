import React from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import Cursor from './components/ui/Cursor'


const App = () => {
  return (
    <div className='min-h-screen bg-black '>
      <Navbar/>


      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Experience/>
        <Projects/>
        <Services/>
        <Testimonials/>
        <Contact/>
      </main>
      <Footer/>
      <Cursor/>
    </div>
  )
}

export default App