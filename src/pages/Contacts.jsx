import { Page } from '../components/Page.jsx'
import club from '../data/club.json'

export default function Contacts() {
  return (
    <Page title="Kontakty">
      <p><strong>{club.legal.name}</strong><br />IČO: {club.legal.ico}</p>
      <p>Tým: <a href={`mailto:${club.emails.info}`}>{club.emails.info}</a><br />Nábor: <a href={`mailto:${club.emails.nabor}`}>{club.emails.nabor}</a></p>
      <h2>Výkonná rada</h2>
      <ul className="people">
        {club.board.map((p) => (
          <li key={p.email}><strong>{p.name}</strong><span>{p.role}</span><a href={`mailto:${p.email}`}>{p.email}</a></li>
        ))}
      </ul>
      <h2>Sítě</h2>
      <p>
        <a href={club.social.facebook} target="_blank" rel="noreferrer">Facebook</a> ·{' '}
        <a href={club.social.instagram} target="_blank" rel="noreferrer">Instagram</a> ·{' '}
        <a href={club.social.youtube} target="_blank" rel="noreferrer">YouTube</a> ·{' '}
        <a href={club.social.tymy} target="_blank" rel="noreferrer">Týmy</a>
      </p>
    </Page>
  )
}
