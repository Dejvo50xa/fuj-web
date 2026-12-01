import { Page } from '../components/Page.jsx'
import club from '../data/club.json'

export default function Fujband() {
  const b = club.fujband
  return (
    <Page title="Fujband">
      <p>{b.intro}</p>
      <p><a className="button" href={b.songbook} target="_blank" rel="noreferrer">Online zpěvník</a></p>
      <iframe title="Fujband na Spotify" src={b.spotifyEmbed} width="100%" height="380" loading="lazy" allow="encrypted-media" style={{ border: 0, borderRadius: 12 }} />
    </Page>
  )
}
