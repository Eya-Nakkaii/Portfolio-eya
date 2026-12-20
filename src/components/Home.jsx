import { useLanguage } from '../i18n/useLanguage'

function Home() {
  const { t } = useLanguage()
  const { home } = t
  const [first, last] = home.name.split('\n')

  return (
    <section id="home">
      <div className="row">
        <article data-reveal>
          <div className="pen">{home.pen}</div>
          <h1>
            {first}
            <br />
            {last}
            <i>.</i>
          </h1>
          <strong>{home.role}</strong>
          <p className="intro">{home.intro}</p>
          <div className="actions">
            <a className="primary" href="#work">{home.explore} {'\u2193'}</a>
            <a href="/cv-aya-nakkayi.pdf" download>{home.cv} {'\u2193'}</a>
          </div>
        </article>
        <div className="art homeArt" data-reveal style={{ transitionDelay: '120ms' }} />
      </div>
    </section>
  )
}

export default Home
