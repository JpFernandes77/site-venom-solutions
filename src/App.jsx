import { MotionConfig } from 'framer-motion'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import Pain from './components/sections/Pain'
import Method from './components/sections/Method'
import Services from './components/sections/Services'
import Benefits from './components/sections/Benefits'
import Audience from './components/sections/Audience'
import FinalCTA from './components/sections/FinalCTA'
import Footer from './components/sections/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Pain />
        <Method />
        <Services />
        <Benefits />
        <Audience />
        <FinalCTA />
      </main>
      <Footer />
    </MotionConfig>
  )
}
