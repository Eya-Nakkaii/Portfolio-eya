import { useLanguage } from '../i18n/useLanguage'

function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="about-section">
      {t.about.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  )
}

export default About
