import { useLanguage } from '../i18n/useLanguage'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = ['home', 'about', 'experience', 'lab', 'work', 'skills', 'education', 'contact']

function Header() {
  const { t, lang, setLang } = useLanguage()
  const { nav } = t
  const active = useActiveSection(SECTION_IDS)

  const cls = (id) => (active === id || (id === 'skills' && active === 'education') ? 'active' : '')

  const links = (
    <>
      <a className={cls('about')} href="#about">{nav.about}</a>
      <a className={cls('experience')} href="#experience">{nav.experience}</a>
      <a className={cls('lab')} href="#lab">{nav.lab}</a>
      <a className={cls('work')} href="#work">{nav.work}</a>
      <a className={cls('skills')} href="#skills">{nav.skillsMobile}</a>
    </>
  )

  return (
    <header>
      <nav>
        <a className="logo" href="#home" aria-label="Aya Nakkayi">
          AN<i>.</i>
        </a>
        <a className={cls('about')} href="#about">{nav.about}</a>
        <a className={cls('experience')} href="#experience">{nav.experience}</a>
        <a className={cls('lab')} href="#lab">{nav.lab}</a>
        <a className={cls('work')} href="#work">{nav.work}</a>
        <a className={cls('skills')} href="#skills">{nav.skills}</a>
        <details className="phoneMenu">
          <summary>Menu</summary>
          <div onClick={(e) => { if (e.target.closest('a')) e.currentTarget.closest('details').open = false }}>
            {links}
          </div>
        </details>
        <button type="button" className="lang" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
          {nav.lang}
        </button>
        <a className="pill" href="#contact">
          {nav.contact} {'\u2197'}
        </a>
      </nav>
    </header>
  )
}

export default Header
