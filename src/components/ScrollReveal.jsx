import { useEffect } from 'react'

function ScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => observer.observe(el))

    // Safety net: never leave content permanently invisible if an
    // element's intersection is somehow never reported (e.g. zero-height
    // layout at mount time, or a non-scrolling viewer).
    const fallback = setTimeout(() => {
      els.forEach((el) => el.classList.add('in-view'))
      observer.disconnect()
    }, 2500)

    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])

  return null
}

export default ScrollReveal
