// Pacientul din HOSPITAL ANOMALY, pe prima pagină: pare om, până pui mâna pe el.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const m = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .62, clearcoat: .15, clearcoatRoughness: .5, ...o });
const box = (w, h, d, r, mt, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mt); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
function fata(rau) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const k = c.getContext('2d'); k.fillStyle = k.strokeStyle = '#0c0a0e'; k.lineCap = k.lineJoin = 'round';
  if (!rau) { for (const x of [176, 336]) { k.beginPath(); k.ellipse(x, 205, 25, 40, 0, 0, 7); k.fill(); } k.lineWidth = 15; k.beginPath(); k.arc(256, 268, 88, .55, Math.PI - .55); k.stroke(); }
  else {
    for (const x of [160, 352]) { k.beginPath(); k.ellipse(x, 185, 52, 92, 0, 0, 7); k.fill(); for (let i = -4; i < 5; i++) { k.lineWidth = 9 + (i * i * 7 % 5); k.beginPath(); k.moveTo(x + i * 11, 215); k.lineTo(x + i * 11.5, 268 + (i * 37 % 29 + 29) % 29 + 14 - Math.abs(i) * 5); k.stroke(); } }
    k.lineWidth = 15; k.beginPath(); k.moveTo(78, 312); k.quadraticCurveTo(256, 500, 434, 312); k.stroke(); k.lineWidth = 9; for (let i = 0; i < 11; i++) { const t = (i + .6) / 11.2, x = 78 + 356 * t, y = 312 + 188 * 2 * t * (1 - t), l = 15 + (i * 5 % 9); k.beginPath(); k.moveTo(x - 3, y - l); k.lineTo(x + 3, y + l); k.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function eticheta() { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const k = c.getContext('2d'); k.fillStyle = '#efe6cf'; k.fillRect(0, 0, 256, 96); k.fillStyle = '#17161a'; k.font = '900 64px Gabarito, sans-serif'; k.textAlign = 'center'; k.fillText('0413', 128, 71); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export function pacient() {
  const g = new THREE.Group(), halat = m('#3f9d92'), alb = m('#f1ece2'), cap = new THREE.Group();
  g.add(box(1.06, .98, .54, .09, halat, 0, -.42, 0), box(.36, .9, .46, .09, halat, -.73, -.42, 0), box(.36, .9, .46, .09, halat, .73, -.42, 0), box(.33, .22, .42, .08, alb, -.73, -.92, 0), box(.33, .22, .42, .08, alb, .73, -.92, 0));
  for (const s of [-1, 1]) { const r = box(.34, .1, .05, .02, m('#63bdb1'), s * .13, -.05, .275); r.rotation.z = s * .85; g.add(r); }
  const et = new THREE.Mesh(new THREE.PlaneGeometry(.36, .135), new THREE.MeshStandardMaterial({ map: eticheta(), roughness: .7 })); et.position.set(.27, -.36, .276); g.add(et);
  for (let i = 0; i < 3; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), alb); n.position.set(0, -.36 - i * .19, .272); g.add(n); }
  // capul: cilindru cu margini rotunde
  const p = [], R = .47, h = .43, r = .13; p.push(new THREE.Vector2(0, -h)); for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; p.push(new THREE.Vector2(R - r + Math.cos(a) * r, -h + r + Math.sin(a) * r)); } for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push(new THREE.Vector2(R - r + Math.cos(a) * r, h - r + Math.sin(a) * r)); } p.push(new THREE.Vector2(0, h));
  const c = new THREE.Mesh(new THREE.LatheGeometry(p, 48), alb); c.castShadow = true; const bun = fata(0), rau = fata(1), L = 1.75;
  const f = new THREE.Mesh(new THREE.CylinderGeometry(R + .004, R + .004, .78, 40, 1, true, -L / 2, L), new THREE.MeshBasicMaterial({ map: bun, transparent: true, toneMapped: false })); cap.add(c, f); cap.position.y = .46; g.add(cap);
  let k = 0, stare = false;
  g.userData.tick = (dt, pus, calm) => { k += ((pus ? 1 : 0) - k) * (1 - Math.exp(-dt * 11)); const s = k > .5; if (s !== stare) { stare = s; f.material.map = s ? rau : bun; } cap.rotation.z = k * .42; cap.position.y = .46 + k * .1; if (!calm && pus) cap.rotation.y = Math.sin(performance.now() * .045) * .05 * k; else cap.rotation.y = 0; };
  return g;
}
