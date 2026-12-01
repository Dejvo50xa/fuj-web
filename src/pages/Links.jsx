import { Page } from '../components/Page.jsx'
import groups from '../data/links.json'

export default function Links() {
  return (
    <Page title="Odkazy">
      <div className="link-groups">
        {groups.map((g) => (
          <section key={g.group}>
            <h3>{g.group}</h3>
            <ul>{g.links.map(([label, url]) => <li key={url + label}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
          </section>
        ))}
      </div>
    </Page>
  )
}
