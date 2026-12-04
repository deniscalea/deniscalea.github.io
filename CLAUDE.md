# site-cv — CALEA

Site personal CV/portofoliu al lui Denis-Alexandru Călin (CTI, UTCN, anul 2), sub brandul **CALEA**. Scop: internship + vitrină pentru proiecte (și pentru ideea de site-uri pentru firme locale, vezi `../IDEI.md`).

## v10 (publicat 29 nov, commit 6ea2b10): bento + teanc de carduri
- Structura `index.html`: hero (pastilă „Disponibil pentru internship”, numele „Denis Călin” cu luciu animat, CTA, bandă cu tehnologii) → bento „Pe scurt” (Bonix mare, FPGA, UTCN, ora din Cluj + caut internship, stack, CV, GitHub) → „Proiecte”: carduri de sticlă `position: sticky` care se suprapun (cel de dedesubt se micșorează și se stinge, doar >1000px) → contact.
- Doar `assets/css/site.css` + `assets/js/site.js` (fonturi Geist + Geist Mono). `.spot` = contur luminos care urmărește mouse-ul (`--mx/--my`). `.count[data-to]` se numără când apare. Shaderul „metal lichid” e `canvas.metal` fix pe toată pagina; fiecare `[data-stop]` (cu `--c` opțional) dă culoarea și cât se întunecă fundalul; fade lin între secțiuni.
- `?shot` în URL oprește animațiile pentru capturi (Edge headless cu `--use-angle=swiftshader --enable-unsafe-swiftshader` randează și shaderul).
- Ideea „carte de vizită + proiecte” vine de la lucas.luvan.ro (coleg de an la UTCN): NU copia aspectul lui. Paginile Bonix/FPGA rămân pe `style.css` + `main.js` + `case.css`. LeonidaClips NU apare pe site. LinkedIn: https://www.linkedin.com/in/denis-calin-08b694452/ (în contact).
- Secțiunile vechi de mai jos (semnul „C”, canalele) descriu v7.

## v12 (publicat 30 nov): site-ul = CV-ul, o singură pagină
- Cererea lui Denis: totul pe o pagină, puțin text la fiecare. `index.html` = hero → Proiecte (Bonix: 3 poze cu ramă de iPhone în `.fig-gallery` + 3–4 rânduri de explicație și `.points`; FPGA: explicație scurtă + buton „Codul pe GitHub”) → Studii (`.cv-card`: UTCN, ce folosesc, limbi) → contact.
- Scoase: bento-ul „Pe scurt”, ora din Cluj, cifrele care se numără, căsuțele cu statistici și butoanele „Studiul de caz”. Paginile `proiecte/*.html` există încă, dar nu mai au link de pe pagina principală. Nu readuce bento-ul sau ora.
- Fundalul (`metal()` în `site.js`) e acum „fascicule de lumină” ca în aplicația Bonix: cărbune, lumină lichidă lavandă/albastră, fascicule pe diagonală, sus un fascicul cald (FPGA). Bonix are culoarea lavandă a aplicației (`--c: 140 122 255`, nu mai e verde), FPGA rămâne `255 96 64`.
- Poza FPGA = `assets/img/nexys.webp`: placa Nexys A7 desenată în cod în `art/nexys.html` (CSS 3D + SVG, fără logo-uri Digilent/Xilinx; afișajul arată U1 r3 0247). Randare: Edge headless cu `--default-background-color=00000000` → PNG transparent, apoi Pillow decupează și scrie WebP 1600×1200 cu transparență (nu trece prin `to-webp.html`, care ar face-o gri).
- Numele din hero: `.name-w` are padding lateral, altfel `background-clip: text` taie „s”-ul.
- Copii de siguranță pentru v11: `_capturi/v13/index.v11.html`, `site.v11.css`, `site.v11.js`.

## v11 (publicat 30 nov, împreună cu v12): ramă iPhone 18 Pro + capturi BONX v1.3
- Telefoanele (`.phone-shell` în `style.css`, `.fig-phones .phone` / `.t-phone` în `site.css`) au ramă de titan cu butoane laterale (`::before`/`::after`).
- Capturile BONX: aplicația rulează pe emulatorul `Medium_Phone_API_37.0` (x86_64, deci APK `--target-platform android-x64`; cel arm64 crapă) cu datele demo, în română. `adb exec-out screencap -p` → `_capturi/v13/01-acasa.png` … `07-setari.png`, apoi `python _capturi/v13/iphone.py` acoperă bara de stare Android cu una de iPhone (9:41, Dynamic Island) și scrie `assets/img/bonix-*.webp` (600×1333). Când refaci pozele, crești `?v=` pe imagini. NU folosi telefonul lui Denis pentru capturi.
- Galeria din `proiecte/bonix.html` e 02 Acasă jos · 03 ＋ · 04 Scanează · 05 Sumă · 06 Cheltuieli · 07 Setări; textele le schimbi cu `_capturi/v13/texte.py`, ca model.

## Stack (v7)
Static, fără build și fără npm (v4): `index.html`, `proiecte/fpga.html` (studiu de caz), `assets/css/style.css`, `assets/js/main.js` (comun ambelor pagini: i18n, meniu, dezvăluiri, raze WebGL în hero, semnul 3D „C” pe scroll, lentilă WebGL pe imagini, parallax, simularea plăcii, ceasul din footer), `assets/js/i18n-fpga.js` (textele EN ale studiului de caz), `assets/img/*.webp` (imagini randate din `art/`), `assets/og.png` (Open Graph 1200×630), `assets/favicon.svg`, `assets/CV_Denis_Calin_EN.pdf` + `_RO.pdf`, `cv/` (sursa CV-ului). Paletă închisă (negru #070708, grafit, gunmetal, argint periat), fără culoare de accent și fără temă light; RO/EN. Fără cursor custom. Fonturile vin din Google Fonts; altfel nimic extern.

## Pornire locală
Din `C:\Users\Denis\Documents\Proiecte`:
```
python -m http.server 5173 --directory site-cv
```
apoi http://localhost:5173 (în app: preview „site-cv” din `.claude/launch.json`).

## Reguli
- Date reale doar din `../CV/cv.html`; nu inventa note, premii sau experiență.
- Fără număr de telefon pe site. Fără formulare care trimit date.
- Placeholder-ele sunt marcate `<!-- TODO Denis: ... -->` în `index.html`.
- Verifică la 360px, 375px și desktop (1440), în ambele limbi.
- Pagina principală: Hero (raze + CALEA metalic) → Semnul CALEA (secțiune înaltă cu `position: sticky`, fără scroll-jacking) → Proiecte ca **canale** (v5, vezi mai jos) → Despre + studii (cu poză) → CV → Contact. Ce e banal (cursuri, skill-uri, liceu, limbi) stă DOAR în CV-ul PDF. Intro-ul (hero + semnul) nu se schimbă fără cererea lui Denis.
- **Canalele (v6):** pe pagina principală fiecare proiect e UN singur ecran (`<article class="ch ch-teaser" id="p-…" data-ch="…">` în `.chapters`): imagine + pe scurt + butonul „Accesează proiectul”. Totul despre proiect stă pe pagina lui din `proiecte/` (Denis nu vrea tot proiectul pe pagina principală). Bara `.chan` (lipită sus) are câte un `.chan-tab` per canal, cu culoarea lui în `style="--c: r g b"` și un glif SVG. Singura excepție de la paleta fără accent: în `.chapters`, JS amestecă culorile canalelor în OKLab pe scroll (`--tint`, `--charge`, `--prog`, `--cp`); paginile din `proiecte/` au `body.tinted` cu `--tint` fix. În afara proiectelor rămâne grafit. Acum: CH01 FPGA (`255 96 64`, `proiecte/fpga.html`), CH02 Bonix (`22 201 149`, `proiecte/bonix.html`). Algoritmii C++ NU apar pe site (decizia lui Denis).
- Bonix (aplicația de cheltuieli, `../app-cheltuieli`) e ÎN LUCRU: pe site apare doar ce există în cod; scanarea bonului (OCR) e marcată ca neterminată până merge. Codul nu e încă pe GitHub. Telefonul (`.phone` > `.phone-shell` > `img.phone-shot`) arată **capturi reale** din aplicație (`assets/img/bonix-*.webp`, 600×1333), făcute pe emulatorul Android (`Medium_Phone_API_37.0`) cu `Bonix.apk` și datele demo din aplicație („Vezi aplicația cu date demo”), cu bara de stare curată (demo mode, 9:41); sunt marcate „Capturi din aplicație, cu datele demo”. Pagina principală are două telefoane (`.phone-duo`: Acasă în față, Produse în spate), `proiecte/bonix.html` are Acasă mare + galeria `.shots` (Analize, Scanează, Produse, Profil). Când aplicația se schimbă vizibil, refaci capturile (adb `exec-out screencap -p`, apoi PNG → WebP prin canvas/Edge headless) și actualizezi textele din `proiecte/bonix.html` după `../app-cheltuieli/ROADMAP.md`. Culoarea canalului = verdele smarald al aplicației (`22 201 149`).
- WebGL-ul pornește doar cu GPU (`failIfMajorPerformanceCaveat`); fără el rămân fallback-urile statice (lumina CSS din hero, SVG-ul semnului). `prefers-reduced-motion`: fără animații, semnul e un singur cadru, fără pin.
- CV-ul public: `cv/cv-en.html` + `cv/cv-ro.html` → `bash cv/build-pdf.sh` regenerează `assets/CV_Denis_Calin_EN.pdf`, `_RO.pdf` și preview-urile PNG. Fără telefon în CV-ul public.

## Cum adaugi lucruri pe viitor
Cel mai simplu: îi scrii lui Claude, de exemplu „adaugă proiectul X: ce face, an, tehnologii, link GitHub, poză”. Claude face restul, în ambele limbi.

Ce trebuie atins (pentru Claude sau dacă o faci de mână):
- **Proiect nou = canal nou + pagină:** (1) un `<li><a class="chan-tab" href="#p-x" data-ch="x" style="--c: r g b">` în `.chan-list`, cu numărul, un glif SVG 64×20 și numele; (2) un `<article class="ch ch-teaser" id="p-x" data-ch="x" data-reveal="once">` în `.chapters` (copiezi un teaser; al doilea, al patrulea… au `teaser-flip`); (3) o pagină `proiecte/x.html` copiată din `proiecte/bonix.html`, cu `body.tinted style="--tint: r g b"` și textele EN într-un `assets/js/i18n-x.js`. Culoarea o alegi diferită de celelalte canale și o verifici pe fundalul negru. Textul RO stă în HTML, traducerea EN în dicționarul `EN` din `assets/js/main.js` (atenție: cheile `cs.*` ale FPGA sunt în `assets/js/i18n-fpga.js`). Când Bonix are scanarea gata: bifezi `p2.d5` în `proiecte/bonix.html`, pui link spre GitHub în `.ch-end`.
- **Poza lui Denis:** pui fișierul în `assets/img/denis.jpg` (portret 4:5) și decomentezi `<img>`-ul din `.portrait` (vezi TODO-ul din `index.html`), apoi ștergi `.portrait-empty`. CSS-ul o face monocromă.
- **Imagine nouă:** sursa e un HTML/SVG în `art/` (model: `art/fpga-chip.html`, `art/next-app.html`), desenată în gri; `bash art/render.sh` (sau `ONLY="nume" bash art/render.sh`) o randează cu Edge headless și îi aplică tonul site-ului (duotone grafit→argint, în `art/to-webp.html`; `inv=1` pentru surse pe hârtie deschisă). Adaugi numele în lista `JOBS`. Conversia are nevoie de serverul local pornit. În pagină: `<img class="fx par" …>` (lentila WebGL la hover + parallax) într-un `.curtain` > `.frame`, cu `width`/`height`, `alt` + `data-i18n-alt`.
- **Studiu de caz nou:** copiezi `proiecte/fpga.html` (păstrează `data-base="../"` pe `<html>` și `data-en-*` pentru titlu/descriere EN), pui textele EN într-un fișier ca `assets/js/i18n-fpga.js` încărcat înainte de `main.js`. Secțiunile au `data-reveal="once"`. Tot ce scrii trebuie să vină din cod/README sau din `../CV/cv.html`.
- **Dezvăluiri:** blocurile cu `data-reveal="once"` devin `.is-active` o singură dată, când ~40% din ele e pe ecran; titlurile `split` apar pe linii, `lift` urcă, `.curtain` se deschide.
- **Semnul CALEA:** forma „C”-ului e definită în `main.js` (grila 12 × 15 din `signApi`) și, identic, în SVG-ul static din `index.html` (fallback). Dacă schimbi forma, le schimbi pe amândouă.
- **Skill / curs nou:** doar în CV (`cv/cv-*.html`), apoi rulezi build-pdf.
- **CV actualizat:** editezi `cv/cv-en.html` și `cv/cv-ro.html` (structură: antet, Profile, Projects, Education, Spoken languages, Technical skills; o pagină A4), apoi `bash cv/build-pdf.sh` și verifici că PDF-urile au `/Count 1`. Sursa de adevăr pentru date rămâne `../CV/cv.html`.
- **După orice schimbare de CSS/JS:** crești `?v=` din `index.html` și `proiecte/fpga.html` (cache-ul GitHub Pages), apoi verifici în browser la 360px, 375px și 1440px, în ambele limbi, fără erori în consolă și fără scroll orizontal (`node --check` pe JS).

## Publicare
Live: https://deniscalea.github.io (GitHub Pages, repo `deniscalea/deniscalea.github.io`, branch `main`). Orice `git push` pe main republică site-ul în 1–2 minute, așa că se face doar cu OK-ul lui Denis. Nu urca `assets/Denis_Calin_CV.pdf` (are telefonul).
Vezi `PUBLICARE.md`. Deploy-ul public și cumpărarea domeniului le face Denis (sau doar cu OK-ul lui).

## v13 (4 dec): cardul 03 „Site-uri pentru afaceri locale”
- În `.stack`, după FPGA: `#site-uri` (`--c: 236 176 110`) cu lista `.sites` (CaffeTera, KROM, Căsuța de Zahăr → https://deniscalea.github.io/demo/…) și figura `.fig-sites`: trei ferestre de browser în evantai (`assets/img/demo-*.webp`, 1200×750). Hover pe un rând din listă aduce fereastra lui în față (`:has`). Textele EN: cheile `w.*` din `site.js`.
- Site-urile stau în repo-ul `deniscalea/demo` (folderul local `../demo-github`, copiat din `../demo-*` fără `_backup`, `capturi`, `src`).
