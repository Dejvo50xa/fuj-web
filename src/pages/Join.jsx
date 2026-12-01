import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { NextTraining } from '../components/NextTraining.jsx'
import club from '../data/club.json'

const FAQ = [
  ['Musím umět házet?', 'Ne. Naučíme tě všechno od základů – stačí chuť hrát v týmu.'],
  ['Kolik to stojí?', 'První 3 tréninky jsou zdarma, pak 150 Kč za trénink nebo sezónní paušál.'],
  ['Co si vzít?', 'Sportovní oblečení, kopačky nebo běžecké boty (venku), sálovky (hala), pití. Disk půjčíme.'],
  ['Od kolika let?', 'Juniorská skupina je pro 12–18 let, starší hrají s dospělými.'],
]

export default function Join() {
  return (
    <Page title="Přidej se k nám!">
      <p className="lead">Ultimate je pro každého, kdo chce hrát v týmu. Přijď si ho nezávazně vyzkoušet – <strong>první 3 tréninky jsou zdarma.</strong></p>
      <NextTraining />
      <h2>Kdo se může přidat</h2>
      <p>Tréninky jsou otevřené všem a dělí se na juniorskou skupinu (12–18 let) a skupinu pro starší hráče. Aktuální časy a místa najdeš na stránce <Link to="/treninky/">Kdy & Kde</Link>.</p>
      <h2>Co tě čeká v prvním roce</h2>
      <p>Tréninky a týmová soustředění, začátečnické a zábavné turnaje (třeba naše <Link to="/fujarny/">FUJárny</Link>) a celostátní Training Camp – víkend pro nové hráče z celé republiky. Šikovnější mohou zkusit kvalifikaci do české ligy nebo juniorské reprezentace.</p>
      <h2>Časté otázky</h2>
      <dl className="faq">{FAQ.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      <h2>Ozvi se</h2>
      <p>
        <a className="button" href={`mailto:${club.emails.nabor}?subject=Chci%20si%20zkusit%20tr%C3%A9nink`}>Napsat na {club.emails.nabor}</a>{' '}
        <a className="button ghost" href={club.social.instagram} target="_blank" rel="noreferrer">Instagram</a>{' '}
        <a className="button ghost" href={club.social.facebook} target="_blank" rel="noreferrer">Facebook</a>
      </p>
    </Page>
  )
}
