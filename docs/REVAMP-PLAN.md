# Plán revampu

Repo je záměrně **věrná kopie** původního webu (stejné URL, menu, layout Twenty Seventeen) – aby šlo nasadit hned bez rozbitých odkazů – a zároveň je postavené tak, aby se dalo předělat po částech.

## Fáze 0 – hotovo v tomhle repu
- [x] React + Vite, data oddělená od vzhledu (`src/data/*.json`)
- [x] Všechny původní URL zachované (SEO, staré odkazy z FB/IG)
- [x] **Archiv výsledků** `/vysledky/` – 2004–2026, filtry, medailový graf, export CSV, odkaz na zdroj u každého řádku
- [x] Úspěchy doplněné o 2024–2026 a staré tituly + Síň slávy
- [x] „Nejbližší trénink“ spočítaný podle data a sezóny (úvod, tréninky, nábor)
- [x] Historie jako časová osa, hledání v soupiskách, FAQ na náboru
- [x] SEO: meta description, OG, JSON-LD SportsTeam, sitemap, robots
- [x] Validace dat před buildem + import výsledků z vysledky.frisbee.cz

- [x] Sestavy 2025–2026 (25 turnajů) + profily hráčů `/hrac/:slug` s medailemi, tituly a G+A
- [x] Přehled všech hráčů `/hraci/` s řazením a hledáním

## Fáze 1 – obsah (bez designu)
- [ ] Doplnit sestavy před 2025 (prioritně tituly: HMČR 2025, MČR 2020, 2017, 2015)
- [ ] Ověřit FAQ na náboru a texty, které jsem doplnil (označeno v README)
- [ ] Nový plakát náboru 2026/27, aktuální header fotka
- [ ] Doplnit FUJárny 2023–2026, MČR 2006–2013, sjednotit 2019
- [ ] Soupisky na sezónu 2026/27, fotky hráčů do `public/players/`
- [ ] Stáhnout obrázky z WordPressu do `public/img/` a přepnout `src/config.js`

## Fáze 2 – design
- [ ] Nová vizuální identita: proměnné v `src/styles.css` (`--brand`, typografie)
- [ ] Homepage: hero s CTA „Přijď na trénink“, pás posledních výsledků, Instagram feed
- [ ] Galerie: migrace z NextGEN (Google Photos / Zonerama / Cloudinary), lightbox
- [ ] Dark mode, animace přechodů

## Fáze 3 – funkce
- [ ] Plná EN verze (texty do `src/i18n/` místo strojového překladu)
- [ ] Profil hráče (`/hrac/:slug`) – čísla, týmy, statistiky z vysledky.frisbee.cz
- [ ] Kalendář turnajů + export do Google Calendar (ICS)
- [ ] Přihláška na trénink (formulář → e-mail / Google Sheet)
- [ ] Automatický import výsledků (GitHub Action 1× týdně → PR)
- [ ] Headless CMS (Decap / Sanity), aby web mohli upravovat i netechnici

## Spuštění na fujultimate.cz
1. Nasadit na Vercel, ověřit na `*.vercel.app`
2. Zálohovat WordPress (export + `wp-content/uploads`)
3. Přepnout DNS domény na Vercel
4. Zkontrolovat 404 v Search Console
