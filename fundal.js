// Fundalul din cutie: mătase neagră cu pete adânci de culoare (pe acasă roșu închis, cu o urmă de albastru).
// Cuvintele sunt din aceeași pânză: tA/tB (textul desenat) ridică pânza în relief, iar valurile trec peste litere.
// Fiecare proiect are modelul lui (mod):
// 0 mătase · 1 cafea învârtită · 2 oțel pliat · 3 glazură cu bule · 4 perdele de auroră
import * as THREE from 'three';
const VS = `varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export function fundal(U, NOBJ, DEP, USOR) {
  Object.assign(U, { uMA: { value: 0 }, uMB: { value: 0 }, tA: { value: null }, tB: { value: null }, rA: { value: null }, rB: { value: null }, tF: { value: null }, uMo: { value: new THREE.Vector3() }, uMv: { value: new THREE.Vector2() }, uRip: { value: new THREE.Vector4(0, 0, -99, 0) }, uPx: { value: new THREE.Vector2(1, 1) }, tM: { value: null }, uRez: { value: new THREE.Vector2(1, 1) }, uUm: { value: new THREE.Vector2() }, tP: { value: null }, uPr: { value: new THREE.Vector4(0, 0, 1, 1) }, uPk: { value: 0 } });
  // unde cade textul pe pânză: tras puțin de mouse și legănat de valuri
  const TXT = `uniform sampler2D tA,tB; uniform vec2 uMv; uniform vec3 uMo; uniform float uMix;
  vec2 pl(vec2 p){ vec2 d=p-uMo.xy; float k=exp(-dot(d,d)/5.)*uMo.z; p-=d*k*.10+uMv*k*.22; p+=.022*vec2(sin(p.y*1.5+uTime*.8),sin(p.x*1.1-uTime*.7)); return p; }
  vec2 tuv(vec2 p){ return pl(p)/uSize+.5; }
  float trec(vec2 p){ float d=length(p)/max(uSize.x,uSize.y); return smoothstep(0.,.45,uMix*1.6-d*1.6); }
  float txt(vec2 u,float m){ return mix(texture2D(tA,u).r,texture2D(tB,u).r,m); }`;
  const field = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: `
  precision highp float; varying vec2 vU; uniform vec2 uSize; uniform vec4 uRip,uObj[${NOBJ}],uPr; uniform float uPk; uniform float uTime,uMA,uMB; uniform sampler2D rA,rB; ${TXT}
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return ns(p)*.55+ns(p*2.03+7.1)*.28+ns(p*4.1+3.7)*.17; }
  float silk(vec2 p,float t){ vec2 q=p*.42; for(int i=1;i<5;i++){ float f=float(i); q+=vec2(.75/f*sin(f*1.25*q.y+t*.3+f*1.7),.6/f*cos(f*1.15*q.x-t*.24+f*2.1)); } return .5+.5*sin(q.x*2.1+q.y*1.5); }
  float cafea(vec2 p,float t){ p.y-=.7; float r=length(p),n=ns(p*.42+t*.05)*.8+ns(p*.95-t*.04)*.2; float s=atan(p.y,p.x)*3.+r*2.3-t*.4+n*3.2; return mix(.5,.5+.5*sin(s),smoothstep(0.,1.1,r)*.95); }
  float otel(vec2 p,float t){ float d=p.x*.86+p.y*.5+.5*sin(p.y*.35+t*.16)+.25*sin(p.x*.5-t*.12); float x=fract(d*.36+t*.012); float h=mix(smoothstep(0.,.86,x),1.-smoothstep(.86,1.,x),step(.86,x)); return h+(ns(vec2(d*17.,(p.y-p.x*.6)*.5))-.5)*.035; }
  float bule(vec2 p,float t){ p=p*.78+.35*vec2(sin(p.y*.6+t*.2),cos(p.x*.5+t*.17)); vec2 i=floor(p),f=fract(p); float a=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),o=vec2(h21(i+g),h21(i+g+9.7)); o=.5+.36*sin(t*.35+6.283*o); float d=length(g+o-f); a+=exp(-d*d*9.); } return 1.-exp(-a*1.5); }
  float aurora(vec2 p,float t){ float x=p.x*.62+fb(vec2(p.x*.32+t*.04,p.y*.1))*3.4+.22*sin(p.y*.7+t*.35); float c=.5+.5*sin(x*3.1+fb(vec2(x*.8,t*.1))*3.); return c*c*(.55+.45*smoothstep(-4.,2.5,p.y+1.6*sin(x*1.3))); }
  float md(float m,vec2 p,float t){ float h; if(m<.5)h=silk(p*.8,t*.6); else if(m<1.5)h=cafea(p,t); else if(m<2.5)h=otel(p,t); else if(m<3.5)h=bule(p,t); else h=aurora(p,t); return h; }
  void main(){ vec2 p=(vU-.5)*uSize,p0=p;
    vec2 dm=p-uMo.xy; float km=exp(-dot(dm,dm)/7.)*uMo.z; p-=dm*km*.42+uMv*km*.9; // pânza se strânge sub mouse și e trasă după el
    float m=trec(p0);
    float h=uMA==uMB||m>=1.?md(uMB,p,uTime):mix(md(uMA,p,uTime),md(uMB,p,uTime),m);
    vec2 tu=tuv(p0),b=mix(texture2D(rA,tu).rg,texture2D(rB,tu).rg,m); // relieful literelor, netezit dinainte (umflatura): x = formă, y = umbra din jur
    vec2 rd=p0-uRip.xy; float rt=uTime-uRip.z, rr=length(rd)-rt*5.; h+=uRip.w*.5*sin(rr*4.)*exp(-rr*rr*1.6)*exp(-rt*1.5);
    h=h*mix(1.,.8,b.x)+b.x*.34;
    for(int i=0;i<${NOBJ};i++){ vec4 o=uObj[i]; vec2 q=p0-o.xy; h-=o.w*.16*exp(-dot(q,q)/(o.z*o.z*.7)); } // pânza se lasă sub obiecte
    vec2 pq=abs(pl(p0)-uPr.xy)-uPr.zw; h+=uPk*.14*(1.-smoothstep(-.12,.06,max(pq.x,pq.y)));
    gl_FragColor=vec4(h+sin(m*3.1416)*.3,fb(p*.22+vec2(uTime*.03,-uTime*.02)),fb(p*.55+vec2(-uTime*.09,uTime*.03)),b.y); }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), field), sc = new THREE.Scene(), ca = new THREE.Camera(); quad.frustumCulled = false; sc.add(quad);
  let rt; const UMB = USOR ? 6 : 14; // câte probe are umbra
  const PETE = `vec2 as=vec2(uSize.x/uSize.y,1.), w=(u-.5)*as; float un=(f.g-.5)*.55;
    float pa=exp(-pow(length((w-vec2(-.42*as.x+.10*sin(uTime*.09),.16+.08*cos(uTime*.07)))*vec2(.85,1.15))+un,2.)*5.5), pb=exp(-pow(length((w-vec2(.36*as.x+.09*cos(uTime*.08),-.12+.09*sin(uTime*.06)))*vec2(.8,1.1))-un,2.)*4.6);
    vec3 pata=c1*pa+c3*pb;`;
  const surf = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `
  uniform sampler2D tF,tM,tP; uniform vec2 uSize,uPx,uRez,uUm; uniform vec3 c1,c2,c3; uniform float uTime,uFlash,uPk; uniform vec4 uPr; varying vec3 vP; ${TXT}
  void main(){ vec2 u=vP.xy/uSize+.5,e=uPx*1.5; vec4 f=texture2D(tF,u); float h=f.r;
    vec2 g=vec2(texture2D(tF,u+vec2(e.x,0.)).r-texture2D(tF,u-vec2(e.x,0.)).r,texture2D(tF,u+vec2(0.,e.y)).r-texture2D(tF,u-vec2(0.,e.y)).r)/(2.*e*uSize);
    vec3 N=normalize(vec3(-g*.85,1.)),V=normalize(vec3(-vP.xy*.045,1.));
    float df=max(dot(N,normalize(vec3(-.5,.75,.6))),0.); vec3 H=normalize(normalize(vec3(-.45,.8,.7))+V),H2=normalize(normalize(vec3(.8,-.35,.55))+V);
    // petele de culoare plutesc încet; se văd mai tare pe fața întoarsă spre lumină și se sting în falduri
    ${PETE}
    vec2 ml=uMo.xy-vP.xy; float ap=exp(-dot(ml,ml)/16.)*uMo.z, fm=pow(max(dot(N,normalize(normalize(vec3(ml*.55,1.1))+V)),0.),34.); // lumina ținută de mouse
    float fald=.18+.82*smoothstep(.2,.95,df), cr=pow(max(dot(N,H),0.),26.), fir=pow(max(dot(N,H),0.),150.), contra=pow(max(dot(N,H2),0.),30.), adanc=smoothstep(.05,.75,h);
    vec3 ag=mix(vec3(.8,.83,.9),pata*2.2+.08,clamp(pa+pb,0.,1.)*.6);
    vec3 o=vec3(.0035,.0036,.0045)+pata*fald*mix(.03,.13,adanc)+ag*(cr*.03+fir*.12)*(.35+.65*smoothstep(.25,.7,f.b))+mix(c3*pa,c1*pb,.5)*contra*.13+(ag*.075+pata*.3+c3*.05)*fm*ap;
    // literele: aceeași pânză, dar albă; în jurul lor pânza se strânge și se întunecă, ca un contur
    float mt=txt(tuv(vP.xy),trec(vP.xy)); mt=smoothstep(.4,.6,mt);
    float umb=clamp(dot(N,normalize(vec3(-.42,.62,.66))),0.,1.); float fl=smoothstep(.25,.98,umb); vec3 pz=vec3(.93,.915,.885)*mix(.17,.95,fl*fl)+pata*.16*(1.-fl)+vec3(1.)*(fir*.18+fm*ap*.14);
    o*=1.-.9*smoothstep(.03,.42,f.a)*(1.-mt); o=mix(o,pz,mt);
    // poza obiectului atins, imprimată pe pânză
    if(uPk>.003){ vec2 pp=pl(vP.xy)-uPr.xy,q=abs(pp)-uPr.zw+.16; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.16,a=(1.-smoothstep(-.012,.012,d))*uPk; vec3 im=texture2D(tP,pp/(2.*uPr.zw)+.5).rgb; im=im*(.45+.6*umb)+vec3(1.)*fir*.10; o*=1.-.6*uPk*(1.-smoothstep(0.,.5,d)); o=mix(o,im,a*(1.-mt)); o+=vec3(.5,.5,.55)*smoothstep(.02,.0,abs(d))*uPk*.22; }
    // umbrele adevărate ale obiectelor: silueta lor, mutată și înmuiată
    vec2 su=gl_FragCoord.xy/uRez-uUm; float sh=0.; for(int i=0;i<${UMB};i++){ float n=float(i),a=n*2.4,rr=sqrt((n+.5)/${UMB}.); sh+=1.-texture2D(tM,su+vec2(cos(a),sin(a))*rr*abs(uUm)*vec2(.42,.3)).r; } sh/=${UMB}.;
    o*=1.-sh*.72; o+=uFlash*c1*.06; vec2 k=abs(u-.5)*2.; o*=1.-.55*pow(max(k.x,k.y),9.);
    o+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)*.0028;
    gl_FragColor=vec4(max(o,0.),1.);
#include <colorspace_fragment>
  }` });
  // pereții cutiei: pânza se continuă pe ei și se stinge spre ramă
  const perete = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, vertexShader: `varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `
  uniform sampler2D tF; uniform vec2 uSize; uniform vec3 c1,c2,c3,uMo; uniform float uTime,uFlash; varying vec3 vP,vN;
  void main(){ float ad=clamp(-vP.z/${DEP.toFixed(1)},0.,1.); vec2 tg=vec2(-vN.y,vN.x),u=clamp(vP.xy/uSize+.5,.004,.996); u+=tg*(1.-ad)*.02*sin(uTime*.4+vP.z*1.7); vec4 f=texture2D(tF,u); float s=(texture2D(tF,u+tg*.004).r-texture2D(tF,u-tg*.004).r)*9.;
    ${PETE}
    float cr=pow(clamp(.5+s*.5,0.,1.),5.), sus=.5-.5*vN.y; vec2 ml=uMo.xy-vP.xy; float ap=exp(-dot(ml,ml)/14.)*uMo.z;
    vec3 o=vec3(.004,.004,.005)+pata*(.02+.10*f.r)*(.35+.65*ad)+vec3(.8,.83,.9)*cr*.035*(.4+sus)+(pata*.35+c3*.03)*ap;
    o*=mix(.55,1.,smoothstep(0.,.5,ad))*(1.-.6*smoothstep(.86,1.,ad)); o+=uFlash*c1*.05;
    gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
  }` });
  // umflătura literelor: textul micșorat și înmuiat pe două raze, direct pe placa video (pe procesor îngheța pagina la fiecare cuvânt)
  const RW = USOR ? 320 : 640, uB = { t: { value: null }, d: { value: new THREE.Vector2() }, s: { value: new THREE.Vector2() }, fin: { value: 0 } }, moale = new THREE.ShaderMaterial({ uniforms: uB, depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: `precision highp float; varying vec2 vU; uniform sampler2D t; uniform vec2 d,s; uniform float fin;
  void main(){ float a=0.,b=0.,w=0.; for(int i=-9;i<=9;i++){ float x=float(i)*.3,g=exp(-.5*x*x); w+=g; a+=g*texture2D(t,vU+d*x*s.x).r; vec4 q=texture2D(t,vU+d*x*s.y); b+=g*(fin>.5?q.g:q.r); } a/=w; b/=w; gl_FragColor=vec4(fin>.5?a*.45+b*.55:a,b,0.,1.); }` });
  const tinta = (w, h) => { const r = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false }); r.texture.minFilter = r.texture.magFilter = THREE.LinearFilter; return r; };
  const relief = h => { const H = Math.round(RW * h), a = tinta(RW, H), b = tinta(RW, H); return { texture: b.texture, dispose() { a.dispose(); b.dispose(); }, fa(R, tex, w) { const u = RW / w; uB.s.value.set(Math.max(1.4, .038 * u), Math.max(2.4, .08 * u)); quad.material = moale; uB.t.value = tex; uB.d.value.set(1 / RW, 0); uB.fin.value = 0; R.setRenderTarget(a); R.render(sc, ca); uB.t.value = a.texture; uB.d.value.set(0, 1 / H); uB.fin.value = 1; R.setRenderTarget(b); R.render(sc, ca); R.setRenderTarget(null); quad.material = field; } }; };
  return {
    relief,
    surf, perete,
    size(w, h, mobile) { rt?.dispose(); const W = USOR ? (mobile ? 352 : 640) : 1280, H = Math.round(W * h / w); rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: false }); rt.texture.minFilter = rt.texture.magFilter = THREE.LinearFilter; U.tF.value = null; U.uPx.value.set(1 / W, 1 / H); },
    draw(R) { U.tF.value = null; R.setRenderTarget(rt); R.render(sc, ca); R.setRenderTarget(null); U.tF.value = rt.texture; },
  };
}
