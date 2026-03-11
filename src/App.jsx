import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import GitHubStats from './components/GitHubStats'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'

// Cursor Particles Component
const CursorTrail = () => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newParticle = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 8 + 2
      }

      setParticles(prev => [...prev.slice(-15), newParticle])
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {particles.map(p => (
        <div
          key={p.id}
          className="cursor-particle bg-accent"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            opacity: 0.6,
            boxShadow: '0 0 10px #00F5FF',
            transition: 'all 0.4s ease-out'
          }}
        />
      ))}
    </div>
  )
}

function App() {
  useEffect(() => {
    // Custom cursor logic
    const cursor = document.createElement('div')
    cursor.className = 'custom-cursor hidden md:block'
    document.body.appendChild(cursor)

    const handleMouseMove = (e) => {
      cursor.style.left = e.clientX - 10 + 'px'
      cursor.style.top = e.clientY - 10 + 'px'
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (document.body.contains(cursor)) {
        document.body.removeChild(cursor)
      }
    }
  }, [])

  return (
    <div className="bg-primary text-white selection:bg-accent/30 selection:text-accent scroll-smooth">
      <CursorTrail />
      <Navbar />
      <Hero />
      <main>
        <About />
        <Skills />
        <GitHubStats />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App
