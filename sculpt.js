// Sculptură: descrii forma printr-o funcție de distanță, iar aici devine plasă netedă, cu umbrele din colțuri gata coapte.
import * as THREE from 'three';
export const hy = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot e de câteva ori mai lent
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const ell = (x, y, z, cx, cy, cz, a, b, c) => { x = (x - cx) / a; y = (y - cy) / b; z = (z - cz) / c; const k0 = Math.sqrt(x * x + y * y + z * z), xa = x / a, yb = y / b, zc = z / c, k1 = Math.sqrt(xa * xa + yb * yb + zc * zc); return k1 < 1e-5 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1; };
export const cap = (x, y, z, A, B, r0, r1) => { const bx = B[0] - A[0], by = B[1] - A[1], bz = B[2] - A[2], px = x - A[0], py = y - A[1], pz = z - A[2], t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))), dx = px - bx * t, dy = py - by * t, dz = pz - bz * t; return Math.sqrt(dx * dx + dy * dy + dz * dz) - (r0 + (r1 - r0) * t); };
export const rbox = (x, y, z, cx, cy, cz, a, b, c, r) => { x = Math.abs(x - cx) - a + r; y = Math.abs(y - cy) - b + r; z = Math.abs(z - cz) - c + r; return hy(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r; };
const lin = h => new THREE.Color(h);
export const amestec = (a, b, t) => { t = Math.min(1, Math.max(0, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
export const rgb = h => { const c = lin(h); return [c.r, c.g, c.b]; };

// f: forma · lo, hi: cutia · c: pasul · tot: tot ce face umbră în jur · culoare(x,y,z,umbră) → rgb liniar
export function plasa(f, lo, hi, c, tot, culoare) {
  const B = 6, n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / c / B) * B + 1), [X, Y, Z] = n, v = new Float32Array(X * Y * Z), id = (i, j, k) => i + X * (j + Y * k), hd = c * B * .87 * 1.35;
  for (let kb = 0; kb < Z; kb += B) for (let jb = 0; jb < Y; jb += B) for (let ib = 0; ib < X; ib += B) {
    const m = f(lo[0] + (ib + B / 2) * c, lo[1] + (jb + B / 2) * c, lo[2] + (kb + B / 2) * c), gol = Math.abs(m) > hd;
    for (let k = kb; k < Math.min(kb + B, Z); k++) for (let j = jb; j < Math.min(jb + B, Y); j++) for (let i = ib; i < Math.min(ib + B, X); i++) v[id(i, j, k)] = gol ? m : f(lo[0] + i * c, lo[1] + j * c, lo[2] + k * c);
  }
  const vx = new Int32Array(X * Y * Z).fill(-1), P = [], ix = [];
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let s = 0; for (let q = 0; q < 8; q++) if (v[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))] < 0) s++; if (!s || s === 8) continue;
    let x = 0, y = 0, z = 0, m = 0; for (let q = 0; q < 8; q++) for (const b of [1, 2, 4]) { if (q & b) continue; const r = q | b, a = v[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))], e = v[id(i + (r & 1), j + (r >> 1 & 1), k + (r >> 2))]; if (a < 0 === e < 0) continue; const t = a / (a - e); x += (q & 1) + (b === 1 ? t : 0); y += (q >> 1 & 1) + (b === 2 ? t : 0); z += (q >> 2) + (b === 4 ? t : 0); m++; }
    vx[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + x / m) * c, lo[1] + (j + y / m) * c, lo[2] + (k + z / m) * c);
  }
  const fata = (a, b, d, e, s) => { if (a < 0 || b < 0 || d < 0 || e < 0) return; s ? ix.push(a, b, d, a, d, e) : ix.push(a, d, b, a, e, d); };
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const a = v[id(i, j, k)] < 0;
    if (a !== v[id(i + 1, j, k)] < 0) fata(vx[id(i, j - 1, k - 1)], vx[id(i, j, k - 1)], vx[id(i, j, k)], vx[id(i, j - 1, k)], a);
    if (a !== v[id(i, j + 1, k)] < 0) fata(vx[id(i - 1, j, k - 1)], vx[id(i - 1, j, k)], vx[id(i, j, k)], vx[id(i, j, k - 1)], a);
    if (a !== v[id(i, j, k + 1)] < 0) fata(vx[id(i - 1, j - 1, k)], vx[id(i, j - 1, k)], vx[id(i, j, k)], vx[id(i - 1, j, k)], a);
  }
  const N = new Float32Array(P.length), C = new Float32Array(P.length), e = c * .35;
  for (let i = 0; i < P.length; i += 3) {
    let x = P[i], y = P[i + 1], z = P[i + 2], a, b, d;
    for (let r = 0; r < 2; r++) { const A = f(x + e, y - e, z - e), D = f(x - e, y - e, z + e), E = f(x - e, y + e, z - e), F = f(x + e, y + e, z + e); a = A - D - E + F; b = -A - D + E + F; d = -A + D - E + F; const l = hy(a, b, d) || 1; a /= l; b /= l; d /= l; if (!r) { const h = Math.max(-c * .6, Math.min(c * .6, f(x, y, z))); x -= a * h; y -= b * h; z -= d * h; } }
    let o = 0, w = 1; for (const s of [.025, .06, .12, .22]) { o += Math.max(0, s - tot(x + a * s, y + b * s, z + d * s)) * w; w *= .72; }
    const q = culoare(x, y, z, Math.exp(-o * 5.2), a, b, d); P[i] = x; P[i + 1] = y; P[i + 2] = z; N[i] = a; N[i + 1] = b; N[i + 2] = d; C[i] = q[0]; C[i + 1] = q[1]; C[i + 2] = q[2];
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(ix); return g;
}
// aceeași plasă, cu mai puține puncte: cele dintr-un cubuleț se contopesc
export function rareste(g, c) {
  const p = g.attributes.position.array, n = g.attributes.normal.array, k = g.attributes.color.array, M = new Map(), un = new Int32Array(p.length / 3), A = [];
  for (let i = 0; i < un.length; i++) { const x = Math.floor(p[i * 3] / c), y = Math.floor(p[i * 3 + 1] / c), z = Math.floor(p[i * 3 + 2] / c), q = `${x},${y},${z}`; let v = M.get(q); if (v === undefined) { M.set(q, v = A.length); A.push([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]); } un[i] = v; const a = A[v]; for (let e = 0; e < 3; e++) { a[e] += p[i * 3 + e]; a[3 + e] += n[i * 3 + e]; a[6 + e] += k[i * 3 + e]; } a[9]++; }
  const P = [], N = [], C = [], ix = [], I = g.index.array; for (const a of A) { const l = Math.sqrt(a[3] ** 2 + a[4] ** 2 + a[5] ** 2) || 1; for (let e = 0; e < 3; e++) { P.push(a[e] / a[9]); N.push(a[3 + e] / l); C.push(a[6 + e] / a[9]); } }
  for (let i = 0; i < I.length; i += 3) { const a = un[I[i]], b = un[I[i + 1]], d = un[I[i + 2]]; if (a !== b && b !== d && a !== d) ix.push(a, b, d); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); o.setIndex(ix); return o;
}
// material de jucărie bună: culoarea vine din plasă, marginea prinde lumină, iar „bob” dă țesătură
export function lut(o = {}, rim = [.3, .32, .4], bob = 0, sc = 60) {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .55, ...o });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOb;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOb=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vOb; float hh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float nz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${bob ? `{ vec3 p=vOb*${sc.toFixed(1)}; normal=normalize(normal+(vec3(nz(p),nz(p+19.3),nz(p+41.7))-.5)*${bob.toFixed(2)}); }` : ''}`)
      .replace('#include <opaque_fragment>', `{ float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2); outgoingLight+=vec3(${rim.map(v => v.toFixed(3))})*fr*(.35+.65*max(normal.y,0.)); }\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'lut' + rim + bob + sc; return m;
}
// fișierul cu plase gata făcute: poziții pe 16 biți, normale și culori pe 8, totul arhivat gzip
export async function impacheteaza(L) {
  const cap = [], buc = []; let o = 0; const pune = a => { while (o % 4) { buc.push(new Uint8Array(1)); o++; } buc.push(new Uint8Array(a.buffer)); const v = o; o += a.byteLength; return v; };
  for (const g of L) { const p = g.attributes.position.array, n = g.attributes.normal.array, c = g.attributes.color.array, i = g.index.array, d = new Uint32Array(i.length); let u = 0; i.forEach((v, k) => { const e = v - u; d[k] = e < 0 ? -e * 2 - 1 : e * 2; u = v; }); const m = d.reduce((a, b) => Math.max(a, b), 0); cap.push([p.length / 3, i.length, pune(Int16Array.from(p, v => Math.round(v * 20000))), pune(Int8Array.from(n, v => Math.round(v * 127))), pune(Uint8Array.from(c, v => Math.round(Math.sqrt(Math.min(1, Math.max(0, v))) * 255))), pune(m < 65536 ? Uint16Array.from(d) : d), m < 65536 ? 2 : 4]); }
  const h = new TextEncoder().encode(JSON.stringify(cap).padEnd(4000)); return new Response(new Blob([h, ...buc]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
}
export async function despacheteaza(url) {
  const r = await fetch(url); if (!r.ok) throw 0; const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), cap = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 0, 4000)));
  return cap.map(([n, m, a, e, c, i, t]) => { const g = new THREE.BufferGeometry(), at = (T, o, l, f) => new THREE.BufferAttribute(Float32Array.from(new T(b, 4000 + o, l), f), 3), d = new (t === 2 ? Uint16Array : Uint32Array)(b, 4000 + i, m), x = new Uint32Array(m); let u = 0; for (let k = 0; k < m; k++) { u += d[k] & 1 ? -(d[k] + 1) / 2 : d[k] / 2; x[k] = u; } g.setAttribute('position', at(Int16Array, a, n * 3, v => v / 20000)); g.setAttribute('normal', at(Int8Array, e, n * 3, v => v / 127)); g.setAttribute('color', at(Uint8Array, c, n * 3, v => (v / 255) ** 2)); g.setIndex(new THREE.BufferAttribute(x, 1)); return g; });
}
