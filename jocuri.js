// Pacienții din HOSPITAL ANOMALY: unul stă pe prima pagină, ceilalți în proba jucabilă (#pacientul).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const m = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .62, clearcoat: .15, clearcoatRoughness: .5, ...o });
const HALAT = m('#3f9d92'), GULER = m('#63bdb1'), ALB = m('#f1ece2');
const box = (w, h, d, r, mt, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mt); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// fel: bun, inchis (clipește), rau, fara (gură), invers, trei (ochi), ochi (unul mic)
const FETE = {};
function fata(fel) {
  if (FETE[fel]) return FETE[fel];
  const c = document.createElement('canvas'); c.width = c.height = 512; const k = c.getContext('2d'); k.fillStyle = k.strokeStyle = '#0c0a0e'; k.lineCap = k.lineJoin = 'round';
  if (fel === 'rau') {
    for (const x of [160, 352]) { k.beginPath(); k.ellipse(x, 185, 52, 92, 0, 0, 7); k.fill(); for (let i = -4; i < 5; i++) { k.lineWidth = 9 + (i * i * 7 % 5); k.beginPath(); k.moveTo(x + i * 11, 215); k.lineTo(x + i * 11.5, 268 + (i * 37 % 29 + 29) % 29 + 14 - Math.abs(i) * 5); k.stroke(); } }
    k.lineWidth = 15; k.beginPath(); k.moveTo(78, 312); k.quadraticCurveTo(256, 500, 434, 312); k.stroke(); k.lineWidth = 9; for (let i = 0; i < 11; i++) { const t = (i + .6) / 11.2, x = 78 + 356 * t, y = 312 + 188 * 2 * t * (1 - t), l = 15 + (i * 5 % 9); k.beginPath(); k.moveTo(x - 3, y - l); k.lineTo(x + 3, y + l); k.stroke(); }
  } else {
    const ochi = (x, y, s = 1) => { k.beginPath(); k.ellipse(x, y, 25 * s, 40 * s, 0, 0, 7); k.fill(); }; k.lineWidth = 13;
    if (fel === 'inchis') for (const x of [176, 336]) { k.beginPath(); k.moveTo(x - 25, 210); k.lineTo(x + 25, 210); k.stroke(); } else { ochi(176, 205); ochi(336, 205, fel === 'ochi' ? .56 : 1); if (fel === 'trei') ochi(256, 110, .8); }
    k.lineWidth = 15; k.beginPath(); if (fel === 'invers') k.arc(256, 412, 88, Math.PI + .55, -.55); else if (fel !== 'fara') k.arc(256, 268, 88, .55, Math.PI - .55); k.stroke();
  }
  return FETE[fel] = tex(c);
}
function eticheta(nr, oglinda) { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const k = c.getContext('2d'); k.fillStyle = '#efe6cf'; k.fillRect(0, 0, 256, 96); if (oglinda) { k.translate(256, 0); k.scale(-1, 1); } k.fillStyle = '#17161a'; k.font = '900 64px Gabarito, sans-serif'; k.textAlign = 'center'; k.fillText(nr, 128, 71); return tex(c); }

let geoCap; const RC = .47, LAT = 1.75;
function corp(nr) {
  const g = new THREE.Group(), cap = new THREE.Group(), brat = s => { const b = new THREE.Group(), mn = box(.36, .9, .46, .09, HALAT, 0, -.45, 0), pumn = box(.33, .22, .42, .08, ALB, 0, -.95, 0); b.add(mn, pumn); b.position.set(s * .73, .03, 0); b.userData = { mn, pumn }; return b; };
  const st = brat(-1), dr = brat(1); g.add(box(1.06, .98, .54, .09, HALAT, 0, -.42, 0), st, dr);
  for (const s of [-1, 1]) { const r = box(.34, .1, .05, .02, GULER, s * .13, -.05, .275); r.rotation.z = s * .85; g.add(r); }
  const et = new THREE.Mesh(new THREE.PlaneGeometry(.36, .135), new THREE.MeshStandardMaterial({ map: eticheta(nr), roughness: .7 })); et.position.set(.27, -.36, .276); g.add(et);
  const nasturi = [0, 1, 2, 3].map(i => { const n = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), ALB); n.position.set(0, -.3 - i * .16, .272); n.visible = i < 3; g.add(n); return n; });
  if (!geoCap) { const p = [], h = .43, r = .13; p.push(new THREE.Vector2(0, -h)); for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; p.push(new THREE.Vector2(RC - r + Math.cos(a) * r, -h + r + Math.sin(a) * r)); } for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push(new THREE.Vector2(RC - r + Math.cos(a) * r, h - r + Math.sin(a) * r)); } p.push(new THREE.Vector2(0, h)); geoCap = new THREE.LatheGeometry(p, 48); }
  const c = new THREE.Mesh(geoCap, ALB); c.castShadow = true;
  const f = new THREE.Mesh(new THREE.CylinderGeometry(RC + .004, RC + .004, .78, 40, 1, true, -LAT / 2, LAT), new THREE.MeshBasicMaterial({ map: fata('bun'), transparent: true, toneMapped: false })); cap.add(c, f); cap.position.y = .46; g.add(cap);
  return { g, cap, f, et, st, dr, nasturi };
}
export function pacient() {
  const { g, cap, f } = corp('0413'); fata('rau'); let k = 0;
  g.userData.tick = (dt, pus, calm) => { k += ((pus ? 1 : 0) - k) * (1 - Math.exp(-dt * 11)); f.material.map = fata(k > .5 ? 'rau' : 'bun'); cap.rotation.z = k * .42; cap.position.y = .46 + k * .1; cap.rotation.y = !calm && pus ? Math.sin(performance.now() * .045) * .05 * k : 0; };
  return g;
}

/* ───── proba jucabilă ───── */
// ce poate fi în neregulă; cele cu m:1 se văd doar în mișcare
const ANOM = [
  { k: 'trei', ro: 'Avea trei ochi.', en: 'He had three eyes.' }, { k: 'fara', ro: 'Nu avea gură.', en: 'He had no mouth.' }, { k: 'brat', ro: 'Avea un braț mai lung.', en: 'He had one longer arm.' }, { k: 'mana', ro: 'Avea o singură mână.', en: 'He had only one hand.' },
  { k: 'ochi', ro: 'Avea un ochi mai mic.', en: 'He had one smaller eye.' }, { k: 'invers', ro: 'Nu zâmbea ca ceilalți.', en: 'He was not smiling like the others.' }, { k: 'nasture', ro: 'Avea un nasture în plus.', en: 'He had an extra button.' }, { k: 'numar', ro: 'Avea numărul scris în oglindă.', en: 'He had a mirrored number.' },
  { k: 'clipit', m: 1, ro: 'Nu clipea.', en: 'He never blinked.' }, { k: 'privire', m: 1, ro: 'Se uita doar la tine.', en: 'He only looked at you.' }, { k: 'respira', m: 1, ro: 'Nu respira.', en: 'He was not breathing.' },
];
const amesteca = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const ETAJE = 8;
export function salon(schimbat) {
  const g = new THREE.Group(); g.visible = false; let ps = null, n = 0, calm = false, t = 0, lift = -1, urm = 0, raza = new THREE.Raycaster();
  const J = { g, st: 'intro', etaj: 1, ramas: 1, timp: 20, rau: -1, ales: -1, a: null, peste: -1, ordine: [] };
  const aseaza = () => {
    ps.forEach((p, i) => { p.g.visible = i < n; p.k = 0; p.jos = 0; p.f.material.map = fata('bun'); p.fel = 'bun'; p.et.material.map.dispose(); p.nr = String((i * 3 % 5) * 80 + 11 + Math.random() * 78 | 0).padStart(4, '0'); p.et.material.map = eticheta(p.nr); for (const b of [p.st, p.dr]) { b.userData.pumn.visible = true; b.userData.pumn.position.y = -.95; b.userData.mn.scale.y = 1; b.userData.mn.position.y = -.45; } p.nasturi.forEach((x, j) => x.visible = j < 3); });
    if (J.rau < 0) return; const p = ps[J.rau], k = J.a.k, b = Math.random() < .5 ? p.st : p.dr;
    if (['trei', 'fara', 'ochi', 'invers'].includes(k)) { p.fel = k; p.f.material.map = fata(k); } if (k === 'brat') { b.userData.mn.scale.y = 1.28; b.userData.mn.position.y = -.576; b.userData.pumn.position.y = -1.2; } if (k === 'mana') b.userData.pumn.visible = false; if (k === 'nasture') p.nasturi[3].visible = true; if (k === 'numar') { p.et.material.map.dispose(); p.et.material.map = eticheta(p.nr, 1); }
  };
  const etaj = e => { J.etaj = e; J.st = 'caut'; J.a = J.ordine[e - 1]; J.rau = Math.random() * n | 0; J.ales = -1; J.timp = 22 - e; J.ramas = 1; lift = -1; t = 0; aseaza(); schimbat(); };
  J.intra = (telefon, c) => { calm = c; if (!ps) { ps = Array.from({ length: 5 }, () => { const p = corp('0011'); g.add(p.g); return p; }); ['rau', 'inchis', 'trei', 'fara', 'ochi', 'invers'].forEach(fata); } n = telefon ? 4 : 5; J.n = n; J.st = 'intro'; J.rau = J.ales = J.peste = -1; lift = -1; aseaza(); };
  J.start = () => { const v = ANOM.filter(a => !calm || !a.m); J.ordine = [...amesteca(v.slice(0, 4)), ...amesteca(v.slice(4))].slice(0, ETAJE); if (!calm) { const greu = amesteca(v.filter(a => a.m)).slice(0, 2); J.ordine = [...amesteca(v.slice(0, 4)).slice(0, 3), ...amesteca(v.slice(4, 8)).slice(0, 3), ...greu]; } etaj(1); };
  J.alege = i => { if (J.st !== 'caut' || i < 0 || i >= n || lift < -.15) return; J.ales = i; urm = i === J.rau ? 1.9 : 0; J.st = i === J.rau ? 'bun' : 'pierdut'; schimbat(); };
  J.unde = (x, y, cam) => { if (!ps) return -1; raza.setFromCamera(new THREE.Vector2(x, y), cam); let b = -1, d = 1e9; ps.forEach((p, i) => { if (i >= n) return; const h = raza.intersectObject(p.g, true)[0]; if (h && h.distance < d) { d = h.distance; b = i; } }); return b; };
  J.tick = (dt, aici, room, P) => {
    if (!ps) return; lift += ((aici ? 0 : -1) - lift) * (1 - Math.exp(-dt * (calm ? 30 : 4.2))); g.visible = aici || lift > -.97; if (!g.visible) return; t += dt;
    if (aici && J.st === 'caut' && !calm) { if (lift > -.1 && !J.pauza) J.ramas -= dt / J.timp; if (J.ramas <= 0) { J.st = 'pierdut'; J.ales = -2; schimbat(); } }
    if (J.st === 'bun' && (urm -= dt) <= 0) { if (J.etaj >= ETAJE) { J.st = 'castig'; J.rau = -1; aseaza(); lift = -1; schimbat(); } else etaj(J.etaj + 1); }
    const tel = n === 4, col = tel ? 2 : 5, s = tel ? Math.min(room.w / 4.5, room.h * .74 / 4.7) : Math.min(room.w / 11.2, room.h * .5 / 2.1), viu = calm ? 0 : 1, cl = t % 1.9 < .13, priv = Math.sin(t * .9) * .34;
    ps.forEach((p, i) => {
      if (i >= n) return; const r = J.rau === i && J.st !== 'intro' && J.st !== 'castig', a = r ? J.a.k : '', dat = r && (J.st === 'bun' || J.st === 'pierdut'); p.k += ((dat ? 1 : 0) - p.k) * (1 - Math.exp(-dt * 11)); p.jos += ((dat && J.st === 'bun' && urm < .75 ? 1 : 0) - p.jos) * (1 - Math.exp(-dt * 5));
      const cx = (i % col - (col - 1) / 2) * s * 2.15, cy = tel ? (i < 2 ? .29 : -.09) * room.h : room.h * .1, resp = a === 'respira' || !viu ? 0 : Math.sin(t * 2.6);
      p.g.position.set(cx, room.y + cy + lift * room.h * 1.25 - p.jos * room.h, .5 + (J.peste === i && J.st === 'caut' ? .5 : 0)); p.g.scale.setScalar(s * (1 + p.k * .1) * Math.max(.001, 1 - p.jos * 1.25)); p.g.rotation.set(0, -cx * .02, p.jos * .5);
      p.cap.position.y = .46 + resp * .022 + p.k * .1; p.st.rotation.z = -.02 - (resp + 1) * .022; p.dr.rotation.z = .02 + (resp + 1) * .022; p.cap.rotation.z = p.k * .42;
      p.cap.rotation.y = p.k > .1 ? (viu ? Math.sin(t * 45) * .05 * p.k : 0) : !viu ? 0 : a === 'privire' ? Math.max(-.6, Math.min(.6, (P.x - cx) * .05)) : priv;
      p.f.material.map = fata(p.k > .5 ? 'rau' : p.fel === 'bun' && cl && viu && a !== 'clipit' ? 'inchis' : p.fel);
    });
  };
  return J;
}
