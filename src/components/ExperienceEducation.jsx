import { useLanguage } from '../i18n/useLanguage'

function ExperienceEducation() {
  const { t } = useLanguage()
  const { experienceLabel, educationLabel, experience, education } = t.experienceEducation

  return (
    <section id="experience">
      <h4 className="group-label">{experienceLabel}</h4>
      {experience.map((item, i) => (
        <div className="edu-card" key={`exp-${i}`}>
          <div className="edu-date">
            {item.date.split('\n').map((line, k) => (
              <span key={k}>{line}{k === 0 && <br />}</span>
            ))}
          </div>
          <div className="edu-content">
            <h3>{item.role}</h3>
            <p className="edu-org">{item.org} — {item.location}</p>
            <p>{item.description}</p>
          </div>
        </div>
      ))}

      <h4 className="group-label group-label-spaced">{educationLabel}</h4>
      {education.map((item, i) => (
        <div className="edu-card" key={`edu-${i}`}>
          <div className="edu-date">
            {item.date.split('\n').map((line, k) => (
              <span key={k}>{line}{k === 0 && <br />}</span>
            ))}
          </div>
          <div className="edu-content">
            <h3>{item.title}</h3>
            <p>{item.institution}</p>
            {item.note && <p className="edu-org">{item.note}</p>}
          </div>
        </div>
      ))}
    </section>
  )
}

export default ExperienceEducation
