import { Page } from '../components/Page.jsx'
import data from '../data/fujarny.json'
import { fmtDate } from '../lib.js'

export default function Fujarna() {
  return (
    <Page title="FUJárny">
      <p>{data.intro}</p>
      <p><strong>Kde:</strong> <a href={data.venue.map} target="_blank" rel="noreferrer">{data.venue.name}</a></p>
      <div className="cards">
        {data.events.map((e) => (
          <section key={e.name} className="card static">
            <h3>{e.name} <small>{fmtDate(e.date)}</small></h3>
            <ol>{e.standings.map((t) => <li key={t} className={/^FUJ/.test(t) ? 'us' : ''}>{t}</li>)}</ol>
            <p className="muted">Spirit: {e.spirit}</p>
          </section>
        ))}
      </div>
    </Page>
  )
}
