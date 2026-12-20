import { useLanguage } from '../i18n/useLanguage'
import { useProjectDialog } from '../context/useProjectDialog'
import Chips from './Chips'

function Skills() {
  const { t } = useLanguage()
  const { openProject } = useProjectDialog()
  const { skills } = t

  return (
    <section id="skills">
      <h2 data-reveal>{skills.heading}<i>.</i></h2>
      <div className="skillGrid">
        {skills.groups.map((group, i) => (
          <div className="skillCard" key={group.name} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
            <h3>{group.name}</h3>
            <p>{group.blurb}</p>
            <Chips items={group.techs} />
            <button onClick={() => openProject(group.projectId)}>
              {t.byId[group.projectId].name} {'\u2197'}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
