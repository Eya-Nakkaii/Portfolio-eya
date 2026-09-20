import { useState, useEffect, useRef } from 'react'
import Sidebar from './components/Sidebar'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ExperienceEducation from './components/ExperienceEducation'

const sections = ['about', 'skills', 'projects', 'experience']

function App() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const touchStart = useRef(null)

  useEffect(() => {
    const handleWheel = (e) => {
      if (animating) return
      if (e.deltaY > 30 && current < sections.length - 1) {
        goTo(current + 1)
      } else if (e.deltaY < -30 && current > 0) {
        goTo(current - 1)
      }
    }

    const handleTouch = (e) => {
      touchStart.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e) => {
      if (!touchStart.current) return
      const diff = touchStart.current - e.changedTouches[0].clientY
      if (diff > 50 && current < sections.length - 1) goTo(current + 1)
      if (diff < -50 && current > 0) goTo(current - 1)
    }

    window.addEventListener('wheel', handleWheel)
    window.addEventListener('touchstart', handleTouch)
    window.addEventListener('touchend', handleTouchEnd)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouch)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [current, animating])

  const goTo = (index) => {
    setAnimating(true)
    setCurrent(index)
    setTimeout(() => setAnimating(false), 700)
  }

  return (
    <div className="layout">
      <Sidebar current={sections[current]} goTo={goTo} sections={sections} />
      <main className="content">
        <div
          className="sections-wrapper"
          style={{ transform: `translateY(-${current * 100}vh)` }}
        >
          <div className="slide"><About /></div>
          <div className="slide"><Skills /></div>
          <div className="slide"><Projects /></div>
          <div className="slide"><ExperienceEducation /></div>
        </div>
      </main>
    </div>
  )
}

export default App