# Průběžná zpráva k projektu: Zapracování cross-review a úpravy webu (`progress-05.md`)

**Projekt:** Festival of Darkness 2 (`WebDesignFestival`)  
**Ročník / Termín konání:** 2. ročník | 10.–12. července 2026 | Sedlec, Kutná Hora, Česká republika  
**Tým:** Ondřej Malík (vedoucí projektu), David Kostera, František Josef Jankovský, Martin Karásek  
**Fáze:** Zapracování zpětné vazby z cross-review a vlastní vylepšení webu  
**Živá verze (GitHub Pages):** [ondrejmalik.github.io/WebDesignFestival](https://ondrejmalik.github.io/WebDesignFestival/)  
**Zdrojový repozitář (historie, návrhy, testy, CI/CD):** [github.com/ondrejmalik/WebDesignFestival](https://github.com/ondrejmalik/WebDesignFestival)  
**Datum:** 8. prosince 2026

---

## 1. Cross-review – přehled obdržených připomínek a jejich zapracování

Přehled všech 9 připomínek obdržených od recenzujícího týmu seřazený dle šablony ze zadání. Závažnost vychází z třístupňové škály hodnocení v předmětu (**Kritická** = vysoká závažnost, **Významná** = střední závažnost, **Drobná** = malá závažnost).

| Připomínka | Závažnost | Rozhodnutí | Provedená změna / zdůvodnění odmítnutí |
| :--- | :---: | :---: | :--- |
| **1. Zarovnání počítadla programu** – Číslo v kulatém odznaku u *Mého plánu* v horní i mobilní navigaci (a u *Vstupenek*) nebylo opticky vycentrované uprostřed kolečka ani v ose s textem odkazu. | Významná | Přijato a zapracováno | Změnili jsme vykreslování navigačních odznaků (`.nav-badge-count`, `.fod-nav-schedule-badge`, `.fod-cart-badge`) na `inline-flex` s centrováním na obě osy (`align-items: center; justify-content: center; line-height: 1; font-variant-numeric: tabular-nums;`) a sladili řádkování navigačních položek v `css/overrides.css`. Číslo je nyní přesně uprostřed kolečka a v rovině s textem na desktopu i ve spodní mobilní liště. |
| **2. Duplicitní číslo v košíku (mobil i počítač)** – V přehledu košíku na stránce *Vstupenky* (`tickets.html`), ve spodní mobilní liště i v souhrnu objednávky se počet položek zobrazoval zdvojeně. | Kritická | Přijato a zapracováno | Odstranili jsme zdvojený číselný údaj v hlavičce košíku na desktopu, v plovoucí mobilní liště i v souhrnu objednávky (`js/festival-pages.js`). Všude se nyní zobrazuje jediná hodnota se správným českým 3pádovým skloňováním přes `formatCzPlural` (např. *1 položka*, *2 položky*, *5 položek*) i správnou anglickou variantou (*1 item*, *2 items*). |
| **3. Potvrzení před vyprázdněním košíku** – Kliknutí na *Vyprázdnit košík* na stránce `tickets.html` okamžitě a bez varování smazalo všechny vybrané vstupenky. | Kritická | Přijato a zapracováno | Před smazáním košíku se nově zobrazí přístupný modální potvrzovací dialog (`role="dialog"`, `aria-modal="true"`, zavření klávesou `Esc` s návratem fokusu) s dotazem *„Opravdu chcete vyprázdnit košík?“*, uvedeným počtem odebíraných položek a jednoznačnými tlačítky *Zrušit* a *Vyprázdnit košík*. |
| **4. Nevýrazné odrážky v přehledu** – Malé barevné tečky označující pódium u seznamu *Headliner a vybrané sety* na úvodní stránce (*Přehled*, `index.html`) i v patičce a šedé odrážky obsahových seznamů na podstránkách (*Pódia*, *Praktické info*) měly slabý kontrast a splývaly s okolním textem. | Významná | Přijato a zapracováno | Provedli jsme úpravu ve dvou vrstvách: (1) U obsahových seznamů (`main ul li::marker` – zejména výčet vybavení a parametrů scén na `stages.html` a seznamy dopravy, kempu a pravidel na `practical-info.html`) jsme zvětšili odrážky (`1.15em`), zvětšili levé odsazení a nastavili vysoce kontrastní akcentovou oranžovou (`#c93b1f` ve světlém a `#fb923c` v tmavém režimu). (2) V přehledu *Headliner a vybrané sety* na úvodní stránce (`index.html`) i u odkazů na pódia v patičce jsme samotné barevné puntíky zcela nahradili kontrastními textovými odznaky **SH** (*Solar Horizon Stage*, oranžová) a **LF** (*Lunar Forest Dome*, modrá), aby bylo pódium čitelné okamžitě a bez závislosti jen na barvě (WCAG 1.4.1). |
| **5. Nahrazení jednolitého pozadí obrázkem** – Horní hlavičky podstránek a záhlaví detailu interpreta měly pouze jednolité šedé/tmavé pozadí bez vizuálního napojení na atmosféru festivalu. | Drobná | Přijato a zapracováno | Plnou barvu v hlavičkách podstránek (`program.html`, `artists.html`, `stages.html`, `practical-info.html`, `my-schedule.html`, `search.html`, `tickets.html`) i v hlavičce detailu interpreta (`artist-detail.html`) jsme nahradili festivalovou fotografií (`img/subpage-backdrop.jpg`) s poloprůhledným gradientním překrytím pro světlý i tmavý režim tak, aby zůstal zachován plný kontrast nadpisů i podnadpisů. |
| **6. Srozumitelnější popis stažení kalendáře („Můj plán“)** – Popisek tlačítka *„Export .ics“* na stránce `my-schedule.html` byl pro běžné uživatele málo srozumitelný. | Drobná | Přijato a zapracováno | Tlačítko jsme přejmenovali na *„Stáhnout do kalendáře (.ics)“* (EN: *„Download to Calendar (.ics)“*) a doplnili ikonou kalendáře. Pod tlačítka jsme přidali stručný popisek vysvětlující import souboru do mobilního i počítačového kalendáře (Google, Apple, Outlook) a zpřesnili potvrzovací hlášení po stažení. |
| **7. Přímé zadávání počtu vstupenek** – Počet kusů na kartách vstupenek i v košíku (`tickets.html`) šlo měnit pouze opakovaným klikáním na `–` a `+`, což bylo zdlouhavé při nákupu více kusů. | Kritická | Přijato a zapracováno | Statické číslo mezi tlačítky `–` a `+` na kartách vstupenek i přímo v košíku jsme nahradili editovatelným číselným polem (`<input type="number">` s přístupným popiskem `aria-label`). Uživatel může kliknout přímo do čísla, zadat požadovaný počet kusů na klávesnici a potvrdit klávesou `Enter` nebo opuštěním pole; neplatný vstup se bezpečně ošetří a hodnota se synchronizuje napříč stránkou. |
| **8. Obrázky u detailu interpreta** – Stránka detailu interpreta (`artist-detail.html`) postrádala doprovodný obrazový obsah vystoupení a atmosféry scény. | Významná | Přijato a zapracováno | Do záhlaví detailu interpreta jsme přidali hlavní fotografii vystoupení s popiskem (odpovídající příslušné scéně a stylu) a pod biografii novou 3fotkovou galerii atmosféry a pódia. Každý snímek lze po kliknutí nebo z klávesnice otevřít ve zvětšeném náhledu (lightbox s popiskem a zavřením klávesou `Esc`). |
| **9. Rozbalovací vyhledávání v navigaci** – Chyběl rychlý přístup k celowebovému vyhledávání přímo z horní navigační lišty bez nutnosti hledat odkaz v patičce. | Kritická | Přijato a zapracováno | Do horní lišty na všech 9 stránkách přibyla ikona lupy (`36×36 px` desktop, `44×44 px` mobil), která po kliknutí (nebo klávesovou zkratkou `/` či `Ctrl+K`) plynule rozbalí vyhledávací pole s přímým odesláním na `search.html?q=...` a po kliknutí mimo či stisku `Esc` se opět zavře. Jde o vědomý kompromis vůči doporučenému limitu počtu prvků v hlavičce (Millerův zákon), který jsme vykompenzovali odebráním duplicitního tlačítka *Přehled* a zkrácením přepínače motivu pouze na ikonu. |

### Srovnání před a po (připomínky z cross-review)

**Zarovnané počítadlo (č. 1), rozbalovací vyhledávání (č. 9) a zjednodušená hlavička:**

| Před úpravou | Po úpravě (rozbalené vyhledávání) |
| :---: | :---: |
| ![Navigace před úpravou](docs/progress-05/01-nav-before.png) | ![Rozbalovací vyhledávání v navigaci po úpravě](docs/progress-05/01-nav-search-after.png) |

**Košík – odstranění duplicitního čísla (č. 2), přímé zadávání počtu (č. 7) a potvrzení vyprázdnění (č. 3):**

| Před úpravou | Po úpravě | Potvrzení vyprázdnění košíku |
| :---: | :---: | :---: |
| ![Košík před úpravou](docs/progress-05/06-cart-before.png) | ![Košík po úpravě](docs/progress-05/06-cart-after.png) | ![Potvrzovací dialog vyprázdnění košíku](docs/progress-05/07-cart-confirm-after.png) |

**Přehled headlinerů – nahrazení nevýrazných barevných teček kontrastními odznaky pódií SH / LF (č. 4):**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Headlineři s nevýraznými puntíky před úpravou](docs/progress-05/02-overview-before.png) | ![Headlineři s odznaky SH a LF po úpravě](docs/progress-05/02-overview-after.png) |

**Obrázek na pozadí hlavičky podstránek (č. 5) a reálné fotografie karet interpretů:**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Jednolité pozadí hlavičky před úpravou](docs/progress-05/03-artists-backdrop-before.png) | ![Fotografie na pozadí hlavičky a katalog po úpravě](docs/progress-05/03-artists-backdrop-after.png) |

**Detail interpreta – hlavní fotografie a 3fotková galerie s lightboxem (č. 8):**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Detail interpreta před úpravou](docs/progress-05/04-artist-detail-before.png) | ![Detail interpreta s fotografií a galerií po úpravě](docs/progress-05/04-artist-detail-after.png) |

**Můj plán – tlačítko a vysvětlující popis stažení kalendáře `.ics` (č. 6):**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Export kalendáře před úpravou](docs/progress-05/05-schedule-ics-before.png) | ![Stažení kalendáře s popiskem po úpravě](docs/progress-05/05-schedule-ics-after.png) |

---

## 2. Vlastní vylepšení nad rámec cross-review

Kromě všech 9 připomínek od recenzujícího týmu jsme provedli následující vlastní UX a vizuální vylepšení odhalená při týmovém procházení webu:

1. **Zjednodušení horní navigace podle Millerova zákona** – Odebrali jsme nadbytečné tlačítko *Přehled*, abychom se v horní liště přiblížili UX doporučení 5–7 klikatelných prvků a vyvážili přidání ikony vyhledávání. Na úvodní stránku nyní vede logo s názvem festivalu, které se na úvodní stránce oranžově zvýrazní a podtrhne, a název zůstává viditelný i na menších desktopových obrazovkách.
2. **Přepínač tmavého/světlého režimu pouze jako ikona v horní liště** – Textový popisek *„Tmavý / Světlý“* u přepínače motivu v pravé části hlavičky zabíral zbytečný horizontální prostor vedle vyhledávání a přepínače jazyka. Tlačítko jsme upravili na kompaktní čtvercový ikonový prvek (`36×36 px` na desktopu, `44×44 px` na mobilu) se sjednocenou vektorovou SVG ikonou měsíce/slunce (stejná tloušťka čáry `stroke-width="2"` jako vedlejší lupa). Přístupné názvy a nápovědy (`aria-label`, `title`) zůstaly zachovány v CZ i EN.
3. **Proklikávatelné řádky headlinerů a karet vstupenek na úvodní stránce** – Vybraní headlineři nově proklikávají přímo na detail interpreta (včetně kontextového tlačítka *Zpět na Přehled* bez zdvojené drobečkové navigace) a karty vstupenek v pravém panelu vedou přímo na příslušnou vstupenku na stránce *Vstupenky*.
4. **Reálné fotografie v katalogu všech 60 interpretů** – Místo zástupných vektorových grafik jsme skutečné festivalové fotografie scén a koncertů doplnili i na karty všech 60 účinkujících na stránce *Účinkující* (`artists.html`).
5. **Plovoucí tlačítko „Nahoru“ a odstranění duplicity z patičky** – Přidali jsme plovoucí tlačítko *↑ Nahoru*, které se objeví po odscrollování níže (na mobilu se automaticky vyhýbá spodní navigační liště i liště košíku), a odstranili původní duplicitní tlačítko z patičky.
6. **Zrušení limitu počtu vstupenek a širší číselné pole v košíku** – Zrušili jsme horní omezení počtu kusů na položku a rozšířili číselné pole v košíku, aby se i větší skupinové objednávky zadávaly a zobrazovaly přehledně.
7. **Automatické odeznění zvýraznění po přesměrování na kartu** – Po prokliku na konkrétní koncert, interpreta či vstupenku zvýraznění cílové karty po 2 sekundách samo zmizí místo trvalého zvýraznění.
8. **Oprava překrytí sekcí horní lištou po odskoku na mobilu** – Zvětšili jsme `scroll-margin-top` při automatickém posunu na košík, vybranou vstupenku a sekci headlinerů, aby začátek obsahu nezůstal schovaný pod hlavičkou.
9. **Sjednocení českého popisku v mobilní liště** – Přejmenovali jsme *„Umělci“* ve spodní mobilní navigaci na *„Účinkující“*, aby terminologie odpovídala zbytku webu.
10. **Úklid přebytečného souboru `robots.txt`** – Odstranili jsme z projektu prázdný soubor bez využití v čistě lokálním balíčku.

### Srovnání před a po (vlastní vylepšení hlavičky)

**Horní navigace – odebrání tlačítka *Přehled*, aktivní název festivalu a přepínač motivu pouze jako ikona:**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Horní navigace před úpravou](docs/progress-05/01-nav-before.png) | ![Horní navigace bez tlačítka Přehled a s ikonou motivu po úpravě](docs/progress-05/01-nav-after.png) |

---

## 3. Hlavní rozhodnutí a soulad se zadáním

- **Vyvážení informační hustoty v horní liště:** Kritická připomínka na přidání vyhledávání v navigaci zvyšovala počet ovládacích prvků v hlavičce. Abychom nenarušili přehlednost (Millerův zákon), vykompenzovali jsme jej odebráním redundantního odkazu *Přehled* (plně zastoupeno logem se zvýrazněným aktivním stavem) a převedením přepínače motivu na samostatnou SVG ikonu se shodnými rozměry jako tlačítko lupy.
- **Řešení přístupnosti nad rámec původní připomínky (WCAG 1.4.1):** Místo pouhého zvětšení barevných teček pódií na úvodní stránce jsme přešli na textové odznaky **SH** / **LF**, takže přiřazení pódia není závislé výhradně na vnímání barev.
- **Dodržení závazného východiska a čistě klientského provozu:** Všechny změny vycházejí výhradně z obdrženého cross-review a týmového ověřování bez narušení původní informační architektury či datové základny (3 dny, 2 pódia, 60 interpretů, 60 vystoupení, 9 propojených stránek). Web nadále funguje čistě v prohlížeči (`file:///`) bez serveru, build kroku či externích závislostí.

---

## 4. Ověření úprav (testy a kontrola)

Všechny úpravy byly ověřeny kombinací automatizované testovací sady a ručního průchodu v prohlížeči:

- **Automatický test `node tests/guard.js .` nad odevzdávanou složkou `web/`:**
  - `smoke: ok` – existence všech požadovaných stránek, relativních cest, absence inline `style=""`, validní načtení zdrojů.
  - `lang: ok` – kompletní bilingvní parita `FESTIVAL_I18N` (`en` + `cs` se shodnou sadou klíčů), ověření všech `data-i18n*` atributů, dostupnost `get/set/toggleFestivalLang` a `formatCzPlural`.
  - `e2e: ok` – automatizovaný průchod v Playwright Chromium (scénáře programu, vyhledávání, přepínání jazyka a motivu, persistence `localStorage` pod klíčem `festival_favorites`, detekce časových kolizí přes půlnoc, funkčnost košíku).
- **Responzivní a rozměrová kontrola (Playwright Chromium, `1280px` desktop a `375px` mobil):**
  - Ověřeno `0 px` horizontálního přetékání (`scrollWidth <= innerWidth`) ve světlém i tmavém režimu a v CZ i EN.
  - Ověřeny rozměry nových akčních prvků v hlavičce: ikona lupy i ikona přepínače motivu mají shodně `36×36 px` na desktopu a `44×44 px` (WCAG minimální dotyková plocha) na mobilu `375px`, přičemž textový popisek `.theme-label` je v hlavičce skrytý (`display: none`) a dynamický `aria-label` / `title` se správně přepíná mezi světlým a tmavým režimem.
- **Ruční kontrola v prohlížeči (`file:///`):**
  - Ověřen průchod klávesnicí (`Tab`, `/` i `Ctrl+K` pro vyhledávání, `Enter` pro zadání počtu vstupenek, `Esc` pro zavření vyhledávání, potvrzovacího dialogu košíku i lightboxu v galerii interpreta) a vizuální kontrola srovnávacích snímků před a po.

---

## 5. Použití AI a ověření výstupů

- **K čemu jsme AI použili:** Návrh a úprava CSS/JavaScriptu při zapracování připomínek z cross-review (rozbalovací vyhledávání v hlavičce, přístupný potvrzovací dialog košíku, přímý číselný vstup počtu vstupenek, lightbox fotogalerie, sjednocení SVG ikony přepínače motivu), doplnění festivalových ilustračních fotografií a příprava Playwright ověřovacích skriptů.
- **Jak jsme výstupy ověřili:** Výstupy jsme neověřovali dalším dotazem na AI – každou úpravu jsme ručně prošli přímo v prohlížeči na desktopu i mobilním zobrazení (`375px`) v obou jazycích (CZ/EN) i barevných režimech (světlý/tmavý), vizuálně porovnali snímky obrazovky před a po a spustili automatickou kontrolu `node tests/guard.js .` (smoke + lang + E2E).
- **Co jsme přijali:** Strukturální řešení rozbalovacího vyhledávání se správou `aria-expanded` a klávesových zkratek, přístupný potvrzovací dialog před smazáním košíku, lightbox v detailu interpreta a přímé zadávání počtu vstupenek.
- **Co jsme upravili nebo odmítli:**
  - AI v prvním návrhu ponechala v horní navigaci duplicitní tlačítko *Přehled* i plný textový popisek u přepínače motivu (*„Světlý / Tmavý“*). Po týmové kontrole jsme odkaz *Přehled* odebrali (hlavní stránku označuje aktivní logo) a přepínač motivu upravili čistě na SVG ikonu.
  - U připomínky č. 4 AI nejprve pouze zvětšila barevné tečky u headlinerů na úvodní stránce. Pro lepší srozumitelnost a splnění WCAG 1.4.1 jsme je nahradili kontrastními textovými odznaky **SH** a **LF**.
  - Původní implementace vstupu v košíku obsahovala umělý horní limit počtu kusů a příliš úzké pole – po ručním testu jsme limit odstranili a pole rozšířili.
- **Zjištěné limity a chyby AI:** Při úpravách napříč 9 HTML šablonami a sdíleným CSS měla AI tendenci přehlížet okrajové responzivní a textové detaily (překrytí horní části košíku pevnou hlavičkou po automatickém posunu na mobilu, nejednotné pojmenování *„Umělci“* vs. *„Účinkující“* v mobilním doku, duplicitní tlačítko *Nahoru* v patičce). Tyto chyby bylo nutné odhalit a opravit ruční kontrolou týmu.
