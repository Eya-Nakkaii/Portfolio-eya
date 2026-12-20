import { useLanguage } from '../i18n/useLanguage'
import { useProjectDialog } from '../context/useProjectDialog'
import Chips from './Chips'

function Lab() {
  const { t } = useLanguage()
  const { openProject } = useProjectDialog()
  const { lab } = t

  return (
    <section id="lab">
      <h2 data-reveal>{lab.heading}<i>.</i></h2>

      <div className="labGrid">
        {lab.featuredIds.map((id, i) => {
          const p = t.byId[id]
          return (
            <button key={id} className="labCard" data-reveal style={{ transitionDelay: `${i * 90}ms` }} onClick={() => openProject(id)}>
              {p.thumb && <img src={p.thumb.src} alt={p.name} />}
              <span className="labCardBody">
                <h3>
                  {p.name}
                  {p.liveUrl && <span className="labBadge">{'\u25cf'} {t.common.live}</span>}
                </h3>
                <p>{p.tagline}</p>
                <Chips items={p.techs} />
                <span className="explore">{t.common.explore} {'\u2197'}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="catalog">
        {lab.secondaryIds.map((id, i) => {
          const p = t.byId[id]
          return (
            <button key={id} className="item" data-reveal style={{ transitionDelay: `${i * 90}ms` }} onClick={() => openProject(id)}>
              {p.thumb ? <img src={p.thumb.src} alt="" /> : <span className="chatMark">&ldquo;&nbsp;&rdquo;</span>}
              <b>{p.name}</b>
              <em>{p.techs.join(' \u00b7 ')}</em>
              <span>{'\u2197'}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Lab
