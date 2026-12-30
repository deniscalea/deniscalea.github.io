import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SITEURI, APLICATII, JOCURI, T } from './date.js';
import * as O from './obiecte.js';
import { fundal } from './fundal.js';
import { mana } from './mana.js';
import { personaj, incarca } from './personaj.js';
import { limbaDemo } from './engleza.js';
import { afis as afise } from './afise.js';
import { are, pagina, fermoar } from './pagini.js';
import { placa } from './placa.js';
import { USOR } from './usor.js';
import { pacient, salon, ETAJE } from './jocuri.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let lang = document.documentElement.lang === 'en' ? 'en' : 'ro'; // aleasă în index.html
const t = k => T[lang][k] ?? k;

let VH = innerHeight, raport = Math.min(devicePixelRatio, USOR ? 1.6 : 1.75);

/* ───── scena ───── */
let R;
const simplu = () => { const n = $('#nogl'); n.hidden = false; $('#start').hidden = true; $('#labels').hidden = $('#ctl').hidden = true; n.innerHTML = [...SITEURI, ...JOCURI].filter(s => s.link).map(s => `<a href="${s.link}">${s.nume}</a>`).join('') + '<a href="mailto:deniscaleax@gmail.com">deniscaleax@gmail.com</a>'; };
try { R = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch { simplu(); throw new Error('WebGL indisponibil'); }
// placa video a cedat: o reîncărcare, apoi lista simplă de linkuri
$('#c').addEventListener('webglcontextlost', () => { $('#c').style.visibility = 'hidden'; let d = 0; try { d = +sessionStorage.picat || 0; sessionStorage.picat = Date.now(); } catch { d = Date.now(); } if (Date.now() - d > 60000) setTimeout(() => location.reload(), 1200); else simplu(); });
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92;
const S = new THREE.Scene(), DIST = 20, cam = new THREE.PerspectiveCamera(2 * Math.atan(5 / DIST) * 180 / Math.PI, 1, 1, 60); cam.position.z = DIST;
S.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .24;
const sun = new THREE.DirectionalLight('#dfe8ff', 1.75); sun.position.set(-4, 8, 10); S.add(sun); R.shadowMap.enabled = true; R.shadowMap.type = USOR ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = !USOR; sun.castShadow = true; sun.shadow.mapSize.setScalar(USOR ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 30 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 2;
const glow = new THREE.PointLight('#c9cede', 8, 14, 1.6); S.add(glow);

/* ───── cutia: pânza din spate, pereții, rama ───── */
const NEGRU = new THREE.MeshBasicMaterial({ color: 0 }), ALB = new THREE.Color('#fff'), DEP = 3, HOME = ['#1b2c74', '#0b0e1c', '#c8121f'], NOBJ = 8;
const U = {
  uMix: { value: 1 }, uTime: { value: 0 }, uFlash: { value: 0 },
  c1: { value: new THREE.Color(HOME[0]) }, c2: { value: new THREE.Color(HOME[1]) }, c3: { value: new THREE.Color(HOME[2]) },
  uObj: { value: Array.from({ length: NOBJ }, () => new THREE.Vector4(0, 0, 1, 0)) }, uSize: { value: new THREE.Vector2(1, 1) },
};
const FN = fundal(U, NOBJ, DEP, USOR), rama = new THREE.MeshPhysicalMaterial({ color: '#8b8d95', metalness: .9, roughness: .34, envMapIntensity: 1.6 });

let masca, W, H, pxw, room, mobile, culcat = false, words = '', tc = [], shown = 0;
const roomG = new THREE.Group(); S.add(roomG);
function rr(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }

function build() {
  const vw = innerWidth, vh = VH = innerHeight; culcat = vh < 520 && vw > vh; mobile = vw < 760 && !culcat; cam.aspect = vw / vh; cam.updateProjectionMatrix();
  R.setPixelRatio(raport); R.setSize(vw, vh, false); R.domElement.style.height = vh + 'px';
  H = 10; W = 10 * vw / vh; pxw = 10 / vh;
  const g = clamp(vw * .024, 14, 36), top = culcat ? 48 : mobile ? 60 : 64, bot = culcat ? 62 : mobile ? 148 : 104;
  room = { w: (vw - 2 * g) * pxw, h: (vh - top - bot) * pxw, y: (bot - top) / 2 * pxw };
  roomG.traverse(o => o.geometry?.dispose()); roomG.clear(); roomG.position.y = room.y;
  const rad = Math.min(.42, room.w * .08), shape = rr(room.w, room.h, rad), pts = shape.getPoints(14).filter((p, i, a) => !i || p.distanceTo(a[i - 1]) > 1e-4), v = [], ix = [], nn = [];
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = Math.atan2(q.y - p.y, q.x - p.x); for (let z = 0; z <= 6; z++) { v.push(p.x, p.y, -DEP * z / 6); nn.push(-Math.sin(a), Math.cos(a), 0); } if (i < pts.length - 1) for (let z = 0; z < 6; z++) { const b = i * 7 + z; ix.push(b, b + 1, b + 7, b + 1, b + 8, b + 7); } });
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); wg.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); wg.setIndex(ix); roomG.add(new THREE.Mesh(wg, FN.perete));
  const bk = new THREE.Mesh(new THREE.ShapeGeometry(shape, 20), FN.surf); bk.position.z = -DEP; roomG.add(bk);
  const lip = rr(room.w + .17, room.h + .17, rad + .085); lip.holes.push(new THREE.Path(pts.slice().reverse())); roomG.add(new THREE.Mesh(new THREE.ExtrudeGeometry(lip, { depth: .03, bevelSize: .03, bevelThickness: .04, bevelSegments: 5, curveSegments: 20 }), rama));
  U.uSize.value.set(room.w, room.h); FN.size(room.w, room.h, mobile);
  tc.forEach(c => { c.tex.dispose(); c.rel?.dispose(); }); tc = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = USOR ? 1024 : 2048; c.height = Math.round(c.width * room.h / room.w); const x = new THREE.CanvasTexture(c); x.generateMipmaps = false; x.minFilter = x.magFilter = THREE.LinearFilter; return { c, tex: x, rel: FN.relief(c.height / c.width) }; }); U.tA.value = tc[0].tex; U.tB.value = tc[1].tex; U.rA.value = tc[0].rel.texture; U.rB.value = tc[1].rel.texture; tc.forEach(c => { const k = c.c.getContext('2d'); k.fillRect(0, 0, c.c.width, c.c.height); c.tex.needsUpdate = true; c.rel.fa(R, c.tex, room.w); });
  masca?.dispose(); masca = new THREE.WebGLRenderTarget(USOR ? 200 : 640, Math.round((USOR ? 200 : 640) * vh / vw)); U.tM.value = masca.texture; R.getDrawingBufferSize(U.uRez.value); U.uUm.value.set(.34 / W, -.5 / H);
  words = null; layout(); say();
}

// desenează cuvântul; pânza se ridică după el (fundal.js)
const PROBA = new URLSearchParams(location.search).get("nume"); // probă pentru numele firmei: ?nume=Aprins
let mod = 0;
function write(lines, cy, maxH, maxW, cx = .5) {
  lines = lines.filter(Boolean); const key = lines + '|' + cy + W + '|' + mod + cx; if (key === words) return; words = key;
  shown ^= 1; const { c, tex } = tc[shown], k = c.getContext('2d'), w = c.width, h = c.height; k.fillStyle = '#000'; k.fillRect(0, 0, w, h); k.fillStyle = k.strokeStyle = '#fff'; k.textAlign = 'center'; k.lineJoin = 'round';
  let fs = h * maxH / Math.max(1, lines.length); const f = () => { k.font = `900 ${fs}px Gabarito`; k.letterSpacing = (fs * .028).toFixed(1) + 'px'; }; f(); fs = Math.min(fs, fs * w * maxW / Math.max(...lines.map(l => k.measureText(l).width), 1)); f(); k.lineWidth = fs * .022;
  lines.forEach((l, i) => { const x = w * cx, y = h * cy + (i - (lines.length - 1) / 2) * fs * .9 + fs * .34; k.fillText(l, x, y); k.strokeText(l, x, y); }); tex.needsUpdate = true; tc[shown].rel.fa(R, tex, room.w); U.rA.value = tc[shown ^ 1].rel.texture; U.rB.value = tc[shown].rel.texture;
  U.uMA.value = U.uMB.value; U.uMB.value = mod; U.tA.value = tc[shown ^ 1].tex; U.tB.value = tex; U.uMix.value = calm ? 1 : 0;
}
const splat = (x, y, f) => { const k = (DIST + DEP) / DIST; if (!calm) U.uRip.value.set(x * k, (y - room.y) * k, time, clamp(f, -1.2, 1.2)); }; // un val rotund din locul apăsat
let pal = HOME.map(c => new THREE.Color(c)); const tint = c => pal = c.map(x => new THREE.Color(x));

/* ───── obiectele ───── */
await incarca();
const defs = [['about', personaj(), .84], ['contact', O.envelope(), .82], ['sites', O.windows(), .92], ['apps', O.phone('img/bonix-acasa.webp'), .88], ['hw', placa(), .74], ['cvs', O.paper(), .84], ['jocuri', pacient(), .86]];
const objs = defs.map(([id, mesh, s], i) => {
  const g = new THREE.Group(); g.add(mesh); S.add(g); const b = document.createElement('button'); b.style.opacity = 0; b.hidden = id === 'hw'; b.onclick = () => go(id); $('#labels').append(b);
  b.onpointerenter = () => hover = objs[i]; b.onpointerleave = () => hover = null; b.onfocus = () => { if (b.matches(':focus-visible')) hover = objs[i]; }; b.onblur = () => hover = null;
  return { id, g, mesh, base: s, b, p: new THREE.Vector3(), v: new THREE.Vector3(), h: new THREE.Vector3(), r: new THREE.Vector3(), rv: new THREE.Vector3(), rh: new THREE.Vector3(), s, sh: s, i, wait: .25 + i * .16 };
});
let hover = null, drag = null, view = 'home';
const usureaza = g => { if (USOR) g.traverse(o => { const m = o.material; if (m?.isMeshPhysicalMaterial && !m.userData.usor) { m.userData.usor = 1; if (m.roughness > .3) m.clearcoat = 0; if (m.sheen) { m.sheen = 0; } } }); return g; };
objs.forEach(o => usureaza(o.g));
const POS = { about: [.1, .7], contact: [.9, .76], sites: [.33, .23], apps: [.63, .24], hw: [.5, -.9], cvs: [.89, .27], jocuri: [.11, .27] };
const POSM = { about: [.24, .86], contact: [.76, .88], sites: [.27, .365], apps: [.76, .365], hw: [.5, -.9], cvs: [.76, .135], jocuri: [.27, .135] };
const at = (x, y, z = .7) => { const f = (DIST - z) / DIST; return [(x - .5) * room.w * f, (room.y + (y - .5) * room.h) * f, z]; };
function layout() {
  const k = mobile ? clamp(Math.min(room.w / 6.4, room.h / 10.4), .5, .85) : clamp(room.h / 7.6, .7, 1.05) * Math.min(1, room.w / 13);
  objs.forEach(o => {
    let hp = at(...(mobile ? POSM : POS)[o.id]), s = o.base * k, rh = [0, 0, 0];
    if (o.id === 'sites') { rh = [0, .2, 0]; if (mobile) s *= .84; } if (o.id === 'apps') { rh = [0, -.3, .1]; if (mobile) s *= .64; } if (o.id === 'hw') rh = [-.5, .1, .12]; if (o.id === 'cvs') { rh = [0, -.2, -.12]; if (mobile) s *= .62; } if (o.id === 'jocuri') { rh = [0, .3, 0]; if (mobile) s *= .66; } if (o.id === 'about' && mobile) s *= .86; if (o.id === 'contact') rh = [-.1, -.2, .1];
    if (view !== 'home') {
      if (o.id === view && view === 'about') { hp = mobile ? at(.5, .82) : at(.25, .5); s *= mobile ? 1.3 : 2.3; }
      else if (o.id === view && view === 'contact') { hp = mobile ? at(.7, .83) : at(.43, .7); s *= mobile ? 1.05 : 1.45; rh = [.1, -.32, .16]; }
      else if (view === 'contact' && o.id === 'about') { hp = mobile ? at(.28, .77, 1.1) : at(.21, .46, 1.1); s *= mobile ? 1.25 : 2.1; rh = [0, .2, 0]; }
      else if (o.id === view && view === 'hw') { hp = mobile ? at(.5, .6, 1) : at(.32, .56, 1); s = mobile ? room.w * .88 / 3.3 : Math.min(room.w * .5 / 3.3, room.h * .68 / 2.5); rh = [-.34, mobile ? 0 : .1, .03]; }
      else { const a = Math.atan2(hp[1], hp[0]); hp = [Math.cos(a) * W * .85, Math.sin(a) * 9 + (hp[1] > 0 ? 2 : -2), .7]; }
    }
    o.h.set(...hp); o.sh = s; o.rh.set(...rh);
    if (!o.init) { o.init = 1; const sd = o.i % 2 ? 1 : -1; if (calm) { o.p.copy(o.h); o.wait = 0; } else { o.p.set(sd * (W / 2 + 3), o.h.y + 4 * sd, 2.5); o.r.set(3 * sd, 4, 2 * sd); } o.s = s; }
  });
  cards.forEach(c => c.fit());
}

/* ───── galeriile ───── */
const cards = [], gal = new THREE.Group(); S.add(gal);
const cardGeo = new THREE.PlaneGeometry(1.6, 1, 40, 1);
let list = [], idx = 0, pos = 0, pvel = 0, filt = 'all';
function mkCard(d) {
  let m, u; if (d.gen === 'telefon') m = O.fan(d.poze); else if (d.gen === 'placa') m = placa(); else if (d.par) { m = new THREE.Group(); d.tex = O.tex(d.poza, 1); } else {
    const x = O.tex(d.poza, 1); u = { m: { value: x }, g: { value: 1 }, b: { value: .35 }, v: U.uVel ??= { value: 0 }, a: { value: 1.6 } };
    m = new THREE.Mesh(cardGeo, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, side: THREE.DoubleSide, vertexShader: `uniform float b,v; varying vec2 vU; varying float vN; void main(){vU=uv;vec3 p=position; p.z=(p.x*p.x)*b*.55; vN=p.x*b; p.y*=1.+p.x*p.x*b*.16; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform sampler2D m; uniform float g,v; varying vec2 vU; varying float vN;
      void main(){ vec2 q=abs(vU-.5)*vec2(1.6,1.)-vec2(.8,.5)+.045; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.045; float a=1.-smoothstep(-fwidth(d),0.,d);
        float s=clamp(v,-1.,1.)*.012; vec3 c=vec3(texture2D(m,vU+vec2(s,0.)).r,texture2D(m,vU).g,texture2D(m,vU-vec2(s,0.)).b); float l=dot(c,vec3(.3,.59,.11));
        c=mix(vec3(l)*.42,c,g); c+=smoothstep(-.02,-.004,d)*.3; c*=1.-abs(vN)*.22; gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
      }` }));
  }
  const c = { d, m, u, s: 1, fit() { this.s = d.gen === 'telefon' ? (mobile ? room.h * .36 : Math.min(room.h * .64, room.w * .36)) / 2.05 : d.gen ? (mobile ? Math.min(room.w * .78 / 3.3, room.h * .31 / 2.4) : Math.min(room.w * .43 / 3.3, room.h * .6 / 2.5)) : d.par ? room.h * (mobile ? .56 : .6) / 1.98 : Math.min(room.w * (mobile ? .8 : .44) / 1.6, room.h * .56); } }; gal.add(usureaza(m)); m.visible = false; return c;
}
const ECRANE = APLICATII.flatMap(a => (a.ecrane || []).map(e => ({ ...e, par: a.id, tip: a.tip, app: a.nume, culori: e.culori || a.culori, mod: a.mod })));
[...SITEURI, ...APLICATII, ...ECRANE, ...JOCURI].forEach(d => cards.push(mkCard(d)));
let app = null, etapa = 0, sy = 0;
const HM = mana(); let hr = 0; S.add(HM.g); HM.g.visible = false;
let reveal = 0;
function setList() { list = cards.filter(c => view === 'sites' ? !c.d.gen && !c.d.par && !c.d.joc && (filt === 'all' || c.d.tip === filt) : view === 'apps' ? c.d.gen : view === 'scr' ? c.d.par === app : view === 'jocuri' ? c.d.joc : false); if (!list.length) return; idx = clamp(idx, 0, list.length - 1); }
let appIdx = 0;
addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (a) limbaDemo(a.href, lang); }, true);
const enter = d => d.link ? (limbaDemo(d.link, lang), window.open(d.link, '_blank', 'noopener')) : d.gen ? go(d.id) : 0;
function step(n) { const k = clamp(idx + n, 0, list.length - 1); if (k !== idx) { idx = k; if (view === 'apps') appIdx = k; if (view === 'scr') { HM.glis = calm ? 0 : 1; HM.dir = Math.sign(n); } splat(n * -room.w * .3, 0, .9, 6); say(); ui(); } }

/* ───── jocul: aceleași stări ca în UC.vhd ───── */
const brd = objs[4].mesh.userData, NIMIC = 0xFFFF;
const J = { st: 'IDLE', u: 0, r: 1, n: 1, best: [NIMIC, NIMIC, NIMIC, NIMIC], log: {}, tinut: 0, t0: 0, id: 0, rst: 0 };
const p4 = v => String(v === NIMIC ? 0 : Math.min(v, 9999)).padStart(4, '0');
const afis = (u, v) => brd.show('U' + (u + 1) + 'r' + J.r + p4(v));
const castig = () => J.best.slice(0, J.n).reduce((a, b, i, l) => b < l[a] ? i : a, 0);
const dupa = (ms, s) => { const id = ++J.id; setTimeout(() => { if (id === J.id && view === 'hw') st(s); }, ms); };
function st(s) {
  J.st = s; J.id++; brd.semnal(s === 'PLAY' ? 1 : 0); brd.fault(s === 'FAULT' ? 1 : 0);
  if (s === 'IDLE') { brd.stare('#7dffc0', .3); afis(J.u, J.tinut); tint(CUL.IDLE); say(['Reflex']); }
  if (s === 'WAIT_RANDOM') { brd.stare('#ffc04a', .9); afis(J.u, J.tinut); tint(CUL.WAIT); say(['U' + (J.u + 1) + ' r' + J.r]); dupa([1000, 2000, 3000, 4000, 5000, 1000, 2000, 3000][Math.random() * 8 | 0], 'PLAY'); } // t_random, ca în RAND_REG.vhd
  if (s === 'PLAY') { J.t0 = performance.now(); brd.stare('#4dff9a', 1.6); tint(CUL.PLAY); U.uFlash.value = .9; splat(0, 0, 1.3, 8); say([t('g_now')]); }
  if (s === 'FAULT') { J.tinut = 0; J.log[J.u + '-' + J.r] = 'F'; brd.stare('#ff4a3a', 1.2); afis(J.u, 0); tint(CUL.FAULT); splat(0, 0, -1, 7); say([t('w_early')]); dupa(500, 'EVAL'); }
  if (s === 'EVAL') { if (J.log[J.u + '-' + J.r] !== 'F') say([J.tinut + ' ms']); dupa(J.log[J.u + '-' + J.r] === 'F' ? 500 : 900, 'RESTART_ROUND'); }
  if (s === 'RESTART_ROUND') { if (J.r === 5 && J.u === J.n - 1) return st('WINNER'); if (J.r === 5) { J.r = 1; J.u++; } else J.r++; return st('WAIT_RANDOM'); }
  if (s === 'WINNER') { const w = castig(); brd.stare('#c9a2ff', 1.2); afis(w, J.best[w]); tint(CUL.WIN); splat(0, 0, 1.6, 10); say(J.best[w] === NIMIC ? [t('g_none')] : ['U' + (w + 1) + ' ' + J.best[w] + ' ms']); }
  if (s === 'VIEW_RECORDS') { brd.stare('#c9a2ff', .5); afis(J.u, J.best[J.u]); tint(CUL.WIN); say(['U' + (J.u + 1) + (J.best[J.u] === NIMIC ? ' -' : ' ' + J.best[J.u] + ' ms')]); }
  ui();
}
const CUL = { IDLE: ['#4fd69a', '#0a4a44', '#ff9a5a'], WAIT: ['#ffb84a', '#5a2a12', '#ff7a5a'], PLAY: ['#5dff8f', '#0a5a3a', '#e8ffb0'], FAULT: ['#ff4a4a', '#5a0f1c', '#ffb09a'], WIN: ['#a58cff', '#2a1a6b', '#ffc46a'] };
function zero(n = J.n) { Object.assign(J, { u: 0, r: 1, n, best: [NIMIC, NIMIC, NIMIC, NIMIC], log: {}, tinut: 0 }); st('IDLE'); }
function apas(b) {
  const s = J.st;
  if (b === 'START' && (s === 'IDLE' || s === 'VIEW_RECORDS')) { if (J.r === 5 && J.u === J.n - 1 || s === 'VIEW_RECORDS') return zero(); st('WAIT_RANDOM'); }
  else if (b === 'START' && s === 'WINNER') zero();
  else if (b === 'REACT' && s === 'WAIT_RANDOM') st('FAULT');
  else if (b === 'REACT' && s === 'PLAY') { const ms = Math.round(performance.now() - J.t0); J.tinut = ms; J.log[J.u + '-' + J.r] = ms; J.best[J.u] = Math.min(J.best[J.u], ms); afis(J.u, ms); splat(0, 0, 1.4, 8); st('EVAL'); }
  else if (b === 'SKIP' && (s === 'WAIT_RANDOM' || s === 'PLAY')) { J.log[J.u + '-' + J.r] = '-'; st('RESTART_ROUND'); }
  else if (b === 'BTNL' && (s === 'IDLE' || s === 'WINNER')) { J.u = s === 'WINNER' ? 0 : J.u; st('VIEW_RECORDS'); }
  else if (b === 'BTNL' && s === 'VIEW_RECORDS') { J.u = (J.u + 1) % J.n; st('VIEW_RECORDS'); }
  else if (b === 'RST') { if (s === 'WINNER' || s === 'VIEW_RECORDS') return; J.best[J.u] = NIMIC; for (let r = 1; r < 6; r++) delete J.log[J.u + '-' + r]; J.r = 1; J.tinut = 0; st('WAIT_RANDOM'); }
}
let tine = null; // butonul tinut apăsat; RST tinut 2 s = reset total
function jos(b) { brd.but[b].userData.jos = 1; tine = { b, t: b === 'RST' ? setTimeout(() => { tine = null; brd.but[b].userData.jos = 0; zero(); }, 2000) : 0 }; if (b !== 'RST') apas(b); }
function sus() { if (!tine) return; const { b, t: id } = tine; tine = null; clearTimeout(id); setTimeout(() => brd.but[b].userData.jos = 0, 90); if (b === 'RST') apas('RST'); }
addEventListener('pointerup', sus); addEventListener('pointercancel', sus);
const principal = () => J.st === 'IDLE' || J.st === 'WINNER' || J.st === 'VIEW_RECORDS' ? 'START' : 'REACT';
function tabel() {
  const cel = (u, r) => { const v = J.log[u + '-' + r], acum = u === J.u && r === J.r && !['WINNER', 'VIEW_RECORDS'].includes(J.st); return `<td class="${acum ? 'acum' : ''}${v === 'F' ? ' f' : ''}">${v === 'F' ? 'fault' : v ?? ''}</td>`; };
  const w = J.st === 'WINNER' && J.best[castig()] !== NIMIC ? castig() : -1;
  $('#p-joc').innerHTML = `<p class="lead">${t('g_' + J.st) || ''}</p><table><thead><tr><th></th>${[1, 2, 3, 4, 5].map(r => `<th>r${r}</th>`).join('')}<th>${t('g_best')}</th></tr></thead><tbody>${[0, 1, 2, 3].slice(0, J.n).map(u => `<tr class="${u === w ? 'win' : ''}"><th>U${u + 1}</th>${[1, 2, 3, 4, 5].map(r => cel(u, r)).join('')}<td class="best">${J.best[u] === NIMIC ? '-' : J.best[u]}</td></tr>`).join('')}</tbody></table><p class="note">${t('g_p')}</p>`;
}

/* ───── proba din Hospital Anomaly (#pacientul) ───── */
const TON = ['#1f6f66', '#081a22', '#7a1420'], SAL = salon(() => { if (view !== 'pac') return; say(); ui(); if (SAL.st === 'pierdut') { U.uFlash.value = calm ? 0 : .6; try { localStorage.etaj = Math.max(+localStorage.etaj || 0, SAL.etaj); } catch { } } if (SAL.st === 'bun') splat(P.x, P.y, 1.2); }); S.add(SAL.g); if (location.hostname === 'localhost') globalThis.SAL = SAL;
function saloane(nm, tx, add) {
  const s = SAL.st, a = SAL.a; nm.textContent = s === 'caut' || s === 'bun' ? t('p_et').replace('#', SAL.etaj).replace('#', ETAJE) : s === 'castig' ? t('p_win') : s === 'pierdut' ? t(SAL.ales === -2 ? 'p_tz' : 'p_gr') : t('p_n');
  tx.textContent = s === 'intro' ? t('p_i') : s === 'castig' ? t('p_wt') : s === 'pierdut' ? `${t('p_cel')} ${lang === 'en' ? a.en.slice(3) : a.ro[0].toLowerCase() + a.ro.slice(1)} ${t('p_aj').replace('#', SAL.etaj)}` : s === 'bun' ? a[lang] : t('p_c');
  if (s === 'caut') { if (!mobile) for (let i = 0; i < SAL.n; i++) { const b = btn('p_al', 'sq', () => SAL.alege(i), String(i + 1)); b.setAttribute('aria-label', t('p_al') + ' ' + (i + 1)); add(b, 'p' + i); } }
  else if (s !== 'bun') { add(btn(s === 'intro' ? 'p_st' : 'p_ia', s === 'castig' ? '' : 'main', () => SAL.start()), 'st'); add(btn('story', '', () => mergi(1)), 'c'); if (s !== 'intro' && !mobile) add(lnk('oroblox', JOCURI[0].link, s === 'castig' ? 'main' : ''), 'o'); }
}

/* ───── stare și interfață ───── */

function say(x) {
  mod = 0; if (x) return view === 'hw' ? write(x, mobile ? .86 : .17, mobile ? .15 : .17, mobile ? .84 : .34, mobile ? .5 : .8) : write(x, mobile ? .84 : .86, .2, .9);
  if (view === 'home') { write(PROBA ? [PROBA] : mobile ? ["Denis", "Calin"] : ["Denis Calin"], mobile || culcat ? .41 : .5, mobile ? .24 : culcat ? .34 : .4, mobile ? .86 : .66); tint(HOME); }
  else if (view === 'apps') { const d = list[idx].d; mod = d.mod || 0; write([mobile ? "" : d.pini || d.nume], .88, .15, .46, .31); tint(d.culori); }
  else if (view === 'scr') { const d = list[idx].d; mod = d.mod || 0; write([mobile ? '' : etapa ? ime(d) : d.app], mobile ? .1 : .5, mobile ? .1 : .26, mobile ? .8 : .4, mobile ? .5 : .73); tint(d.culori); }
  else if (list.length) { const d = list[idx].d; mod = d.mod || 0; write([ime(d)], .87, mobile ? .13 : .2, .84); tint(d.culori); }
  else if (view === 'pac') { const s = SAL.st; write([s === 'caut' || s === 'bun' ? '' + SAL.etaj : s === 'intro' ? t('p_q') : s === 'castig' ? t('p_wq') : '0413'], .87, mobile ? .13 : .17, .8); tint(s === 'pierdut' ? ['#c8121f', '#1a0508', '#c8121f'] : TON); }
  else if (view === 'hw') st(J.st === 'VIEW_RECORDS' || J.st === 'WINNER' ? J.st : 'IDLE'); else { write([''], .5, .1, .5); tint(view === 'contact' ? ['#c8121f', '#160a10', '#1b2c74'] : HOME); }
}
const ime = d => (lang === "en" && d.nen) || d.nume;
const btn = (k, cls, f, txt) => { const b = document.createElement('button'); b.className = 'key ' + cls; b.textContent = txt ?? t(k); if (txt) b.setAttribute('aria-label', t(k)); b.onclick = f; return b; };
const lnk = (k, href, cls = '') => { const a = document.createElement('a'); a.className = 'key ' + cls; a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t(k); return a; };
const cvUrl = () => `img/CV_Denis_Calin_${lang.toUpperCase()}.pdf`;
function ui() {
  document.documentElement.lang = lang; O.limba(lang); $('#labels').setAttribute('aria-label', lang === 'en' ? 'Menu' : 'Meniu'); $('.lang').setAttribute('aria-label', lang === 'en' ? 'Language' : 'Limba'); $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $$('[data-cv]').forEach(e => e.href = cvUrl()); $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  objs.forEach(o => o.b.textContent = t(o.id)); document.body.classList.toggle('deep', view !== 'home'); document.body.classList.toggle('mana', view === 'scr'); $('#labels').classList.toggle('off', view !== 'home'); $('#back').hidden = view === 'home';
  $('#p-about').hidden = view !== 'about'; $('#p-contact').hidden = view !== 'contact'; $('#p-app').hidden = view !== 'apps';
  const nm = $('#i-name'), tx = $('#i-text'), ctl = $('#ctl'), ch = $('#chips'), foc = document.activeElement?.dataset?.f; ctl.textContent = ''; ch.textContent = ''; nm.textContent = t('home'); tx.textContent = t('homep');
  const add = (b, f) => { b.dataset.f = f; ctl.append(b); if (foc === f) b.focus(); };
  if (view === 'home') add(btn('see', 'main', () => go('sites')), 'see');
  if (list.length) {
    const d = list[idx].d; const v = view === 'scr', A = v && !etapa && APLICATII.find(a => a.id === app); nm.textContent = A ? A.nume : d.par ? `${d.app}: ${ime(d)}` : d.nume; const g = document.createElement('span'); g.className = 'tag'; g.textContent = t(d.tip); nm.append(g); tx.textContent = (A || d)[lang];
    if (A) add(btn('jos', 'main', () => mergi(1)), 'j'); if (!v) { add(btn('prev', 'sq', () => step(-1), '‹'), 'p'); add(btn('next', 'sq', () => step(1), '›'), 'n'); } if (d.link) add(lnk(d.joc ? 'oroblox' : 'open', d.link, 'main'), 'o');
    if (d.gen) { add(btn(d.id === 'joc' ? 'play' : 'screens', 'main', () => enter(d)), 'e'); const p = $('#p-app'), k = d.id + lang; if (p.dataset.k !== k) { p.dataset.k = k; p.innerHTML = `<p class="lead">${d.lung[lang]}</p><ul>${d.fapte[lang].map(x => `<li>${x}</li>`).join('')}</ul><p class="note">${d.nota[lang]}</p>` + (d.cod ? `<a class="key" href="${d.cod}" target="_blank" rel="noopener">${t('code')}</a>` : ''); p.style.animation = 'none'; p.offsetWidth; p.style.animation = ''; } }
    if (view === 'sites') ['all', ...['demo', 'concept', 'real'].filter(k => SITEURI.some(s => s.tip === k))].forEach(k => { const b = document.createElement('button'); b.textContent = t(k); b.setAttribute('aria-pressed', filt === k); b.onclick = () => { filt = k; idx = 0; setList(); say(); ui(); }; ch.append(b); });
  }
  if (view === 'jocuri' && idx === 0) add(btn('p_in', '', () => go('pac')), 'pi'); if (view === 'pac') saloane(nm, tx, add); $('#timp').hidden = view !== 'pac' || SAL.st !== 'caut' || calm;
  $('#p-joc').hidden = view !== 'hw';
  if (view === 'pac' && dinTaste && document.activeElement === document.body) $('#ctl .key')?.focus({ preventScroll: true });
  document.title = view === 'home' ? 'Denis-Alexandru Călin' : (view === 'about' || view === 'contact' ? t(view) : view === 'pac' ? 'Hospital Anomaly' : view === 'hw' ? t('g_n') : list.length ? ime(list[view === 'scr' ? 0 : idx].d.par ? { nume: list[0].d.app } : list[idx].d) : t(view)) + ' | Denis Calin';
  if (view === 'hw') {
    nm.textContent = t('g_n'); tx.textContent = mobile ? t('g_' + J.st) : t('g_vhdl'); tabel(); const b = principal(), m = btn('g_b' + (J.st === 'WINNER' || J.st === 'VIEW_RECORDS' ? 'NOU' : b), 'main', null); add(m, 'g');
    m.onpointerdown = e => { e.preventDefault(); jos(principal()); }; m.onkeydown = e => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); jos(principal()); sus(); } };
    if (b === 'REACT') { const k = btn('g_bSKIP', '', null); add(k, 's'); k.onpointerdown = e => { e.preventDefault(); jos('SKIP'); }; } else add(btn('story', '', () => mergi(1)), 'c');
    if (J.st === 'IDLE') [1, 2, 3, 4].forEach(k => { const b = document.createElement('button'); b.textContent = k === 1 ? t('g_1') : k; b.setAttribute('aria-pressed', J.n === k); if (k > 1) b.setAttribute('aria-label', k + ' ' + t('g_j')); b.onclick = () => zero(k); ch.append(b); });
  }
}
const EC = APLICATII.filter(a => a.ecrane).map(a => a.id);
const HASH = { home: '', sites: 'site-uri', jocuri: 'jocuri', pac: 'pacientul', apps: 'aplicatii', hw: 'joc', about: 'despre', contact: 'contact' };
function go(v) { if (v === 'cvs') return window.open(cvUrl(), '_blank', 'noopener'); location.hash = HASH[v] ?? v; }
function where() { const h = location.hash.slice(1); app = EC.includes(h) ? h : null; return app ? 'scr' : Object.keys(HASH).find(k => HASH[k] === h) || 'home'; }
const salonul = () => { if (view === 'pac') { SAL.intra(mobile, calm); usureaza(SAL.g); } };
// cine umblă din taste nu se pierde: la intrare ajunge pe „Înapoi”, la întoarcere pe obiectul de unde a plecat
let dinTaste = false; addEventListener('keydown', () => dinTaste = true, true); addEventListener('pointerdown', () => dinTaste = false, true);
function route() {
  const veche = view;
  if (where() !== 'home') O.porneste();
  const v = where(); if (v === view && words !== null) return; view = v; hover = null; J.id++; if (v === 'hw') Object.assign(J, { st: 'IDLE', u: 0, r: 1, best: [NIMIC, NIMIC, NIMIC, NIMIC], log: {}, tinut: 0 });
  filt = 'all'; idx = v === 'apps' ? appIdx : 0; pos = idx + 1.6; reveal = 0; etapa = 0; setList(); foaie(); proba.n = -40; if (room && innerHeight !== VH) build(); salonul(); if (room) { splat(0, 0, 1.1, 8); layout(); say(); } ui(); if (dinTaste) (view === 'home' ? objs.find(o => o.id === veche)?.b || $('#labels button') : $('#back')).focus();
}
addEventListener('hashchange', route); const back = () => go(view === 'hw' || view === 'scr' ? 'apps' : view === 'pac' ? 'jocuri' : 'home'); $('#back').onclick = back; $('#brand').onclick = e => { e.preventDefault(); go('home'); };
$$('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; if (location.search) history.replaceState(history.state, '', location.pathname + location.hash); try { localStorage.lang = lang; } catch { } if (are(app) || view === 'hw' || view === 'pac') foaie(1); arat = null; if (list.length || view === 'home' || view === 'pac') say(); ui(); });
$('#copy').onclick = async e => { try { await navigator.clipboard.writeText('deniscaleax@gmail.com'); bravo = 1.9; if (!calm) objs[0].v.y += 5; e.target.textContent = t('copied'); setTimeout(() => e.target.textContent = t('copy'), 1800); } catch { getSelection().selectAllChildren($('.mail')); } };

/* ───── mouse, deget, taste ───── */
const P = { x: 0, y: 0, on: 0, lx: 0, ly: 0, d: null }, cv = $('#c'), ray = new THREE.Raycaster();
const toW = e => [(e.clientX / innerWidth - .5) * W, (.5 - (e.clientY - sy) / VH) * H];
function pick(x, y) { ray.setFromCamera(new THREE.Vector2(x / W * 2, y / H * 2), cam); let b = null, bd = 1e9; for (const o of objs) { const hit = ray.intersectObject(o.g, true)[0]; if (hit && hit.distance < bd) { bd = hit.distance; b = o; } } return b; }
function butonul(x, y) { ray.setFromCamera(new THREE.Vector2(x / W * 2, y / H * 2), cam); let b = null, m = .16 * objs[4].s; for (const k in brd.but) { brd.but[k].getWorldPosition(q); const d = ray.ray.distanceToPoint(q); if (d < m) { m = d; b = k; } } return b; }
const onPhone = () => ray.intersectObject(HM.g.children[0], true).length > 0;
function pickCard(x, y) { ray.setFromCamera(new THREE.Vector2(x / W * 2, y / H * 2), cam); let b = -1, bd = 1e9; list.forEach((c, i) => { const h = ray.intersectObject(c.m, true)[0]; if (h && h.distance < bd) { bd = h.distance; b = i; } }); return b; }
cv.addEventListener('pointerdown', e => {
  const [x, y] = toW(e); P.x = x; P.y = y; P.d = { x, y, sx: e.clientX, px: e.clientX, sy: e.clientY, py: e.clientY, mv: 0 }; cv.setPointerCapture(e.pointerId); splat(x, y, 1);
  if (view === 'home') { drag = pick(x, y); if (drag) { drag.ox = x - drag.p.x; drag.oy = y - drag.p.y; } } if (view === 'hw') { const b = butonul(x, y); if (b) jos(b); }
});
addEventListener('pointermove', e => {
  const [x, y] = toW(e), sp = Math.hypot(x - P.x, y - P.y); P.x = x; P.y = y; P.on = 1; P.cv = e.target === cv && e.pointerType === 'mouse';
  if (P.d) { P.d.mv += Math.abs(e.clientX - P.d.px); P.d.mv += Math.abs(e.clientY - P.d.py); P.d.px = e.clientX; P.d.py = e.clientY; }
  if (view === 'pac') { SAL.peste = e.target === cv && e.pointerType === 'mouse' ? SAL.unde(x / W * 2, y / H * 2, cam) : -1; cv.style.cursor = SAL.st === 'caut' && SAL.peste >= 0 ? 'pointer' : 'default'; } else if (e.target === cv && !P.d) { if (view === 'home') { hover = pick(x, y); cv.style.cursor = hover ? 'pointer' : 'default'; } else if (list.length) cv.style.cursor = pickCard(x, y) >= 0 ? 'pointer' : 'grab'; else cv.style.cursor = view === 'hw' && butonul(x, y) ? 'pointer' : 'default'; }
});
const up = e => {
  if (!P.d) return; const d = P.d, o = drag; P.d = null; drag = null; if (e.type === 'pointercancel') return;
  if (o && d.mv < 8) return go(o.id); if (view === 'pac' && d.mv < 14) return SAL.alege(SAL.unde(P.x / W * 2, P.y / H * 2, cam)); if (view === 'contact' && d.mv < 8 && arunc > .7) { const c = pick(P.x, P.y); if (c === objs[1]) { c.v.y += 13; c.rv.x += 9; c.rv.z -= 4; } }
  if (list.length) { const dx = view === 'scr' ? e.clientY - d.sy : e.clientX - d.sx; if (view === 'scr') { if (d.mv < 8 && onPhone() && !etapa) mergi(sect.findIndex(s => s.classList.contains('tur'))); } else if (d.mv < 8) { const i = pickCard(P.x, P.y); if (i === idx) enter(list[i].d); else if (i >= 0) step(i - idx); } else if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }
};
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
let wl = 0; addEventListener('wheel', e => { if (!list.length || view === 'scr') return; const now = performance.now(), d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(d) < 8 || now - wl < 420) return; wl = now; step(Math.sign(d)); }, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Escape' && view !== 'home') back(); if (view === 'scr') return; if (view === 'pac' && +e.key > 0) SAL.alege(e.key - 1); if (list.length && (e.key === 'ArrowRight' || e.key === 'ArrowDown')) step(1); if (list.length && (e.key === 'ArrowLeft' || e.key === 'ArrowUp')) step(-1); if (view === 'hw' && scrollY < innerHeight * .5 && e.code === 'Space' && !e.repeat && e.target.tagName !== 'A' && !e.target.dataset?.lang && e.target.id !== 'back') { e.preventDefault(); jos(principal()); } });
addEventListener('keyup', e => { if (view === 'hw' && e.code === 'Space') sus(); });

/* ───── paginile cu derulare ───── */
const FO = $('#foaie'), BA = $('#bara'), RAD = document.documentElement; let etape = [], sect = [], bara = null, topuri = [];
const mergi = i => sect[i] && scrollTo({ top: i ? sect[i].offsetTop - (sect[i].classList.contains('etapa') ? 0 : 20) : 0, behavior: calm ? 'auto' : 'smooth' });
function foaie(pastreaza) {
  const id = view === 'scr' ? app : view === 'hw' ? 'joc' : view === 'pac' ? 'pacientul' : null, on = !!id && are(id), y = scrollY; FO.textContent = ''; FO.hidden = !on; RAD.classList.toggle('pag', on); BA.classList.remove('on'); sy = 0; RAD.style.setProperty('--sy', '0px'); etape = []; sect = []; bara = null; scrollTo(0, 0); if (!on) return;
  FO.append(pagina(id, lang)); sect = [...FO.querySelectorAll('section')]; M = null; etape = sect.filter(s => s.classList.contains('etapa')); bara = fermoar(BA, sect, mergi); if (pastreaza) scrollTo(0, y);
}
// unde e scena pe pagină și cât s-a citit
let M = null; new ResizeObserver(() => M = null).observe(FO); // pozițiile capitolelor se măsoară doar când pagina își schimbă forma
function deruleaza() {
  if (!sect.length) return; const vh = VH, Y = scrollY; if (!M) { M = { s: sect.map(s => { const r = s.getBoundingClientRect(); return [r.top + Y, r.height]; }), tot: RAD.scrollHeight - innerHeight, y: -1 }; }
  if (M.y === Y && M.v === view) return; M.y = Y; M.v = view; let y = -vh * 1.2, et = etapa;
  etape.forEach((s, i) => { const [st, sh] = M.s[sect.indexOf(s)], top = st - Y, bot = top + sh; if (bot <= 0 || top >= vh) return; y = top > 0 ? top : Math.min(0, bot - vh); et = i; if (i && view === 'scr') { const k = clamp(Math.round(clamp(-top / (sh - vh), 0, 1) * (list.length - 1)), 0, list.length - 1); if (k !== idx) { HM.glis = calm ? 0 : 1; HM.dir = Math.sign(k - idx); idx = k; if (et === etapa) { say(); ui(); } } } });
  if (!et && view === 'scr') idx = 0; if (et !== etapa) { etapa = et; say(); ui(); } if (y !== sy) { sy = y; RAD.style.setProperty('--sy', y.toFixed(1) + 'px'); }
  const t = M.s.map(s => s[0]), c = Y + (Y > 0 ? vh * .35 * Math.min(1, Y / vh) : 0); let v = 0; for (let i = 0; i < t.length - 1; i++) if (c >= t[i]) v = i + Math.min(1, (c - t[i]) / (t[i + 1] - t[i])); if (Y > M.tot - 4) v = t.length - 1; bara(v); BA.style.setProperty('--cat', (Y / M.tot).toFixed(3)); BA.classList.toggle('on', Y > vh * .3); RAD.classList.toggle('citind', Y > vh * .3);
}
let arat = null, lasat = 0, poza = null, nr = 0;
function numeste(o) {
  const cu = ['sites', 'apps', 'jocuri', 'cvs'].includes(o.id); mod = 0; write([t(o.id)], cu ? .135 : .5, cu ? .17 : .3, .7); splat(o.p.x, o.p.y, .8); if (!cu) return; const id = o.id;
  afise(id, lang, DA).then(x => { if (arat !== id) return; U.tP.value = x; const h = room.h * .315; U.uPr.value.set(0, -room.h * .06, h * 1.6, h); poza = id; }).catch(() => { });
}
const DA = { sites: SITEURI.map(s => s.poza), apps: APLICATII[0].poze, jocuri: JOCURI.map(s => s.poza), cvs: 'img/cv.webp' };
/* ───── bucla ───── */
const q = new THREE.Vector3(); let last = 0, time = 0, bravo = 0, arunc = 0, tinut = 0;
let cadru = 0;
function deseneaza() {
  // silueta pentru umbre și harta de umbre se refac pe rând pe telefon, la două cadre
  const a = !USOR || cadru & 1, b = USOR && !(cadru & 1); cadru++; 
  if (a) { const v = R.shadowMap.autoUpdate; roomG.visible = false; S.overrideMaterial = NEGRU; R.shadowMap.autoUpdate = false; R.setRenderTarget(masca); R.setClearColor(ALB, 1); R.clear(); R.render(S, cam); R.setRenderTarget(null); R.setClearColor(ALB, 0); R.shadowMap.autoUpdate = v; S.overrideMaterial = null; roomG.visible = true; }
  if (b) R.shadowMap.needsUpdate = true;
  FN.draw(R); R.render(S, cam);
}
// dacă telefonul nu ține pasul, scade claritatea scenei, din treaptă în treaptă; dacă nu ajută, o pune la loc
const proba = { n: -60, t: 0, ant: 0, gata: !USOR };
function tine_pasul(ms) {
  if (proba.gata || ms > 120) return; if (proba.n++ < 0) { proba.t = 0; return; } proba.t += ms; if (proba.n < 50) return; const m = proba.t / proba.n; proba.n = 0; proba.t = 0;
  const pune = r => { raport = r; R.setPixelRatio(r); R.setSize(innerWidth, VH, false); R.getDrawingBufferSize(U.uRez.value); proba.n = -12; };
  if (proba.ant && m > proba.ant * .93) { pune(proba.r); proba.gata = true; return; } if (m < 20) { proba.ant = 0; return; } if (raport <= 1) { proba.gata = true; return; } proba.ant = m; proba.r = raport; pune(Math.max(1, raport - .3));
}
function frame(now) {
  requestAnimationFrame(frame); if (USOR && now - last < 10) return; const ms = now - last, dt = Math.min(ms / 1000, .04); last = now; if (document.hidden) return; const sus_ = sy > -VH && sy < VH; if (sus_) tine_pasul(ms); time += calm ? 0 : dt; U.uTime.value = time; deruleaza();
   U.uMix.value = Math.min(1, U.uMix.value + dt * (view === 'hw' ? 2.4 : .95)); U.uFlash.value *= Math.exp(-dt * 3); const kc = 1 - Math.exp(-dt * 3.2); U.c1.value.lerp(pal[0], kc); U.c2.value.lerp(pal[1], kc); U.c3.value.lerp(pal[2], kc);
  glow.color.copy(U.c1.value).lerp(ALB, .75); glow.position.set(P.x * .6, P.y * .6, 1.5);

  for (const o of objs) {
    if (o.wait > 0) { o.wait -= dt; o.g.visible = false; continue; } o.g.visible = Math.abs(o.p.x) < W / 2 + o.s * 1.7 && Math.abs(o.p.y) < 5 + o.s * 1.7;
    const f = time * .8 + o.i * 1.9, bob = calm ? 0 : 1; let hx = o.h.x + Math.cos(f * .6) * .06 * bob, hy = o.h.y + Math.sin(f) * .1 * bob, k = 15, c = 4.6;
    if (drag === o) { hx = P.x - o.ox; hy = P.y - o.oy; k = 90; c = 14; }
    q.set(hx, hy, o.h.z + (hover === o || drag === o ? .7 : 0)).sub(o.p).multiplyScalar(k); o.v.addScaledVector(q, dt);
    if (view === 'home') for (const a of objs) if (a !== o && a.wait <= 0) { const dx = o.p.x - a.p.x, dy = o.p.y - a.p.y, d = Math.hypot(dx, dy) || 1, m = (o.s + a.s) * .72; if (d < m) { const z = (m - d) * 42 * dt / d; o.v.x += dx * z; o.v.y += dy * z; } }
    o.v.multiplyScalar(Math.exp(-c * dt)); o.p.addScaledVector(o.v, dt);
    const rx = o.rh.x + (view === o.id || hover === o ? clamp(-(P.y - o.p.y) * .06, -.3, .3) : 0) + Math.sin(f * .7) * .07 * bob, ry = o.rh.y + (view === o.id || hover === o ? clamp((P.x - o.p.x) * .07, -.4, .4) : 0) + Math.sin(f * .5) * .12 * bob, rz = o.rh.z + Math.cos(f * .8) * .05 * bob;
    o.rv.x += ((rx - o.r.x) * 16 - o.v.y * 1.1) * dt; o.rv.y += ((ry - o.r.y) * 16 + o.v.x * 1.1) * dt; o.rv.z += ((rz - o.r.z) * 16 - o.v.x * .7) * dt; o.rv.multiplyScalar(Math.exp(-4.2 * dt)); o.r.addScaledVector(o.rv, dt);
    o.s = lerp(o.s, o.sh * (hover === o ? 1.08 : 1), 1 - Math.exp(-dt * 6)); o.g.position.copy(o.p); o.g.rotation.set(o.r.x, o.r.y, o.r.z); o.g.scale.setScalar(o.s);
    const u = U.uObj.value[o.i], pr = (DIST + DEP - .7) / DIST; u.set(o.p.x * pr, (o.p.y - room.y) * pr, o.s * .95, 1);
    if (view === 'home') { q.copy(o.p); q.y -= o.s * (o.id === 'about' ? 1.22 : o.id === 'apps' ? 1.12 : o.id === 'contact' ? .76 : o.id === 'cvs' ? .98 : o.id === 'jocuri' ? 1.12 : 1); q.project(cam); o.b.style.opacity = ''; o.b.style.transform = `translate(${((q.x * .5 + .5) * innerWidth).toFixed(1)}px,${((.5 - q.y * .5) * VH).toFixed(1)}px) translate(-50%,0)`; o.b.classList.toggle('on', hover === o); }
  }
  objs[6].mesh.userData.tick(dt, view === 'home' && (hover === objs[6] || drag === objs[6]), calm);
  SAL.pauza = sy < -VH * .3; SAL.tick(dt, view === 'pac', room, P); if (view === 'pac') $('#timp i').style.transform = `scaleX(${Math.max(0, SAL.ramas).toFixed(3)})`;
  if (view === 'hw') { brd.tick(dt); if (J.st === 'PLAY') afis(J.u, Math.floor(performance.now() - J.t0)); } else if (view === 'apps') cards.forEach(c => c.d.gen === 'placa' && c.m.userData.tick(dt));
  glow.intensity = lerp(glow.intensity, view === 'hw' ? 3 : view === 'pac' ? 1.6 : 8, .1);
  const hd = objs[0].mesh.userData; hd.head.rotation.y = lerp(hd.head.rotation.y, clamp((P.x - objs[0].p.x) * .09, -.65, .65) * P.on, view === 'contact' ? 0 : .08); hd.head.rotation.x = lerp(hd.head.rotation.x, clamp((objs[0].p.y - P.y) * .07, -.35, .35) * P.on, view === 'contact' ? 0 : .08);
  // brațele se rotesc din umăr. Pe contact: vine cu plicul în mână, îl aruncă, iar plicul rămâne în aer; el se uită la plic și arată spre el
  const ct = view === 'contact', bd = ct && bravo > 0, wv = hover === objs[0] || view === 'about', val = calm ? 0 : Math.sin(time * 6) * .22, om = objs[0], pl = objs[1]; bravo -= dt; let ur = wv ? 2.45 + val : .4, kr = .1;
  if (!ct) arunc = calm ? 9 : 0; else {
    if (arunc > 0 || om.p.distanceTo(om.h) < .35) arunc += dt; const dx = pl.p.x - om.p.x - om.s * .27, dy = pl.p.y - om.p.y;
    if (arunc < .62) { ur = arunc < .3 ? .75 : arunc < .48 ? .1 : 2.7; kr = arunc < .48 ? .2 : .42; hd.r.localToWorld(q.set(.0, -.5, .12)); pl.p.set(q.x + pl.s * .62, q.y + pl.s * .1, q.z + .1); pl.v.set(0, 0, 0); pl.r.z = lerp(pl.r.z, .1, .2); tinut = 1; }
    else { if (tinut) { tinut = 0; pl.v.set(2.5, 15, 1); pl.rv.set(9, 3, -5); } ur = clamp(Math.atan2(dx, -dy), .6, 2.7); kr = arunc < 1 ? .3 : .09; }
    const g = clamp(arunc * 2, 0, 1); hd.head.rotation.y = lerp(hd.head.rotation.y, clamp(dx * .16, -.5, .62) * g, .16); hd.head.rotation.x = lerp(hd.head.rotation.x, clamp(-(dy - om.s * .66) * .16, -.42, .3) * g, .16);
  }
  hd.r.rotation.z = lerp(hd.r.rotation.z, ur, kr); hd.l.rotation.z = lerp(hd.l.rotation.z, bd ? -1.6 : -.4, .12); hd.deget.scale.setScalar(lerp(hd.deget.scale.x, bd ? 1 : .001, .2));
  if (!calm) { const c = time % 4.3, k = c < .16 ? 1 - Math.sin(c / .16 * Math.PI) * .93 : 1; hd.ochi.forEach(e => e.scale.y = .1 * k); } // clipește
  // obiectul atins își scrie numele în pânză, cu poza lui dedesubt
  if (view === 'home' && P.cv && !drag && (nr = (nr + 1) % 6) === 0) { hover = pick(P.x, P.y); cv.style.cursor = hover ? 'pointer' : 'default'; } // obiectele se mișcă și sub un mouse care stă
  if (view === 'home') { const o = drag || hover; if (o && o.id !== arat) { arat = o.id; lasat = 0; numeste(o); } else if (!o && arat && (lasat += dt) > .3) { arat = null; say(); } else if (o) lasat = 0; } else arat = null;
  U.uPk.value = lerp(U.uPk.value, arat && poza === arat ? 1 : 0, 1 - Math.exp(-dt * (arat ? 5 : 9)));

  const dragOff = P.d && list.length ? (view === 'scr' ? 0 : (P.d.sx - P.d.px) / innerWidth) * 1.6 : 0, a = (idx + clamp(dragOff, -.7, .7) - pos) * 34; pvel = (pvel + a * dt) * Math.exp(-8.5 * dt); pos += pvel * dt; if (U.uVel) U.uVel.value = pvel * .22; reveal = lerp(reveal, list.length ? 1 : 0, 1 - Math.exp(-dt * 4));
  hr = lerp(hr, view === 'scr' ? 1 : 0, 1 - Math.exp(-dt * (view === 'scr' ? 3.4 : 7))); HM.g.visible = hr > .01;
  if (HM.g.visible) {
    if (view === 'scr') { const p = clamp(pos, 0, list.length - 1), i = Math.min(Math.floor(p), list.length - 2); HM.ecran.a.value = list[i].d.tex; HM.ecran.b.value = list[i + 1].d.tex; HM.ecran.off.value = p - i; }
    if (HM.gata) { HM.aseaza(dt, time, calm); }
    const [x, y] = mobile ? at(.5, .63, 2.6) : at(.31, .65, 2.6), s = (mobile ? Math.min(room.h * .6, room.w * 1.1) : room.h * .7) / 1.96 * .9, b = calm ? 0 : 1;
    HM.g.scale.setScalar(s); HM.g.position.set(x + (1 - hr) * 1.5, y - (1 - hr) * 12 + Math.sin(time * .9) * .05 * b, 2.6); HM.g.rotation.set(clamp(-(P.y - y) * .02, -.12, .12) - pvel * .012 - (1 - hr) * .8, clamp((P.x - x) * .02, -.18, .18) + .1, (mobile ? .17 : -.04) + Math.sin(time * .7) * .012 * b + (1 - hr) * .5);
  }
  cards.forEach(c => {
    if (c.d.par) return;
    if (c.d.gen) { const i = list.indexOf(c), d = i - pos; c.m.visible = i >= 0 && Math.abs(d) < 1.2; if (!c.m.visible) return; const [x, y] = mobile ? at(.5, .77) : at(.31, .57); c.m.position.set(x, y - d * H * 1.15 + Math.sin(time * .9 + i) * .06, .7); c.m.rotation.set(clamp(-(P.y - y) * .035, -.2, .2) - (c.d.gen === 'placa' ? .3 : 0) + pvel * .05, clamp((P.x - x) * .035, -.3, .3) + .12, Math.sin(time * .6) * .02); c.m.scale.setScalar(c.s); return; }
    const i = list.indexOf(c), d = i - pos, on = i >= 0 && Math.abs(d) < 3; c.m.visible = on; if (!on) return; const e = Math.min(Math.abs(d), 1), w = c.d.par ? c.s * 1.75 : c.s * 1.6 * (mobile ? 1.02 : 1.06);
    const y = room.y + room.h * (mobile ? .1 : .115); c.m.position.set(d * w, y * .97 + Math.sin(time * .9 + i) * .04 - (1 - reveal) * 7, .9 - e * .35); c.m.rotation.set(clamp(-(P.y - y) * .025, -.12, .12) * (1 - e), -clamp(d, -1.4, 1.4) * .5 + clamp(P.x * .02, -.12, .12) * (1 - e) + pvel * .04, 0); c.m.scale.setScalar(c.s * (1 - e * .18)); if (c.u) c.u.g.value = 1 - e; else c.m.children[2].material.color.setScalar(1 - e * .6);
  });
  const gv = U.uObj.value[NOBJ - 1]; if (view === 'apps') gv.set(mobile ? 0 : -room.w * .2, room.h * (mobile ? .3 : .06), list[idx].s * 1.1, reveal); else if (view === 'scr') gv.set(mobile ? 0 : -room.w * .2, 0, room.h * .32, hr); else if (list.length) gv.set(0, room.h * .13, list[idx].s * .8, reveal * .8); else gv.w = 0;
  { const m = U.uMo.value, v = U.uMv.value, k = (DIST + DEP) / DIST, km = 1 - Math.exp(-dt * 5), ox = m.x, oy = m.y; m.x = lerp(m.x, P.x * k, km); m.y = lerp(m.y, (P.y - room.y) * k, km); m.z = lerp(m.z, calm ? 0 : P.on, km * .5); v.x = lerp(v.x, clamp((m.x - ox) * 9, -1.4, 1.4), .12); v.y = lerp(v.y, clamp((m.y - oy) * 9, -1.4, 1.4), .12); }
  if (sus_) deseneaza();
}
// bara browserului de pe telefon schimbă doar înălțimea; scena nu se reface pentru atât
let rz, lat = innerWidth; addEventListener('resize', () => { M = null; if (USOR && innerWidth === lat && Math.abs(innerHeight - VH) < 160) return; lat = innerWidth; clearTimeout(rz); rz = setTimeout(build, 160); });
await Promise.race([document.fonts.load('900 40px Gabarito', 'Călinț'), new Promise(r => setTimeout(r, 2500))]);
view = null; words = null; view = where(); setList(); foaie(); build(); salonul(); ui(); setTimeout(O.porneste, view === 'home' ? 1500 : 0); requestAnimationFrame(n => { last = n; frame(n); $('#start').classList.add('gata'); });
