// Obiectele 3D care plutesc. Totul e făcut din forme simple, fără modele descărcate.
import * as THREE from 'three';
import { engleza } from './engleza.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const loader = new THREE.ImageLoader();
// pozele galeriilor așteaptă până apar obiectele de pe prima pagină
let coada = []; export const porneste = () => { const c = coada; coada = null; c?.forEach(f => f()); };
const ale = []; let limbaAcum = 'ro'; // capturile BONX se schimbă odată cu limba
const pune = async p => { const l = limbaAcum, im = l === 'en' ? await engleza(p.url) : p.ro; if (l !== limbaAcum || !im || p.t.image === im) return; p.t.dispose(); p.t.image = im; p.t.needsUpdate = true; };
export const limba = l => { limbaAcum = l; ale.forEach(p => pune(p).catch(() => { })); };
export function tex(url, lent) {
  const p = { url }, t = p.t = new THREE.Texture(), ia = () => loader.load(url, im => { t.image = p.ro = im; t.needsUpdate = true; if (url.includes('bonix-')) { ale.push(p); pune(p).catch(() => { }); } }); if (lent && coada) coada.push(ia); else ia(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .38, clearcoat: .6, clearcoatRoughness: .25, ...o });
const box = (w, h, d, r, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m); o.position.set(x, y, z); return o;
};
const ball = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o;
};
// dreptunghi rotunjit, cu textura întinsă pe el
function face(w, h, r, map, z) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  const g = new THREE.ShapeGeometry(s, 10), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, toneMapped: false })); m.position.z = z; return m;
}

export function phone(url, lent) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(face(.92, 1.96, .14, null, 0).geometry.parameters.shapes, { depth: .08, bevelSize: .022, bevelThickness: .022, bevelSegments: 5, curveSegments: 14 }), mat('#b9b4c8', { metalness: .9, roughness: .25 })); b.position.z = -.045; g.add(b);
  g.add(face(.9, 1.94, .13, null, .067)); g.children[1].material.color.set('#08060c');
  g.add(face(.84, 1.86, .1, tex(url, lent), .07));
  return g;
}

// trei telefoane în evantai
export function fan(urls) {
  const g = new THREE.Group();
  [[1, -.62, -.04, -.3, .16], [2, .62, -.04, -.3, -.16], [0, 0, 0, .12, 0]].forEach(([i, x, y, z, r]) => { const p = phone(urls[i], 1); p.position.set(x, y, z); p.rotation.z = r; p.scale.setScalar(i ? .88 : 1); g.add(p); });
  return g;
}

const mt = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .82, ...o });
export function windows() {
  const g = new THREE.Group(), m = mt('#1b1c20', { roughness: .55 });
  [['img/demo-cafenea.webp', -.34, .3, -.24, .1], ['img/demo-frizerie.webp', -.1, .06, 0, 0], ['img/demo-cofetarie.webp', .2, -.2, .24, -.07]].forEach(([u, x, y, z, r]) => {
    const w = new THREE.Group(); w.add(box(1.5, 1.08, .09, .045, m)); const f = face(1.4, .875, .04, tex(u), .049); f.position.y = -.055; w.add(f);
    ['#ff6a55', '#ffc23d', '#3fcf7f'].forEach((c, i) => w.add(ball(.03, mat(c), -.64 + i * .1, .465, .05, 1, 1, .5)));
    w.position.set(x, y, z); w.rotation.z = r; g.add(w);
  });
  return g;
}

export function envelope() {
  const g = new THREE.Group(), m = mt('#1b1c20'), n = mt('#121316');
  g.add(box(1.7, 1.14, .14, .06, m));
  const s = new THREE.Shape(); s.moveTo(-.82, .53); s.lineTo(.82, .53); s.lineTo(.08, -.1); s.quadraticCurveTo(0, -.16, -.08, -.1); s.closePath();
  const f = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .03, bevelSize: .02, bevelThickness: .02, bevelSegments: 4 }), n); f.position.z = .075; g.add(f);
  g.add(ball(.17, mat('#7d1712', { roughness: .45, clearcoat: .3 }), 0, -.07, .13, 1.05, .97, .3), ball(.115, mat('#5e100c', { roughness: .5 }), 0, -.07, .165, 1, 1, .2)); return g; // plic negru, sigiliu de ceară
}

export function paper() {
  const g = new THREE.Group(), geo = new THREE.PlaneGeometry(1.1, 1.56, 16, 24), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, .1 * Math.sin(y * 2) + .12 * x * x); } geo.computeVertexNormals();
  const a = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex('img/cv.webp'), roughness: .8 })), b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#eceaf2', side: THREE.BackSide }));
  g.add(a, b); return g;
}

// materialul gecii: fleece negru, cu fir
let _fl; export function fleece() {
  if (_fl) return _fl; const c = document.createElement('canvas'); c.width = c.height = 256; const k = c.getContext('2d'); k.fillStyle = '#777'; k.fillRect(0, 0, 256, 256);
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { const v = 60 + rnd() * 180 | 0, x = rnd() * 256, y = rnd() * 256, r = 2 + rnd() * 5; k.fillStyle = `rgba(${v},${v},${v},.5)`; for (const a of [0, 256, -256]) for (const b of [0, 256, -256]) { k.beginPath(); k.arc(x + a, y + b, r, 0, 7); k.fill(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 4); t.anisotropy = 8;
  return _fl = new THREE.MeshPhysicalMaterial({ color: '#232129', roughness: .95, bumpMap: t, bumpScale: 2.2, sheen: 1, sheenRoughness: .45, sheenColor: new THREE.Color('#77708c'), side: THREE.DoubleSide });
}

