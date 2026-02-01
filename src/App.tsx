import { useState } from 'react'
import Hero from './components/Hero'
import Works from './components/Works'
import About from './components/About'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import UnderConstruction from './components/UnderConstruction'

function App() {
  const [showUnderConstruction, setShowUnderConstruction] = useState(true)

  if (showUnderConstruction) {
    return <UnderConstruction onEnter={() => setShowUnderConstruction(false)} />
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Works />
      <About />
      <Contact />
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-100">
        <p>© 2026 Nikolai Cabrera. Designed with intention.</p>
      </footer>
    </div>
  )
}

export default App
