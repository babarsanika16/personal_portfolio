import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Project from './components/Project'
import Contact from './components/Contact'

const App = () => {
  return (
    <div className="min-h-screen bg-base-100 text-base-content flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Project />
        <Contact />
      </main>
      <footer className="footer footer-center p-6 bg-base-300 text-base-content">
        <aside>
          <p>© {new Date().getFullYear()} My Portfolio. Built with React & DaisyUI.</p>
        </aside>
      </footer>
    </div>
  )
}

export default App