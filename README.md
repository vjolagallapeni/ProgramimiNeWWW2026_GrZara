# ProgramimiNeWWW2026_GrZara

## 1. Tema, qellimi dhe autoret

**Tema:** Ridizajni i faqes se ZARA-s, nje dyqan veshjesh per gra, burra dhe femije.

**Qellimi:** Website i vogel qe prezanton koleksionin e ri te veshjeve. Vizitori mund te shfletoje katalogun, te kerkoje dhe filtroje produktet, te krijoje nje liste me produktet e preferuara dhe te plotesoje nje formular kontakti (vetem demonstrim). Website-i eshte ndertuar vetem me HTML, CSS dhe JavaScript, pa backend dhe pa databaze.

**Autoret:**

Enita Halimi
Vjola Gallapeni
Vlosa Stagova

## 2. Udhezimet per hapjen e projektit

1. Klononi ose shkarkoni repository-n:
   ```
   git clone https://github.com/<perdoruesi>/ProgramimiNeWWW2026_GrZara.git
   ```
2. Hapni skedarin `index.html` ne shfletues (Chrome, Firefox ose Edge) me dy klikime.
3. Ose ne Visual Studio Code: hapni folderin, klik i djathte mbi `index.html` dhe zgjidhni **Open with Live Server**.
4. Per shfaqjen e fotove nevojitet lidhje me internet, sepse fotot ngarkohen nga Unsplash.

Struktura e projektit:

```
ProgramimiNeWWW2026_GrZara/
├── index.html       Ballina
├── katalogu.html    Katalogu i produkteve
├── kontakti.html    Formulari i kontaktit
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## 3. Tri funksionalitetet JavaScript

### A. Kerkimi dhe filtrimi (`katalogu.html`)

- Fusha "Kerko sipas emrit" kerkon ne titujt e 9 kartelave gjate shkrimit.
- Lista "Kategoria" filtron kartelat sipas kategorise: Gra, Burra, Femije.
- Funksioni `filtroKartelat()` fsheh kartelat qe nuk perputhen dhe tregon sa produkte po shfaqen.
- Kur nuk ka rezultate shfaqet mesazhi "Nuk u gjet asnje produkt...".
- Butoni "Shfaq te gjitha" (funksioni `shfaqTeGjitha()`) pastron kerkimin dhe filtrin dhe shfaq perseri te gjitha kartelat.

### B. Formulari interaktiv (`kontakti.html`)

- Fushat: emri (`text`), email (`email`), arsyeja (`select`), numri i porosise (`text`) dhe mesazhi (`textarea`).
- Pervec validimit te HTML-se, funksioni `kontrolloFormularin()` kontrollon:
  - emri te kete te pakten 3 karaktere pas `trim()`;
  - email-i te kete format te sakte;
  - mesazhi te kete te pakten 10 karaktere pas `trim()`;
  - kur arsyeja eshte "Porosia ime" ose "Kthim", numri i porosise eshte i detyrueshem ne formatin `ZR-1234`.
- Per te dhena te pavlefshme shfaqet mesazh i qarte nen fushen perkatese.
- Dergimi real ndalohet me `preventDefault()`.
- Per te dhena te sakta shfaqet permbledhja ne faqe, me shenimin se eshte vetem demonstrim dhe se mesazhi nuk u dergua me email dhe nuk u ruajt ne server.

### C. Lista e te preferuarave (`katalogu.html`)

- Çdo kartele ka butonin "Shto te te preferuarat"; pas shtimit butoni behet "Hiq nga te preferuarat".
- Produktet e shtuara shfaqen ne listen anesore, secili me butonin "Hiq".
- Numeruesi "Te preferuarat (n)" dhe totali i cmimeve perditesohen pas çdo shtimi ose heqjeje (funksioni `perditesoListen()`).
- Kur lista eshte bosh shfaqet mesazh.

## 4. Ndarja e punes

Puna eshte ndare ne menyre te barabarte mes tre anetareve te grupit.

| Pjesa e punes | Kush e ka bere |
|---|---|
| `index.html` (ballina) | Vjola |
| `katalogu.html` (kartelat) | Enita |
| `kontakti.html` (formulari) | Vlosa |
| `css/style.css`: menyja, ballina, kategorite | Vjola |
| `css/style.css`: kartelat, Grid, pershtatja per 360 px dhe 1000 px | Enita |
| `css/style.css`: formulari, fokusi me Tab, footer | Vlosa |
| JavaScript A: kerkimi dhe filtrimi | Vjola |
| JavaScript C: lista e te preferuarave | Enita |
| JavaScript B: formulari interaktiv | Vlosa |
| Pune e perbashket: planifikimi, dizajni ne Figma, testimi dhe README.md | Vjola, Enita, Vlosa |

## 5. Burimet dhe licencat

### Imazhet

Te gjitha fotot jane nga **Unsplash** dhe perdoren sipas [Licences se Unsplash](https://unsplash.com/license), e cila lejon perdorim falas pa nevoje per atribuim. Ne projekt nuk ka imazhe te krijuara nga grupi.

| Ku perdoret | Burimi |
|---|---|
| Ballina (hero), Katalogu: Pallto trenckot me rrip | https://images.unsplash.com/photo-1680690395101-1b2a56c0ac21 |
| Ballina: kategoria Gra | https://images.unsplash.com/photo-1744707850576-7e31b3ce5021 |
| Ballina: kategoria Burra, Katalogu: Xhakete me efekt kamoshi | https://images.unsplash.com/photo-1776843370483-4f793bc14739 |
| Ballina: kategoria Femije | https://images.unsplash.com/photo-1519238263530-99bdd11df2ea |
| Katalogu: Xhakete lekure biker | https://images.unsplash.com/photo-1602370463198-086436840055 |
| Katalogu: Fustan midi me pika | https://images.unsplash.com/photo-1786865573488-220ead0edf93 |
| Katalogu: Çante supi e zeze | https://images.unsplash.com/photo-1614179689702-355944cd0918 |
| Katalogu: Kostum me dy rreshta kopsash | https://images.unsplash.com/photo-1768809248422-b5a82fef6b15 |
| Katalogu: Kemishe Oxford | https://images.unsplash.com/photo-1598033129183-c4f50c736f10 |
| Katalogu: Fustan veror i verdhe | https://images.unsplash.com/photo-1611003967145-fb3960072424 |
| Katalogu: Bluze baze per femije | https://images.unsplash.com/photo-1627859774205-83c1279a6382 |
| Kontakti: Çante dore kafe | https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6 |

### Materiale dhe kod

- Dizajni bazohet ne projektin tone te lendes UI/UX (ridizajni i faqes se ZARA-s ne Figma).
- Emri ZARA perdoret vetem per qellime mesimore; ky nuk eshte website zyrtar i ZARA-s.
- Dokumentimi i HTML, CSS dhe JavaScript: [MDN Web Docs](https://developer.mozilla.org/).
- Nuk kemi perdorur kod te kopjuar nga burime te tjera, pervec atij te gjeneruar me AI.

## 6. Deklarimi i perdorimit te AI-se

**Mjeti:** Claude (Anthropic).

**Pjeset ku eshte perdorur:**

- **Fotot:** gjetja e fotove te pershtatshme per ZARA-n ne Unsplash (veshje per gra, burra dhe femije) dhe shkrimi i tekstit `alt` per secilen.
- **HTML** (, `katalogu.html`, `kontakti.html`): gjenerimi i struktures se faqeve me `header`, `nav`, `main`, `section` dhe `footer`, i kartelave dhe i formularit.
- **CSS** (`css/style.css`): gjenerimi i pershtatjes per 360 px dhe 1000 px.
- **JavaScript** (`js/script.js`): gjenerimi i tri funksionaliteteve si validimi i formularit dhe lista e te preferuarave.


**Çfare kemi verifikuar ose ndryshuar:**

- Kemi kontrolluar qe te tri faqet hapen dhe menyja funksionon ne çdo faqe.
- Kemi testuar faqet ne gjeresi 360 px dhe 1000 px (F12, modaliteti per telefon): nuk ka levizje horizontale dhe kartelat ne desktop jane ne dy kolona.
- Kemi testuar navigimin me tastin Tab dhe dukshmerine e fokusit.
- Kemi testuar kerkimin, filtrimin, mesazhin kur nuk ka rezultate dhe butonin "Shfaq te gjitha".
- Kemi testuar formularin me te dhena te pavlefshme dhe te sakta.
- Kemi testuar shtimin dhe heqjen e produkteve te preferuara dhe numeruesin.
