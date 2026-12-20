import { useLanguage } from '../i18n/useLanguage'

function Education() {
  const { t } = useLanguage()
  const { skills } = t

  return (
    <section id="education">
      <h2 data-reveal>{skills.educationHeading}<i>.</i></h2>
      {skills.education.map((edu, i) => (
        <div className="school" key={edu.school} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
          <small>{edu.date}</small>
          <h3>{edu.school}</h3>
          <p>{edu.title}</p>
          <small>{edu.place}</small>
        </div>
      ))}
    </section>
  )
}

export default Education
