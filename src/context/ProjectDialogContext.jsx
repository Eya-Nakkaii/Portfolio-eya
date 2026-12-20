import { useRef, useState, Fragment } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { ProjectDialogContext } from './projectDialogContextObject'
import Chips from '../components/Chips'

const CATEGORY_LABEL = { web: 'Web', ml: 'ML' }

export function ProjectDialogProvider({ children }) {
  const { t } = useLanguage()
  const [project, setProject] = useState(null)
  const [slideIndex, setSlideIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const dialogRef = useRef(null)

  const openProject = (id, startSlide = 0) => {
    setProject(t.byId[id])
    setSlideIndex(startSlide)
    setZoom(false)
    dialogRef.current?.showModal()
  }

  const close = () => dialogRef.current?.close()

  const slide = project?.slides?.[slideIndex]
  const categoryLabel = project ? CATEGORY_LABEL[project.category] || 'AI & Data' : ''
  const linkLabel = project?.category === 'web' ? t.common.visitWebsite : 'GitHub \u2197'

  return (
    <ProjectDialogContext.Provider value={{ openProject }}>
      {children}
      <dialog
        ref={dialogRef}
        className={zoom ? 'zoom' : ''}
        style={project ? { '--t': project.color, width: project.slides.length ? '' : 'min(550px,92vw)' } : undefined}
        aria-label={project?.name}
        onClose={() => setProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close()
        }}
      >
        {project && (
          <>
            <div className="bar">
              <b>{categoryLabel}&nbsp;/&nbsp;{project.name}</b>
              <button aria-label={t.common.close} onClick={close}>&times;</button>
            </div>
            <div className="case" style={project.slides.length ? undefined : { display: 'block' }}>
              <article>
                <h3>{project.name}</h3>
                {project.liveUrl && <span className="liveTag">{'\u25cf'} {t.common.live}</span>}
                {project.problem ? (
                  <>
                    <p className="label">{t.common.problem}</p>
                    <p>{project.problem}</p>
                    <p className="label">{t.common.solution}</p>
                    <p>{project.solution}</p>
                  </>
                ) : (
                  <p>{project.tagline}</p>
                )}
                <Chips items={project.techs} className="meta" />
                <div className="caseLinks">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer">{linkLabel}</a>
                  )}
                  {project.liveUrl && (
                    <a className="liveLink" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{t.common.liveDemo} {'\u2197'}</a>
                  )}
                </div>
              </article>
              {project.slides.length > 0 && (
                <div className="gallery">
                  <div className="actions">
                    {project.slides.map((s, j) => (
                      <button
                        key={s.label + j}
                        aria-pressed={slideIndex === j}
                        onClick={() => { setZoom(false); setSlideIndex(j) }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <div className="screen">
                    {slide.media.type === 'flow' ? (
                      <FlowDiagram />
                    ) : slide.media.type === 'video' ? (
                      <video controls playsInline preload="metadata" src={`${slide.media.src}#t=0.2`} />
                    ) : (
                      <img
                        tabIndex={0}
                        role="button"
                        alt={`${slide.label} \u00b7 ${t.common.zoom}`}
                        src={slide.media.src}
                        onClick={() => setZoom((z) => !z)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setZoom((z) => !z)
                          }
                        }}
                      />
                    )}
                  </div>
                  <div className="caption">{slide.caption}</div>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </ProjectDialogContext.Provider>
  )
}

function FlowDiagram() {
  const { lang } = useLanguage()
  const steps =
    lang === 'fr'
      ? [
          ['Planifier la recherche', 'LangGraph'],
          ['Explorer les fichiers et le Web', 'Qdrant \u00b7 Tavily'],
          ['Classer les sources et r\u00e9diger', 'Cross-encoder \u00b7 Groq'],
          ['V\u00e9rifier la r\u00e9ponse', 'Critic \u00b7 Numeric Guard'],
        ]
      : [
          ['Plan the question', 'LangGraph'],
          ['Search files and the web', 'Qdrant \u00b7 Tavily'],
          ['Rank evidence and draft', 'Cross-encoder \u00b7 Groq'],
          ['Check the answer', 'Critic \u00b7 Numeric Guard'],
        ]
  return (
    <div className="flow">
      {steps.map(([strong, small]) => (
        <Fragment key={strong}>
          <strong>{strong}</strong>
          <small>{small}</small>
        </Fragment>
      ))}
    </div>
  )
}
