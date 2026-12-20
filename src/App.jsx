import { useEffect } from 'react'
import { ProjectDialogProvider } from './context/ProjectDialogContext'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Experience from './components/ExperienceEducation'
import Work from './components/Work'
import Lab from './components/Lab'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import ScrollReveal from './components/ScrollReveal'

function App() {
  useEffect(() => {
    if (!window.location.hash) return
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) {
      const id = requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
      return () => cancelAnimationFrame(id)
    }
    return undefined
  }, [])

  return (
    <ProjectDialogProvider>
      <Header />
      <main>
        <Home />
        <About />
        <Experience />
        <Lab />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <ScrollReveal />
    </ProjectDialogProvider>
  )
}

export default App
