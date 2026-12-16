import HeaderGallery from "./components/HeaderGallery.jsx"
import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { assets, nav } from './config.js'
import club from './data/club.json'
import { LangContext, t, useLang } from './lib.js'
import Home from './pages/Home.jsx'
import Achievements from './pages/Achievements.jsx'
import ResultsArchive from './pages/ResultsArchive.jsx'
import Players, { Roster } from './pages/Players.jsx'
import History from './pages/History.jsx'
import Fujarna from './pages/Fujarna.jsx'
import Trainings from './pages/Trainings.jsx'
import Join from './pages/Join.jsx'
import Gallery, { GallerySeason } from './pages/Gallery.jsx'
import Fujband from './pages/Fujband.jsx'
import Contacts from './pages/Contacts.jsx'
import Links from './pages/Links.jsx'
import NotFound from './pages/NotFound.jsx'
import PlayerProfile from './pages/PlayerProfile.jsx'

export default function App() {
  const { pathname, search } = useLocation()
  const [lang, setLang] = useState(() => (new URLSearchParams(search).get('lang') === 'en' ? 'en' : 'cs'))
  const isHome = pathname === '/'

  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <a className="skip-link" href="#content">{lang === 'en' ? 'Skip to content' : 'Přejít k obsahu webu'}</a>
      <LangSwitch />
      <header className={`site-header ${isHome ? 'is-home' : 'is-sub'}`}>
        <div className="custom-header" style={isHome ? undefined : { backgroundImage: `url(${assets.headerHome})` }}>
          {isHome && <HeaderGallery lang={lang} />}
          <div className="site-branding">
            <Link to="/" className="custom-logo-link"><img src={assets.logoWhite} alt="F.U.J. logo" /></Link>
            <div>
              <p className="site-title"><Link to="/">{club.name}</Link></p>
              <p className="site-description">{club.tagline}</p>
            </div>
          </div>
        </div>
        <MainNav />
      </header>
      <main id="content" className="site-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/uspechy/" element={<Achievements />} />
          <Route path="/vysledky/" element={<ResultsArchive />} />
          <Route path="/hraci/" element={<Players />} />
          <Route path="/list/:division/" element={<Roster />} />
          <Route path="/hrac/:slug/" element={<PlayerProfile />} />
          <Route path="/flying-ultimate-junta/historie/" element={<History />} />
          <Route path="/fujarny/" element={<Fujarna />} />
          <Route path="/treninky/" element={<Trainings />} />
          <Route path="/nabor/" element={<Join />} />
          <Route path="/nextgen-gallery/" element={<Gallery />} />
          <Route path="/:slug/" element={<GallerySeason fallback={<NotFound />} />} />
          <Route path="/fujband/" element={<Fujband />} />
          <Route path="/kontakty/" element={<Contacts />} />
          <Route path="/odkazy/" element={<Links />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LangContext.Provider>
  )
}

function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button className={lang === 'cs' ? 'on' : ''} onClick={() => setLang('cs')}>CZ</button>
      <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
    </div>
  )
}

function MainNav() {
  const { lang } = useLang()
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(null)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); setSub(null) }, [pathname])

  return (
    <nav className="navigation-top" aria-label="Hlavní menu">
      <div className="wrap">
        <button className="menu-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰ {lang === 'en' ? 'Menu' : 'Menu'}
        </button>
        <ul className={`menu ${open ? 'toggled' : ''}`}>
          {nav.map((item, i) =>
            item.children ? (
              <li key={i} className={`has-children ${sub === i ? 'sub-open' : ''}`}
                  onMouseEnter={() => setSub(i)} onMouseLeave={() => setSub(null)}>
                <button className="parent" aria-expanded={sub === i} onClick={() => setSub(sub === i ? null : i)}>
                  {t(item.label, lang)} <span className="chev">⌄</span>
                </button>
                <ul className="sub-menu">
                  {item.children.map((c) => (
                    <li key={c.to}>
                      <NavLink to={c.to} end>{t(c.label, lang)}{c.isNew && <span className="badge-new">nové</span>}</NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={i}><NavLink to={item.to}>{t(item.label, lang)}</NavLink></li>
            ),
          )}
        </ul>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="partners">
          {club.partners.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noreferrer"><img src={p.logo} alt={p.name} /></a>
          ))}
        </div>
        <nav className="social-navigation" aria-label="Sociální sítě">
          <a href={`mailto:${club.emails.info}`}>✉ e-mail</a>
          <a href={club.social.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={club.social.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={club.social.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </nav>
        <p className="site-info">© {new Date().getFullYear()} {club.legal.name} · IČO {club.legal.ico}</p>
      </div>
    </footer>
  )
}
