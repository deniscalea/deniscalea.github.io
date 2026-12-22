// Pozele Bonix: telefoane adevărate în 3D, așezate pe mătase, cu bonul și bananele lângă. Se fac o dată, în browser, apoi rămân poze.
import * as THREE from 'three';
import { phone } from './obiecte.js';
import { ecran } from './afise.js';
import { plasa, cap, smin, rgb, amestec, lut } from './sculpt.js';
const { sin, cos, PI } = Math, B = n => `img/bonix-${n}.webp`;
const val = (x, y) => .16 * sin(x * 1.1 + .7 * sin(y * .9 + 1)) + .1 * sin(y * 1.7 - x * .8 + sin(x * 1.3) * 1.4) + .05 * sin(x * 3.1 + y * 2.3 + 1.2 * sin(y * 1.9));
function matase(c, moale, jos) { const g = new THREE.PlaneGeometry(16, 11, 260, 180), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, val(p.getX(i), p.getY(i)) * moale - jos); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, sheen: 1, sheenRoughness: .35, sheenColor: new THREE.Color('#8f6bff'), envMapIntensity: .8 })); m.receiveShadow = true; return m; }
function tel(im) { const g = phone(''), t = new THREE.CanvasTexture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; g.children[2].material.map = t; g.children[2].material.needsUpdate = true; g.children[0].castShadow = g.children[0].receiveShadow = true; g.children[0].material.color.set('#8d88a0');
  const s = new THREE.Mesh(g.children[1].geometry, new THREE.MeshPhysicalMaterial({ color: '#000', roughness: .06, transparent: true, opacity: .1, envMapIntensity: 2.2, specularIntensity: 1 })); s.position.z = .0725; g.add(s); return g; }
// bonul: aceleași produse ca în captura cu scanarea (date demo)
function bon(lang) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 1500; const k = c.getContext('2d'), L = lang === 'en' ? ['BANANAS', 'CHICKEN BREAST', 'GREEK YOGURT', 'MILK CHOCOLATE'] : ['BANANE KG', 'PIEPT PUI', 'IAURT GRECESC', 'CIOCOLATĂ LAPTE']; k.fillStyle = '#f6f3ee'; k.fillRect(0, 0, 512, 1500); k.fillStyle = '#26242c'; k.textAlign = 'center'; k.font = '800 58px Gabarito'; k.fillText(lang === 'en' ? 'RECEIPT' : 'BON', 256, 110); k.font = '600 27px Consolas,monospace'; k.fillText(lang === 'en' ? 'demo data' : 'date demo', 256, 156);
  const lin = y => { for (let x = 40; x < 472; x += 18) k.fillRect(x, y, 10, 3); }; lin(200); let y = 268; for (let r = 0; r < 2; r++) L.forEach((n, i) => { k.textAlign = 'left'; k.font = '700 31px Consolas,monospace'; k.fillText(n, 40, y); k.textAlign = 'right'; k.fillText(['7,19', '24,90', '5,49', '6,99'][i], 472, y); if (!i) { k.globalAlpha = .55; k.fillStyle = '#ffc93c'; k.fillRect(30, y - 34, 452, 48); k.globalAlpha = 1; k.fillStyle = '#26242c'; k.textAlign = 'left'; k.fillText(n, 40, y); k.textAlign = 'right'; k.fillText('7,19', 472, y); } y += 66; if (i === 3 && !r) { lin(y - 22); k.textAlign = 'left'; k.font = '800 44px Gabarito'; k.fillText('TOTAL', 40, y + 40); k.textAlign = 'right'; k.fillText('44,57', 472, y + 40); y += 130; lin(y - 50); r = 9; } });
  for (let x = 60, i = 0; x < 450; i++) { const w = 3 + (i * 7 % 9); k.fillRect(x, y + 10, w, 130); x += w + 4 + (i * 5 % 7); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return { t, jos: (y + 190) / 1500 };
}
// fâșia de hârtie: urmează o cale (y, z) și se răsucește puțin
function fasie(b, cale, w) { const n = 120, cv = new THREE.CatmullRomCurve3(cale.map(p => new THREE.Vector3(...p))), len = cv.getLength(), v = [], u = [], ix = []; for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n), s = new THREE.Vector3(-t.y, t.x, 0).normalize(); if (s.x < 0) s.negate(); for (const e of [-.5, .5]) { v.push(p.x + s.x * e * w, p.y + s.y * e * w, p.z + s.z * e * w); u.push(e + .5, 1 - i / n * b.jos); } if (i < n) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: b.t, roughness: .85, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; m.userData.len = len; return m; }
let _bn; function banane() {
  if (!_bn) { const una = r => (x, y, z) => { const c = cos(r), s = sin(r), X = x * c - z * s, Z = x * s + z * c; let d = 9; for (let i = 0; i < 9; i++) { const a = -1.15 + i * .255, b = a + .255, R = .62, q = t => .035 + .115 * Math.pow(Math.max(0, sin((t + 1.15) / 2.3 * PI)), .55); d = Math.min(d, cap(X, y, Z, [sin(a) * R, .62 - cos(a) * R, 0], [sin(b) * R, .62 - cos(b) * R, 0], q(a), q(b))); } const an = Math.atan2(Z, Math.hypot(X, y - .62) - .62); return d + .006 * cos(an * 5); };
    const f1 = una(-.24), f2 = una(.26), f = (x, y, z) => smin(f1(x - .02, y, z + .12), f2(x - .02, y, z - .14), .03), ga = rgb('#ffcf2e'), ve = rgb('#b9b52f'), ma = rgb('#4a3216'); _bn = plasa(f, [-.8, -.22, -.5], [.8, .62, .5], .022, f, (x, y, z, o) => amestec(amestec(ga, ve, Math.max(0, (Math.abs(x) - .44) * 3.4)), ma, y > .33 ? (y - .33) * 9 : .12 * (sin(x * 41 + z * 23) > .96 ? 1 : 0)).map(v => v * (.25 + .75 * o))); }
  const m = new THREE.Mesh(_bn, lut({ roughness: .5, clearcoat: .25, clearcoatRoughness: .4 }, [.3, .24, .1])); m.castShadow = m.receiveShadow = true; return m;
}
const S = {
  // telefonul citește bonul
  async bon(s, l, im) { const p = tel(im.scan); p.position.set(-.72, .02, .3); p.rotation.set(-.1, .26, .2); p.scale.setScalar(1.36); const a = fasie(bon(l), [[.25, 2.3, .12], [.42, 1.5, .5], [.66, .75, .1], [.9, .05, .34], [1.18, -.65, .02], [1.5, -1.3, .22], [1.75, -1.75, .75]], .98), b = banane(); b.position.set(2.32, .16, .32); b.rotation.set(1.05, .15, .55); b.scale.setScalar(.95); s.add(p, a, b); return { c: '#241545', cam: [.35, -2.3, 6.9], la: [.38, .02, .1] }; },
  // două ecrane, unul peste altul, plutind
  async doua(s, l, im) { const p = tel(im.produse), q = tel(im.confirma), b = banane(); p.position.set(-.72, .08, .75); p.rotation.set(-.22, .42, .26); p.scale.setScalar(1.3); q.position.set(.98, -.05, .35); q.rotation.set(-.2, -.36, -.16); q.scale.setScalar(1.18); b.position.set(-2.35, -.75, .22); b.rotation.set(1.1, .1, -.5); b.scale.setScalar(.72); s.add(p, q, b); return { c: '#34163c', cam: [0, -1.5, 7.2], la: [0, 0, .2] }; },
  // toate ecranele, întinse în diagonală
  async toate(s, l, im) { const N = ['confirma', 'acasa', 'scan', 'produse', 'analize', 'hub', 'profil'], g = new THREE.Group(); for (let x = -3; x <= 3; x++) for (let y = -1; y <= 1; y++) { const p = tel(im[N[((x + 3) * 3 + (y + 1) * 2) % 7]]); p.position.set(x * 1.1, y * 2.16 + (x & 1 ? 1.08 : 0) - .3, .1); g.add(p); } g.rotation.set(-.06, .03, .42); s.add(g); return { c: '#171233', cam: [0, -2.7, 5.6], la: [.1, .1, 0] }; },
};
const gata = {};
export function foto(R, env, fel, lang, W = 1500, H = 940) {
  return gata[fel + lang] ??= (async () => {
    const im = {}; await Promise.all(['acasa', 'scan', 'produse', 'analize', 'hub', 'confirma', 'profil'].map(async n => im[n] = await ecran(B(n), lang)));
    const s = new THREE.Scene(), v = await S[fel](s, lang, im); s.environment = env; s.environmentIntensity = .3; s.add(matase(v.c, fel === 'toate' ? .45 : 1.25, fel === 'toate' ? .5 : .36));
    const L = new THREE.DirectionalLight('#fff3e6', 2.5), a = new THREE.PointLight('#ff4f8e', 26, 11), b = new THREE.PointLight('#5b6bff', 34, 12); L.position.set(-3.5, 4.5, 6); L.castShadow = true; L.shadow.mapSize.set(2048, 2048); Object.assign(L.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: .5, far: 18 }); L.shadow.normalBias = .02; L.shadow.bias = -.0005; L.shadow.radius = 6; a.position.set(4, -1.8, 2.4); b.position.set(-4.2, 2, 2.2); s.add(L, a, b);
    // desenez pe pânza mare, în aceeași clipă o copiez, apoi scena obișnuită se redesenează peste
    const e = R.domElement, vf = e.width / e.height, as = W / H, c = new THREE.PerspectiveCamera(30, vf, .1, 40); if (vf < as) c.fov = 2 * Math.atan(Math.tan(15 * PI / 180) * as / vf) * 180 / PI; c.position.set(...v.cam); c.lookAt(...v.la); c.updateProjectionMatrix(); R.render(s, c);
    const o = document.createElement('canvas'), ph = vf < as ? e.width / as : e.height, pw = ph * as; o.width = W; o.height = H; const k = o.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(e, (e.width - pw) / 2, (e.height - ph) / 2, pw, ph, 0, 0, W, H); foto.dupa?.();
    s.traverse(m => { if (m.geometry && m.geometry !== _bn) m.geometry.dispose(); m.material?.map?.dispose(); m.material?.dispose?.(); }); return o;
  })();
}
