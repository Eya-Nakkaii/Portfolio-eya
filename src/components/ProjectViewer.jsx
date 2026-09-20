import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const mediaKind = (item) => (item?.type === 'video' ? 'video' : 'image')

function MediaFrame({ item }) {
  if (!item) return null
  return (
    <div className={`pv-media-frame pv-media-frame--${mediaKind(item)}`}>
      {item.type === 'video' ? (
        <video src={item.src} controls preload="metadata" playsInline />
      ) : (
        <img src={item.src} alt="" loading="lazy" />
      )}
    </div>
  )
}

function Metrics({ items }) {
  if (!items) return null
  return (
    <div className="pv-metrics">
      {items.map((m, i) => (
        <span className="pv-metric" key={i}>
          <span className="pv-metric-label">{m.label}</span>{m.value}
        </span>
      ))}
    </div>
  )
}

function OverviewSlide({ slide, common }) {
  return (
    <div className="pv-slide-inner pv-overview">
      <div className={`pv-overview-media ${mediaKind(slide.hero)}`}><MediaFrame item={slide.hero} /></div>
      <div className="pv-overview-body">
        <p className="pv-eyebrow">{common.projectLabel}</p>
        <h2 className="pv-title">{slide.title}</h2>
        <p className="pv-desc">{slide.description}</p>
        <div className="tag-list pv-tags">
          {slide.tags.map((tag, i) => <span className="tag" key={i}>{tag}</span>)}
        </div>
      </div>
    </div>
  )
}

function ApproachSlide({ slide }) {
  return (
    <div className={`pv-slide-inner pv-approach ${slide.image ? 'with-image' : ''}`}>
      <div className="pv-approach-text">
        {slide.heading && <p className="pv-eyebrow">{slide.heading}</p>}
        {slide.paragraphs.map((p, i) => <p key={i} className="pv-body-text">{p}</p>)}
        {slide.highlights && (
          <ul className="pv-highlights">
            {slide.highlights.map((h, i) => <li key={i}>{h}</li>)}
          </ul>
        )}
        <Metrics items={slide.metrics} />
      </div>
      {slide.image && <div className={`pv-approach-media ${mediaKind(slide.image)}`}><MediaFrame item={slide.image} /></div>}
    </div>
  )
}

function VisualSlide({ slide }) {
  return (
    <div className="pv-slide-inner pv-visual">
      {slide.heading && <p className="pv-eyebrow">{slide.heading}</p>}
      {slide.paragraphs && slide.paragraphs.map((p, i) => <p key={i} className="pv-body-text pv-visual-lead">{p}</p>)}
      <div className={`pv-visual-media ${mediaKind(slide.media)}`}><MediaFrame item={slide.media} /></div>
      {slide.list && (
        <ul className="pv-highlights pv-visual-list">
          {slide.list.map((li, i) => <li key={i}>{li}</li>)}
        </ul>
      )}
      {slide.caption && <p className="pv-caption">{slide.caption}</p>}
      {slide.note && <p className="pv-caption">{slide.note}</p>}
    </div>
  )
}

function ResultsSlide({ slide }) {
  return (
    <div className={`pv-slide-inner pv-results ${slide.media ? 'with-media' : ''}`}>
      <div className="pv-results-main">
        {slide.heading && <p className="pv-eyebrow">{slide.heading}</p>}
        <Metrics items={slide.metrics} />
        {slide.techList && (
          <div className="tag-list pv-tags">
            {slide.techList.map((tag, i) => <span className="tag" key={i}>{tag}</span>)}
          </div>
        )}
        {slide.note && <p className="pv-body-text">{slide.note}</p>}
        {slide.linkButton && (
          <a className="pv-link-btn" href={slide.linkButton.href} target="_blank" rel="noreferrer">
            {slide.linkButton.label}
          </a>
        )}
      </div>
      {slide.media && <div className={`pv-results-media ${mediaKind(slide.media)}`}><MediaFrame item={slide.media} /></div>}
    </div>
  )
}

function renderSlide(slide, common) {
  switch (slide.type) {
    case 'overview': return <OverviewSlide slide={slide} common={common} />
    case 'approach': return <ApproachSlide slide={slide} />
    case 'visual': return <VisualSlide slide={slide} />
    case 'results': return <ResultsSlide slide={slide} />
    default: return null
  }
}

function ProjectViewer({ project, onClose, common }) {
  const [index, setIndex] = useState(0)
  const slides = project.slides
  const touchStart = useRef(null)
  const wheelLock = useRef(false)
  const closeBtnRef = useRef(null)
  const overlayRef = useRef(null)

  const goPrev = () => setIndex((i) => Math.max(0, i - 1))
  const goNext = () => setIndex((i) => Math.min(slides.length - 1, i + 1))

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') goNext()
      else if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const handleWheel = (e) => {
    e.stopPropagation()
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
    if (wheelLock.current) return
    if (e.deltaX > 30) { wheelLock.current = true; goNext() }
    else if (e.deltaX < -30) { wheelLock.current = true; goPrev() }
    if (wheelLock.current) setTimeout(() => { wheelLock.current = false }, 400)
  }

  const handleTouchStart = (e) => {
    e.stopPropagation()
    touchStart.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    e.stopPropagation()
    if (touchStart.current == null) return
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (diff > 50) goNext()
    else if (diff < -50) goPrev()
    touchStart.current = null
  }

  return createPortal(
    <div
      className="pv-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="pv-box" role="dialog" aria-modal="true" aria-label={project.title}>
        <button className="pv-close" ref={closeBtnRef} onClick={onClose} aria-label={common.close}>✕</button>

        {index > 0 && (
          <button className="pv-nav-btn prev" onClick={goPrev} aria-label={common.prevSlide}>‹</button>
        )}
        {index < slides.length - 1 && (
          <button className="pv-nav-btn next" onClick={goNext} aria-label={common.nextSlide}>›</button>
        )}

        <div className="pv-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, i) => (
            <div className="pv-slide" key={i} aria-hidden={i !== index}>
              {renderSlide(slide, common)}
            </div>
          ))}
        </div>

        <div className="pv-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`pv-dot ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default ProjectViewer
