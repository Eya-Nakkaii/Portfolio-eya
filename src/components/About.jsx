import { useLanguage } from '../i18n/useLanguage'
import { socialLinks } from '../i18n/content'

function About() {
  const { t } = useLanguage()
  const { about, home } = t

  return (
    <section id="about">
      <div className="row">
        <aside data-reveal>
          <h2>{about.heading}<i>.</i></h2>
          <div className="pen">{about.place}</div>
        </aside>
        <article data-reveal style={{ transitionDelay: '100ms' }}>
          <p className="lead">{about.lead}</p>
          <p>{about.body}</p>
          <p className="note">{about.note}</p>
          <div className="actions">
            <a href="/cv-aya-nakkayi.pdf" download>{home.cv} {'\u2193'}</a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn {'\u2197'}</a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default About
