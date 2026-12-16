# Finální dokumentace projektu: Festival of Darkness 2 (`documentation.md`)

**Projekt:** Festival of Darkness 2 (`WebDesignFestival`)  
**Ročník / Termín / Lokalita:** 2. ročník | 10.–12. července 2026 | Sedlec, Kutná Hora, Česká republika  
**Tým:** Ondřej Malík (vedoucí projektu), David Kostera, František Josef Jankovský, Martin Karásek  
**Živá verze (GitHub Pages):** [ondrejmalik.github.io/WebDesignFestival](https://ondrejmalik.github.io/WebDesignFestival/)  
**Zdrojový repozitář:** [github.com/ondrejmalik/WebDesignFestival](https://github.com/ondrejmalik/WebDesignFestival)  
**Datum finálního odevzdání:** 16. prosince 2026

> **Jak spustit web:** Otevřete `web/index.html` přímo v libovolném moderním prohlížeči (`file:///` nebo lokální HTTP server). Web je 100% klientské řešení (čisté HTML5, CSS3 a vanilla JavaScript) bez Node.js, build kroku, databáze či backendu. Původní wireframe prototyp z Cvičení 3 lze spustit otevřením `prototype/index.html`.

---

## 1. Vývoj projektu a změny

### 1.1 Přehled hlavních verzí a milníků

1. **Cvičení 1–2 (Projektová specifikace a datová základna):**
   - Definice identity fiktivního 3denního hudebního a audiovizuálního festivalu v Kutné Hoře (`project-specification.md`), cílových skupin, informační architektury, 3 klíčových uživatelských scénářů (S1 kryté pódium za deště, S2 osobní plán bez časových kolizí, S3 doprava z nádraží *Kutná Hora hl.n.*) a konzistentní datové základny (`data.xml` a `data.json`: 3 dny, 2 scény – *Solar Horizon Stage* a *Lunar Forest Dome*, 60 účinkujících, 60 programových položek).
2. **Cvičení 3 (UX návrh a wireframe prototyp – složka `prototype/`):**
   - Návrh 10 rozvržení a sloučení nejlepších prvků do interaktivního mobile-first wireframe prototypu se spodním palcovým dokem, filtrováním programu, ukládáním do `localStorage` a přepínáním CZ/EN.
3. **Cvičení 4 (První funkční implementace a zpětná vazba vyučujícího):**
   - Implementace 8 propojených stránek, bilingvního slovníku, detekce časových kolizí přes půlnoc (`hodina < 8` se přičítá `+24 h`) a českého 3pádového skloňování (`formatCzPlural`).
   - Na základě zpětné vazby vyučujícího (*„Still a prototype!“*, chybějící `<time>` a `<label>`, hamburger na desktopu, kliknutí kamkoli do buňky programu místo tlačítka, chybějící reálná měření CWV/WCAG) proběhl zásadní posun do produkčního vizuálního návrhu.
4. **Cvičení 5 (Paralelní návrh 11 vizuálních směrů → výběr Designu 4 a review-ready `web/`):**
   - Vytvořili jsme 11 vizuálních variant nad společnou funkční vrstvou (`festival-data.js`, `festival-core.js`, `festival-pages.js`) a z nich po srovnání čitelnosti, kontrastu a použitelnosti vybrali **Design 4** (eventový/ticketingový styl inspirovaný Eventbrite).
   - Přidali jsme 9. stránku `tickets.html` (katalog vstupenek s klientským košíkem), sémantické `<time datetime="...">`, `<label for="...">` ke všem vstupům, synchronní `<head>` skript proti problikávání tmavého režimu (FOUC), JSON-LD strukturovaná data a `web/llms.txt`.
   - Opravili jsme vysoký CLS (pokles z `0,49–0,58` na `0,0000`) rezervací minimální výšky `.fod-mount`.
5. **Cvičení 6 (Průběžné opravy z týmové a prezentační zpětné vazby – `progress-05.md`):**
   - Optické vycentrování navigačních odznaků, odstranění zdvojeného počtu položek v košíku, přidání přístupného potvrzovacího dialogu před vyprázdněním košíku (`role="dialog"`, `Esc`), přímý číselný vstup kusů vstupenek, náhrada nevýrazných barevných teček pódií kontrastními textovými odznaky **SH / LF** (WCAG 1.4.1), přidání fotogalerie s lightboxem v detailu interpreta, rozbalovací vyhledávání v hlavičce (`/` i `Ctrl+K`), srozumitelnější popis exportu `.ics`, zjednodušení hlavičky (odebrání nadbytečného tlačítka *Přehled* ve prospěch aktivního loga a převedení přepínače motivu na ikonu).
6. **Po Cvičení 6 (Finální zapracování oficiálního cross-review od týmu 111 – `N1`–`N7`):**
   - Kompletní zapracování všech 7 nálezů z `review/received-review.md` (prohození mobilního doku a hlavičkové ikony, zásadní odlehčení stránky *Program* a zmenšení hero sekcí podstránek, oprava persistence motivu/jazyka ve Firefoxu i přes `file:///` a `bfcache`, sjednocení terminologie ukládání a názvů stránek i značky v CZ, zvětšení dotykových ploch na `>= 44 px` na mobilu, přidání funkce *Vrátit zpět / Undo* v *Mém plánu*).
   - Doplňkové opravy z finálního auditu: sjednocení kontaktního e-mailu na `info@festivaltemnoty.cz` v `web/js/festival-data.js`, odstranění nadbytečného XHTML lomítka `/>` u `<img>` v `web/index.html` a zvýšení kontrastu odznaku `.fod-status-badge.is-clean` v `my-schedule.html` ze `4,39:1` na `> 8,5:1` (`#14532d` na `#e3f4e9`).

### 1.2 Soulad se závazným východiskem (Cvičení 1–2)

Všech 6 původních sekcí z `project-specification.md`, identita festivalu, cílové skupiny, 3 uživatelské scénáře i kompletní datová základna (3 dny, 2 pódia, 60 účinkujících, 60 vystoupení) zůstaly zachovány beze změny (100% datová shoda mezi `data.xml`, `data.json` a `web/js/festival-data.js`). Rozšíření o samostatnou stránku `search.html`, detail interpreta `artist-detail.html` a klientský přehled vstupenek `tickets.html` přímo naplňuje požadavek zadání na vyhledávání a detail účinkujících a vychází z průběžných konzultací a cross-review (rozsah odchylek vůči původní specifikaci nepřekračuje povolených ~15 %).

---

## 2. Cross-review

Oficiální cross-review obdržené od týmu 111 (Tomáš Stýblo, David Materna, Matěj Procházka, Jaroslav Kraj; 8. 12. 2026) je v plném znění přiloženo v `review/received-review.md`. Recenzenti nenašli žádný kritický nález, všechny 3 scénáře (S1–S3) prošly a identifikovali 3 významné (`N1`–`N3`) a 4 drobné (`N4`–`N7`) nálezy. Všech 7 nálezů jsme přijali a zapracovali:

| Připomínka | Závažnost | Rozhodnutí | Provedená změna / zdůvodnění odmítnutí |
| :--- | :---: | :---: | :--- |
| **N1 – Mobilní menu nemá *Můj plán***: ve spodním mobilním menu bylo místo *Mého plánu* tlačítko *Tickets*, zatímco *Můj plán* byl jen hvězdička v hlavičce. | Významný | Přijato a zapracováno | Ve všech 9 HTML stránkách (`web/*.html`) jsme v `.bottom-nav-dock` prohodili 5. položku z *Tickets* na **Můj plán / My Schedule** (hvězdička + živý odznak počtu uložených setů `.nav-badge-count`). V mobilní horní hlavičce `.eb-header-actions` (`web/js/festival-core.js`, `web/css/overrides.css`) jsme původní hvězdičku nahradili ikonou **Vstupenky / Tickets** (`.fod-mobile-tickets-btn`, `44×44 px`) s živým odznakem košíku `.fod-cart-badge`, takže obě funkce jsou dostupné jedním klepnutím. |
| **N2 – Stránky působí přeplácaně, hlavně *Program***: velký hero, modrý box *Rain or need a roof?*, zářící oranžové *Open My Schedule (0)*, duplicitní počítadlo *0 saved in My Schedule*, *Clear Saved* a všechny 3 skupiny filtrů rozbalené. | Významný | Přijato a zapracováno | 1) Zmenšili jsme hero podstránek `.eb-program-hero` z `234 px` na **`127 px`** (desktop) a z `216 px` na **`120 px`** (mobil). 2) Zrušili jsme samostatný modrý informační box `.fod-rain-quickbar` a ponechali **jediné hlavní akční tlačítko** *Lunar Dome dnes večer (Kryté)* (`#quick-lunar-btn`). 3) Odstranili jsme duplicitní počítadlo a sloučili jej do klidného sekundárního tlačítka `★ Můj plán (0)` (stejně i na `artists.html`); tlačítko *Vymazat plán* se zobrazí až při `> 0` uložených setech. 4) Žánrové filtry (`<details id="fod-more-filters">`) jsou ve výchozím stavu sbalené na mobilu i desktopu. Výsledek: začátek první karty programu se posunul na desktopu z `1 101 px` na **`734 px`** (první vystoupení je vidět nad foldem) a na mobilu z `1 454 px` na **`1 194 px`**, přičemž Scénář 1 zůstává na 2 klepnutí. |
| **N3 – Světlý/tmavý režim se neudrží napříč stránkami ve Firefoxu**: po přepnutí motivu a kliknutí na jinou položku menu se vrátil původní režim (v Chrome se nezopakovalo). | Významný | Přijato a zapracováno | Diagnostikovali jsme dvě příčiny: (1) Firefox při otevírání z disku (`file:///`) izoluje `localStorage` pro každý HTML soubor zvlášť (`privacy.file_unique_origin = true`); (2) chyběla obnova motivu při návratu z `bfcache` (`pageshow`). Do synchronního `<head>` skriptu všech 9 HTML, `web/js/festival-core.js` a `web/js/lang.js` jsme doplnili sdílený přenos stavu přes `window.name` (`FOD2_STATE:{theme,lang}`) pro protokol `file:` (při zachování `localStorage` pro HTTP/HTTPS) a přidali `pageshow` listener. Ověřeno automatickým Playwright testem přes `file:///` se simulovaným vymazáním `localStorage` mezi stránkami. |
| **N4 – Nejednotné názvy a ikony ukládání**: `+ Add / In Plan`, `☆ Add / Saved`, `Oblíbené`, `Můj plán`. | Drobný | Přijato a zapracováno | Sjednotili jsme texty i ikony napříč všemi stránkami (`web/js/festival-pages.js`, `web/js/lang.js`): všude na kartách (Program, Účinkující, Pódia, Vyhledávání) je jednotné **`☆ Přidat` / `★ V plánu`** (EN: **`☆ Add` / `★ In Schedule`**), v detailu interpreta **`☆ Přidat do Mého plánu` / `★ V Mém plánu`**, a filtry/tlačítka *Oblíbené / Saved* byly sjednoceny na **`★ Jen můj plán`** / **`Vymazat plán`** (EN: **`★ My Schedule Only`** / **`Clear Schedule`**). |
| **N5 – Různé názvy stejné stránky a název festivalu v CZ**: *Practical Info / Info / Info & Search*, *Overview / Home*; v CZ logo *Festival Temnoty 2* vs. nadpis *Festival of Darkness 2*. | Drobný | Přijato a zapracováno | Sjednotili jsme vlastní název festivalu všude v CZ i EN na **`Festival of Darkness 2`** (logo v hlavičce, patička, `<h1>`, `<title>`, JSON-LD). Úvodní stránku jsme sjednotili na **`Domů` / `Home`** (drobečky, patička, mobilní dok) a stránku praktických informací na **`Praktické info` / `Practical Info`** (`<title>`, `<h1>`, menu, drobečky, patička; v 66px mobilním doku krátce `Info` bez ořezu). |
| **N6 – Malé dotykové plochy na mobilu (`375 px`)**: jména interpretů v `search.html` (`19–20 px`), tlačítko *Copy address & GPS* (`22 px`). | Drobný | Přijato a zapracováno | V `web/css/overrides.css` jsme pro odkazy jmen v `search.html`, `program.html`, `artists.html` a `stages.html` (na mobilu `<= 768 px`), pro tlačítko `#fod-copy-venue-btn`, mapové odkazy `.fod-inline-links a`, kotvy `.fod-simple-jump a` i drobečkovou navigaci `.fod-breadcrumbs a` nastavili `min-height: 44px` a vertikální padding. Měření při `375 px` potvrdilo všechny cílové prvky na **`>= 44 px`** při `0 px` horizontálního přetékání (WCAG 2.5.8). |
| **N7 – V *Můj plán* tlačítko *Remove* set hned smaže bez možnosti návratu**. | Drobný | Přijato a zapracováno | Rozšířili jsme `showToast()` v `web/js/festival-core.js` o interaktivní akční variantu (`.fod-toast.is-action` s `pointer-events: auto`, pozastavením odpočtu při najetí/fokusu a zavřením `×`). Po odebrání vystoupení v `web/my-schedule.html` se na 6 sekund zobrazí hláška s tlačítkem **`Vrátit zpět` / `Undo`**, které jedním kliknutím vrátí set na původní pozici v `localStorage`, přepočítá kolize i odznaky. |

*(Pozn.: Před oficiálním cross-review týmu 111 bylo navíc v průběhu Cvičení 5–6 zapracováno 9 dalších UX oprav košíku, galerie interpreta, vyhledávání v navigaci a kontrastních odznaků pódií SH/LF – detailní srovnání se snímky před/po je v `progress-05.md`.)*

---

## 3. Postup práce

### 3.1 Fáze a použité nástroje

- **Verzování a CI/CD:** Git + GitHub (`ondrejmalik/WebDesignFestival`), lokální git `pre-push` hook, 3 GitHub Actions workflows (`ci.yml` pro automatický guard na PR/push, `data-validation.yml` pro validaci XML/JSON a `deploy.yml` s deployment gate pro GitHub Pages).
- **Kód a data:** čisté HTML5, CSS3 (vlastní CSS proměnné pro světlý a tmavý motiv, CSS Grid/Flexbox, `prefers-reduced-motion`), vanilla JavaScript (ES6+, bez externích runtime knihoven), zdrojová data v `data.xml` / `data.json`.
- **Automatizované testování a audit:** Node.js testovací sada `tests/guard.js` (smoke test + UTF-8/odkazy, jazykový test `lang_test.js` pro 1:1 paritu 138 bilingvních klíčů a `formatCzPlural`, 6 Playwright E2E speců v Chromiu) + `@axe-core/playwright` (WCAG 2.2 AA) + `PerformanceObserver` pro Core Web Vitals.

### 3.2 Zásadní návrhová a technická rozhodnutí

- **Jedna sdílená datová a funkční vrstva bez build kroku:** data z `data.xml` / `data.json` jsou převedena do čistého JS objektu `window.FESTIVAL_DATA` v `web/js/festival-data.js`, takže web funguje bez CORS chyb i při přímém otevření z disku (`file:///`).
- **Bezpečná práce s časem přes půlnoc:** noční vystoupení mezi `00:00` a `07:59` se v `timeToMinutes()` posouvají o `+24 h`, takže detekce časových kolizí (např. *Starlight Odyssey* `23:30–00:45` vs. *Analog Void* `00:05–01:25`) funguje bezchybně přímo v programu i v *Mém plánu*.
- **Navigace podle kontextu zařízení:** na desktopu (`> 960 px`) přímá horizontální lišta bez hamburgeru (s rozbalovacím vyhledáváním a ikonovým přepínačem motivu pro udržení čistoty dle Millerova zákona); na mobilu (`<= 960 px`) 5položkový spodní palcový dok (`Artists | Info | Home | Program | My Schedule`) a v horní hlavičce kompaktní 44px akce (`Vstupenky`, `Hledat`, `Motiv`, `Jazyk`).
- **Ochrana proti XSS a nechtěným klikům:** veškerý dynamicky vykreslovaný text a vyhledávací dotazy procházejí funkcí `escapeHtml()`; ukládání do plánu reaguje výhradně na explicitní tlačítko, nikoli na kliknutí do celé karty; mazání košíku chrání modální potvrzení a odebrání setu v *Mém plánu* chrání okamžitá akce *Vrátit zpět*.

### 3.3 Aktuální trendy, best practices, WCAG 2.2 AA, Core Web Vitals a SEO / AEO / GEO

Při návrhu a finálním auditu jsme vycházeli z aktuálních zdrojů: [W3C WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), [Google web.dev – Core Web Vitals](https://web.dev/articles/vitals), [Schema.org](https://schema.org/) a doporučení pro AEO/GEO ([llms.txt](https://llmstxt.org/)) a UX trendy ([WebOptim.cz](https://www.weboptim.cz/blog/web-design-trendy)).

**Implementace SEO a optimalizace pro AI agenty / generativní vyhledávání (AEO / GEO):**
- **Sémantické HTML5 a čistá hierarchie:** každá stránka má právě jedno `<h1>`, korektní hierarchii `h1–h3` bez přeskakování úrovní, orientační body `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>`, sémantické `<time datetime="ISO-8601">` u všech časů vystoupení i jízdního řádu shuttle busu, tabulku výhradně pro jízdní řád a explicitní `<label for="...">` u všech vstupů (`0` neoznačených polí, `0` inline `style=""`, `0` duplicitních `id`).
- **Stránková metadata:** všech 9 stránek má unikátní `<title>`, konkrétní `<meta name="description">`, `<meta name="viewport">` a Open Graph tagy (`og:title`, `og:description`, `og:type`, na úvodní stránce i `og:image`).
- **Strukturovaná data (JSON-LD) v souladu s viditelným obsahem:** na každé stránce je validní `<script type="application/ld+json">` – `MusicFestival` + `WebSite` (`SearchAction`) na `index.html`, `EventSeries` na `program.html`, `CollectionPage` na `artists.html`, `FAQPage` (3 reálné otázky a odpovědi z viditelného obsahu) na `practical-info.html`, `SearchResultsPage` na `search.html` atd.
- **Podpora pro AI agenty (`web/llms.txt`):** soubor `web/llms.txt` poskytuje LLM crawlerům a agentům stručný strukturovaný přehled festivalu, termínu, obou scén, dopravy z nádraží, cen vstupenek a mapu všech 9 klíčových stránek.

**Finální naměřené hodnoty Core Web Vitals a WCAG 2.2 AA po zapracování `N1`–`N7`** (Playwright Chromium `1280×800`, `@axe-core/playwright` s pravidly `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, vč. naplněného stavu `my-schedule.html`):

| Stránka (`web/`) | TTFB (ms) | FCP (ms) | LCP (ms) | CLS | DOM uzly | `<time>` elementy | Axe WCAG 2.2 AA (Light / Dark) |
| :--- | --: | --: | --: | --: | --: | --: | :---: |
| `index.html` | 3,3 | 64 | 64 | **0,0000** | 318 | 12 | **0 / 0** |
| `program.html` | 1,5 | 32 | 32 | **0,0000** | 1 554 | 200 | **0 / 0** |
| `artists.html` | 2,4 | 32 | 32 | **0,0000** | 1 113 | 120 | **0 / 0** |
| `artist-detail.html?id=perf-01` | 2,3 | 32 | 32 | **0,0000** | 314 | 4 | **0 / 0** |
| `stages.html` | 1,8 | 56 | 56 | **0,0000** | 427 | 40 | **0 / 0** |
| `practical-info.html` | 1,7 | 28 | 28 | **0,0000** | 363 | 12 | **0 / 0** |
| `my-schedule.html` (s uloženými sety) | 1,6 | 32 | 32 | **0,0000** | 255 | 4 | **0 / 0** |
| `search.html` | 1,9 | 24 | 24 | **0,0000** | 1 017 | 120 | **0 / 0** |
| `tickets.html` | 1,9 | 44 | 44 | **0,0000** | 671 | 0 | **0 / 0** |
| **Cíl Google „Good“ / WCAG** | **≤ 800** | **≤ 1 800** | **≤ 2 500** | **≤ 0,100** | **≤ 2 500** | **Ano** | **0 / 0** |

Dále ověřeno v mobilním viewportu `375×812` (CZ i EN): **`0 px` horizontálního přetékání** na všech 9 stránkách, všechny kontrolované dotykové plochy (`search.html` jména interpretů, `practical-info.html` *Copy address & GPS*, mapové a kotvové odkazy, drobečková navigace, hlavičková tlačítka a spodní dok) mají výšku **`>= 44 px`**.

### 3.4 Spolupráce v týmu

Práce probíhala v 4členném týmu přes sdílený GitHub repozitář s rozdělením odpovědností a pravidelným vzájemným review:
- **Ondřej Malík** – vedení projektu, datová a aplikační architektura (`festival-core.js`, `festival-pages.js`), testovací guard a CI/CD pipeline (GitHub Actions, GitHub Pages), integrace finálních oprav.
- **David Kostera** – specifikace, informační architektura, vizuální ladění komponent, zpracování podkladů pro průběžné prezentace a kontrola obsahu.
- **František Josef Jankovský** – interaktivní funkce, obsahová a bilingvní konzistence CZ/EN, manuální procházení uživatelských scénářů na desktopu a mobilu.
- **Martin Karásek** – praktické informace, doprava/mapa areálu, vstupenky, kontrola přístupnosti a ověřování v různých prohlížečích (vč. testování z disku).

---

## 4. Použití AI

- **Použité AI nástroje:** GitHub Copilot / Claude / Gemini (generování kódu, analýza CSS/JS, pomoc při psaní Playwright testů a refaktoringu), generativní obrazové modely (festivalové fotografie areálu, scén a interpretů v `web/img/`).
- **K čemu byla AI použita:**
  1. Generování veškerých fiktivních festivalových textů (biografie 60 účinkujících v CZ/EN, praktické informace, FAQ) a festivalových fotografií/ilustrací v souladu se zadáním.
  2. Paralelní vytvoření 11 vizuálních návrhů pro srovnání designových směrů a následný refaktoring vybraného Designu 4.
  3. Návrh a úpravy klientské logiky (detekce kolizí přes půlnoc, `.ics` export, `window.name` fallback pro Firefox `file:///`, Undo toast, potvrzovací dialog košíku) a psaní automatizovaných Playwright testů.
- **Reprezentativní příklady práce / promptů:**
  - *„Navrhni 100% klientskou detekci časových kolizí pro dvoupódiový program včetně nočních setů přes půlnoc (hodiny < 8 jako +24 h) nad `festival_favorites` v `localStorage` a napiš Playwright E2E test.“*
  - *„Proč ve Firefoxu při otevírání lokálních HTML přes `file:///` mizí tmavý režim uložený v `localStorage`, když v Chrome funguje? Navrhni čistý fallback bez porušení HTTP chování.“*
  - *„Odlehči hlavičku a filtrovací lištu na `program.html` dle cross-review N2: ponech jedno hlavní CTA pro Lunar Dome dnes večer, sluč duplicitní počítadlo do klidného tlačítka Můj plán, sbal žánry do `<details>`, ale zachovej viditelný `#artist-search-input` kvůli E2E testům.“*
- **Jak jsme kontrolovali výstupy AI:**
  - Každou změnu jsme ověřovali automatickým guardem (`node tests/guard.js .` – smoke, lang, E2E), samostatným Playwright verifikačním skriptem na šířkách `1280 px` a `375 px` v CZ i EN, auditem `@axe-core/playwright` ve světlém i tmavém režimu, vizuální kontrolou screenshotů a ručním procházením scénářů S1–S3 v prohlížeči včetně otevření přes `file:///`.
- **Konkrétní příklady návrhů AI, které jsme změnili nebo odmítli:**
  1. **Nefunkční kliknutí na tlačítko *Vrátit zpět* v Undo toastu (`N7`):** AI přidala novou třídu `.fod-toast.is-action`, ale zapomněla přepsat zděděné `pointer-events: none` ze základní třídy `.fod-toast`. Chybu odhalil živý Playwright klikací test a opravili jsme ji doplněním `pointer-events: auto` pro `.fod-toast.is-visible.is-action`.
  2. **Souboj dvou výrazných tlačítek na stránce Program (`N2`):** Po prvním návrhu AI zůstalo vedle modrého tlačítka *Lunar Dome Tonight* stále zářivě oranžové tlačítko *Můj plán* kvůli dřívějšímu CSS pravidlu. Po vizuální kontrole screenshotu jsme ho přestylovali na neutrální sekundární tlačítko, aby v liště dominovalo jediné hlavní CTA.
  3. **Oříznutý popisek `My Sched...` v mobilním doku (`N1`) a kontrast `4,39:1` v `my-schedule.html`:** Vizuální kontrola na `375 px` odhalila ořez textu *My Schedule* v dolní liště (vyřešeno úpravou typografie na `10 px` / `-0.015em`) a axe-core při naplněném plánu odhalil hraniční kontrast zeleného textu `#15803d` na `#e3f4e9` (`4,39:1` < `4,5:1`), který jsme ztmavili na `#14532d`.
  4. **Návrh sbalit i vyhledávací pole `#artist-search-input` na `program.html`:** Odmítnuto, protože by zkomplikovalo rychlé filtrování a rozbilo E2E průchod; do `<details>` byly sbaleny výhradně žánrové čipy.
  5. **Dřívější odmítnuté návrhy:** odmítnutí serverových/backendových návrhů v Cvičení 1, oprava vysokého CLS (`0,49–0,58` → `0,0000`) způsobeného prázdnými mount kontejnery, odstranění duplicitního tlačítka *Přehled* v navigaci a nahrazení barevných puntíků pódií textovými odznaky **SH / LF**.
- **Kritické zhodnocení přínosu AI:** AI výrazně urychlila tvorbu bohatých dat (60 interpretů, bilingvní texty, obrazové podklady), průzkum 11 vizuálních směrů i psaní testovací automatizace. Zároveň se ale jasně ukázaly její limity v prostorové a vizuální disciplíně (tendence hromadit ovládací prvky nad obsah, přehlížení kaskády existujícího CSS jako `pointer-events` nebo specifických rozdílností prohlížečů jako Firefox `file:///`). Bez systematického ověřování v reálném prohlížeči, vizuální kontroly screenshotů a cross-review by tyto problémy v projektu zůstaly.
