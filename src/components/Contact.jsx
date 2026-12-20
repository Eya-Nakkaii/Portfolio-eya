import { useLanguage } from '../i18n/useLanguage'
import { socialLinks } from '../i18n/content'

function Contact() {
  const { t } = useLanguage()
  const { contact, home } = t
  const [first, second] = contact.heading.split('\n')

  return (
    <section id="contact">
      <div className="row">
        <article data-reveal>
          <h2>
            {first}
            <br />
            {second}
            <i>.</i>
          </h2>
          <p>{contact.text}</p>
          <a className="primary" href={`mailto:${socialLinks.email}`}>{socialLinks.email} {'\u2197'}</a>
          <div className="actions">
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn {'\u2197'}</a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub {'\u2197'}</a>
            <a href="/cv-aya-nakkayi.pdf" download>{home.cv} {'\u2193'}</a>
          </div>
        </article>
        <div className="art letter" data-reveal style={{ transitionDelay: '120ms' }} />
      </div>
      <footer>
        <span>&copy; Aya Nakkayi</span>
        <a href="#home">{t.common.backToTop} {'\u2191'}</a>
      </footer>
    </section>
  )
}

export default Contact
