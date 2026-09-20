import { useLanguage } from '../i18n/useLanguage'

function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="skills-section">
      <div className="skills-grid">
        {t.skills.groups.map((group, i) => (
          <div className="skill-group" key={i}>
            <h4 className="skill-group-title">{group.title}</h4>
            {group.skills.map((skill, j) => (
              <span className="skill-tag" key={j}>{skill}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
