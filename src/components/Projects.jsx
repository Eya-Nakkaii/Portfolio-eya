import { useState } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import ProjectViewer from './ProjectViewer'

function Projects() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(null)
  const projects = t.projects

  return (
    <section id="projects">
      {selected && (
        <ProjectViewer
          project={projects.find((p) => p.id === selected)}
          onClose={() => setSelected(null)}
          common={t.common}
        />
      )}
      {projects.map((proj) => (
        <div className="proj-card" key={proj.id} onClick={() => setSelected(proj.id)}>
          <div className="proj-img-wrapper">
            <img src={proj.thumb.src} alt={proj.title} className="proj-img" loading="lazy" />
          </div>
          <div className="proj-content">
            <h3>{proj.title} <span className="arrow">↗</span></h3>
            <p>{proj.cardDescription}</p>
            <div className="tag-list">
              {proj.tags.map((tag, j) => <span className="tag" key={j}>{tag}</span>)}
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Projects
