# Finální dokumentace projektu: Festival of Darkness 2 (`documentation.md`)

**Projekt:** Festival of Darkness 2 (`WebDesignFestival`)
**Ročník / Termín / Lokalita:** 2. ročník | 10.–12. července 2026 | Sedlec, Kutná Hora, Česká republika
**Tým:** Ondřej Malík, David Kostera, František Josef Jankovský, Martin Karásek
**Živá verze (GitHub Pages):** [ondrejmalik.github.io/WebDesignFestival](https://ondrejmalik.github.io/WebDesignFestival/)
**Zdrojový repozitář:** [github.com/ondrejmalik/WebDesignFestival](https://github.com/ondrejmalik/WebDesignFestival)
**Datum finálního odevzdání:** 16. prosince 2026

> **Jak spustit web:** Otevřete `web/index.html` přímo v libovolném moderním prohlížeči (`file:///` nebo lokální HTTP server). Web je 100% klientské řešení (čisté HTML5, CSS3 a vanilla JavaScript) bez Node.js, build kroku, databáze či backendu. Původní wireframe prototyp z Cvičení 3 lze spustit otevřením `prototype/index.html`.

---

## 1. Vývoj projektu a změny

Níže uvedený postup vychází přímo z historie commitů v git repozitáři a průběžných zpráv (`progress-02.md` až `progress-05.md`).

### 1.1 Chronologický vývoj projektu (dle git historie)

1. **Cvičení 1–2 – Specifikace a datová základna (`20. 10. 2026`, commit `e0e90a6`):**
   - Založení projektu se specifikací (`project-specification.md`) a datovou základnou (`data.xml` / `data/festival.xml`, `data/artists.json`): fiktivní 3denní festival v Kutné Hoře (10.–12. 7. 2026), 2 pódia (*Solar Horizon Stage* a *Lunar Forest Dome*), 60 účinkujících, 60 vystoupení a 3 klíčové uživatelské scénáře (S1 kryté pódium za deště, S2 osobní plán bez časových kolizí, S3 doprava z nádraží *Kutná Hora hl.n.*).
2. **Cvičení 3 – Wireframe prototyp (`26. 10. 2026`, commity `7f9d6dc`–`7ec4922`, `progress-02.md`, složka `prototype/`):**
   - Vypracování 10 odlišných wireframe konceptů (`prototypes/layout-01` až `layout-10`) a vytvoření funkční fúze Layoutu 1 (*App-Shell*) a Layoutu 10 (*Mission Control*): spodní palcový dok inspirovaný aplikací *Můj Albert* (s tlačítkem *Home* uprostřed), postranní výsuvné menu po vzoru *Alzy*, bilingvní přepínání CZ/EN (`6a359ad`, `9cc8dc6`), tmavý režim (`76a823b`), české 3pádové skloňování (`d421fca`) a detekce časových kolizí přes půlnoc.
   - Následný refaktoring (`27.–28. 10. 2026`, `f200b1e`–`391cc45`): odstranění všech inline `style=""`, přidání samostatné stránky vyhledávání `search.html`, přesun bloku klíčových parametrů ročníku z úvodní stránky do praktických informací (`b913b23`) a nasazení na GitHub Pages (`f8b3bf5`).
3. **Cvičení 4 – První funkční implementace (`8.–10. 11. 2026`, commity `57d5f53`–`e502d49`, `progress-03.md`):**
   - Zapracování připomínky vyučujícího z Cvičení 3 (*„Nemělo by být dvojí menu – navíc každé trochu jiné. Dejte jen jedno.“*): sjednocení navigace na jediné aktivní menu podle šířky viewportu (`@media` queries – spodní dok na mobilu, horní lišta na desktopu).
   - Implementace UX zásad podle metodiky [WebOptim.cz](https://www.weboptim.cz/blog/web-design-trendy) (Hero s primárním CTA, omezení šířky řádku na `72ch`, klikací `mailto:`/`tel:`, mobilní bento rozcestník, `3d761b3`).
   - Datové a překladové opravy: přejmenování *Scény → Pódia* (`4c9acad`), oprava počítadla filtru a odstranění duplicit uložených vystoupení v *Mém plánu* (`c19a2e7`), výchozí zobrazení všech výsledků ve vyhledávání (`19a676c`) a sloučení žánru *Techno* pod filtr *Electronic*, aby součet žánrových filtrů přesně odpovídal 60 vystoupením (`97516c2`–`e502d49`).
4. **Přechod od wireframu k 11 vizuálním návrhům a CI/CD (`16.–18. 11. 2026`, commity `54f2730`–`70d1997`):**
   - Reakce na hodnocení Cvičení 4 (*„Still a prototype!“*, chybějící sémantické `<time>` a `<label>`, hamburger na desktopu, ukládání kliknutím kamkoli do buňky programu místo tlačítka, chybějící reálná měření CWV a WCAG).
   - Paralelní vytvoření **11 samostatných vizuálních designů** (`designs/01` až `designs/11`), z nichž **každý design byl inspirován jinou reálnou webovou stránkou**.
   - Sjednocení všech 11 variant nad společnou funkční vrstvou (`shared/`, `6802627`), oprava signatury `formatCzPlural` ve dvou variantách (`48aece2`), přidání 9. stránky `tickets.html` s klientským košíkem (`52402c6`), doplnění automatizované CI brány v GitHub Actions (`Design Guard` s Playwright E2E `2385d1d`, `Validate Data` `73dfc89`, deployment gate `507a5af`) a lokální Jenkins pipeline (`2d256b0`), plus jemné scroll-reveal animace (`e16f039`).
5. **Cvičení 5 – Výběr Designu 4 a review-ready `web/` (`23.–25. 11. 2026`, commity `6b59faa`–`3f983c5`, `progress-04.md`):**
   - Po porovnání všech 11 návrhů byl jako základ produkčního webu vybrán **Design 4 (`04-eventbrite`)**, inspirovaný stránkou [Eventbrite – Neuro & Evil: The Live Concert](https://www.eventbrite.com/e/neuro-evil-the-live-concert-tickets-2001278122738?aff=oddtdtcreator), a povýšen do samostatné složky `web/` i kořene pro GitHub Pages (`6b59faa`).
   - Dopracování Scénáře 1 (rychlý filtr kryté scény *Lunar Forest Dome* dnes večer) a Scénáře 3 (ověřovač příjezdu vlaku z *Kutné Hory hl.n.*, jízdní řád shuttle busu, pěší trasa a interaktivní SVG mapa – `88afa31`, `1b4f9ee`).
   - Doplnění sémantického `<time datetime="...">` do harmonogramu i jízdního řádu dopravy (`7b24e86`, `b825109`), oprava problikávání tmavého režimu (FOUC) synchronním skriptem v `<head>` (`48d8ab0`), živá detekce kolizí přímo v programu (`e1b1075`), snížení CLS na podstránkách z `0,49–0,58` na `<= 0,051` rezervací výšky `.fod-mount` (`b825109`), doplnění `web/llms.txt` a JSON-LD, a nahrazení experimentální Bento Dock patičky (`1d7f83b`) čistou 4sloupcovou ediční patičkou (`0a12d88`).
6. **Průběžné úpravy z 8. 12. 2026 (commity `81c933e`–`a91b5c8`, `progress-05.md`):**
   - Optické vycentrování navigačních odznaků, oprava zdvojeného počtu v košíku, přístupný potvrzovací dialog před vyprázdněním košíku (`role="dialog"`, `Esc`), přímé zadávání počtu vstupenek přes `<input type="number">` bez horního limitu, náhrada nevýrazných barevných teček pódií kontrastními textovými odznaky **SH / LF** (WCAG 1.4.1), doplnění fotografií do hlaviček podstránek, katalogu 60 interpretů i 3fotkové galerie s lightboxem v detailu interpreta, rozbalovací vyhledávání v hlavičce (`/` a `Ctrl+K`), srozumitelnější popis exportu `.ics`, zjednodušení hlavičky (odebrání redundantního tlačítka *Přehled* ve prospěch aktivního loga a převedení přepínače motivu pouze na ikonu) a přidání plovoucího tlačítka *Nahoru*.
7. **Finální úpravy po Cvičení 6 – zapracování cross-review týmu 111 (`16. 12. 2026`, commity `3e9aad2`–`3aacdd9`):**
   - Kompletní zapracování všech 7 nálezů (`N1`–`N7`) z oficiálního cross-review (`review/received-review.md`) – viz tabulka v kapitole 2.
   - Doplňkové opravy z finálního auditu: zvýšení kontrastu odznaku `.fod-status-badge.is-clean` v `my-schedule.html` (`4,39:1` → `> 8,5:1`), sjednocení kontaktního e-mailu v `web/js/festival-data.js` na `info@festivaltemnoty.cz` a odstranění přebytečného XHTML lomítka `/>` u `<img>` v `web/index.html`.

### 1.2 Soulad se závazným východiskem (Cvičení 1–2)

Všech 6 původních sekcí z `project-specification.md`, identita festivalu, cílové skupiny, 3 klíčové scénáře i celá datová základna (3 dny, 2 scény, 60 účinkujících, 60 vystoupení) zůstaly zachovány beze změny – automatická kontrola potvrdila **100% shodu (60/60)** mezi `data.xml`, `data.json` a `web/js/festival-data.js`. Doplnění samostatných stránek `search.html`, `artist-detail.html` a klientského přehledu `tickets.html` naplňuje požadavky zadání na vyhledávání a detail účinkujících a vychází z průběžných konzultací a hodnocení (odchylky proti specifikaci z Cvičení 1–2 nepřekračují povolených ~15 %).

---

## 2. Cross-review

Oficiální cross-review obdržené od týmu 111 (Tomáš Stýblo, David Materna, Matěj Procházka, Jaroslav Kraj; 8. 12. 2026) je v plném znění uloženo v `review/received-review.md`. Hodnotitelé prošli scénáře S1–S3 bez kritického nálezu a zaznamenali 3 významné (`N1`–`N3`) a 4 drobné (`N4`–`N7`) nálezy. Všech 7 připomínek jsme přijali a zapracovali:

| Připomínka | Závažnost | Rozhodnutí | Provedená změna / zdůvodnění odmítnutí |
| :--- | :---: | :---: | :--- |
| **N1 – Mobilní menu by mělo mít Můj plán:** v mobilní verzi prohodit *Tickets* (spodní menu) a *Můj plán* (hvězdička v hlavičce). | Významný | Přijato a zapracováno | Ve všech 9 HTML stránkách (`web/*.html`) jsme v `.bottom-nav-dock` nahradili 5. položku *Tickets* odkazem **Můj plán / My Schedule** (hvězdička + živý odznak počtu setů `.nav-badge-count`). V mobilní horní hlavičce `.eb-header-actions` (`web/js/festival-core.js`, `web/css/overrides.css`) jsme původní hvězdičku nahradili ikonou **Vstupenky / Tickets** (`.fod-mobile-tickets-btn`, `44×44 px`) s živým odznakem košíku `.fod-cart-badge`. |
| **N2 – Přeplácané stránky, hlavně Program:** velký hero, modrý box *Rain or need a roof?*, oranžové tlačítko *Open My Schedule (0)*, duplicitní počítadlo *0 saved in My Schedule*, *Clear Saved* a všechny 3 skupiny filtrů rozbalené. | Významný | Přijato a zapracováno | 1) Zmenšili jsme hero podstránek `.eb-program-hero` z `234 px` na **`127 px`** (desktop) a z `216 px` na **`120 px`** (mobil). 2) Zrušili jsme modrý box `.fod-rain-quickbar` a ponechali **jedno hlavní akční tlačítko** *Lunar Dome dnes večer (Kryté)* (`#quick-lunar-btn`). 3) Sloučili jsme duplicitní počítadlo do klidného sekundárního tlačítka `★ Můj plán (0)` (obdobně i na `artists.html`); *Vymazat plán* se zobrazí až při `> 0` uložených setech. 4) Žánrové filtry (`<details id="fod-more-filters">`) jsou ve výchozím stavu sbalené na mobilu i desktopu. První karta programu se posunula z `1 101 px` na **`734 px`** na desktopu (viditelná nad foldem) a z `1 454 px` na **`1 194 px`** na mobilu; Scénář 1 zůstává na 2 klepnutí. |
| **N3 – Světlý a tmavý režim se neaplikuje na všechny stránky najednou (Firefox):** po přepnutí a kliknutí na jinou položku menu se vrátil původní režim (v Chrome se nezopakovalo). | Významný | Přijato a zapracováno | Příčinou byly dvě věci: (1) Firefox při otevření z disku (`file:///`) izoluje `localStorage` pro každý HTML soubor zvlášť (`privacy.file_unique_origin = true`); (2) chyběla synchronizace při návratu z `bfcache` (`pageshow`). Do synchronního `<head>` skriptu všech 9 HTML, `web/js/festival-core.js` a `web/js/lang.js` jsme přidali sdílený přenos stavu přes `window.name` (`FOD2_STATE:{theme,lang}`) pro protokol `file:` (při zachování standardního `localStorage` na HTTP/HTTPS) a `pageshow` listener. Ověřeno automatickým Playwright testem přes `file:///` se simulovaným vymazáním `localStorage` mezi stránkami. |
| **N4 – Nejednotné názvy ukládání:** `+ Add / In Plan`, `☆ Add / Saved`, `Oblíbené`, `Můj plán`. | Drobný | Přijato a zapracováno | V `web/js/festival-pages.js` a `web/js/lang.js` jsme sjednotili pojmy i ikony napříč celým webem: na kartách (Program, Účinkující, Pódia, Vyhledávání) je všude **`☆ Přidat` / `★ V plánu`** (EN: **`☆ Add` / `★ In Schedule`**), v detailu interpreta **`☆ Přidat do Mého plánu` / `★ V Mém plánu`**, a filtry/akce jsou sjednoceny na **`★ Jen můj plán`** / **`Vymazat plán`** (EN: **`★ My Schedule Only`** / **`Clear Schedule`**). |
| **N5 – Různé názvy stejné stránky a název festivalu v CZ:** *Practical Info / Info / Info & Search*, *Overview / Home*; v CZ logo *Festival Temnoty 2*, ale nadpis *Festival of Darkness 2*. | Drobný | Přijato a zapracováno | Sjednotili jsme vlastní název festivalu v CZ i EN všude na **`Festival of Darkness 2`** (logo v hlavičce, patička, `<h1>`, `<title>`, JSON-LD). Úvodní stránku jsme sjednotili na **`Domů` / `Home`**, osobní plán na **`Můj plán` / `My Schedule`** a praktické informace na **`Praktické info` / `Practical Info`** (`<title>`, `<h1>`, horní menu, drobečky, patička; v 66px mobilním doku krátce `Info` bez ořezu). |
| **N6 – Malé dotykové plochy na mobilu (`375 px`):** jména v `search.html` (`20 px`), *Copy address & GPS* (`22 px`). | Drobný | Přijato a zapracováno | V `web/css/overrides.css` jsme nastavili `min-height: 44px` a dotykový padding pro odkazy jmen v `search.html` (i na kartách `program.html`, `artists.html`, `stages.html` při `<= 768 px`), pro tlačítko `#fod-copy-venue-btn`, mapové odkazy `.fod-inline-links a`, kotvy `.fod-simple-jump a` a drobečkovou navigaci `.fod-breadcrumbs a`. Měření při `375 px` potvrdilo výšku **`>= 44 px`** při `0 px` horizontálního přetékání (WCAG 2.5.8). |
| **N7 – V *Můj plán* se po kliknutí na *Remove* set hned smaže a nejde vrátit.** | Drobný | Přijato a zapracováno | Rozšířili jsme `showToast()` v `web/js/festival-core.js` o klikací akční variantu (`.fod-toast.is-action`, pozastavení odpočtu při najetí/fokusu, zavření `×`). Po odebrání vystoupení v `web/my-schedule.html` se na 6 s zobrazí hláška s tlačítkem **`Vrátit zpět` / `Undo`**, které jedním kliknutím vrátí set na původní pozici v `localStorage`, přepočítá kolize i odznaky. |

---

## 3. Postup práce

### 3.1 Fáze, nástroje a inspirace

- **Inspirace prototypu a finálního designu:**
  - V Cvičení 3 (wireframe prototyp v `prototype/`) jsme vyšli z fúze 10 wireframe konceptů se spodním palcovým dokem podle aplikace *Můj Albert* a postranním menu po vzoru *Alzy* (`progress-02.md`).
  - V Cvičení 5 jsme vytvořili **11 paralelních vizuálních designů** (`designs/01`–`11`), přičemž **každý design byl inspirován jinou reálnou webovou stránkou**. Jako základ pro finální web byl vybrán **Design 4**, inspirovaný stránkou **[Eventbrite – Neuro & Evil: The Live Concert](https://www.eventbrite.com/e/neuro-evil-the-live-concert-tickets-2001278122738?aff=oddtdtcreator)** (přehledná eventová hierarchie data, místa, programu a akčních prvků).
- **Technologický stack a automatizace:**
  - Klientský web: čisté HTML5, CSS3 (CSS proměnné pro světlý/tmavý motiv, Grid/Flexbox, `prefers-reduced-motion`), vanilla JavaScript (ES6+), bez build nástrojů a externích runtime knihoven.
  - Verzování a CI/CD: Git + GitHub (`ondrejmalik/WebDesignFestival`), lokální git `pre-push` hook, 3 GitHub Actions workflows (`ci.yml` – *Design Guard na GitHubu*, `data-validation.yml` – validace `data/festival.xml` a `data/artists.json`, `deploy.yml` – nasazení na GitHub Pages navázané na úspěch *Design Guard*) a zrcadlová lokální pipeline `Jenkinsfile`.
  - Testování: design-agnostická sada `tests/guard.js` (Smoke test `ci_smoke_test.js`, bilingvní test `lang_test.js`, 6 Playwright E2E speců v `tests/e2e/specs/`), `@axe-core/playwright` (WCAG 2.2 AA) a `PerformanceObserver` (Core Web Vitals).

### 3.2 Zásadní návrhová a technická rozhodnutí

- **Čistě klientský provoz i z `file:///`:** zdrojová data z `data.xml` / `data.json` jsou převedena do `web/js/festival-data.js` (`window.FESTIVAL_DATA`), čímž odpadají omezení CORS při otevírání přímo z disku. Persistence motivu a jazyka ve Firefoxu přes `file:///` je ošetřena zálohou v `window.name` (`FOD2_STATE:`) a posluchačem `pageshow`.
- **Rychlý filtr „Lunar Dome dnes večer (Kryté)“ (Scénář 1):** tlačítko v programu nevybírá mimo termín festivalu reálné aktuální kalendářní datum, ale pro ukázku a vizualizaci scénáře automaticky předvybere **Pátek 10. 7. 2026** (`day1`, večerní a noční sloty `18:00–04:00` v krytém *Lunar Forest Dome*); během samotného termínu festivalu (10.–12. 7. 2026) přepíná na příslušný festivalový den.
- **Výpočet kolizí přes půlnoc:** noční časy (`00:00`–`07:59`) se v `timeToMinutes()` posouvají o `+24 h`, takže překryvy mezi pódii po půlnoci (např. *Starlight Odyssey* `23:30–00:45` vs. *Analog Void* `00:05–01:25`) se vyhodnocují přesně v programu i v *Mém plánu*.
- **Kontextová navigace a bezpečnost vstupů:** na desktopu (`> 960 px`) přímá horizontální lišta bez hamburgeru s rozbalovacím vyhledáváním a ikonovým přepínačem motivu; na mobilu (`<= 960 px`) 5položkový spodní palcový dok (`Artists | Info | Home | Program | My Schedule`) a 44px hlavičková ikona vstupenek. Veškerý dynamicky vykreslovaný text a vyhledávací dotazy procházejí funkcí `escapeHtml()`.

### 3.3 Trendy, best practices, WCAG 2.2 AA, Core Web Vitals a SEO / AEO / GEO

Při návrhu a ověřování jsme vycházeli ze standardů [W3C WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), [Google Core Web Vitals](https://web.dev/articles/vitals), [Schema.org](https://schema.org/), [llms.txt](https://llmstxt.org/) a UX přehledu [WebOptim.cz](https://www.weboptim.cz/blog/web-design-trendy).

**Implementace SEO a optimalizace pro AI vyhledávání / agenty (AEO / GEO):**
- **Sémantické HTML5:** každá stránka obsahuje právě jedno `<h1>`, korektní hierarchii nadpisů bez přeskakování úrovní, značky `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>`, sémantické `<time datetime="ISO-8601">` u časů vystoupení i jízdního řádu shuttle busu, `<table>` pouze pro jízdní řád a explicitní `<label for="...">` u všech vstupů (`0` neoznačených polí, `0` inline `style=""`, `0` duplicitních `id`).
- **Metadata:** všech 9 stránek má konkrétní `<title>`, `<meta name="description">`, `<meta name="viewport">` a Open Graph metadata (`og:title`, `og:description`, `og:type`, na úvodní stránce i `og:image`).
- **Strukturovaná data (JSON-LD) sladěná s viditelným obsahem:** validní `<script type="application/ld+json">` na každé stránce (`MusicFestival` + `WebSite`/`SearchAction` na `index.html`, `EventSeries` na `program.html`, `CollectionPage` na `artists.html`, `FAQPage` s 3 viditelnými otázkami a odpověďmi na `practical-info.html`, `SearchResultsPage` na `search.html` atd.).
- **Soubor `web/llms.txt`:** poskytuje AI agentům a generativním vyhledávačům strojově čitelné shrnutí festivalu (termín, lokalita, obě pódia, doprava z nádraží, ceny vstupenek a přehled všech 9 stránek).

**Finální naměřené Core Web Vitals a WCAG 2.2 AA po zapracování `N1`–`N7`** (Playwright Chromium `1280×800`, `@axe-core/playwright` se sadou `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, včetně naplněného stavu `my-schedule.html`):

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

Na mobilním viewportu `375×812` (CZ i EN) bylo dále ověřeno **`0 px` horizontálního přetékání** na všech 9 stránkách a výška **`>= 44 px`** u všech kontrolovaných dotykových prvků (`search.html` jména interpretů, `practical-info.html` *Copy address & GPS*, mapové a kotvové odkazy, drobečková navigace, hlavičkové ikony i spodní dok).

### 3.4 Způsob spolupráce v týmu

- **Ondřej Malík** – implementace a vývoj webu přes AI nástroje, návrh a ladění UX/UI.
- **David Kostera** – QA (kontrola kvality a testování webu), návrh a ladění UX/UI.
- **František Josef Jankovský a Martin Karásek** – prezentace projektu na cvičeních.
- **Společná práce týmu** – cross-review jsme zpracovávali všichni společně přímo na cvičení.

---

## 4. Použití AI

- **Použité AI nástroje:**
  - **Google Antigravity** (návrh, refaktoring kódu, Playwright verifikace, příprava dokumentace),
  - **T3 Code** (vývoj a úpravy v průběhu semestru – doloženo v git historii),
  - **GitHub Copilot** (asistence při psaní HTML/CSS/JS a testů),
  - **Nano Banana** (generování festivalových fotografií a vizuálních podkladů v `web/img/`).
- **K čemu byly AI nástroje použity:**
  - Generování textů fiktivního festivalu (biografie 60 interpretů v CZ/EN, popisy scén, praktické informace a FAQ) a obrazových podkladů (hero fotografie, pódia, atmosféra vystoupení) přes *Nano Banana*.
  - Paralelní tvorba 10 wireframe konceptů v Cvičení 3 a 11 vizuálních návrhů v Cvičení 5.
  - Sjednocení klientské logiky (`festival-core.js`, `festival-pages.js`, detekce kolizí přes půlnoc, `.ics` export, `window.name` fallback pro Firefox `file:///`, Undo toast) a tvorba automatizované testovací sady `tests/`.
- **Reprezentativní příklady práce / zadání:**
  - Generování a fúze 10 wireframe layoutů do mobilního prototypu se spodním dokem a výsuvným menu (`7f9d6dc`).
  - Extrakce společné funkční vrstvy a vytvoření design-agnostických Playwright E2E testů pro všech 11 variant (`6802627`, `2385d1d`).
  - Zapracování nálezů cross-review `N1`–`N7`: prohození mobilního doku a hlavičkových vstupenek, odlehčení lišty programu při zachování E2E testů, `window.name` persistence pro Firefox `file:///` a Undo toast v *Mém plánu* (`3e9aad2`).
- **Jak jsme kontrolovali výstupy AI:**
  - Automatickou bránou `node tests/guard.js .` (a v CI `node tests/guard.js --all` nad všemi designy), která spouští Smoke test, jazykový test a 6 Playwright E2E speců.
  - Měřením přístupnosti (`@axe-core/playwright` pro WCAG 2.2 AA ve světlém i tmavém režimu) a Core Web Vitals na všech 9 stránkách.
  - Vizuální kontrolou screenshotů na `1280 px` a `375 px`, testem persistence při otevření přes `file:///` a ručním procházením uživatelských scénářů S1–S3 v prohlížeči.
- **Příklady návrhů AI, které jsme upravili nebo odmítli:**
  1. **Dvojí odlišné menu v Cvičení 3 (`progress-03.md`):** AI generovala souběžně horní i spodní navigaci s rozdílnými položkami; po připomínce vyučujícího sjednoceno na jediné aktivní menu podle šířky obrazovky.
  2. **Chybná česká pluralizace (`48aece2`) a vysoký CLS (`b825109`):** automatické testy a měření odhalily špatnou signaturu `formatCzPlural` ve dvou návrzích a poskakování patičky (`CLS 0,49–0,58`), opraveno rezervací výšky `.fod-mount` (`CLS 0,0000`).
  3. **Experimentální Bento Dock patička (`1d7f83b` → `0a12d88`):** po nasazení odmítnuta a nahrazena přehlednější 4sloupcovou ediční patičkou.
  4. **Nefunkční kliknutí na tlačítko *Vrátit zpět* v Undo toastu (`N7`):** AI přidala třídu `.fod-toast.is-action`, ale zapomněla přepsat zděděné `pointer-events: none` z `.fod-toast`. Chybu zachytil živý klikací test v Playwrightu a byla opravena přidáním `pointer-events: auto`.
  5. **Konkurence dvou výrazných CTA tlačítek na `program.html` (`N2`), ořez popisku `My Sched...` v mobilním doku (`N1`) a hraniční kontrast `4,39:1` v `my-schedule.html`:** vše odhaleno vizuální kontrolou screenshotů a `@axe-core/playwright` a opraveno (sekundární neutrální styl pro *Můj plán*, typografie doku `10 px`, ztmavení zeleného textu odznaku na `#14532d`).
- **Vlastní kritické zhodnocení přínosu AI:**
  - AI výrazně urychlila tvorbu rozsáhlého obsahu (60 bilingvních profilů, obrazové podklady z *Nano Banana*), paralelní průzkum designových směrů i psaní automatizovaných testů. Její slabinou zůstává vizuální střídmost (tendence vrstvit prvky nad obsah), kaskáda stávajícího CSS (např. přehlédnuté `pointer-events: none` nebo zděděný gradient CTA) a specifika prohlížečů (Firefox `file:///`). AI je proto přínosná pouze ve spojení s pravidelným testováním v reálném prohlížeči, vizuální kontrolou a týmovým/externím review.
