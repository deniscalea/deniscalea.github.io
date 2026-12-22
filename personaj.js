// Personajul lui Denis, sculptat: bucle castanii, geacă neagră cu guler înalt, lănțișor, brățară, blugi gri, adidași albi.
import * as THREE from 'three';
let pac = null; // plasele gata calculate (img/personaj.bin); dacă lipsesc, se calculează pe loc, mai încet
import { rareste, hy as hypot, smin, smax, ell, cap, rbox, plasa, impacheteaza, despacheteaza, lut, rgb, amestec } from './sculpt.js';
import { USOR } from './usor.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
// piesele mici din același material (dinții fermoarului, șireturile, genele) se desenează dintr-o dată
function uneste(g, lasa = []) {
  const M = new Map(); g.children.forEach(o => { if (!o.isMesh || o.geometry.attributes.color || lasa.includes(o)) return; const k = o.material.uuid + o.castShadow; M.has(k) ? M.get(k).push(o) : M.set(k, [o]); });
  M.forEach(l => { if (l.length < 2) return; const m = new THREE.Mesh(mergeGeometries(l.map(o => { o.updateMatrix(); return o.geometry.clone().applyMatrix4(o.matrix); })), l[0].material); m.castShadow = l[0].castShadow; m.receiveShadow = l[0].receiveShadow; l.forEach(o => g.remove(o)); g.add(m); });
}
const { sin, cos, exp, abs, max, min, sqrt, pow } = Math, g2 = (v, s) => exp(-(v * v) / (s * s));

/* ── capul ── */
const obraz = (x, y, z) => {
  const X = abs(x); let d = ell(x, y, z, 0, .02, -.02, .535, .5, .49);
  d = smin(d, ell(X, y, z, .165, -.19, .1, .295, .235, .315), .16); d = smin(d, ell(x, y, z, 0, -.31, .13, .22, .13, .22), .14);
  d += .014 * g2(hypot(X - .2, y + .085), .11) * (z > 0 ? 1 : 0); // orbitele
  d = smin(d, ell(x, y, z, 0, -.165, .478, .042, .034, .045), .045);
  d = smin(d, ell(X, y, z, .535, -.1, -.03, .06, .105, .08), .035); return smax(d, -ell(X, y, z, .6, -.1, .015, .035, .06, .045), .03);
};
let sm = 23; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
// o șuviță: pleacă din creștet, urmează capul, se ondulează și se ascute la vârf
const suvite = []; function suvita(az, h0, h1, R, gr, sw, am, tw, lift = 0) {
  const n = 18, p = [], r = [], ph = rnd() * 6.28; for (let i = 0; i <= n; i++) { const k = i / n, h = h0 + (h1 - h0) * k, a = az + sw * k * k, q = sqrt(max(.03, 1 - h * h)), b = R + .1 * sin(k * 3.1) + lift * k * k, w = am * (.15 + k), c = cos(ph + k * tw) * w * .6, e = sin(ph + k * tw) * w; p.push([sin(a) * q * (b + c) * 1.02 + cos(a) * e, .05 + h * (b + c) * .95, cos(a) * q * (b + c) * .96 - .02 - sin(a) * e]); r.push(gr * (.62 + .38 * sin(3.14 * min(1, k * 1.25))) * (k > .5 ? max(.16, pow(1.001 - (k - .5) * 2, .6)) : 1)); }
  const seg = []; for (let i = 0; i < n; i++) { const A = p[i], B = p[i + 1], d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, m = [d[1] * A[2] - d[2] * (A[1] - .05), d[2] * A[0] - d[0] * A[2], d[0] * (A[1] - .05) - d[1] * A[0]], l = hypot(...m) || 1; seg.push([A[0], A[1], A[2], d[0], d[1], d[2], l2, r[i], r[i + 1] - r[i], m[0] / l, m[1] / l, m[2] / l]); }
  const c = p[n >> 1], ra = max(...p.map((v, i) => hypot(v[0] - c[0], v[1] - c[1], v[2] - c[2]) + r[i])); suvite.push({ seg, c, ra, t: rnd() });
}
for (let i = 0; i < 17; i++) { const a = .98 + i / 16 * 4.32; suvita(a + (rnd() - .5) * .1, .8, abs(a - 3.14) < 1.2 ? -.44 + rnd() * .14 : -.02 + rnd() * .12, .5, .108 + rnd() * .02, .35 + (rnd() - .5) * .5, .045, 2.6 + rnd(), .03); }
for (let i = 0; i < 14; i++) suvita(i / 14 * 6.283 + rnd() * .15, .95, .34 + rnd() * .12, .55, .118 + rnd() * .022, .5 + (rnd() - .5) * .7, .055, 2.8 + rnd(), .06);
for (let i = 0; i < 9; i++) { const a = -1 + i / 8 * 2; suvita(a * .8 + .02, .93, .12 + .09 * abs(sin(i * 2.1)) - .1 * a * a, .53, .104 + rnd() * .02, .34 + (rnd() - .5) * .3, .04, 2.6 + rnd(), .035); }
for (let i = 0; i < 8; i++) suvita(i / 8 * 6.283 + .3, .995, .64 + rnd() * .12, .6, .115 + rnd() * .02, 1 + rnd() * .4, .06, 2.6 + rnd(), .1);
let apr = null, apk = 0, app = 0; const parSuv = (x, y, z) => {
  let d = 9; for (const s of suvite) {
    const lx = x - s.c[0], ly = y - s.c[1], lz = z - s.c[2], lim = d + .03 + s.ra; if (lim < 0 || lx * lx + ly * ly + lz * lz > lim * lim) continue; let e = 9, ek = 0, ep = 0;
    for (let i = 0; i < 18; i++) { const g = s.seg[i], px = x - g[0], py = y - g[1], pz = z - g[2]; let t = (px * g[3] + py * g[4] + pz * g[5]) / g[6]; t = t < 0 ? 0 : t > 1 ? 1 : t; const ax = px - g[3] * t, ay = py - g[4] * t, az = pz - g[5] * t, r = g[7] + g[8] * t, q = sqrt(ax * ax + ay * ay + az * az) - r; if (q < e) { e = q; ek = (i + t) / 18; ep = (ax * g[9] + ay * g[10] + az * g[11]) / r; } }
    e += .0045 * cos(ep * 8 + s.t * 6) * (1 - ek * .6); // firele din șuviță
    if (e < d) { apr = s; apk = ek; app = ep; } d = e < d + .014 ? smin(d, e, .014) : d;
  } return d; };

const calota = (x, y, z) => smax(ell(x, y, z, 0, .045, -.035, .558, .512, .505), -smin(ell(x, y, z, 0, -.2, .5, .47, .47, .46), ell(abs(x), y, z, .6, -.3, .16, .2, .3, .22), .08), .05);
const par = (x, y, z) => smin(max(calota(x, y, z), -.35 - y), parSuv(x, y, z), .03);

/* ── corpul ── */
const treapta = (a, b, v) => { v = min(1, max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const prof = y => .19 + .1 * treapta(.12, -.06, y) + .075 * treapta(-.02, -.36, y) - .052 * treapta(-.455, -.485, y);
const des = y => max(.004, .145 * treapta(-.16, .22, y) + .02 * treapta(.1, .3, y));
const tors = (x, y, z, o) => { const r = hypot(x, z / .8), a = Math.atan2(x, z); let p = prof(y) - o; if (!o) { p += .011 * sin(y * 34 + x * 9 + cos(a * 3)) * treapta(-.46, -.36, y) * treapta(-.02, -.2, y) + (y < -.485 ? .005 * cos(a * 52) : 0); } return smax((r - p) * .8, max(y - .13, -.565 - y + o * .5), .05); };
const guler = (x, y, z) => { const r = hypot(x, z / .9), a = [.2, .06], b = [.262, .235], bx = .062, by = .175, t = min(1, max(0, ((r - a[0]) * bx + (y - a[1]) * by) / (bx * bx + by * by))); return (hypot(r - a[0] - bx * t, y - a[1] - by * t) - .036) * .9; };
const taie = (x, y, z) => smax(abs(x) - des(y), .03 - z, .03);
const geaca = (x, y, z) => { let d = smin(tors(x, y, z, 0), guler(x, y, z), .035); d = smax(d, -taie(x, y, z), .03); if (z > 0 && y < -.1) d += .012 * g2(x, .014); return d; };
const tricou = (x, y, z) => tors(x, y, z, .034), gat = (x, y, z) => cap(x, y, z, [0, .02, 0], [0, .3, .02], .15, .14);
const L = .155; const bluza = (x, y, z) => { const X = abs(x), s = x > 0 ? 1 : -1; let d = cap(X, y, z, [L - .005, -.57, 0], [L + .015, -.985, .0], .168, .137) + .012 * sin(y * 46 + s * z * 12 + s) * treapta(-.72, -.96, y) - .004 * sin(y * 30 + x * 22) * treapta(-.72, -.6, y); d = smin(d, ell(x, y, z, 0, -.55, 0, .315, .14, .25), .05); return smax(d, -1.02 - y, .03); };
const talpa = (x, y, z) => { const X = abs(x); let d = smin(ell(X, 0, z, .17, 0, .15, .128, 1, .17), ell(X, 0, z, .165, 0, -.05, .108, 1, .135), .1); return smax(d, abs(y + 1.128) - .034, .025) + .003 * (abs(y + 1.128) < .012 ? 1 : 0); };
const pantof = (x, y, z) => { const X = abs(x); let d = smin(ell(X, y, z, .17, -1.085, .16, .118, .088, .155), ell(X, y, z, .165, -1.04, -.045, .108, .11, .125), .08); d = smin(d, cap(X, y, z, [.166, -1.03, .06], [.166, -.955, .035], .062, .066), .05); d += .007 * g2(ell(X, y, z, .17, -1.1, .235, .12, .11, .1), .012); return smax(d, -1.115 - y, .02); };
const maneca = (x, y, z) => { let d = cap(x, y, z, [0, 0, 0], [0, -.325, .012], .128, .127) + .012 * sin(y * 40 + x * 10 + z * 14) * treapta(-.05, -.16, y) * treapta(-.33, -.27, y); const r = hypot(x, z - .012); return smin(smax(d, -.335 - y, .04), smax(r - .098 - .004 * cos(Math.atan2(x, z) * 26), abs(y + .345) - .034, .022), .015); };
const mana = s => (x, y, z) => { x *= s; let d = smin(cap(x, y, z, [0, -.33, .01], [0, -.42, .01], .056, .054), ell(x, y, z, 0, -.485, .012, .074, .088, .088), .04); d = smin(d, cap(x, y, z, [-.035, -.44, .06], [-.05, -.51, .088], .034, .029), .022); for (const f of [-.036, .004, .044]) d += .007 * g2(z - f - .005, .007) * treapta(-.47, -.52, y); return d; };

export const incarca = async () => { try { pac = await despacheteaza(USOR ? 'img/personaj-mic.bin' : 'img/personaj.bin'); } catch { pac = null; } };
export const coace = () => { pac = null; personaj(); return impacheteaza(facute); };
export const coaceMic = async () => impacheteaza((await despacheteaza('img/personaj.bin')).map((g, i) => rareste(g, i < 2 ? .037 : .031)));
let facute = []; const plasa_ = (...a) => { const g = pac?.[facute.length] || plasa(...a); facute.push(g); return g; };
export function personaj() {
  facute = [];
  const g = new THREE.Group(), head = new THREE.Group(), U = g.userData; U.head = head; head.position.y = .66; g.add(head);
  const pune = (p, geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const totCap = (x, y, z) => min(obraz(x, y, z), par(x, y, z), y < -.25 ? guler(x, y + .66, z) : 9), totCorp = (x, y, z) => { let d = min(geaca(x, y, z), tricou(x, y, z), gat(x, y, z)); if (y < -.35) d = min(d, bluza(x, y, z)); if (y < -.85) d = min(d, pantof(x, y, z), talpa(x, y, z)); if (y > .05) d = min(d, obraz(x, y - .66, z)); return d; };
  const plin = h => { const a = rgb(h); return (x, y, z, o) => a.map(v => v * o); };
  /* piele: în colțuri umbra e caldă, obrajii sunt puțin roz */
  const pi = rgb('#ffc9a6'), ros = rgb('#8e3a26'), roz = rgb('#e07a66'), piele = (x, y, z, o) => { const u = amestec(ros, [1, 1, 1], o).map((v, i) => v * (.25 + .75 * o)); return amestec(pi, roz, .38 * g2(hypot(abs(x) - .315, y + .215), .1) * (z > 0 ? 1 : 0) + .3 * (abs(x) > .53 ? 1 : 0) + .16 * g2(hypot(x, y + .165), .05)).map((v, i) => v * u[i]); };
  const mp = lut({ roughness: .5, sheen: .5, sheenRoughness: .5, sheenColor: new THREE.Color('#ff9d7a'), clearcoat: .12, clearcoatRoughness: .5 }, [.34, .22, .19]);
  pune(head, plasa_(obraz, [-.68, -.52, -.58], [.68, .6, .6], .024, totCap, piele), mp);
  const c1 = rgb('#24130b'), c2 = rgb('#5b3520'), c3 = rgb('#a56a40');
  pune(head, plasa_(par, [-.86, -.56, -.84], [.86, .86, .86], .017, totCap, (x, y, z, o) => { apr = null; const s = parSuv(x, y, z) < .03 && apr; const kk = apk, pp = app; let c = s ? amestec(amestec(c1, c2, .5 + s.t * .5), c3, .75 * kk * kk + .1 * cos(pp * 8 + s.t * 6 + 3.14)) : amestec(c1, c2, .8); const u = .1 + .9 * pow(o, 1.25); return c.map(v => v * u); }), lut({ roughness: .58, sheen: .45, sheenRoughness: .4, sheenColor: new THREE.Color('#d59a6a') }, [.42, .33, .3]));
  /* fața */
  const zf = (x, y) => { let z = .75; for (let i = 0; i < 40; i++) z -= obraz(x, y, z) * .8; return z; };
  const oc = document.createElement('canvas'); oc.width = 192; oc.height = 256; { const k = oc.getContext('2d'); let q = k.createLinearGradient(0, 20, 0, 245); q.addColorStop(0, '#120806'); q.addColorStop(.42, '#2c140b'); q.addColorStop(.75, '#7a3f1e'); q.addColorStop(1, '#b36a34'); k.fillStyle = q; k.fillRect(0, 0, 192, 256); q = k.createRadialGradient(96, 128, 10, 96, 128, 56); q.addColorStop(0, '#080403'); q.addColorStop(.7, '#0a0504cc'); q.addColorStop(1, '#0a050400'); k.fillStyle = q; k.fillRect(0, 0, 192, 256); k.strokeStyle = '#080302'; k.lineWidth = 16; k.beginPath(); k.ellipse(96, 128, 92, 124, 0, 0, 7); k.stroke(); k.fillStyle = '#fff'; k.beginPath(); k.ellipse(66, 78, 20, 27, .3, 0, 7); k.fill(); k.globalAlpha = .75; k.beginPath(); k.arc(126, 176, 10, 0, 7); k.fill(); k.globalAlpha = .28; k.beginPath(); k.ellipse(96, 212, 44, 14, 0, 0, 7); k.fill(); }
  const ot = new THREE.CanvasTexture(oc); ot.colorSpace = THREE.SRGBColorSpace; ot.anisotropy = 8; const om = new THREE.MeshPhysicalMaterial({ map: ot, roughness: .12, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: .8 }), gene = new THREE.MeshStandardMaterial({ color: '#2e180e', roughness: .7 }), buza = new THREE.MeshStandardMaterial({ color: '#8b3b34', roughness: .6 });
  const fir = (pt, r, m) => { const c = new THREE.CatmullRomCurve3(pt.map(p => new THREE.Vector3(...p))); const ge = new THREE.TubeGeometry(c, 24, r, 8), p = ge.attributes.position, q = new THREE.Vector3(), v = new THREE.Vector3(); for (let i = 0; i <= 24; i++) { c.getPointAt(i / 24, q); const s = .25 + .75 * sqrt(sin(Math.PI * min(1, max(0, i / 24)))); for (let j = 0; j <= 8; j++) { const e = i * 9 + j; v.fromBufferAttribute(p, e).sub(q).multiplyScalar(s).add(q); p.setXYZ(e, v.x, v.y, v.z); } } return pune(head, ge, m); };
  U.ochi = []; [-1, 1].forEach(s => {
    const ge = new THREE.SphereGeometry(1, 36, 28), p = ge.attributes.position, u = ge.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) * .5 + .5, p.getY(i) * .5 + .5);
    const e = pune(head, ge, om), x = s * .2, y = -.09; e.scale.set(.074, .1, .032); e.position.set(x, y, zf(x, y) - .006); e.rotation.y = s * .3; e.rotation.x = .04; e.castShadow = false; U.ochi.push(e);
    fir([-1, -.55, 0, .55, 1].map(t => { const a = x + t * .082, b = y + .1 - .05 * t * t + (t * s > .5 ? .004 : 0); return [a, b, zf(a, b) + .014]; }), .0135, gene);
    fir([-1, -.4, .3, 1].map(t => { const a = s * (.2 + t * .085), b = .092 + .016 * (1 - t * t) - t * .012 + (s > 0 ? .008 : 0); return [a, b, zf(a, b) + .01]; }), .021, gene);
  });
  fir([-1, -.5, 0, .5, 1].map(t => { const a = .008 + t * .072, b = -.282 + .026 * t * t + t * .007; return [a, b, zf(a, b) + .003]; }), .0125, buza);
  /* hainele */
  const mg = lut({ roughness: .82, sheen: 1, sheenRoughness: .42, sheenColor: new THREE.Color('#5d5a70') }, [.2, .21, .28], .55, 95), cg = plin('#24232b'), metal = new THREE.MeshPhysicalMaterial({ color: '#e6e6ee', metalness: 1, roughness: .2 });
  pune(g, plasa_(geaca, [-.44, -.6, -.4], [.44, .32, .4], .0165, totCorp, cg), mg);
  pune(g, plasa_((x, y, z) => smax(tricou(x, y, z), -.2 - y, .02), [-.32, -.26, -.3], [.32, .2, .32], .022, totCorp, plin('#0f0f13')), lut({ roughness: .9 }, [.1, .1, .12], .25, 120));
  pune(g, plasa_((x, y, z) => max(gat(x, y, z), .06 - y), [-.2, .02, -.2], [.2, .32, .22], .026, totCorp, piele), mp);
  const bl = rgb('#6d6d76'), bd = rgb('#35353d'); pune(g, plasa_(bluza, [-.38, -1.05, -.3], [.38, -.38, .3], .0175, totCorp, (x, y, z, o) => amestec(bd, bl, .15 + .85 * g2(y + .76, .17) * (z > -.02 ? 1 : .35) * (.7 + .3 * sin(x * 90 + y * 7))).map(v => v * (.12 + .88 * o))), lut({ roughness: .86 }, [.16, .17, .2], .3, 150));
  pune(g, plasa_(pantof, [-.34, -1.16, -.22], [.34, -.86, .36], .0155, totCorp, plin('#eeecf2')), lut({ roughness: .48, clearcoat: .25, clearcoatRoughness: .4 }, [.2, .2, .24]));
  pune(g, plasa_(talpa, [-.34, -1.2, -.24], [.34, -1.06, .36], .0155, totCorp, plin('#d5d2dc')), lut({ roughness: .6 }, [.12, .12, .15]));
  const siret = new THREE.MeshStandardMaterial({ color: '#d9d7e0', roughness: .8 }); [-1, 1].forEach(s => [0, 1, 2].forEach(i => { const l = new THREE.Mesh(new THREE.CapsuleGeometry(.0095, .07, 6, 10), siret); l.rotation.z = Math.PI / 2 + (i % 2 ? .16 : -.16); l.position.set(s * .167, -1.0 - i * .017, .118 + i * .034); l.castShadow = true; g.add(l); }));
  // fermoar, lănțișor
  for (let i = 0; i < 15; i++) { const y = -.17 - i * .021, d = new THREE.Mesh(new THREE.BoxGeometry(.018, .0085, .012), metal); let z = .5; for (let q = 0; q < 30; q++) z -= geaca(.02, y, z) * .8; d.position.set(i % 2 ? .0035 : -.0035, y, z - .002); g.add(d); if (!i) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(.009, .04, 6, 10), metal); t.position.set(0, y - .012, z + .012); g.add(t); } }
  const zl = (x, y) => { let z = .5; for (let q = 0; q < 40; q++) z -= min(tricou(x, y, z), gat(x, y, z)) * .7; return z; }, lp = []; for (let i = 0; i <= 14; i++) { const t = i / 7 - 1, x = t * .125, y = .135 - .115 * (1 - t * t); lp.push(new THREE.Vector3(x, y, zl(x, y) + .008)); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lp), 60, .0075, 8), metal));
  /* brațele: se rotesc din umăr */
  [-1, 1].forEach(s => {
    const a = new THREE.Group(), h = mana(s), tot = (x, y, z) => min(maneca(x, y, z), h(x, y, z)); a.position.set(s * .272, -.03, 0); a.rotation.z = s * .4; g.add(a); U[s < 0 ? 'l' : 'r'] = a;
    pune(a, plasa_(maneca, [-.18, -.42, -.18], [.18, .18, .2], .0165, tot, cg), mg); pune(a, plasa_(h, [-.14, -.62, -.12], [.14, -.3, .16], .0145, tot, piele), mp);
    if (s > 0) { const b = new THREE.Mesh(new THREE.TorusGeometry(.066, .011, 10, 32), metal); b.rotation.x = Math.PI / 2; b.position.set(0, -.398, .01); a.add(b); }
    else { const d = new THREE.Mesh(new THREE.CapsuleGeometry(.033, .1, 10, 16), new THREE.MeshPhysicalMaterial({ color: '#e5a985', roughness: .5 })); d.position.set(-.095, -.465, .035); d.rotation.z = 1.5; d.scale.setScalar(.001); a.add(d); U.deget = d; }
  });
  uneste(g); uneste(head, U.ochi); return g;
}
