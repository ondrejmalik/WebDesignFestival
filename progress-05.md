# Průběžná zpráva k projektu: Zapracování cross-review a úpravy webu (`progress-05.md`)

**Projekt:** Festival of Darkness 2 (`WebDesignFestival`)  
**Ročník / Termín konání:** 2. ročník | 10.–12. července 2026 | Sedlec, Kutná Hora, Česká republika  
**Tým:** Ondřej Malík (vedoucí projektu), David Kostera, František Josef Jankovský, Martin Karásek  
**Fáze:** Zapracování zpětné vazby z cross-review a vlastní vylepšení webu  
**Živá verze (GitHub Pages):** [ondrejmalik.github.io/WebDesignFestival](https://ondrejmalik.github.io/WebDesignFestival/)  
**Zdrojový repozitář (historie, návrhy, testy, CI/CD):** [github.com/ondrejmalik/WebDesignFestival](https://github.com/ondrejmalik/WebDesignFestival)  
**Datum:** 8. prosince 2026

---

## 1. Zapracování připomínek z cross-review

1. **Zarovnání počítadla programu** – Číslo v kulatém odznaku u *Mého plánu* v horní i spodní mobilní navigaci (a u *Vstupenek*) je vycentrované přesně doprostřed kolečka a zarovnané na úroveň textu.
2. **Duplicitní číslo v košíku (mobil i počítač)** – Odstranili jsme zdvojené číslo počtu položek v přehledu košíku na počítači, ve spodní liště na mobilu i v souhrnu objednávky; všude se nyní zobrazuje jen jedna hodnota se správným českým tvarem (např. *1 položka*, *2 položky*, *5 položek*).
3. **Potvrzení před vyprázdněním košíku** – Před smazáním košíku se vždy zobrazí potvrzovací okno s dotazem *„Opravdu chcete vyprázdnit košík?“*, počtem odebíraných položek a možností akci zrušit nebo potvrdit.
4. **Nevýrazné odrážky v přehledu** – Zvýšili jsme kontrast, velikost a barevnou výraznost odrážek v seznamech pro světlý i tmavý režim.
5. **Nahrazení jednolitého pozadí obrázkem** – Plnou barvu v horních záhlavích podstránek a detailu interpreta jsme nahradili festivalovou fotografií na pozadí s jemným překrytím pro zachování čitelnosti textu ve světlém i tmavém režimu.
6. **Srozumitelnější popis stažení kalendáře („Můj plán“)** – Tlačítko se nově jmenuje *„Stáhnout do kalendáře (.ics)“* s ikonou kalendáře, pod tlačítky přibyl stručný popisek vysvětlující import do mobilního či počítačového kalendáře a zpřesnilo se hlášení po stažení.
7. **Přímé zadávání počtu vstupenek** – Číslo mezi tlačítky `–` a `+` na kartách vstupenek i v košíku lze přímo kliknutím přepsat na klávesnici a potvrdit klávesou `Enter`.
8. **Obrázky u detailu interpreta** – V záhlaví detailu interpreta přibyla hlavní fotografie vystoupení s popiskem a pod biografií nová 3fotková galerie scény a atmosféry s možností zvětšení každého snímku po kliknutí.
9. **Rozbalovací vyhledávání v navigaci** – Do horní lišty na všech stránkách přibyla ikona lupy, která po kliknutí (nebo klávesou `/` či `Ctrl+K`) plynule rozbalí vyhledávací pole a po kliknutí mimo nebo stisku `Esc` se opět zavře. Jde o vědomý kompromis vůči doporučenému limitu počtu prvků v horní navigaci, ke kterému jsme přistoupili na základě přímé připomínky druhého týmu.

### Srovnání před a po

**Zarovnané počítadlo a rozbalovací vyhledávání v navigaci:**

| Před úpravou | Po úpravě (rozbalené vyhledávání) |
| :---: | :---: |
| ![Navigace před úpravou](docs/progress-05/01-nav-before.png) | ![Rozbalovací vyhledávání v navigaci po úpravě](docs/progress-05/01-nav-search-after.png) |

**Košík – odstranění duplicitního čísla, přímé zadávání počtu a potvrzení smazání:**

| Před úpravou | Po úpravě | Potvrzení vyprázdnění košíku |
| :---: | :---: | :---: |
| ![Košík před úpravou](docs/progress-05/06-cart-before.png) | ![Košík po úpravě](docs/progress-05/06-cart-after.png) | ![Potvrzovací dialog vyprázdnění košíku](docs/progress-05/07-cart-confirm-after.png) |

**Obrázek na pozadí hlavičky podstránek (a reálné fotografie karet interpretů):**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Jednolité pozadí hlavičky před úpravou](docs/progress-05/03-artists-backdrop-before.png) | ![Fotografie na pozadí hlavičky a katalog po úpravě](docs/progress-05/03-artists-backdrop-after.png) |

**Detail interpreta – hlavní fotografie a fotogalerie:**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Detail interpreta před úpravou](docs/progress-05/04-artist-detail-before.png) | ![Detail interpreta s fotografií a galerií po úpravě](docs/progress-05/04-artist-detail-after.png) |

**Můj plán – tlačítko a vysvětlení stažení kalendáře (`.ics`):**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Export kalendáře před úpravou](docs/progress-05/05-schedule-ics-before.png) | ![Stažení kalendáře s popiskem po úpravě](docs/progress-05/05-schedule-ics-after.png) |

---

## 2. Vlastní vylepšení nad rámec cross-review

1. **Zjednodušení horní navigace podle Millerova zákona** – Odebrali jsme nadbytečné tlačítko *Přehled*, abychom se v horní liště přiblížili UX doporučení 5–7 klikatelných prvků (Millerův zákon) a vyvážili přidání ikony vyhledávání. Na úvodní stránku nyní vede jen logo s názvem festivalu, které se na úvodní stránce oranžově zvýrazní a podtrhne, a název zůstává viditelný i na menších desktopových obrazovkách.
2. **Neklikatelné řádky headlinerů a karet vstupenek na úvodní stránce** – Vybraní headlineři nově proklikávají přímo na detail interpreta (včetně správného tlačítka *Zpět na Přehled* bez zdvojené drobečkové navigace) a karty vstupenek vedou přímo na příslušnou vstupenku na stránce *Vstupenky*.
3. **Zástupné grafiky v katalogu interpretů** – Skutečné fotografie scén a koncertů jsme přidali i na karty všech 60 interpretů na stránce *Účinkující*.
4. **Barevné puntíky pódií bez textového rozlišení** – Tečky u headlinerů na úvodní stránce i u odkazů na pódia v patičce jsme nahradili kontrastními odznaky **SH** (*Solar Horizon Stage*) a **LF** (*Lunar Forest Dome*).
5. **Návrat na začátek dlouhých stránek a duplicitní tlačítko „Nahoru“** – Přidali jsme plovoucí tlačítko *↑ Nahoru*, které se objeví po odscrollování níže (na mobilu se vyhýbá spodní liště i liště košíku), a odstranili jsme původní duplicitní tlačítko z patičky.
6. **Limit počtu vstupenek a úzké číselné pole v košíku** – Zrušili jsme horní omezení počtu kusů na položku a rozšířili číselné pole v košíku, aby se i velké objednávky zadávaly a zobrazovaly přehledně.
7. **Trvale zůstávající zvýraznění po přesměrování na kartu** – Po prokliku na konkrétní koncert, interpreta či vstupenku zvýraznění cílové karty po 2 sekundách samo zmizí.
8. **Překrytí horní části košíku či sekce horní lištou na mobilu** – Zvětšili jsme horní odsazení při automatickém posunu na košík, vybranou vstupenku a sekci headlinerů, aby začátek obsahu nezůstal schovaný pod hlavičkou.
9. **Nejednotný český popisek v mobilní liště** – Přejmenovali jsme *„Umělci“* ve spodní mobilní navigaci na *„Účinkující“*, aby názvosloví odpovídalo zbytku webu.
10. **Nepotřebný soubor pro vyhledávací roboty** – Odstranili jsme z projektu přebytečný prázdný soubor pro vyhledávací roboty.

### Srovnání před a po

**Horní navigace – odebrání tlačítka *Přehled* a aktivní název festivalu:**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Horní navigace před úpravou](docs/progress-05/01-nav-before.png) | ![Horní navigace bez tlačítka Přehled po úpravě](docs/progress-05/01-nav-after.png) |

**Přehled vybraných headlinerů – odznaky pódií SH / LF:**

| Před úpravou | Po úpravě |
| :---: | :---: |
| ![Headlineři s puntíky před úpravou](docs/progress-05/02-overview-before.png) | ![Headlineři s odznaky SH a LF po úpravě](docs/progress-05/02-overview-after.png) |
