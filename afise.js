// Pozele care apar pe pânză când pui mâna pe un obiect: site-urile, ecranele BONX, CV-ul.
import * as THREE from 'three';
import { engleza, areEn } from './engleza.js';
const poza = u => new Promise((ok, nu) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nu; i.src = u; });
export const ecran = async (u, lang) => (lang === 'en' && areEn(u) && await engleza(u).catch(() => null)) || poza(u);
const L = 1200, H = 750;
const rot = (k, im, x, y, w, h, r, a = 0, b = 0) => { k.save(); k.translate(x, y); k.rotate(a); k.shadowColor = '#000c'; k.shadowBlur = 40; k.shadowOffsetY = 18; k.fillStyle = '#15161a'; k.beginPath(); k.roundRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b, r + b); k.fill(); k.shadowColor = 'transparent'; k.beginPath(); k.roundRect(-w / 2, -h / 2, w, h, r); k.clip(); const s = Math.max(w / im.width, h / im.height); k.drawImage(im, -im.width * s / 2, -h / 2, im.width * s, im.height * s); k.restore(); };
const FA = {
  async sites(k, l, d) { const p = await Promise.all(d.sites.slice(0, 3).map(u => ecran(u, l))); rot(k, p[1], 215, 340, 560, 350, 20, -.06); rot(k, p[2], 985, 340, 560, 350, 20, .06); k.fillStyle = '#0006'; k.fillRect(0, 0, L, H); rot(k, p[0], 600, 375, 800, 500, 24); },
  async jocuri(k, l, d) { const p = await Promise.all(d.jocuri.map(poza)); rot(k, p[1], 215, 340, 560, 350, 20, -.06); rot(k, p[2], 985, 340, 560, 350, 20, .06); k.fillStyle = '#0006'; k.fillRect(0, 0, L, H); rot(k, p[0], 600, 375, 800, 500, 24); },
  async apps(k, l, d) { k.drawImage(await poza(`img/foto-bon-${l}.webp`), 0, 0, L, H); },
  async cvs(k, l, d) { const p = await poza(d.cvs); rot(k, p, 600, 560, 760, 760 * p.height / p.width, 6, -.02); },
};
const gata = {};
export function afis(id, lang, d) {
  const c = id + lang; if (!FA[id]) return null; return gata[c] ??= (async () => { const e = document.createElement('canvas'); e.width = L; e.height = H; const k = e.getContext('2d'), g = k.createRadialGradient(L / 2, H * .45, 60, L / 2, H * .5, L * .62); g.addColorStop(0, { sites: '#4a1319', apps: '#352a63', jocuri: '#123f3b', cvs: '#3a3c46' }[id]); g.addColorStop(1, '#0b0b10'); k.fillStyle = g; k.fillRect(0, 0, L, H); k.imageSmoothingQuality = 'high'; await FA[id](k, lang, d); const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
}
