// Paginile lungi, cu derulare: povestea fiecărui proiect, pe capitole. Proiect nou = un bloc nou în P, cu id-ul din date.js.
// Bucăți: h (titlu), p (text), tel (ecrane de telefon), foto (poze ale plăcii, făcute din modelul 3D), svg, cod, lista, tur (ecranele din mână)
import { ecran } from './afise.js';
const X = (ro, en) => ({ ro, en }), B = n => `img/bonix-${n}.webp`;
const P = {
  bonix: { cul: ['#352a63', '#4a1d3f'], cap: [
    { t: X('Bonix', 'Bonix') },
    { t: X('Ideea', 'The idea'), h: X('Banca îți arată unde ai plătit. Bonul știe pe ce.', 'Your bank shows where you paid. The receipt knows for what.'),
      p: X(['Din extrasul de cont afli că ai fost la supermarket. Nu afli dacă banii s-au dus pe mâncare, pe dulciuri sau pe detergent.', 'Bonix pornește de la bon: faci o poză, iar aplicația ține evidența pe fiecare produs.'], ['A bank statement tells you that you went to the supermarket. It does not say whether the money went on food, sweets or detergent.', 'Bonix starts from the receipt: take a photo and the app keeps track of every product.']),
      mare: ['bon', X('Bonul intră, produsele rămân', 'The receipt goes in, the products stay')] },
    { t: X('Bonul', 'The receipt'), h: X('Citește bonul pe telefon, fără internet', 'It reads the receipt on the phone, offline'),
      p: X(['Poza nu pleacă nicăieri. Textul e citit direct pe telefon, iar datele rămân tot acolo, fără cont. Dacă un produs nu e clar, poate căuta online doar numele lui, iar căutarea se oprește din setări.', 'Fiecare magazin scrie altfel același lucru. Bonix știe că bananele de la Lidl și cele de la Kaufland sunt același produs. Dacă greșește, îl corectezi o dată și ține minte.'], ['The photo goes nowhere. The text is read right on the phone and the data stays there too, with no account. If a product is unclear it can look up just its name online, and you can turn that off in settings.', 'Every shop writes the same thing differently. Bonix knows that Lidl bananas and Kaufland bananas are the same product. If it gets one wrong, correct it once and it remembers.']),
      mare: ['doua', X('Lista lunii și suma scrisă de mână, când nu ai bon', 'The month’s list, and an amount typed by hand when there is no receipt')] },
    { t: X('Ecranele', 'The screens'), tur: 1 },
    { t: X('Cum e făcută', 'How it is built'), h: X('Flutter, SQLite și 27 de teste', 'Flutter, SQLite and 27 tests'),
      p: X(['Interfața e scrisă în Flutter. Cheltuielile stau într-o bază SQLite pe telefon, deci merge la fel și fără semnal.'], ['The interface is written in Flutter. Expenses live in a SQLite database on the phone, so it works the same with no signal.']),
      mare: ['toate', X('Toate ecranele aplicației', 'Every screen of the app')] },
    { t: X('Ce urmează', 'What is next'), h: X('Versiunea 1.3 merge. Urmează alertele și exportul.', 'Version 1.3 works. Alerts and export come next.'),
      p: X(['Vreau să te anunțe înainte să depășești bugetul și să poți scoate datele din aplicație.', 'Ecranele de aici au date demo.'], ['I want it to warn you before you go over budget, and to let you take your data out of the app.', 'The screens here use demo data; the English ones are translated from the Romanian captures.']) },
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
export function pagina(id, lang, poze, mari) {
  const d = P[id], t = x => x[lang]; const h = document.createElement('div'); h.className = 'foaie'; h.style.setProperty('--a', d.cul[0]); h.style.setProperty('--b', d.cul[1]);
  d.cap.forEach((c, i) => {
    const s = document.createElement('section'); s.dataset.cap = t(c.t); if (!i || c.tur) { s.className = 'etapa' + (c.tur ? ' tur' : ''); if (c.tur) s.setAttribute('aria-label', t(c.t)); h.append(s); return; }
    s.innerHTML = `<h2>${t(c.h)}</h2>${t(c.p).length ? `<div class="txt">${t(c.p).map(x => `<p>${x}</p>`).join('')}</div>` : ''}`;
    if (c.mare) { const f = document.createElement('figure'), q = document.createElement('figcaption'); f.className = 'mare'; q.textContent = t(c.mare[1]); f.append(q); s.append(f); mari(c.mare[0]).then(o => { const k = document.createElement('canvas'); k.width = o.width; k.height = o.height; k.getContext('2d').drawImage(o, 0, 0); k.setAttribute('role', 'img'); k.setAttribute('aria-label', t(c.mare[1])); f.prepend(k); }).catch(e => { console.warn(e); f.remove(); }); }
    const L = c.tel || c.foto; if (L) { const f = document.createElement('div'); f.className = 'cutie ' + (c.tel ? 'tel' : 'foto') + ' n' + L.length; L.forEach(([u, x]) => { const g = document.createElement('figure'), k = document.createElement('canvas'), q = document.createElement('figcaption'); q.textContent = t(x); k.setAttribute('role', 'img'); k.setAttribute('aria-label', t(x)); g.append(k, q); f.append(g); if (c.tel) { k.width = 600; k.height = 1333; ecran(u, lang).then(im => { k.width = im.width; k.height = im.height; k.getContext('2d').drawImage(im, 0, 0); }).catch(() => g.remove()); } else poze[u] = k; }); s.append(f); }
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
