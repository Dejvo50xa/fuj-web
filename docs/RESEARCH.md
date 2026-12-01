# Rešerše: fujultimate.cz (stav k 1. 12. 2026)

## Technologie původního webu
- **WordPress**, šablona **Twenty Seventeen** (písmo Libre Franklin, bílé menu pod velkým header obrázkem, layout „nadpis vlevo, obsah vpravo“).
- Pluginy: **SportsPress 2.7.16** (soupisky `/list/open/`, `/list/women/`), **NextGEN Gallery** (alba po sezónách), **TranslatePress** (přepínač CZ/EN, `/en/`).
- Barvy: text `#333`, odkazy `#222` s podtržením přes box-shadow, bílé pozadí. Klubová zelená jen v dresech a fotkách (v novém webu `--brand: #1f5c3f`).
- Obrázky: header `2023/06/cropped-01-2-1.jpg`, logo `2020/03/fujface_300dpi_transparent_white…png`, plakát náboru `2023/04/final-OUTDOOR-1-724x1024.png`, loga ČAU a Prahy.

## Mapa stránek (všechny URL jsou v novém webu zachované)
| Menu | URL | Obsah |
|---|---|---|
| O týmu → O nás | `/` | uvítání, výzva k náboru, plakát „Nábor 2023“, odkazy na tréninky, e-mail, FB, #hrajfrisbee |
| O týmu → Úspěchy a výsledky | `/uspechy/` | tabulka 2014–2023 (rok · umístění · soutěž · divize) |
| O týmu → Hráči | `/hraci/` → `/list/open/`, `/list/women/` | SportsPress tabulky #, Hráč, Přezdívka (36 Open, 24 Women, část s fotkou) |
| O týmu → Historie | `/flying-ultimate-junta/historie/` | text o založení 1999 až po spojení s 3SB a Žlutou Zimnicí |
| O týmu → FUJárna | `/fujarny/` | turnaj pro začátečníky na Kotlářce; výsledky 3 Fujáren 2022/23 |
| Tréninky → Kdy & Kde | `/treninky/` | venkovní 2025 + halová 2025/26, cena 150 Kč, QR platba, trenéři |
| Tréninky → Přidej se k nám! | `/nabor/` | otevřené pro všechny, junioři 12–18, 3 tréninky zdarma, první rok, video |
| Galerie | `/nextgen-gallery/` + `/sezona-2022-23/` … `/2006-07/` | 15 sezón, ~120 alb, YouTube videa, fotograf Karel Tvrdík (Zonerama) |
| Fujband | `/fujband/` | kapela od 2013, zpěvník, 2× Spotify embed |
| Kontakty | `/kontakty/` | Flying Ultimate Junta z.s., IČO 22852867, výkonná rada, e-maily |
| Odkazy | `/odkazy/` | média, Fujband, ČAU, spřátelené týmy, foto, partneři |

## Nalezené problémy (vstup pro revamp)
1. **Zastaralý obsah:** Úspěchy končí MČR 2023, FUJárny 2022/23, galerie sezónou 2022/23, plakát „Nábor 2023“ ukazuje jiné místo (Podvinný mlýn) než aktuální rozpis (Marjánka / Hanspaulka).
2. **Chybí výsledky 2024–2026** – přitom jde o nejúspěšnější období: halový double 2025 (Open + Mix), stříbro na plážovém ME klubů 2025, TOP 8 plážové MS klubů 2024, **mistři ČR Open 2026**.
3. **Chybí výsledky před 2014** – tituly MČR Open 2004, 2005 a Mix 2011 nejsou na stránce Úspěchy vůbec.
4. **Nesrovnalost:** stará stránka uvádí MČR Open 2019 „1. a 4. místo“, ČAU vede mistra 2019 jako 3SB (pravděpodobně spojený tým). Ověřit a sjednotit.
5. Smíšené `http://` odkazy (nábor, plakát) → mixed content; v `mailto:` u náboru je mezera navíc.
6. V Odkazech je „Tumblr“, který vede na fuj.tymy.cz.
7. Soupisky bez sezóny a s duplicitními čísly (14, 22 v Openu; 28 ve Women).
8. Žádná meta description, Open Graph ani strukturovaná data; anglická verze je strojová (TranslatePress).
9. Stránka Hráči neobsahuje žádný obsah kromě dvou odkazů.

## Zdroje historických výsledků
- **vysledky.frisbee.cz** – oficiální výsledkový systém ČAU od sezóny 2025 (tournament ID 28–85). Skript `npm run import:vysledky` z něj tahá umístění F.U.J.
- **czechultimate.cz/mistrovstvi-republiky** – tabulka mistrů ČR 1994–2026 (venkovní Open/Women/Mixed).
- **czechultimate.cz/archiv** – články s výsledky halových, plážových a juniorských MČR 2023–2026 a mezinárodních akcí.
- **euf.ultimatecentral.com/t/fuj** – EUCF/EUCR historie; chráněno Cloudflare, ručně doplnit 2016–2022 detaily.

## Sestavy
- **2025–2026:** 25 sestav F.U.J. / F.U.J. B z vysledky.frisbee.cz (`/tournaments/<id>/team/<id>/roster/`), včetně gólů a asistencí tam, kde je turnaj vedl. U kvalifikací a části turnajů jsou jen jména.
- **2023/24–2024/25:** obnoveno ze starého systému přes Internet Archive – 23 sestav, viz `docs/ARCHIV-OBNOVA.md`.
- **Před 2023/24:** nejsou veřejně dostupné strojově – Ultimate Central (EUCF/EUCR soupisky) je za Cloudflare ochranou, starý evidenční systém ČAU (evidence.czechultimate.cz) nejde načíst. Zdroje k ručnímu doplnění: soupisky na Ultimate Central, fotky týmů z galerií, archiv fuj.tymy.cz, paměť hráčů.
- Halové MČR leden–únor 2025 (zlato Open i Mix) ve vysledky.frisbee.cz ještě nejsou → sestavy chybí, stojí za to doplnit ručně jako první.

## Co ještě dohledat ručně
- Umístění na MČR 2006–2013 (mimo tituly) a EUCF 2014–2018 detaily (místa konání).
- Divize F.U.J. na EBUCC 2025 v Gdaňsku (článek ČAU ji neuvádí).
- Junioři 2023 a JMČR 2025–2026 (F.U.J. v top 3 není).
- FUJárny po sezóně 2022/23.
