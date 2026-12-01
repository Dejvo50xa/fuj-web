# fuj-web – nový web Flying Ultimate Junta

Kopie webu [fujultimate.cz](https://fujultimate.cz) (vzhled i funkce) v React + Vite, rozšířená o **archiv výsledků 2004–2026** a připravená na revamp.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # validace dat + produkční build do dist/
```

Nasazení: Vercel (Framework preset **Vite**). Rewrites pro SPA jsou ve `vercel.json`.

## Co je nového oproti původnímu webu
| | |
|---|---|
| `/vysledky/` | **Archiv výsledků** – 112 záznamů 2004–2026, filtry (divize, soutěž, rok, hledání), medailový graf, export CSV, zdroj u každého řádku |
| `/uspechy/` | původní tabulka po letech, doplněná o roky 2024–2026 a tituly 2004, 2005, 2011 + Síň slávy |
| úvod | statistiky klubu, poslední výsledky, **nejbližší trénink** (počítá se z rozpisu) |
| `/treninky/` | karty podle sezóny, aktuální sezóna je zvýrazněná |
| `/nabor/` | FAQ *(texty FAQ jsou návrh – ověřit)* |
| `/flying-ultimate-junta/historie/` | časová osa místo souvislého textu |
| `/list/open/`, `/list/women/` | hledání v soupisce, medaile u jména, proklik na profil |
| `/hraci/` | **všichni hráči a hráčky** (132) – hledání, řazení podle medailí / turnajů / bodů |
| `/hrac/<jmeno>/` | **profil hráče** – kde všude hrál, medaile, tituly, góly a asistence |
| sestavy | u výsledků od 2025 tlačítko „N hráčů“ → sestava s G+A, vyhledávání podle jména hráče |
| SEO | meta description, Open Graph, JSON-LD, sitemap.xml, robots.txt |

## Struktura
```
src/
  config.js          menu (stejné URL jako WP) a obrázky
  styles.css         vzhled – proměnné nahoře (barvy, písmo)
  lib.js             číselníky soutěží/divizí, pomocné funkce
  data/
    results.json     ← výsledky (hlavní zdroj pro /uspechy/ i /vysledky/)
    rosters.json     aktuální soupisky Open / Women
    lineups.json     sestavy na turnajích (klíč "<ID turnaje>|<tým>") + góly/asistence
    player-aliases.json  sjednocení jmen (Bára → Barbora…)
    trainings.json   rozpis tréninků, ceny, trenéři
    fujarny.json     turnaje FUJárna
    gallery.json     sezóny a alba
    club.json        kontakty, sítě, partneři, historie, Fujband
    links.json       stránka Odkazy
  pages/             jedna stránka = jeden soubor
  components/        Page layout, NextTraining, ResultRow
scripts/
  validate-data.mjs  spouští se před buildem
  import-vysledky.mjs stáhne umístění F.U.J. z vysledky.frisbee.cz
docs/
  ARCHIV-OBNOVA.md   jak byly obnoveny výsledky a sestavy ze starého systému (Internet Archive)
  RESEARCH.md        rešerše původního webu a zdrojů výsledků
  REVAMP-PLAN.md     plán redesignu po fázích
```

## Jak přidat výsledek
Do `src/data/results.json` přidej řádek:
```json
{ "year": 2027, "date": "2027-02-21", "season": "indoor", "comp": "hmcr", "division": "open",
  "event": "Halové MČR", "location": "Brno", "place": 1, "team": "F.U.J.",
  "note": "finále 12:10", "source": "vysledky", "url": "https://vysledky.frisbee.cz/tournaments/…" }
```
Nebo nech skript najít nové turnaje: `npm run import:vysledky` → `scripts/out/vysledky-candidates.json`, zkontroluj a zkopíruj.
`npm run build` tě upozorní na překlep v `comp`/`division` nebo na duplicitu.

## Jak přidat sestavu
1. `npm run import:vysledky` stáhne z vysledky.frisbee.cz i soupisky → `scripts/out/lineups-candidates.json`.
2. Zkopíruj sestavu do `src/data/lineups.json` a u výsledku v `results.json` doplň `"lineup": "<ID turnaje>|F.U.J."`.
3. Starší turnaje (před sezónou 2023/24) zadej ručně ve stejném formátu `[číslo, "Jméno Příjmení", góly, asistence]` s `"stats": false`, pokud statistiky nejsou.
4. Pokud se hráč objeví pod dvěma jmény, přidej řádek do `player-aliases.json`.

Profily hráčů a počty medailí se počítají automaticky (medaile = umístění 1–3 mimo kvalifikace).

## Jak změnit tréninky na novou sezónu
Uprav jen `src/data/trainings.json` (časy, místa, odkaz na mapu, `indoorMonths`). Widget „Nejbližší trénink“ se přepočítá sám.

## Známé TODO
- Obrázky se zatím načítají z původního WordPressu – před vypnutím WP je přesunout do `public/img/` (viz `src/config.js`).
- Alba galerie odkazují na původní NextGEN stránky.
- EN verze překládá zatím jen menu a úvod.
- Viz `docs/REVAMP-PLAN.md`.
