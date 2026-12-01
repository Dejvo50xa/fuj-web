import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { NextTraining } from '../components/NextTraining.jsx'
import { ResultRow } from '../components/ResultRow.jsx'
import { assets } from '../config.js'
import club from '../data/club.json'
import { results, titles, medals, useLang } from '../lib.js'

export default function Home() {
  const { lang } = useLang()
  const latest = results.filter((r) => r.comp !== 'kvali' && r.team === 'F.U.J.').slice(0, 5)
  const years = new Date().getFullYear() - club.founded

  if (lang === 'en') {
    return (
      <Page title="Welcome">
        <h2>Welcome to the F.U.J. ultimate frisbee team!</h2>
        <p>We are a mixed ultimate frisbee team from Prague, founded in {club.founded}. We play Open, Women and Mixed divisions and run a junior programme for ages 12–18.</p>
        <p><strong>Want to join?</strong> Your first 3 trainings are free – see <Link to="/treninky/">When & Where</Link> or write to <a href={`mailto:${club.emails.nabor}`}>{club.emails.nabor}</a>.</p>
        <NextTraining />
        <p className="muted">Full English translation of all pages is on the roadmap (see docs/REVAMP-PLAN.md).</p>
      </Page>
    )
  }

  return (
    <Page title="O nás">
      <h2>Vítejte na stránkách ultimate frisbee týmu F.U.J.!</h2>
      <p>Jsme pražský smíšený tým hrající Ultimate frisbee. Hrajeme od roku {club.founded} kategorie Open, Women i Mix a vedeme juniorský program pro děti a mládež od 12 do 18 let.</p>

      <div className="stats">
        <div><strong>{years}</strong><span>let na hřišti</span></div>
        <div><strong>{titles.length}</strong><span>titulů mistrů ČR</span></div>
        <div><strong>{medals.length}</strong><span>medailí v archivu</span></div>
      </div>

      <h3>Chceš se k nám přidat?</h3>
      <p>
        Přijď si to vyzkoušet – <strong>první 3 tréninky jsou zdarma</strong>. Mrkni na <Link to="/nabor/">nábor</Link> a{' '}
        <Link to="/treninky/">rozpis tréninků</Link>, nebo nám napiš na <a href={`mailto:${club.emails.nabor}`}>{club.emails.nabor}</a>{' '}
        či na <a href={club.social.facebook} target="_blank" rel="noreferrer">Facebook</a> a stav se na nejbližší trénink!
      </p>
      <NextTraining />
      <p>Neváhej a <a href="https://hrajfrisbee.cz/" target="_blank" rel="noreferrer">#hrajfrisbee</a>!</p>

      <h3>Poslední výsledky</h3>
      <ul className="result-list">{latest.map((r, i) => <ResultRow key={i} r={r} />)}</ul>
      <p><Link to="/vysledky/" className="button">Celý archiv výsledků →</Link></p>

      <figure className="poster">
        <img src={assets.naborPoster} alt="Nábor – plakát" loading="lazy" />
        <figcaption>Nábor</figcaption>
      </figure>
    </Page>
  )
}
