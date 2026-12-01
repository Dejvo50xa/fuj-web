import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import club from '../data/club.json'

export default function History() {
  return (
    <Page title="Historie">
      <p className="lead">F.U.J. patří mezi nejstarší ultimate frisbee týmy v Česku. Založili ho v roce {club.founded} Američané pracující v Praze, postupně ho převzali skauti, studenti a gymnazisté – a z kroužku na Letné se stal klub s tituly mistrů republiky a účastí v Evropské lize.</p>
      <ol className="timeline">
        {club.history.map((h) => (
          <li key={h.year}><span className="yr">{h.year}</span><p>{h.text}</p></li>
        ))}
      </ol>
      <p>Podrobné výsledky najdeš v <Link to="/vysledky/">archivu výsledků</Link>.</p>
    </Page>
  )
}
