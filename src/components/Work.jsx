import { useLanguage } from '../i18n/useLanguage'
import { useProjectDialog } from '../context/useProjectDialog'

function Work() {
  const { t } = useLanguage()
  const { openProject } = useProjectDialog()
  const { work } = t

  return (
    <section id="work">
      <h2 data-reveal>{work.heading}<i>.</i></h2>
      <div className="folders">
        {work.featuredIds.map((id, j) => {
          const p = t.byId[id]
          return (
            <button
              key={id}
              className="folder"
              data-reveal
              style={{ '--t': p.color, transitionDelay: `${j * 90}ms` }}
              onClick={() => openProject(id)}
            >
              <span className="tab">
                0{j + 1}&emsp;{p.name}<span>{'\u2197'}</span>
              </span>
              <img src={p.thumb.src} alt={p.name} />
              <span className="meta">
                {j ? 'Desktop · Mobile' : `Desktop · Mobile · ${t.common.video}`}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Work
