// Paginile lungi, cu derulare: povestea fiecărui proiect, pe capitole. Proiect nou = un bloc nou în P, cu id-ul din date.js.
// Bucăți: h (titlu), p (text), tel (ecrane de telefon), foto (poze ale plăcii, făcute din modelul 3D), svg, cod, lista, tur (ecranele din mână)
const X = (ro, en) => ({ ro, en }), B = n => `img/bonix-${n}.webp`;
const P = {
  bonix: { cul: ['#352a63', '#4a1d3f'], cap: [
    { t: X('BONX', 'BONX') },
    { t: X('Ideea', 'The idea'), h: X('Banca îți arată unde ai plătit. Bonul știe pe ce.', 'Your bank shows where you paid. The receipt knows for what.'),
      p: X(['Din extrasul de cont afli că ai fost la supermarket. Nu afli dacă banii s-au dus pe mâncare, pe dulciuri sau pe detergent.', 'BONX pornește de la bon: faci o poză, iar aplicația ține evidența pe fiecare produs.'], ['A bank statement tells you that you went to the supermarket. It does not say whether the money went on food, sweets or detergent.', 'BONX starts from the receipt: take a photo and the app keeps track of every product.']),
      mare: ['bon', X('Bonul intră, produsele rămân', 'The receipt goes in, the products stay')] },
    { t: X('Bonul', 'The receipt'), h: X('Gemini citește bonul, tu ai ultimul cuvânt', 'Gemini reads the receipt, you have the last word'),
      p: X(['Poza merge la Gemini, de la Google, care scoate produsele și prețurile. Dacă nu e sigur de un produs, BONX îl marchează și te întreabă. Îl corectezi o dată și ține minte.', 'Fiecare magazin scrie altfel același lucru. BONX strânge bananele de la Lidl și de la Kaufland sub același nume, așa că poate compara prețurile. Fără bon, scrii suma sau o spui cu vocea.'], ['The photo goes to Google’s Gemini, which picks out the products and prices. If it is not sure about one, BONX flags it and asks you. Correct it once and it remembers.', 'Every shop writes the same thing differently. BONX files Lidl bananas and Kaufland bananas under one name, so it can compare prices. With no receipt, type the amount or say it out loud.']) },
    { t: X('Banii', 'The money'), h: X('Îmi permit?', 'Can I afford it?'),
      p: X(['Scrii prețul și vezi pe loc dacă încape în luna asta și cât îți mai rămâne pe zi. Plățile fixe care încă n-au venit sunt deja scăzute.', 'La sfârșit, „Luna ta” îți spune povestea: cea mai scumpă zi, produsul luat cel mai des, ce s-a scumpit.'], ['Type the price and see right away whether it fits this month and how much is left per day. Fixed payments still to come are already taken out.', 'At the end, “Your month” tells the story: the most expensive day, the product you bought most, what went up in price.']),
      mare: ['doua', X('„Îmi permit?” și povestea lunii', '“Can I afford it?” and the story of the month')] },
    { t: X('Ecranele', 'The screens'), tur: 1 },
    { t: X('Cum e făcută', 'How it is built'), h: X('Flutter, SQLite și shadere scrise pentru ea', 'Flutter, SQLite and shaders written for it'),
      p: X(['Cheltuielile stau într-o bază SQLite pe telefon, fără cont. Internetul trebuie doar când citește un bon. Lichidul, sticla și luminile din fundal sunt shadere. Peste 60 de teste verifică sumele, bonurile și ecranele.'], ['Expenses live in a SQLite database on the phone, with no account. It only needs the internet to read a receipt. The liquid, the glass and the lights in the background are shaders. Over 60 tests check the amounts, the receipts and the screens.']),
      mare: ['toate', X('Ecranele aplicației', 'The screens of the app')] },
    { t: X('Ce urmează', 'What is next'), h: X('Versiunea 2.2 e gata. Urmează prietenii.', 'Version 2.2 is done. Friends are next.'),
      p: X(['Vreau s-o dau câtorva prieteni și să văd cum se descurcă pe bonurile lor.', 'Ecranele de aici au date demo.'], ['I want to give it to a few friends and see how it does on their receipts.', 'The screens here use demo data.']) },
  ] },
  pacientul: { cul: ['#0f4a44', '#4a1118'], leg: ['https://www.roblox.com/games/120646006047569/HOSPITAL-ANOMALY', X('Joacă pe Roblox', 'Play on Roblox')], cap: [
    { t: X('Proba', 'The test') },
    { t: X('Ideea', 'The idea'), h: X('Toți par bolnavi. Unul doar se preface.', 'They all look sick. One is pretending.'),
      p: X(['Ești șerif într-un spital și urci cu liftul, etaj cu etaj. La fiecare oprire te uiți la ce fac cei de pe hol: unul scrie, altul tușește, altul se uită la televizor. Printre ei e o copie, care se poartă normal până scapă ceva.', 'O găsești și urci mai departe. Dacă greșești, ai acuzat un om.'], ['You are a sheriff in a hospital, riding the lift up floor by floor. At every stop you watch what people in the hallway are doing: one writes, one coughs, one stares at the TV. One of them is a copy, and it acts normal until something slips.', 'Find it and you go up. Get it wrong and you accused a human.']),
      poza: ['ha-paturi', X('Imagine de prezentare: doi oameni și pacientul 0413', 'Promo image: two humans and patient 0413')] },
    { t: X('Anomaliile', 'The anomalies'), h: X('50 de feluri în care se dă de gol', '50 ways it gives itself away'),
      p: X(['Unele se văd de departe: i se întoarce capul de tot, gâtul se lungește. Altele durează o clipă: reflexia din oglindă se uită la tine, lichidul din perfuzie se înnegrește.', 'Cu cât urci, cu atât apar mai rar. Într-o tură nu se repetă niciuna.'], ['Some you can spot from far away: its head spins all the way around, its neck grows. Others last a moment: the reflection in the mirror looks at you, the liquid in the IV bag turns black.', 'The higher you go, the less often they show. None repeats within a run.']),
      poza: ['ha-director', X('Imagine de prezentare: Directorul', 'Promo image: the Director')] },
    { t: X('Povestea', 'The story'), h: X('Dosarele ascunse hotărăsc finalul', 'The hidden files decide the ending'),
      p: X(['Pe etaje sunt dosare ale oamenilor care au dispărut. Poți scăpa și fără ele, dar atunci nu află nimeni ce s-a întâmplat. Sunt patru finaluri.'], ['The floors hide files about people who went missing. You can escape without them, but then nobody finds out what happened. There are four endings.']),
      poza: ['ha-dosar', X('Din joc: dosarul unei paciente', 'From the game: a patient file')] },
    { t: X('Cum e făcut', 'How it is built'), h: X('Coridorul se construiește singur, de fiecare dată altul', 'The hallway builds itself, different every time'),
      p: X(['E scris în Luau. Camerele, oamenii, treburile lor și anomalia se aleg la fiecare etaj. Un program separat a simulat 13.500 de etaje: niciunul fără anomalie, nicio repetare. Alt test a construit 400 de coridoare și a verificat că nimeni nu rămâne în perete.', 'Pe calculatoarele și telefoanele mai slabe, jocul își scade singur calitatea.'], ['It is written in Luau. The rooms, the people, what they do and the anomaly are picked on every floor. A separate program simulated 13,500 floors: none without an anomaly, no repeats. Another test built 400 hallways and checked that nobody ends up inside a wall.', 'On slower computers and phones, the game lowers its own quality.']) },
    { t: X('Joacă', 'Play'), h: X('E public pe Roblox, pentru 16+', 'It is public on Roblox, for ages 16+'),
      p: X(['Merge singur sau în echipă, până la 4 jucători. Textul din joc e în engleză.'], ['Play alone or in a team of up to 4.']), leg: 1 },
  ] },
  joc: { cul: ['#0d3a30', '#3a2414'], cod: 'https://github.com/deniscalea/FPGA-Multi-Player-Reaction-Time-Game', cap: [
    { t: X('Joacă', 'Play') },
    { t: X('Ideea', 'The idea'), h: X('Un joc fără program, făcut doar din circuite', 'A game with no software, only circuits'),
      p: X(['Până la 4 jucători, câte 5 runde. Câștigă cel mai mic timp.'], ['Up to 4 players, 5 rounds each. The lowest time wins.']),
      foto: [['toata', X('Placa Nexys A7, refăcută în 3D pentru site', 'The Nexys A7 board, rebuilt in 3D for this site')]] },
    { t: X('O rundă', 'One round'), h: X('Aștepți, se aprinde, apeși', 'Wait, light, press'),
      p: X(['Dacă apeși înainte de led, pierzi runda.'], ['Press before the light and you lose the round.']),
      foto: [['semnal', X('SEMNAL aprins: acum apeși', 'SEMNAL is on: press now')], ['fault', X('FAULT: ai apăsat prea devreme', 'FAULT: you pressed too early')], ['afisaj', X('Jucătorul 1, runda 3, 214 ms', 'Player 1, round 3, 214 ms')]] },
    { t: X('Stările', 'The states'), h: X('Un automat cu stări conduce tot', 'One state machine runs everything'),
      p: X([], []), svg: 'stari' },
    { t: X('Întâmplarea', 'Randomness'), h: X('De ce nu poți ghici când se aprinde', 'Why you cannot guess when it lights up'),
      p: X(['Un registru de 16 biți se amestecă la fiecare bătaie de ceas și alege pauza.'], ['A 16-bit register shuffles on every clock tick and picks the pause.']),
      cod: `registru_rnd <= registru_rnd(14 downto 0) &
  (registru_rnd(15) xor registru_rnd(13) xor
   registru_rnd(12) xor registru_rnd(10));

case registru_rnd(2 downto 0) is
  when "000" | "101" => t_random <= x"03E8"; -- 1000 ms
  when "001" | "110" => t_random <= x"07D0"; -- 2000 ms
  when "010" | "111" => t_random <= x"0BB8"; -- 3000 ms
  when "011"         => t_random <= x"0FA0"; -- 4000 ms
  when others        => t_random <= x"1388"; -- 5000 ms
end case;`, but: 1 },
  ] },
};
const cut = (x, y, w, n, s, c = '') => `<g class="${c}"><rect x="${x}" y="${y}" width="${w}" height="62" rx="14"/><text x="${x + w / 2}" y="${y + 28}">${n}</text><text class="s" x="${x + w / 2}" y="${y + 47}">${s}</text></g>`, sag = (d, t, x, y, a = 'middle') => `<path d="${d}" marker-end="url(#vf)"/>` + (t ? `<text class="e" x="${x}" y="${y}" text-anchor="${a}">${t}</text>` : ''), cap = (w, h, s) => `<div class="desen"><svg viewBox="0 0 ${w} ${h}" role="img"><defs><marker id="vf" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>${s}</svg></div>`;
const SVG = {
  stari: l => { const e = (r, n) => l === 'ro' ? r : n; return cap(1000, 400, sag('M190 71H256', 'START', 223, 60) + sag('M440 71H516', e('trece pauza', 'pause ends'), 478, 30) + sag('M690 71H776', 'REACT', 733, 60) + sag('M320 102V196', e('REACT prea devreme', 'REACT too early'), 240, 155) + sag('M440 231H820V106') + sag('M890 102V296') + sag('M780 322H480V140H410V106', e('runda următoare', 'next round'), 630, 313) + sag('M860 358V380H194', e('s-au terminat rundele', 'no rounds left'), 480, 372)
    + cut(20, 40, 170, 'IDLE', e('așteaptă START', 'waits for START')) + cut(260, 40, 180, 'WAIT_RANDOM', e('pauză de 1–5 s', '1–5 s pause')) + cut(520, 40, 170, 'PLAY', e('SEMNAL aprins', 'SEMNAL is on'), 'v') + cut(780, 40, 190, 'EVAL', e('stă o jumătate de secundă', 'holds for half a second')) + cut(260, 200, 180, 'FAULT', e('runda e pierdută', 'the round is lost'), 'r') + cut(780, 300, 190, 'RESTART_ROUND', e('mai sunt runde?', 'more rounds?')) + cut(20, 330, 170, 'WINNER', e('cel mai mic timp', 'the lowest time'), 'g')); },
};
export const are = id => !!P[id];
const FOTO = { toata: 'a', semnal: 'b', fault: 'c', afisaj: 'd' };
const img = (u, alt, w, h) => { const i = new Image(w, h); i.loading = 'lazy'; i.decoding = 'async'; i.alt = alt; if (u) i.src = `img/foto-${u}.webp`; return i; };
export function pagina(id, lang) {
  const d = P[id], t = x => x[lang]; const h = document.createElement('div'); h.className = 'foaie'; h.style.setProperty('--a', d.cul[0]); h.style.setProperty('--b', d.cul[1]);
  d.cap.forEach((c, i) => {
    const s = document.createElement('section'); s.dataset.cap = t(c.t); if (!i || c.tur) { s.className = 'etapa' + (c.tur ? ' tur' : ''); if (c.tur) s.setAttribute('aria-label', t(c.t)); h.append(s); return; }
    s.innerHTML = `<h2>${t(c.h)}</h2>${t(c.p).length ? `<div class="txt">${t(c.p).map(x => `<p>${x}</p>`).join('')}</div>` : ''}`;
    if (c.mare) { const f = document.createElement('figure'), q = document.createElement('figcaption'); f.className = 'mare'; q.textContent = t(c.mare[1]); f.append(img(c.mare[0] + '-' + lang, t(c.mare[1]), 1500, 940), q); s.append(f); }
    if (c.poza) { const f = document.createElement('figure'), q = document.createElement('figcaption'), i = img('', t(c.poza[1]), 1500, 844); i.src = `img/${c.poza[0]}.webp`; f.className = 'mare'; q.textContent = t(c.poza[1]); f.append(i, q); s.append(f); }
    if (c.leg) s.insertAdjacentHTML('beforeend', `<a class="key main" href="${d.leg[0]}" target="_blank" rel="noopener">${t(d.leg[1])}</a>`);
    const L = c.foto; if (L) { const f = document.createElement('div'); f.className = 'cutie foto n' + L.length; L.forEach(([u, x]) => { const g = document.createElement('figure'), q = document.createElement('figcaption'); q.textContent = t(x); g.append(img('placa-' + FOTO[u], t(x), 1000, 625), q); f.append(g); }); s.append(f); }
    if (c.svg) s.insertAdjacentHTML('beforeend', `<div class="cutie">${SVG[c.svg](lang)}</div>`);
    if (c.cod) { const p = document.createElement('pre'); p.className = 'cutie'; p.tabIndex = 0; p.textContent = c.cod; s.append(p); }
    if (c.but) s.insertAdjacentHTML('beforeend', `<a class="key main" href="${d.cod}" target="_blank" rel="noopener">${lang === 'ro' ? 'Codul pe GitHub' : 'Code on GitHub'}</a>`);
    h.append(s);
  }); return h;
}
// bara: un fermoar care se închide pe măsură ce citești
export function fermoar(nav, sectiuni, mergi) {
  nav.textContent = ''; const k = document.createElement('canvas'), n = sectiuni.length, PAS = 44, H = PAS * (n - 1) + 40, r = Math.min(devicePixelRatio, 2); k.width = 44 * r; k.height = H * r; k.style.cssText = `width:44px;height:${H}px`; k.setAttribute('aria-hidden', 'true'); const l = document.createElement('div'); nav.append(k, l);
  const b = sectiuni.map((s, i) => { const e = document.createElement('button'); e.textContent = s.dataset.cap; e.onclick = () => mergi(i); l.append(e); return e; }), c = k.getContext('2d'); let vechi = -1;
  return v => { if (Math.abs(v - vechi) < .002) return; vechi = v; const act = Math.min(n - 1, Math.floor(v + .12)); b.forEach((e, i) => { e.classList.toggle('vazut', i < act); i === act ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current'); });
    c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, 44, H); const y0 = v * PAS + 20;
    for (let y = 4; y < H - 2; y += 5) for (const s of [-1, 1]) { const yy = y + (s > 0 ? 2.5 : 0), d = Math.max(0, yy - y0), o = Math.min(9, d * d * .012 + d * .1); c.fillStyle = d > 0 ? '#5a5d66' : '#ffb84d'; c.beginPath(); c.roundRect(22 + s * (2.2 + o) - 4, yy, 8, 2.8, 1.2); c.fill(); if (d > 0) { c.fillStyle = '#2b2d33'; c.fillRect(22 + s * (8 + o) - 1.5, yy - 1.4, 3, 5.4); } }
    c.fillStyle = '#e9e9ef'; c.beginPath(); c.roundRect(14, y0 - 8, 16, 15, 5); c.fill(); c.fillStyle = '#a9abb6'; c.beginPath(); c.roundRect(19, y0 - 2, 6, 19, 3); c.fill(); c.fillStyle = '#1d1d20'; c.beginPath(); c.arc(22, y0 + 12, 1.6, 0, 7); c.fill(); };
}
