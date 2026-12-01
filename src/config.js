// Jediné místo pro obrázky a navigaci. Při revampu stačí vyměnit URL / přidat položky.
// Obrázky zatím hotlinkují původní WordPress – před vypnutím WP je stáhni do public/img/.
const WP = 'https://fujultimate.cz/wp-content/uploads'

export const assets = {
  headerHome: `${WP}/2023/06/cropped-01-2-1.jpg`,
  logoWhite: `${WP}/2020/03/fujface_300dpi_transparent_white-e1585513279590.png`,
  naborPoster: `${WP}/2023/04/final-OUTDOOR-1-724x1024.png`,
}

// Struktura menu kopíruje původní web (stejné URL kvůli SEO a starým odkazům).
// `isNew: true` = sekce, které na původním webu nebyly.
export const nav = [
  {
    label: { cs: 'O týmu', en: 'About' },
    children: [
      { to: '/', label: { cs: 'O nás', en: 'About us' } },
      { to: '/uspechy/', label: { cs: 'Úspěchy a výsledky', en: 'Achievements' } },
      { to: '/vysledky/', label: { cs: 'Archiv výsledků', en: 'Results archive' }, isNew: true },
      { to: '/hraci/', label: { cs: 'Hráči', en: 'Players' } },
      { to: '/flying-ultimate-junta/historie/', label: { cs: 'Historie', en: 'History' } },
      { to: '/fujarny/', label: { cs: 'FUJárna', en: 'FUJárna' } },
    ],
  },
  {
    label: { cs: 'Tréninky', en: 'Trainings' },
    children: [
      { to: '/treninky/', label: { cs: 'Kdy & Kde', en: 'When & Where' } },
      { to: '/nabor/', label: { cs: 'Přidej se k nám!', en: 'Join us!' } },
    ],
  },
  { to: '/nextgen-gallery/', label: { cs: 'Galerie', en: 'Gallery' } },
  { to: '/fujband/', label: { cs: 'Fujband', en: 'Fujband' } },
  { to: '/kontakty/', label: { cs: 'Kontakty', en: 'Contacts' } },
  { to: '/odkazy/', label: { cs: 'Odkazy', en: 'Links' } },
]
