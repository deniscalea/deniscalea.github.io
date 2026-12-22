// Placa Nexys A7, desenată din forme simple: așezarea e cea reală, formele sunt rotunjite ca într-un desen animat.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import { USOR } from './usor.js';
const BW = 3.2, BH = 2.44, PX = 640; // pixeli pe unitate
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', U: 'bcdef', r: 'eg' };
export const BUTOANE = { START: [.86, .6, '#35c46f'], BTNL: [.54, .28, '#a58cff'], REACT: [.86, .28, '#ff8a1e'], SKIP: [1.18, .28, '#4aa8ff'], RST: [.46, .87, '#f0483e'] };

let baza; // geometria și texturile se fac o singură dată
function construieste() {
  if (baza) return baza;
  const std = (color, roughness = .5, metalness = 0, env = .35) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness, envMapIntensity: env, specularIntensity: metalness ? .8 : .35 });
  const M = { negru: std('#1b1922', .55), gri: std('#34313f', .5), metal: std('#9a9eac', .34, .92, .9), aur: std('#e8b64c', .3, .85, 1.1), alb: std('#efe9da', .6), port: std('#ff8f24', .45), albastru: std('#2a56d8', .45), cond: std('#c79a6b', .6), gaura: std('#07060a', .9), led: std('#dfe8dc', .35), verde: std('#3fdc7c', .4) }, G = {};
  const add = (geo, m, x = 0, y = 0, z = 0, rx = 0, rz = 0) => { geo = geo.index ? geo.toNonIndexed() : geo; for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k); geo.rotateX(rx); geo.rotateZ(rz); geo.translate(x, y, z); (G[m] ||= []).push(geo); };
  const bx = (w, h, d, r, m, x, y, z) => add(new RoundedBoxGeometry(w, h, d, USOR ? 1 : 3, Math.min(r, w / 2.02, h / 2.02, d / 2.02)), m, x, y, z + d / 2);
  const cy = (r, d, m, x, y, z, seg = 24, rx = Math.PI / 2, r2 = r) => add(new THREE.CylinderGeometry(r2, r, d, USOR ? seg >> 1 : seg), m, x, y, z, rx);
  const T = .09; // fața de sus a plăcii

  // conectorii de sus
  bx(.3, .34, .3, .05, 'negru', -1.36, 1.1, T); cy(.075, .02, 'gaura', -1.36, 1.275, T + .15, 20, 0);
  bx(.34, .4, .24, .03, 'metal', -.92, 1.1, T); bx(.25, .02, .09, .008, 'gaura', -.92, 1.302, T + .075); bx(.2, .03, .03, .008, 'alb', -.92, 1.305, T + .1);
  bx(.46, .5, .38, .035, 'metal', -.42, 1.07, T); bx(.09, .05, .012, .005, 'port', -.55, .88, T + .375); bx(.09, .05, .012, .005, 'verde', -.29, .88, T + .375); bx(.24, .2, .012, .02, 'gri', -.42, 1.1, T + .372); bx(.32, .02, .22, .02, 'gaura', -.42, 1.322, T + .06);
  bx(.66, .3, .3, .04, 'negru', .3 - .0, 1.16, T); bx(.6, .05, .24, .03, 'metal', .3, 1.31, T + .03); bx(.36, .06, .13, .05, 'albastru', .3, 1.335, T + .085); [-.24, .24].forEach(d => cy(.035, .05, 'metal', .3 + d, 1.345, T + .15, 6, 0));
  bx(.26, .32, .26, .04, 'negru', 1.24, 1.12, T); cy(.06, .02, 'gaura', 1.24, 1.284, T + .13, 20, 0);
  // stânga: USB, card, Pmod
  bx(.24, .22, .12, .03, 'metal', -1.53, .6, T); bx(.32, .34, .07, .025, 'metal', -1.5, .16, T);
  // Pmod: 1 stânga, 4 dreapta, câte 2 rânduri de 6 pini
  [[-1.5, -.42], [1.5, .74], [1.5, .22], [1.5, -.3], [1.5, -.82]].forEach(([x, y]) => { bx(.2, .46, .2, .03, 'negru', x, y, T); for (let i = 0; i < 6; i++) for (const c of [-1, 1]) { bx(.044, .044, .004, .002, 'gaura', x + c * .042, y - .175 + i * .07, T + .199); bx(.02, .02, .012, .004, 'aur', x + c * .042, y - .175 + i * .07, T + .2); } });
  // cipul FPGA, cu margine de metal
  bx(.72, .72, .05, .03, 'gri', -.12, .32, T); bx(.62, .62, .1, .045, 'negru', -.12, .32, T + .02);
  // cipuri mici, cu piciorușe
  [[-.98, .44, .26, .26], [-.92, .0, .34, .2], [.42, -.1, .38, .2], [1.2, -.12, .2, .17], [-1.02, .78, .2, .16]].forEach(([x, y, w, h]) => { bx(w, h, .085, .025, 'negru', x, y, T + .012); const n = Math.round(w / .055); for (let i = 0; i < n; i++) for (const s of [-1, 1]) bx(.024, .05, .03, .008, 'metal', x - w / 2 + (i + .5) * w / n, y + s * (h / 2 + .008), T); });
  // piese mici, aliniate
  [[-.62, .62, 0, 5], [-.62, .02, 0, 5], [-.4, -.16, 1, 7], [.5, .62, 1, 3], [-.7, .84, 1, 4], [1.12, .74, 0, 3], [-1.28, .9 - .5, 0, 3]].forEach(([x, y, o, n]) => { for (let i = 0; i < n; i++) { const X = x + (o ? i * .085 : 0), Y = y - (o ? 0 : i * .085); bx(o ? .036 : .07, o ? .07 : .036, .034, .01, i % 3 ? 'cond' : 'gri', X, Y, T); for (const s of [-1, 1]) bx(o ? .038 : .018, o ? .018 : .038, .036, .006, 'metal', X + (o ? 0 : s * .034), Y + (o ? s * .034 : 0), T); } });
  // butoanele: corpul de metal (capacele sunt separate, ca să se apese)
  for (const k in BUTOANE) { const [x, y] = BUTOANE[k]; bx(.315, .235, .075, .03, 'gri', x, y, T); bx(.29, .21, .02, .02, 'metal', x, y, T + .066); }
  // finisaje: condensatori, cristal, caneluri pe conectori
  [[-1.27, .86], [-1.27, .72], [1.06, 1.12]].forEach(([x, y]) => { cy(.062, .11, 'metal', x, y, T + .055, 32); cy(.066, .02, 'negru', x, y, T + .012, 32); bx(.05, .1, .004, .002, 'negru', x - .03, y, T + .109); });
  bx(.2, .085, .05, .024, 'metal', .12, .87, T); [-.05, .05].forEach(d => { bx(.02, .3, .006, .003, 'gri', -.92 + d * 2, 1.1, T + .238); bx(.02, .16, .004, .002, 'gri', -1.53 + d, .6, T + .118); }); bx(.2, .012, .004, .002, 'gri', -1.5, .24, T + .068); bx(.2, .012, .004, .002, 'gri', -1.5, .21, T + .068);
  [-1.36, 1.24].forEach(x => { cy(.09, .008, 'gri', x, 1.1, T + (x < 0 ? .3 : .26), 32); }); bx(.58, .03, .006, .003, 'gri', .3, 1.2, T + .298);
  bx(.21, .21, .07, .02, 'metal', .86, -.05, T); cy(.066, .09, 'negru', .86, -.05, T + .1, 28, Math.PI / 2, .058);
  // afișajul: două module de 4 cifre
  [-.98, -.12].forEach(x => bx(.84, .46, .14, .03, 'negru', x, -.52, T));
  // LED-uri și comutatoare
  for (let i = 0; i < 16; i++) { const x = -1.32 + i * .164; bx(.05, .032, .024, .01, 'led', x, -.83, T); bx(.112, .23, .1, .022, 'negru', x, -1.02, T); bx(.05, .15, .01, .01, 'gaura', x, -1.02, T + .094); bx(.052, .07, .07, .014, 'port', x, -1.055, T + .085); }
  // LED_SEMNAL și LED_FAULT: soclurile
  [.62, .98].forEach(x => cy(.115, .05, 'gri', x, -.5, T + .025, 32));
  // găurile din colțuri
  [[-1.5, 1.12 - .02], [1.5, 1.1], [-1.5, -1.12], [1.5, -1.12]].forEach(([x, y]) => { add(new THREE.TorusGeometry(.05, .017, 10, 28), 'aur', x, y, T); cy(.04, .006, 'gaura', x, y, T + .002); });

  const piese = Object.entries(G).map(([k, l]) => { const m = new THREE.Mesh(mergeGeometries(l), M[k]); m.castShadow = m.receiveShadow = true; return m; });

  // ── cablajul: culoare + harta impulsurilor (R = drumul parcurs, G = unde e traseul)
  const cv = () => { const c = document.createElement('canvas'); c.width = BW * PX; c.height = BH * PX; const k = c.getContext('2d'); k.scale(PX, -PX); k.translate(BW / 2, -BH / 2); return [c, k]; };
  const [c1, k1] = cv(), [c2, k2] = cv(); k2.fillStyle = '#000'; k2.fillRect(-2, -2, 4, 4);
  const gr = k1.createLinearGradient(-1.6, 1.2, 1.6, -1.2); gr.addColorStop(0, '#0a6a48'); gr.addColorStop(.5, '#08573d'); gr.addColorStop(1, '#054430'); k1.fillStyle = gr; k1.fillRect(-2, -2, 4, 4);
  k1.fillStyle = '#0b6446'; [[-1.4, -.2, .9, .5], [.1, -.35, 1.2, .5], [.2, .62, .9, .36]].forEach(([x, y, w, h]) => { k1.beginPath(); k1.roundRect(x, y, w, h, .06); k1.fill(); });
  const traseu = p => { // colțuri la 45°
    k1.lineJoin = k1.lineCap = 'round'; for (const [w, s] of [[.021, '#07402f'], [.011, '#3fbf8b']]) { k1.lineWidth = w; k1.strokeStyle = s; k1.beginPath(); p.forEach(([x, y], i) => i ? k1.lineTo(x, y) : k1.moveTo(x, y)); k1.stroke(); }
    let L = 0; const l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), tot = 3.2; k2.lineWidth = .02; k2.lineCap = 'butt';
    p.slice(1).forEach((q, i) => { const n = Math.ceil(l[i] / .02); for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1.15) / n, v = Math.round((L + l[i] * a) / tot * 255); k2.strokeStyle = `rgb(${v},255,0)`; k2.beginPath(); k2.moveTo(p[i][0] + (q[0] - p[i][0]) * a, p[i][1] + (q[1] - p[i][1]) * a); k2.lineTo(p[i][0] + (q[0] - p[i][0]) * b, p[i][1] + (q[1] - p[i][1]) * b); k2.stroke(); } L += l[i]; });
    [p[0], p[p.length - 1]].forEach(([x, y]) => { k1.fillStyle = '#e2b65a'; k1.beginPath(); k1.arc(x, y, .017, 0, 7); k1.fill(); k1.fillStyle = '#07301f'; k1.beginPath(); k1.arc(x, y, .007, 0, 7); k1.fill(); });
  };
  for (let i = 0; i < 9; i++) { const y = .52 - i * .05, d = i * .035; traseu([[.24, y], [.28 + d * .3, y], [.36 + d * .3, y + (i < 5 ? .08 : -.08)], [.33 + d * .1, y + (i < 5 ? .08 : -.08)]]); } // spre butoane
  for (let i = 0; i < 12; i++) { const x = -.42 + i * .052, X = -1.3 + i * .145; traseu([[x, -.04], [x, -.1 - Math.abs(5.5 - i) * .012], [X + (X < x ? .06 : -.06), -.17 - (5.5 - Math.abs(5.5 - i)) * .006], [X, -.23], [X, -.29]]); } // spre afișaj
  for (let i = 0; i < 6; i++) { const y = .1 + i * .06; traseu([[-.48, y], [-.6 - i * .02, y], [-.72 - i * .01, y - .1 + i * .02], [-.8, y - .1 + i * .02]]); }
  for (let i = 0; i < 5; i++) { const x = -.34 + i * .11; traseu([[x, .68], [x, .74 + i * .012], [x - .05 + i * .02, .8 + i * .012], [x - .05 + i * .02, .84]]); }
  for (let i = 0; i < 4; i++) { const o = i * .032; traseu([[.24, .1 - o], [.3, .1 - o - .0], [.34 - o * .2, .06 - o], [.34 - o * .2, -.24 + o * .3], [.44 + o, -.34 + o * .2], [.6 + o * 3.4, -.34 + o * .2], [.62 + o * 3.6, -.38]]); } // spre LED-uri
  for (let i = 0; i < 6; i++) { const y = .92 - i * .05; traseu([[1.36, y], [1.3 - i * .012, y], [1.26 - i * .012, y - .04], [1.26 - i * .012, .7 - i * .012], [1.2, .64 - i * .012]]); }
  // textul alb de pe placă
  const scris = (s, x, y, h, al = 'center', w = 700) => { k1.save(); k1.translate(x, y); k1.scale(1, -1); k1.fillStyle = '#eefaf2'; k1.font = `${w} ${h}px Gabarito, sans-serif`; k1.textAlign = al; k1.textBaseline = 'middle'; k1.fillText(s, 0, 0); k1.restore(); };
  const gaura = (x, y) => { k1.fillStyle = '#d9b262'; k1.beginPath(); k1.arc(x, y, .011, 0, 7); k1.fill(); k1.fillStyle = '#04231a'; k1.beginPath(); k1.arc(x, y, .005, 0, 7); k1.fill(); };
  const cadru = (x, y, w, h) => { k1.lineWidth = .009; k1.strokeStyle = '#eefaf2'; k1.beginPath(); k1.roundRect(x - w / 2, y - h / 2, w, h, .03); k1.stroke(); };
  cadru(-.12, .32, .8, .8); [[-.98, .44, .36, .38], [-.92, 0, .44, .32], [.42, -.1, .46, .31]].forEach(a => cadru(...a));
  for (let i = 0; i < 30; i++) for (const y of [-1.195, 1.195]) gaura(-1.4 + i * 2.8 / 29, y); for (let i = 0; i < 22; i++) for (const x of [-1.575, 1.575]) gaura(x, -1.02 + i * 2.04 / 21); [[-.68, -.12], [-.6, -.12], [.7, -.2], [.78, -.2], [1.02, -.28], [1.1, -.28], [.16, .68], [.22, .74], [-1.2, .2], [-1.2, .3], [-1.2, -.1], [-.7, .3], [1.0, .44], [1.02, .1], [.7, .1], [.7, .44]].forEach(a => gaura(...a)); 
  scris('SEMNAL', .62, -.665, .062); scris('FAULT', .98, -.665, .062); scris('NEXYS A7', .9, .945, .08, 'center', 800); for (let i = 0; i < 16; i += 5) scris('SW' + (15 - i), -1.32 + i * .164, -1.175, .036);
  ['JA', 'JB', 'JC', 'JD'].forEach((s, i) => scris(s, 1.345, .74 - i * .52 + .2, .05));
  const tx = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
  const s = new THREE.Shape(), r = .1, X = BW / 2, Y = BH / 2; s.moveTo(-X + r, -Y); s.lineTo(X - r, -Y); s.absarc(X - r, -Y + r, r, -Math.PI / 2, 0); s.lineTo(X, Y - r); s.absarc(X - r, Y - r, r, 0, Math.PI / 2); s.lineTo(-X + r, Y); s.absarc(-X + r, Y - r, r, Math.PI / 2, Math.PI); s.lineTo(-X, -Y + r); s.absarc(-X + r, -Y + r, r, Math.PI, Math.PI * 1.5);
  const corp = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .085, bevelSize: .022, bevelThickness: .02, bevelSegments: 5, curveSegments: 12 }), std('#0b5a3e', .4)); corp.position.z = -.02; corp.castShadow = true;
  const fg = new THREE.ShapeGeometry(s, 12), p = fg.attributes.position, uv = fg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / BW + .5, p.getY(i) / BH + .5);
  // eticheta de pe cip
  const c3 = document.createElement('canvas'); c3.width = c3.height = 512; const k3 = c3.getContext('2d'); k3.fillStyle = '#26232f'; k3.fillRect(0, 0, 512, 512); k3.fillStyle = '#d9d4e8'; k3.textAlign = 'center'; k3.font = '800 86px Gabarito, sans-serif'; k3.fillText('ARTIX-7', 256, 250); k3.font = '600 38px Gabarito, sans-serif'; k3.fillStyle = '#9b95b0'; k3.fillText('UC.vhd', 256, 320); k3.beginPath(); k3.arc(66, 66, 17, 0, 7); k3.fill();
  const et = new THREE.Mesh(new THREE.PlaneGeometry(.52, .52), new THREE.MeshStandardMaterial({ map: tx(c3, 1), roughness: .5, envMapIntensity: .5 })); et.position.set(-.12, .32, T + .1215); et.receiveShadow = true;
  return baza = { piese, corp, fg, t1: tx(c1, 1), t2: tx(c2), et, T };
}

export function placa() {
  const { piese, corp, fg, t1, t2, et, T } = construieste(), g = new THREE.Group(), u = { uT: { value: 0 }, uC: { value: new THREE.Color('#7dffc0') }, uP: { value: .5 }, uM: { value: t2 } };
  [...piese, corp, et].forEach(m => g.add(m.clone()));
  const fm = new THREE.MeshPhysicalMaterial({ map: t1, roughness: .8, specularIntensity: .35, clearcoat: .1, clearcoatRoughness: .3, envMapIntensity: .3 });
  fm.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uM; uniform float uT,uP; uniform vec3 uC;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
    vec4 im=texture2D(uM,vMapUv); float dr=im.r/max(im.g,.01), f=fract(dr*2.6-uT), pu=pow(f,7.)+.0; totalEmissiveRadiance+=uC*smoothstep(.45,.9,im.g)*(pu*2.6*uP+.06);`); };
  const fata = new THREE.Mesh(fg, fm); fata.position.z = .0865; fata.receiveShadow = true; g.add(fata);

  // afișajul: U, jucător, r, rundă, 4 cifre
  const d = document.createElement('canvas'); d.width = 1360; d.height = 320; const q = d.getContext('2d'), dt = new THREE.CanvasTexture(d); dt.colorSpace = THREE.SRGBColorSpace; dt.anisotropy = 8; let vechi;
  [0, 1].forEach(i => { const pg = new THREE.PlaneGeometry(.78, .4), a = pg.attributes.uv; for (let j = 0; j < 4; j++) a.setX(j, (a.getX(j) + i) / 2); const m = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: dt, toneMapped: false })); m.position.set(-.98 + i * .86, -.52, T + .1415); g.add(m); });
  const U = g.userData; U.show = s => {
    s = String(s).padEnd(8).slice(0, 8); if (s === vechi) return; vechi = s; q.shadowBlur = 0; q.fillStyle = '#14060a'; q.fillRect(0, 0, 1360, 320); q.lineCap = 'round'; q.lineWidth = 25;
    for (const on of [0, 1]) for (let i = 0; i < 8; i++) { const e = SEG[s[i]] ?? '', x = 40 + i * 170, L = (n, a, b, c, f) => { if (!!on !== e.includes(n)) return; q.strokeStyle = on ? '#ff5238' : '#30100f'; q.shadowColor = '#ff2a10'; q.shadowBlur = on ? 26 : 0; const k = y => x + a * 0 + (160 - y) * .07; q.beginPath(); q.moveTo(k(b) + a, b); q.lineTo(k(f) + c, f); q.stroke(); };
      L('a', 22, 48, 74, 48); L('b', 92, 66, 92, 142); L('c', 92, 178, 92, 254); L('d', 22, 272, 74, 272); L('e', 4, 178, 4, 254); L('f', 4, 66, 4, 142); L('g', 22, 160, 74, 160); }
    dt.needsUpdate = true;
  };
  // LED-urile mari
  const cupola = (x, on, off) => { const m = new THREE.MeshPhysicalMaterial({ color: off, roughness: .18, clearcoat: 1, emissive: on, emissiveIntensity: 0 }), k = new THREE.Mesh(new THREE.CapsuleGeometry(.088, .07, 12, 28), m); k.rotation.x = Math.PI / 2; k.position.set(x, -.5, T + .1); k.castShadow = true; g.add(k);
    const h = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(on) }, a: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;uniform float a;varying vec2 v;void main(){float d=length(v)*2.;gl_FragColor=vec4(c*(exp(-d*7.)*1.5+exp(-d*3.2)*.45)*smoothstep(1.,.5,d)*a,1.);}' })); h.position.set(x, -.5, T + .25); g.add(h);
    return v => { m.emissiveIntensity = v * 2.6; h.material.uniforms.a.value = v; }; };
  U.semnal = cupola(.62, '#3dff86', '#2f7d50'); U.fault = cupola(.98, '#ff3226', '#8c2f2c');
  U.but = {}; for (const k in BUTOANE) { const [x, y, c] = BUTOANE[k], m = new THREE.Mesh(new RoundedBoxGeometry(.275, .195, .11, 5, .045), new THREE.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .3, clearcoatRoughness: .3, envMapIntensity: .4 })); const e = document.createElement('canvas'); e.width = 384; e.height = 256; const w = e.getContext('2d'); w.font = `800 ${k.length > 4 ? 112 : 126}px Gabarito, sans-serif`; w.textAlign = 'center'; w.textBaseline = 'middle'; w.fillStyle = k === 'RST' ? '#fff' : '#120c1c'; w.fillText(k, 192, 136); const et = new THREE.CanvasTexture(e); et.colorSpace = THREE.SRGBColorSpace; et.anisotropy = 16; const nume = new THREE.Mesh(new THREE.PlaneGeometry(.27, .18), new THREE.MeshBasicMaterial({ map: et, transparent: true, toneMapped: false })); nume.position.z = .0565; m.add(nume); m.position.set(x, y, T + .115); m.castShadow = true; m.userData.buton = k; g.add(m); U.but[k] = m; m.userData.jos = 0; }
  U.stare = (c, p) => { u.uC.value.set(c); u.uP.value = p; };
  U.tick = dt => { u.uT.value += dt * (.35 + u.uP.value * .7); for (const k in U.but) { const m = U.but[k], z = T + (m.userData.jos ? .07 : .115); m.position.z += (z - m.position.z) * .35; } };
  U.show('U1r10000'); return g;
}
