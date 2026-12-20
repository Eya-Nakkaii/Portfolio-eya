import { useLanguage } from '../i18n/useLanguage'
import { useProjectDialog } from '../context/useProjectDialog'

function Experience() {
  const { t } = useLanguage()
  const { openProject } = useProjectDialog()
  const { experience } = t

  return (
    <section id="experience">
      <h2>{experience.heading}<i>.</i></h2>
      {experience.roles.map((role, k) => {
        const project = t.byId[role.projectId]
        return (
          <div className="row role" key={role.projectId}>
            <article data-reveal>
              <div className="pen">{project.name}</div>
              <h3>{role.title}</h3>
              <p className="meta">{role.meta}</p>
              <p>{role.text}</p>
              <div className="axes">
                {role.buttons.map((btn) => (
                  <button key={btn.label} onClick={() => openProject(role.projectId, btn.slideIndex)}>
                    {btn.label} {'\u2197'}
                  </button>
                ))}
              </div>
            </article>
            <div className={`art ${k ? 'machine' : 'run'}`} data-reveal style={{ transitionDelay: '100ms' }} />
          </div>
        )
      })}
    </section>
  )
}

export default Experience
