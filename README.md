# Festival of Darkness 2 (`WebDesignFestival`)

[![Design Guard](https://github.com/ondrejmalik/WebDesignFestival/actions/workflows/ci.yml/badge.svg)](https://github.com/ondrejmalik/WebDesignFestival/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/ondrejmalik/WebDesignFestival/actions/workflows/deploy.yml/badge.svg)](https://github.com/ondrejmalik/WebDesignFestival/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-c93b1f?style=flat)](https://ondrejmalik.github.io/WebDesignFestival/)

**Živá verze:** [ondrejmalik.github.io/WebDesignFestival](https://ondrejmalik.github.io/WebDesignFestival/)  
**Dokumentace:** [documentation.md](documentation.md) · **Specifikace:** [project-specification.md](project-specification.md) · **Cross-review:** [review/received-review.md](review/received-review.md)

Čistě klientský, responzivní, bilingvní (CZ/EN) web fiktivního třídenního hudebního a audiovizuálního festivalu **Festival of Darkness 2** (10.–12. července 2026, Sedlec, Kutná Hora). Postaveno bez build kroku, bez frameworků a bez backendu (HTML5, CSS3, vanilla JavaScript) — funguje přímo z disku (`file:///`) i na GitHub Pages.

![Festival of Darkness 2 - úvodní stránka](docs/readme/home-light.png)

---

## Ukázky webu

### Světlý a tmavý režim (desktop `1280 px`)

| Světlý režim (`index.html`) | Tmavý režim (`index.html`) |
| :---: | :---: |
| ![Úvodní stránka - světlý režim](docs/readme/home-light.png) | ![Úvodní stránka - tmavý režim](docs/readme/home-dark.png) |

### Program a osobní plán s detekcí časových kolizí přes půlnoc

| Interaktivní program (`program.html`) | Můj plán s detekcí kolizí a `.ics` exportem (`my-schedule.html`) |
| :---: | :---: |
| ![Interaktivní program festivalu](docs/readme/program-desktop.png) | ![Můj plán s varováním o časové kolizi](docs/readme/my-schedule-desktop.png) |

### Katalog 60 interpretů, praktické informace a vstupenky

| Katalog účinkujících (`artists.html`) | Doprava z Kutné Hory hl.n. a mapa (`practical-info.html`) |
| :---: | :---: |
| ![Katalog 60 účinkujících](docs/readme/artists-desktop.png) | ![Praktické informace a doprava z nádraží](docs/readme/practical-info-desktop.png) |

![Vstupenky a klientský košík](docs/readme/tickets-desktop.png)

### Mobilní zobrazení (`375 × 812 px`, spodní palcový dok)

| Úvod (mobil) | Program (mobil, světlý) | Program (mobil, tmavý) |
| :---: | :---: | :---: |
| ![Mobilní úvodní stránka](docs/readme/mobile-home.png) | ![Mobilní program ve světlém režimu](docs/readme/mobile-program.png) | ![Mobilní program v tmavém režimu](docs/readme/mobile-dark.png) |

---

## Klíčové vlastnosti

- **3 dny, 2 pódia, 60 interpretů, 60 vystoupení** — sjednocená datová základna (`data/festival.xml`, `data/artists.json`, `web/js/festival-data.js`).
- **Rychlý scénář při dešti (2 klepnutí):** tlačítko *Lunar Dome Tonight (Covered)* vyfiltruje večerní sety krytého pódia podle dne.
- **Osobní plán (`localStorage` pod klíčem `festival_favorites`):** detekce časových kolizí i přes půlnoc (`00:00–07:59` se počítá jako `+24 h`), sdílení plánu přes URL (`?plan=...`), stažení do kalendáře (`.ics`) a okamžitá funkce **Vrátit zpět (Undo)** po odebrání vystoupení.
- **Plně bilingvní CZ / EN** včetně korektního českého 3pádového skloňování (`formatCzPlural`) a bezdiakritického vyhledávání napříč celým webem (`/` nebo `Ctrl+K`).
- **Světlý a tmavý režim bez problikávání (FOUC):** persistence přes `localStorage` i `window.name` fallback pro přímé otevírání z disku (`file:///`) ve Firefoxu a obnova z `bfcache`.
- **Doprava z nádraží Kutná Hora hl.n.:** jízdní řád bezplatného shuttle busu, interaktivní ověření příjezdu vlaku, kroková pěší trasa (1,8 km) a interaktivní SVG mapa.
- **Přístupnost, výkon a SEO / AEO / GEO:** `0 / 0` porušení WCAG 2.2 AA (`@axe-core/playwright`) ve světlém i tmavém režimu na všech 9 stránkách, `CLS = 0,0000`, `0 px` horizontálního přetékání při `375 px`, dotykové plochy `>= 44 px`, validní Schema.org JSON-LD a `web/llms.txt`.

---

## Stránky webu (`web/`)

| Stránka | Popis |
| :--- | :--- |
| `index.html` | Úvodní stránka, termín a lokalita, obě pódia (SH / LF), vybraní headlineři a vstupenky |
| `program.html` | Třídenní harmonogram (60 setů), filtry dnů, pódií, večera, žánrů a živá detekce kolizí |
| `artists.html` | Katalog 60 účinkujících s fotografiemi, vyhledáváním a filtrováním |
| `artist-detail.html` | Detail interpreta, biografie, fotogalerie s lightboxem a simulace audio ukázky |
| `stages.html` | Profily venkovní *Solar Horizon Stage* (4 500) a kryté *Lunar Forest Dome* (1 800) |
| `practical-info.html` | Doprava z nádraží, ověření vlaku, pěší trasa, SVG mapa, kemp, cashless a FAQ |
| `my-schedule.html` | Osobní plánovač s detekcí kolizí přes půlnoc, Undo po odebrání, sdílením a exportem `.ics` |
| `search.html` | Celowebové vyhledávání (interpreti, časové sloty, pódia, praktické informace) |
| `tickets.html` | Katalog vstupenek, kempových pasů a doplňků s klientským košíkem |

---

## Spuštění lokálně

Web nevyžaduje žádnou instalaci ani server:

```bash
# Stačí otevřít přímo v prohlížeči:
web/index.html
```

Případně přes libovolný lokální statický server:

```bash
npx serve web
```

---

## Struktura repozitáře

```text
WebDesignFestival/
├── web/                       # Samostatně spustitelný finální web (9 HTML, css/, js/, img/, llms.txt)
├── data/                      # Zdrojová datová základna (festival.xml, artists.json)
├── prototype/                 # Původní spustitelný wireframe prototyp z Cvičení 3
├── review/received-review.md  # Oficiální cross-review obdržené od týmu 111
├── documentation.md           # Finální dokumentace projektu
├── project-specification.md   # Projektová specifikace
├── designs/                   # 11 paralelních vizuálních návrhů zkoumaných během vývoje
├── tests/                     # Automatizovaná testovací sada (Smoke + Lang + Playwright E2E)
└── .github/workflows/         # GitHub Actions (Design Guard CI, Validate Data, Deploy to Pages)
```

---

## Automatizované testy

```bash
# Nainstalovat vývojové závislosti (pouze pro spouštění testů, samotný web je nepotřebuje)
npm ci

# Kompletní kontrola produkčního webu (Smoke + Language + Playwright E2E)
node tests/guard.js .

# Kontrola všech paralelních designů
node tests/guard.js --all
```

---

## Tým

- **Ondřej Malík** — vedení projektu, aplikační architektura, testování a CI/CD
- **David Kostera** — specifikace, informační architektura a vizuální komponenty
- **František Josef Jankovský** — interaktivní funkce, bilingvní obsah CZ/EN a uživatelské scénáře
- **Martin Karásek** — praktické informace, doprava/mapa, vstupenky a kontrola přístupnosti
