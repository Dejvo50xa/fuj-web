# Obnova starých výsledků z Internet Archive

Do jara 2025 běžel na vysledky.frisbee.cz starý systém **Ultiorganizer** (URL typu `?view=teamcard&team=1444`). Po přechodu na nový systém zmizel, ale Internet Archive z něj má uloženo ~3 500 stránek (snímky z let 2024–2025).

## Co se podařilo obnovit (1. 12. 2026)
- **29 karet týmů F.U.J.** (sezóny INDOOR 2024, OUTDOOR 2024, INDOOR 2025, OUTDOOR 2025), z toho 23 se soupiskou včetně přihrávek a gólů.
- Konečná pořadí sezón OUTDOOR 2024, INDOOR 2025 a OUTDOOR 2025.
- Nové výsledky, které v archivu chyběly: **stříbro HMČR Mix 2024**, **juniorští mistři ČR U20 Open 2025**, MČR Mix 1. liga 2024 (4.), béčka v 2. a 3. lize, kvalifikace.

V `results.json` mají `"source": "archiv"` a odkaz na snímek, sestavy v `lineups.json` mají klíč `a<ID týmu>|<tým>`.

## Co v archivu není
- Sezóny před INDOOR 2024 – starý systém je zřejmě nepoužíval, nebo je archiv nezachytil.
- Soupisky HMČR Mix 2024 (1. liga), JHMČR 2023/24, Women 1. liga 2025 (karta týmu je uložená bez hráčů).
- Data turnajů – karty týmů je neuvádějí, proto mají řádky jen rok a poznámku se sezónou.

## Jak to zopakovat / rozšířit
1. Seznam uložených stránek: `https://web.archive.org/cdx/search/cdx?url=vysledky.frisbee.cz&matchType=domain&collapse=urlkey&fl=timestamp,original&filter=statuscode:200`
2. Stránka bez wayback lišty: `https://web.archive.org/web/<timestamp>id_/<původní URL>`
3. Zajímavé typy stránek: `view=clubcard&club=21` (klub F.U.J.), `view=teamcard&team=…` (soupiska + zápasy), `view=teams&season=2024O&list=bystandings` (pořadí), `view=playercard&player=…` (1 692 karet hráčů – historie po sezónách).
4. Fetch je nutné spouštět z prohlížeče na doméně web.archive.org (CORS); z běžného serveru funguje i `curl`.

## Karty hráčů (zpracováno)
Z 1 550 uložených karet hráčů je 185 hráčů F.U.J. Každá karta má tabulku *Season · Event · Team · Games · Passes · Goals*. Z nich jsou složené sestavy, které na kartách týmů chyběly:
- **HMČR Mix 2024** (stříbro) – 11 hráčů, F.U.J. B ve 2. lize – 11
- JHMČR U20 2023/24 – 10, kvalifikace JHMČR – 11, kvalifikace HMČR Women Praha 2023/24 – 10
- **HMČR Women 2025** a **JMČR U20 Open 2025** (titul) – jen 3, resp. 2 hráči → v datech `"partial": true`, na webu označené hvězdičkou.

Karty hráčů archiv uložil převážně v srpnu–listopadu 2024, proto je sezóna 2024/25 pokrytá slabě.
