# Cross-review: Festival of Darkness 2 (tým 111)

Hodnotitelé: Tomáš Stýblo, David Materna, Matěj Procházka, Jaroslav Kraj · Datum: 8. 12. 2026 · Hodnoceno: složka `web/` (CZ/EN)

## 1. Metodika

- Prostředí: Chrome (Playwright), desktop 1280 px a mobil 375 px s dotykem, lokální server nad `web/`.
- Metoda 1, kognitivní průchod: dva klíčové scénáře ze specifikace (+ doplňkově scénář 3).
- Metoda 2, heuristická evaluace: 10 heuristik Nielsena (H1–H10) na všech stránkách.
- Základní přístupnost: kontrast a čitelnost ve světlém i tmavém režimu, velikost dotykových ploch na mobilu.
- Zaměření: jen to, čeho si uživatel všimne na první pohled, a to, co brání projít scénáře ze specifikace.
- Závažnost:
  - **kritický:** znemožní scénář,
  - **významný:** scénář výrazně zdrží nebo zkomplikuje,
  - **drobný:** kosmetický problém.

## 2. Scénáře

- **S1 – Prší, kdo hraje dnes večer v krytém Lunar Dome (mobil):**
  1. Program
  2. tlačítko Lunar Dome Tonight
  3. 7 setů pro dnešek se štítky LIVE NOW / UP NEXT
  - ✅ Splněno na 2 klepnutí.
- **S2 – Plán víkendu bez kolizí (desktop):**
  1. Program
  2. Pátek
  3. `+ Add` u Starlight Odyssey (23:30–00:45) a Analog Void (00:05–01:25)
  4. objeví se varování o kolizi
  5. v My Schedule zůstane i po F5
  6. po odebrání jednoho setu kolize zmizí
  - ✅ Splněno, detekce kolizí přes půlnoc funguje.
- **S3 – Z nádraží na festival (mobil):** Info → jízdní řád shuttle, ověření příjezdu vlaku, pěší trasa. ✅ Bez problémů v toku úkolu.

## 3. Nálezy

Kritický nález jsme nenašli.

| # | Nález (kde) | Závažnost | Jak zjištěno | Zdůvodnění | Návrh úpravy |
| :-: | :--- | :---: | :--- | :--- | :--- |
| **N1** | Mobilní menu by mělo mít Můj plán | Významný | Kontrola mobilního menu při 375 px | Můj plán je pro zákazníka důležitější a použije ho dřív, než si koupí vstupenky (Tickets) | V mobilní verzi prohodit Tickets (spodní menu) a Můj plán (hvězdička v hlavičce) |
| **N2** | Stránky působí přeplácaně, hlavně Program: nad samotným programem je hero, modrý box *Rain or need a roof?* s modrým tlačítkem, oranžové zářící tlačítko *Open My Schedule ( 0 )*, počítadlo *0 saved in My Schedule* (podruhé totéž číslo), *Clear Saved* a tři skupiny filtrů (dny, pódia a čas, žánry) | Významný | Heuristika H8, první dojem při otevření stránky (desktop i mobil) | Několik výrazných prvků různých barev soupeří o pozornost a není jasné, co udělat jako první. Samotný program začíná až pod tím vším (H8 Estetický a minimalistický design) | Nechat jedno hlavní tlačítko, sloučit počítadlo s tlačítkem Můj plán, méně používané filtry (žánry) sbalit, hero na podstránkách zmenšit |
| **N3** | Světlý a tmavý režim se neaplikuje na všechny stránky najednou: po přepnutí a kliknutí na jinou položku menu se vrátí původní režim | Významný | Ruční procházení webu ve Firefoxu (v Chrome se nezopakovalo) | Uživatel musí režim přepínat znovu na každé stránce (H3, H4) | Zvolený režim uložit a použít na všech stránkách |
| **N4** | Uložení se jmenuje různě: `+ Add / In Plan`, `☆ Add / Saved`, `Oblíbené`, `Můj plán` | Drobný | Heuristika H4, výpis tlačítek | Uživatel neví, jestli jde o totéž | Jeden pojem a jedna ikona všude |
| **N5** | Různé názvy stejné stránky: *Practical Info / Info / Info & Search*, *Overview / Home*. V CZ logo *Festival Temnoty 2*, ale nadpis *Festival of Darkness 2* | Drobný | Heuristika H4, porovnání menu a nadpisu | Neshoda odkazu a nadpisu mate orientaci | Sjednotit názvy |
| **N6** | Malé dotykové plochy: jména v `search.html` (20 px), *Copy address & GPS* (22 px) | Drobný | Vizuálně na mobilu, ověřeno měřením při 375 px | Na telefonu se do odkazů špatně trefuje, tým to sám přiznává (WCAG 2.5.8) | `min-height: 44px` / větší padding |
| **N7** | V Můj plán se po kliknutí na *Remove* set hned smaže a nejde to vrátit | Drobný | Průchod S2, krok 6 | Omylem odebraný set musí uživatel znovu hledat v programu (H3) | Po odebrání krátká hláška s tlačítkem „Vrátit zpět“ |

## 4. Co je dobře

- Rychlé tlačítko pro kryté pódium, které pozná aktuální den.
- Detekce kolizí přes půlnoc.
- Ukládání jen přes tlačítko.
- Dobrý kontrast a čitelnost ve světlém i tmavém režimu.
- Žádné přetékání na mobilu.
- Kvalitní informace o dopravě z nádraží.

AI jsme použili jako pomocný nástroj. Každý nález jsme ověřili v prohlížeči.
