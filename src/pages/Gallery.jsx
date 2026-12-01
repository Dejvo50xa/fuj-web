import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import data from '../data/gallery.json'

export default function Gallery() {
  return (
    <Page title="Galerie">
      <div className="cards">
        {data.seasons.map((s) => (
          <Link key={s.slug} to={`/${s.slug}/`} className="card">
            <h3>Sezóna {s.label}</h3>
            <p>{s.albums.length} alb{s.videos ? ` · ${s.videos} videí` : ''}</p>
          </Link>
        ))}
      </div>
      <h3>Fotografové</h3>
      <ul>{data._meta.photographers.map((p) => <li key={p.name}><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></li>)}</ul>
    </Page>
  )
}

// Zachovává původní URL /sezona-2022-23/ atd. Alba zatím odkazují na původní NextGEN stránku.
export function GallerySeason({ fallback }) {
  const { slug } = useParams()
  const s = data.seasons.find((x) => x.slug === slug)
  if (!s) return fallback
  return (
    <Page title={`Sezóna ${s.label}`}>
      {s.albums.length === 0 && <p className="muted">Pro tuto sezónu zatím nejsou alba.</p>}
      <ul className="albums">
        {s.albums.map((a) => (
          <li key={a}><a href={`https://fujultimate.cz/${s.slug}/`} target="_blank" rel="noreferrer">{a}</a></li>
        ))}
      </ul>
      <p><Link to="/nextgen-gallery/">← Všechny sezóny</Link></p>
    </Page>
  )
}
