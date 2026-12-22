// Mâna personajului, mărită: ține telefonul, iar degetul mare derulează. E făcută aici, din forme topite una în alta (fără model descărcat).
import * as THREE from 'three';
import { USOR } from './usor.js';
import { phone, fleece, mat } from './obiecte.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), lerp = THREE.MathUtils.lerp, sst = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
// degetul mare: baza, încheietura, vârful
const A = V(.64, -.86, -.06), J = V(.69, -.4, .14), T = V(.35, .0, .25), L1 = A.distanceTo(J), L2 = J.distanceTo(T), d1 = J.clone().sub(A).normalize(), d2 = T.clone().sub(J).normalize();
// curbă netedă tăiată în bucăți mici, ca degetul să nu aibă umflături la îndoituri
function tub(p, n) { const c = new THREE.CatmullRomCurve3(p.map(q => V(...q)), false, 'centripetal'), o = []; for (let i = 0; i <= n; i++) { const t = i / n, v = c.getPoint(t), k = t * (p.length - 1), a = Math.min(p.length - 2, k | 0); o.push([v.x, v.y, v.z, lerp(p[a][3], p[a + 1][3], k - a)]); } return o; }
// degetele din stânga: din palmă, pe sub telefon, peste muchie
const DEG = [[.13, .116], [-.125, .124], [-.385, .12], [-.63, .106]].map(([y, r]) => tub([[.12, y - .1, -.27, r * 1.05], [-.42, y - .03, -.27, r], [-.67, y + .01, -.12, r], [-.625, y + .02, .13, r], [-.505, y + .02, .17, r * .93]], 20));

function cap(x, y, z, a, b) { // con cu capete rotunde
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2]; let h = (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz); h = h < 0 ? 0 : h > 1 ? 1 : h;
  const dx = px - bx * h, dy = py - by * h, dz = pz - bz * h; return Math.sqrt(dx * dx + dy * dy + dz * dz) - a[3] - (b[3] - a[3]) * h;
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const MARE = tub([[A.x - .03, A.y - .12, A.z - .06, .23], [A.x, A.y, A.z, .225], [J.x, J.y, J.z, .17], [T.x, T.y, T.z, .146]], 30), PERNA = [[.6, -.8, -.16, .22], [.4, -1.17, -.2, .25]], MUCHIE = [[-.3, -.7, -.26, .19], [-.09, -1.14, -.21, .23]], BRAT = [[.17, -1.25, -.3, .262], [.3, -2.3, -.3, .262]];
const sir = (x, y, z, p) => { let d = 9; for (let i = 1; i < p.length; i++) d = Math.min(d, cap(x, y, z, p[i - 1], p[i])); return d; };
const dMare = (x, y, z) => sir(x, y, z, MARE);
function dRest(x, y, z) {
  // palma: o pernă lată în spatele telefonului, cu cele două perne de la baza ei care se văd sub telefon
  const qx = Math.abs(x - .09) - .22, qy = Math.abs(y + .62) - .34, d2 = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - .38, wx = d2 + .17, wz = Math.abs(z + .31) - .03;
  let p = Math.hypot(Math.max(wx, 0), Math.max(wz, 0)) + Math.min(Math.max(wx, wz), 0) - .17;
  p = smin(p, cap(x * .8 + .04, y, z, BRAT[0], BRAT[1]), .3); p = smin(p, smin(cap(x, y, z, PERNA[0], PERNA[1]), cap(x, y, z, MUCHIE[0], MUCHIE[1]), .02), .07);
  let f = 9; if (x < .35) for (const d of DEG) f = smin(f, sir(x, y, z, d), .035);
  return smin(p, f, .1);
}
const dMana = (x, y, z) => smin(dRest(x, y, z), dMare(x, y, z), .26);
const dTel = (x, y, z) => { const a = Math.abs(x) - .48, b = Math.abs(y) - 1, c = Math.abs(z) - .068; return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0); };

function forma() { // „surface nets": o plasă netedă pe suprafața formei
  const s = USOR ? .034 : .021, O = [-.92, -2.02, -.68], n = [92, 120, 58].map(v => Math.ceil(v * .021 / s)), N = (n[0] + 1) * (n[1] + 1) * (n[2] + 1), F = new Float32Array(N), I = new Int32Array(N).fill(-1), sx = 1, sy = n[0] + 1, sz = sy * (n[1] + 1);
  // pe cuburi de 4: unde suprafața e departe, nu mai calculez punct cu punct
  for (let K = 0; K <= n[2]; K += 4) for (let Y = 0; Y <= n[1]; Y += 4) for (let X = 0; X <= n[0]; X += 4) { const c = dMana(O[0] + (X + 1.5) * s, O[1] + (Y + 1.5) * s, O[2] + (K + 1.5) * s), gol = Math.abs(c) > s * 4.5;
    for (let k = K; k < K + 4 && k <= n[2]; k++) for (let j = Y; j < Y + 4 && j <= n[1]; j++) for (let l = X; l < X + 4 && l <= n[0]; l++) F[l + j * sy + k * sz] = gol ? c : dMana(O[0] + l * s, O[1] + j * s, O[2] + k * s); }
  const P = [], C = [], W = [], S = [], Nn = [], ix = [], col = [0, sx, sy, sx + sy, sz, sz + sx, sz + sy, sz + sx + sy], M = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], e = .004;
  const grad = (x, y, z) => { const a = dMana(x + e, y, z) - dMana(x - e, y, z), b = dMana(x, y + e, z) - dMana(x, y - e, z), c = dMana(x, y, z + e) - dMana(x, y, z - e), l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
  const piele = new THREE.Color('#ffffff'), umbra = new THREE.Color('#8c4a40'), c = new THREE.Color();
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let l = 0; l < n[0]; l++) {
    const i = l + j * sy + k * sz; let m = 0; for (let q = 0; q < 8; q++) if (F[i + col[q]] < 0) m |= 1 << q; if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, w = 0; for (const [a, b] of M) { const fa = F[i + col[a]], fb = F[i + col[b]]; if (fa < 0 === fb < 0) continue; const t = fa / (fa - fb), g = q => [q & 1, q >> 1 & 1, q >> 2]; const ga = g(a), gb = g(b); x += lerp(ga[0], gb[0], t); y += lerp(ga[1], gb[1], t); z += lerp(ga[2], gb[2], t); w++; }
    x = O[0] + (l + x / w) * s; y = O[1] + (j + y / w) * s; z = O[2] + (k + z / w) * s; let g = grad(x, y, z), d = dMana(x, y, z); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; g = grad(x, y, z);
    I[i] = P.length / 3; P.push(x, y, z); Nn.push(...g);
    // umbra din îmbinări: cât de aproape e altceva (alt deget sau telefonul) în fața pielii
    let o = 0, am = .5; for (const r of [.03, .07, .13, .21]) { o += am * Math.max(0, r - Math.min(dMana(x + g[0] * r, y + g[1] * r, z + g[2] * r), dTel(x + g[0] * r, y + g[1] * r, z + g[2] * r))) / r; am *= .72; }
    c.copy(piele).lerp(umbra, Math.min(.88, o * .64)); C.push(c.r, c.g, c.b);
    // cât urmează degetul mare
    const u = sst(-.1, .12, dRest(x, y, z) - dMare(x, y, z)), t1 = ((x - A.x) * (J.x - A.x) + (y - A.y) * (J.y - A.y) + (z - A.z) * (J.z - A.z)) / (L1 * L1), t2 = ((x - J.x) * (T.x - J.x) + (y - J.y) * (T.y - J.y) + (z - J.z) * (T.z - J.z)) / (L2 * L2), w2 = u * sst(-.22, .32, t2) * sst(.5, .9, t1), w1 = u * sst(-.25, .55, t1) * (1 - w2); S.push(0, 1, 2, 0); W.push(1 - w1 - w2, w1, w2, 0);
  }
  for (let k = 1; k < n[2]; k++) for (let j = 1; j < n[1]; j++) for (let l = 1; l < n[0]; l++) { const i = l + j * sy + k * sz, a = F[i] < 0; for (const [d, u, v] of [[sx, sy, sz], [sy, sz, sx], [sz, sx, sy]]) { if (a === F[i + d] < 0) continue; const q = [I[i], I[i - u], I[i - u - v], I[i - v]]; if (q.includes(-1)) continue; a ? ix.push(q[0], q[1], q[2], q[0], q[2], q[3]) : ix.push(q[0], q[2], q[1], q[0], q[3], q[2]); } }
  // netezesc lumina pe suprafață (media cu vecinii), altfel se văd dungi
  let N2 = Float32Array.from(Nn); for (let q = 0; q < 7; q++) { const M2 = N2.slice(); for (let i = 0; i < ix.length; i += 3) for (let e = 0; e < 3; e++) { const a = ix[i + e] * 3, b = ix[i + (e + 1) % 3] * 3; for (let w = 0; w < 3; w++) { M2[a + w] += N2[b + w] * .5; M2[b + w] += N2[a + w] * .5; } } for (let i = 0; i < M2.length; i += 3) { const l = Math.hypot(M2[i], M2[i + 1], M2[i + 2]) || 1; M2[i] /= l; M2[i + 1] /= l; M2[i + 2] /= l; } N2 = M2; }
  const G = new THREE.BufferGeometry(), at = (k, a, z) => G.setAttribute(k, new THREE.Float32BufferAttribute(a, z)); at('position', P, 3); at('normal', N2, 3); at('color', C, 3); at('skinWeight', W, 4); G.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); G.setIndex(ix); return G;
}

export function mana() {
  const g = new THREE.Group(), tel = phone('img/bonix-acasa.webp'), ecran = { a: { value: null }, b: { value: null }, off: { value: 0 }, deg: { value: V(.7, .5, 0) } };
  tel.children[2].material = new THREE.ShaderMaterial({ uniforms: ecran, vertexShader: 'varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D a,b; uniform float off; uniform vec3 deg; varying vec2 vU;
  void main(){ float y=vU.y-off; vec3 c=y>=0.?texture2D(a,vec2(vU.x,y)).rgb*(1.-off*.45):texture2D(b,vec2(vU.x,y+1.)).rgb; float l=abs(y); c+=smoothstep(.006,0.,l)*step(.004,off)*step(off,.996)*vec3(.35,.3,.6);
    vec2 z=(vU-deg.xy)*vec2(.84,1.86); float d=length(z); c+=vec3(.62,.5,1.)*deg.z*(smoothstep(.3,.1,d)*.22+smoothstep(.02,0.,abs(d-.25))*.3); c*=1.-(.35+.4*deg.z)*exp(-d*d*(16.+30.*deg.z)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
  }` });
  tel.children[0].castShadow = tel.children[0].receiveShadow = true; g.add(tel);
  const um = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.92), new THREE.ShadowMaterial({ color: '#05020c', opacity: .6 })); um.position.z = .073; um.receiveShadow = true; g.add(um); // umbra adevărată pe ecran
  const h = new THREE.Group(), out = { g, ecran, gata: false, glis: 0, dir: 1 }; g.add(h);
  setTimeout(() => {
    const radac = new THREE.Bone(), b1 = new THREE.Bone(), b2 = new THREE.Bone(); b1.position.copy(A); b2.position.copy(J); radac.add(b1, b2); radac.updateMatrixWorld(true);
    const m = new THREE.SkinnedMesh(forma(), mat('#f0b896', { roughness: .55, clearcoat: .15, vertexColors: true, envMapIntensity: .8 })); m.add(radac); m.bind(new THREE.Skeleton([radac, b1, b2]), new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; h.add(m);
    // unghii discrete, în tonul pielii
    const un = mat('#f7c9ae', { roughness: .3, clearcoat: .7 }), unghie = (p, dir, r, sus) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), un), y = dir.clone().normalize(), z = sus.clone().addScaledVector(y, -sus.dot(y)).normalize(); o.scale.set(r * .62, r * .7, r * .2); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z)); o.position.copy(p).addScaledVector(y, r * .3).addScaledVector(z, r * .9); o.receiveShadow = true; return o; };
    const um2 = unghie(T, d2, .146, V(-.1, .1, 1)); um2.position.sub(J); b2.add(um2);
    DEG.forEach(d => { const [a, b] = d.slice(-2); h.add(unghie(V(b[0], b[1], b[2]), V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), b[3], V(-.15, .1, 1))); });
    // mâneca de la geacă și brățara
    const br = new THREE.Group(), st = fleece(), ax = V(.15, -1, 0).normalize(); br.position.set(.245, -1.68, -.3); br.scale.set(1.26, 1, 1.06); br.quaternion.setFromUnitVectors(V(0, -1, 0), ax); h.add(br);
    const pr = [V(.2, .02), V(.29, .0)]; for (let i = 0; i <= 80; i++) { const y = i / 80 * 6; pr.push(new THREE.Vector2(.345 + y * .05 + .03 * Math.exp(-y * .35) * Math.sin(y * 6.5 + Math.sin(y * 3)), -y)); }
    const tub = new THREE.Mesh(new THREE.LatheGeometry(pr.map(p => new THREE.Vector2(p.x, p.y)), 56), st); tub.position.y = -.1; br.add(tub);
    const man = new THREE.Mesh(new THREE.TorusGeometry(.305, .07, 18, 56), st); man.rotation.x = Math.PI / 2; man.position.y = -.1; br.add(man);
    const arg = new THREE.Mesh(new THREE.TorusGeometry(.285, .024, 12, 56), mat('#e8e6ee', { metalness: 1, roughness: .2 })); arg.rotation.set(Math.PI / 2 + .1, .06, 0); arg.position.y = .07; br.add(arg);
    br.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    const tin = V(), acum = T.clone(), pol = V(), u = V(), j = V(), v = V(); let ap = 0;
    out.aseaza = (dt, t, calm) => {
      // atinge jos, trage în sus, se ridică și se întoarce (sau invers, când mergi înapoi)
      const act = out.glis > 0; if (act) out.glis = Math.max(0, out.glis - dt / .75);
      const k = 1 - out.glis, jos = V(.25, -.2, .215), sus = V(.38, .14, .215), [p, q] = out.dir > 0 ? [jos, sus] : [sus, jos]; let apas = 0;
      if (act && k < .62) { const m = sst(.08, .55, k); tin.lerpVectors(p, q, m); apas = sst(0, .1, k) * (1 - sst(.5, .62, k)); } else tin.set(.33, -.03, .27);
      tin.z += (1 - apas) * .07 + (calm || act ? 0 : Math.sin(t * 1.3) * .012); if (!act && !calm) tin.y += Math.sin(t * .9) * .018;
      acum.lerp(tin, calm ? 1 : 1 - Math.exp(-dt * (act ? 26 : 9))); ap += (apas - ap) * Math.min(1, dt * 18);
      // două oase: aflu unde se îndoaie degetul ca vârful să ajungă la țintă
      u.copy(acum).sub(A); const D = Math.min(u.length(), (L1 + L2) * .995); u.normalize(); const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a)); pol.set(.75, .1, .35).addScaledVector(u, -pol.dot(u)).normalize(); j.copy(A).addScaledVector(u, a).addScaledVector(pol, hh);
      b1.quaternion.setFromUnitVectors(d1, v.copy(j).sub(A).normalize()); b2.position.copy(j); b2.quaternion.setFromUnitVectors(d2, v.copy(A).addScaledVector(u, D).sub(j).normalize());
      ecran.deg.value.set(acum.x / .84 + .5 - .02, acum.y / 1.86 + .5 + .01, ap);
    };
    out.gata = true;
  }, 60);
  return out;
}
