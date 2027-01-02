import { useEffect } from 'react'
import { revealOnScroll } from './motion.js'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Belief from './sections/Belief.jsx'
import Projects from './sections/Projects.jsx'
import RequestTrip from './sections/RequestTrip.jsx'
import Experience from './sections/Experience.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  useEffect(revealOnScroll, [])

  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <RequestTrip />
        <Belief />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
