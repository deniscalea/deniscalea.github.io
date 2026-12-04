/* Denis-Alexandru Călin · v12: i18n, litere care glisează, numele potrivit pe lățime, contur luminos după mouse,
   teanc de carduri la scroll, shader „metal lichid” pe toată pagina. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ================= i18n: româna stă în HTML, engleza aici ================= */
  var EN = {
    'skip': 'Skip to content',
    'nav.aria': 'Navigation', 'mark.aria': 'Denis Călin, back to top', 'lang.aria': 'Site language',
    'nav.work': 'Work', 'nav.studies': 'Education', 'nav.contact': 'Contact',
    'hero.pill': 'Available for an internship · 2026',
    'hero.lede': '2nd year Computer Engineering student at UTCN. I build mobile apps and hardware, from logic gates up to the phone screen.',
    'cta.work': 'See the work', 'cta.cv': 'Download CV',
    'link.newtab': ' (opens in a new tab)', 'link.code': 'Code on GitHub',
    'work.h': 'Work',
    'b.label': 'Android app · in progress, v1.3',
    'b.lede': 'An expense app for the phone, which I build in Flutter. Take a photo of a receipt and the app reads it with no internet, item by item, and sorts everything into categories. Then you see how much went on food, parking or deliveries and how much is left until the monthly limit.',
    'b.p1': 'Reads real receipts from Lidl, Kaufland and Carrefour, with OCR right on the phone',
    'b.p2': 'The data stays only on the phone (SQLite), no account',
    'b.p3': '4 languages and 27 automated tests',
    'b.alt1': 'Home screen: how much is left to spend this month, with the limit ring',
    'b.alt2': 'Scan receipt screen: a Lidl receipt read line by line',
    'b.alt3': 'Expenses screen: the month total and the latest payments',
    'b.cap': 'Screenshots from the app, with demo data',
    'b.code': 'The code goes on GitHub once I clean the project up.',
    'f.label': 'Hardware · university project, 2026', 'f.title': 'FPGA reaction game',
    'f.lede': 'A reaction time game for 4 players, made only of hardware: VHDL on a Nexys A7 board, with no processor and no software. After a random pause of 1–5 seconds an LED lights up, and the board measures in milliseconds how long you take to press. Press too early and it is a fault; after 5 rounds the display shows the fastest player.',
    'f.p1': 'An 11-state machine drives a datapath: 14 VHDL files',
    'f.p2': 'The random pause comes from a 16-bit LFSR, the time from the 100 MHz clock',
    'f.alt1': 'The Nexys A7 board running the game: the display shows player 1, round 3, 247 milliseconds',
    'f.cap': 'The Nexys A7 board the game runs on, drawn after the real one',
    'f.t5': '7-segment display',
    'w.label': 'Web · demo sites, 2026', 'w.title': 'Websites for local businesses',
    'w.lede': 'Three websites for a café, a barbershop and a pastry shop. Each one has an entrance you scroll through, and works just as well on a phone as on a computer. The businesses are made up, and you can open the sites right now.',
    'w.s1': 'café · you dive into the cup, the menu is a receipt',
    'w.s2': 'barbershop · a 3D pair of scissors that opens as you scroll',
    'w.s3': 'pastry shop · walk through the little house’s door and pick a cake',
    'w.note': 'The footage and product photos are AI-generated.',
    'w.all': 'See all three', 'w.cap': 'The first screen of each site',
    's.h': 'Education', 's.now': 'present',
    's.uni': 'Computer Science and Information Technology, 2nd year · Faculty of Automation and Computer Science',
    's.use': 'I use', 's.lang': 'Languages',
    't5.j': 'Java (learning)', 't5.s': 'SQL (learning)', 't5.l': 'Romanian native, English B2',
    'c.pill': 'I reply by email', 'c.title': 'Let’s build something.', 'c.lead': 'Have an internship or a project I could help with? Write to me.',
    'c.copy': 'Copy', 'c.copied': 'Copied', 'c.write': 'Send an email',
    'foot.made': 'HTML, CSS and WebGL, no framework.', 'foot.top': 'Back to top'
  };
  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'ro';
  var RO = { 'c.copied': 'Copiat' };
  $$('[data-i18n]').forEach(function (el) { RO[el.getAttribute('data-i18n')] = el.textContent; });
  $$('[data-i18n-aria]').forEach(function (el) { RO['aria:' + el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });
  $$('[data-i18n-alt]').forEach(function (el) { RO['alt:' + el.getAttribute('data-i18n-alt')] = el.getAttribute('alt'); });
  function t(k) { return lang === 'en' && EN[k] != null ? EN[k] : RO[k]; }

  function roll(el) {
    var text = el.getAttribute('data-rt') || el.textContent;
    el.setAttribute('data-rt', text);
    el.textContent = '';
    var vis = document.createElement('span'); vis.className = 'vh'; vis.textContent = text;
    var wrap = document.createElement('span'); wrap.setAttribute('aria-hidden', 'true');
    var i = 0;
    text.split(/(\s+)/).forEach(function (word) {
      if (/^\s+$/.test(word)) { wrap.appendChild(document.createTextNode(' ')); return; }
      if (!word) return;
      var w = document.createElement('span'); w.className = 'rw';
      Array.prototype.forEach.call(word, function (ch) {
        var c = document.createElement('span'); c.className = 'rc'; c.style.setProperty('--i', i++);
        var a = document.createElement('span'); a.textContent = ch;
        var b = document.createElement('span'); b.textContent = ch;
        c.appendChild(a); c.appendChild(b); w.appendChild(c);
      });
      wrap.appendChild(w);
    });
    el.appendChild(vis); el.appendChild(wrap);
  }

  function applyLang(next) {
    lang = next;
    root.setAttribute('lang', lang);
    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v == null) return;
      if (el.classList.contains('roll')) { el.setAttribute('data-rt', v); roll(el); }
      else el.textContent = v;
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      var v = lang === 'en' && EN[k] != null ? EN[k] : RO['aria:' + k];
      if (v) el.setAttribute('aria-label', v);
    });
    $$('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      var v = lang === 'en' && EN[k] != null ? EN[k] : RO['alt:' + k];
      if (v) el.setAttribute('alt', v);
    });
    $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    $$('[data-cv]').forEach(function (a) { a.setAttribute('href', 'assets/CV_Denis_Calin_' + (lang === 'en' ? 'EN' : 'RO') + '.pdf'); });
  }
  $$('.roll').forEach(function (el) { if (!el.hasAttribute('data-i18n')) roll(el); });
  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { var l = b.getAttribute('data-lang'); if (l !== lang) { store('lang', l); applyLang(l); } });
  });

  /* ================= numele, pe un rând, cât încape ================= */
  var nameEl = $('.name');
  function fitName() {
    if (!nameEl) return;
    var avail = nameEl.parentNode.clientWidth;
    nameEl.style.fontSize = '100px';
    var w = $('.name-row', nameEl).getBoundingClientRect().width;
    if (!w) return;
    var size = Math.min(100 * avail * 0.94 / w, window.innerHeight * 0.2, 176);
    nameEl.style.fontSize = size.toFixed(2) + 'px';
  }
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(fitName, 80); });

  /* ================= contur luminos care urmărește mouse-ul ================= */
  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.spot'); if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ================= secțiunea curentă în dock ================= */
  var navLinks = $$('.dock-links a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) io2.observe(s); });
  }

  /* ================= teanc de carduri: cardul de dedesubt se micșorează și se stinge ================= */
  var cards = $$('.stack .card');
  var stackOn = !reduce && window.matchMedia('(min-width: 1001px)');
  function stack() {
    if (!stackOn || !stackOn.matches) { cards.forEach(function (c) { c.style.removeProperty('--sc'); c.style.removeProperty('--br'); c.style.removeProperty('--top'); }); return; }
    // cardul mai înalt decât ecranul se lipește abia când i se vede tot (cu butonul de jos)
    cards.forEach(function (c) { c.style.setProperty('--top', Math.min(92, window.innerHeight - c.offsetHeight - 24) + 'px'); });
    for (var i = 0; i < cards.length - 1; i++) {
      var me = cards[i].getBoundingClientRect(), nx = cards[i + 1].getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (me.bottom - nx.top) / me.height));
      cards[i].style.setProperty('--sc', (1 - p * 0.06).toFixed(4));
      cards[i].style.setProperty('--br', (1 - p * 0.45).toFixed(3));
    }
  }
  var ticking = false;
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; stack(); }); } }, { passive: true });
  window.addEventListener('resize', stack);

  /* ================= copiază emailul ================= */
  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var out = b.parentNode.querySelector('.copied');
      function done() { if (out) { out.textContent = t('c.copied'); setTimeout(function () { out.textContent = ''; }, 2200); } }
      if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute('data-copy')).then(done, function () {});
    });
  });

  /* ================= „fascicule de lumină”: shader WebGL fix pe toată pagina, ca fundalul aplicației Bonix ================= */
  function metal() {
    var canvas = $('.metal'); if (!canvas) return;
    var gl = null;
    try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, failIfMajorPerformanceCaveat: true, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) return;
    var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var fs = [
      'precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 tint;uniform float amt;uniform float dark;uniform float vig;',
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
      'return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
      'float fb(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);for(int k=0;k<4;k++){v+=a*n(p);p=R*p*2.02+3.1;a*=.5;}return v;}',
      /* fascicul de lumină: bandă moale de-a lungul unei drepte (unghi a, decalaj o, lățime w), ca în fundalul aplicației */
      'float bm(vec2 p,float a,float o,float w){vec2 k=vec2(cos(a),sin(a));float d=dot(p,k)-o;return exp(-d*d/(w*w));}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/r;float as=r.x/r.y;vec2 p=vec2(uv.x*as,uv.y);float T=t;',
      ' vec2 mm=vec2(m.x*as,m.y);',
      ' vec3 c=mix(vec3(.010,.010,.014),vec3(.040,.040,.052),uv.y);',
      ' vec3 blu=vec3(.25,.36,1.),lav=vec3(.62,.54,1.),vio=vec3(.58,.36,1.),warm=vec3(1.,.40,.22);',
      ' vec3 A=mix(blu,tint,amt),B=mix(lav,tint*1.15,amt),C=mix(vio,tint*.85,amt);',
      /* lumina lichidă: zgomot deformat de el însuși, curge încet și se înclină spre mouse */
      ' vec2 w=p+.08*normalize(p-mm+1e-4)*exp(-3.*length(p-mm));',
      ' vec2 q=vec2(fb(w*1.3+T*.035),fb(w*1.3+vec2(5.2,1.3)-T*.03));',
      ' float lq=fb(w*1.1+2.4*q+vec2(T*.02,-T*.025));',
      ' float fl=pow(smoothstep(.35,.95,lq),2.2);',
      ' c+=mix(C,A,q.x)*fl*.55;',
      ' float ed=smoothstep(.02,0.,abs(lq-.62));c+=B*ed*.12;',
      /* fasciculele pe diagonală, cu o pâlpâire fină */
      ' float nn=n(p*3.+vec2(T*.05,-T*.04));',
      ' float m1=smoothstep(1.3,0.,length(uv-vec2(.85,.9))),m2=smoothstep(1.3,0.,length(uv-vec2(.1,.1)));',
      ' c+=A*bm(p,-.62,.62+.10*sin(T*.11),.07+.025*nn)*.30*m1;',
      ' c+=B*bm(p,-.62,.84+.08*sin(T*.09+1.7),.03)*.26*m1;',
      ' c+=C*bm(p,-.58,1.15+.12*cos(T*.07),.13)*.16*m2;',
      ' c+=A*bm(p,.55,.95+.06*sin(T*.13+3.),.05)*.12*m2;',
      /* sus, la nume: un fascicul cald (FPGA) lângă cele reci (Bonix) */
      ' c+=warm*bm(p,-.6,.30+.05*sin(T*.1),.045+.015*nn)*.20*m2*vig;',
      ' c+=warm*exp(-pow(length((uv-vec2(.12,.05))*vec2(1.,1.4)),2.)/.08)*.10*vig;',
      /* aura de sus care respiră + lumina de sub mouse */
      ' float au=exp(-pow(length((uv-vec2(.72,1.05))*vec2(1.,1.6)),2.)/.2);',
      ' c+=mix(C,A,.5+.5*sin(T*.2))*au*(.16+.04*sin(T*.35));',
      ' c+=B*.05*exp(-5.*length(p-mm));',
      ' float d=length((uv-.5)*vec2(as,1.)*vec2(.9,1.25));',
      ' c*=mix(1.,mix(.55,1.,smoothstep(.9,.2,d)),vig);',
      ' c*=1.-dark;',
      ' c=c/(1.+c*.35);',
      ' c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.018;',
      ' gl_FragColor=vec4(c,1.);}'
    ].join('\n');
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs);
    if (!a || !b) return;
    var pr = gl.createProgram(); gl.attachShader(pr, a); gl.attachShader(pr, b); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['r', 't', 'm', 'tint', 'amt', 'dark', 'vig'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    var scale = Math.min(window.devicePixelRatio || 1, 2) * 0.5, mx = .5, my = .5, tx = .5, ty = .5;

    /* fundalul urmează secțiunea: culoarea proiectului colorează lumina cromului, capitolele sunt mai întunecate
       (textul trebuie să se citească), iar trecerea dintre secțiuni e un fade lin. */
    var NEUTRAL = [.62, .54, 1.];
    function rgb(el) { var q = el.style.getPropertyValue('--c').trim().split(/\s+/).map(Number); return [q[0] / 255, q[1] / 255, q[2] / 255]; }
    var stops = $$('[data-stop]').map(function (el) {
      var isHero = el.classList.contains('hero'), colored = !!el.style.getPropertyValue('--c');
      return { el: el, tint: colored ? rgb(el) : NEUTRAL, amt: colored ? .85 : 0, dark: isHero ? 0 : (colored ? .12 : .3), vig: isHero ? 1 : 0 };
    });
    var cur = { tint: NEUTRAL.slice(), amt: 0, dark: 0, vig: 1 };
    function target() {
      var c = window.scrollY + window.innerHeight * .5, zone = window.innerHeight * .55, i = 0;
      var tops = stops.map(function (s) { return s.el.getBoundingClientRect().top + window.scrollY; });
      for (var k = 0; k < stops.length; k++) if (tops[k] <= c) i = k;
      var A = stops[i], B = stops[Math.min(i + 1, stops.length - 1)];
      var f = B === A ? 0 : Math.max(0, Math.min(1, (c - (tops[Math.min(i + 1, stops.length - 1)] - zone)) / zone));
      f = f * f * (3 - 2 * f);
      function L(x, y) { return x + (y - x) * f; }
      return { tint: [L(A.tint[0], B.tint[0]), L(A.tint[1], B.tint[1]), L(A.tint[2], B.tint[2])], amt: L(A.amt, B.amt), dark: L(A.dark, B.dark), vig: L(A.vig, B.vig) };
    }
    function ease(k) {
      var g = target();
      for (var j = 0; j < 3; j++) cur.tint[j] += (g.tint[j] - cur.tint[j]) * k;
      cur.amt += (g.amt - cur.amt) * k; cur.dark += (g.dark - cur.dark) * k; cur.vig += (g.vig - cur.vig) * k;
    }
    function size() {
      var w = Math.max(1, Math.round(canvas.clientWidth * scale)), hh = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; gl.viewport(0, 0, w, hh); }
    }
    function frame(time) {
      size();
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      gl.uniform2f(U.r, canvas.width, canvas.height);
      gl.uniform1f(U.t, time);
      gl.uniform2f(U.m, mx, my);
      gl.uniform3f(U.tint, cur.tint[0], cur.tint[1], cur.tint[2]);
      gl.uniform1f(U.amt, cur.amt); gl.uniform1f(U.dark, cur.dark); gl.uniform1f(U.vig, cur.vig);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    root.classList.add('gl-on');
    if (reduce) {
      var still = function () { ease(1); frame(12); };
      still(); canvas.classList.add('is-on');
      var st; window.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(still, 60); }, { passive: true });
      window.addEventListener('resize', still);
      return;
    }
    window.addEventListener('pointermove', function (e) { tx = e.clientX / window.innerWidth; ty = 1 - e.clientY / window.innerHeight; }, { passive: true });
    var t0 = performance.now(), last = 0, raf = 0;
    function loop(now) {
      raf = 0;
      if (document.hidden) return;
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return;
      last = now;
      ease(.07);
      frame((now - t0) / 1000 + 8);
    }
    function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(loop); }
    document.addEventListener('visibilitychange', kick);
    ease(1); frame(8); canvas.classList.add('is-on'); kick();
  }

  /* ================= pornire ================= */
  applyLang(lang);
  fitName();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  window.addEventListener('load', fitName);
  stack();
  metal();
})();
