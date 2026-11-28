/* Denis-Alexandru Călin · v9: i18n, litere care glisează, numele potrivit pe lățime,
   shader „metal lichid” în primul ecran, bara de capitole, dezvăluiri. Fără biblioteci. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ================= i18n: româna stă în HTML, engleza aici ================= */
  var EN = {
    'skip': 'Skip to projects',
    'nav.aria': 'Chapters', 'mark.aria': 'Denis Călin, back to top', 'lang.aria': 'Site language', 'cue.aria': 'To the projects',
    'nav.about': 'About', 'nav.contact': 'Contact',
    'hero.eyebrow': '2nd year student · Computer Engineering, UTCN',
    'hero.lede': 'I build mobile apps and hardware. Two projects made from scratch:',
    'hero.p1': 'Android app · reads receipts offline',
    'hero.p2h': 'FPGA reaction game', 'hero.p2': 'VHDL · 4 players × 5 rounds',
    'cta.write': 'Get in touch', 'cta.cv': 'Download CV',
    'hero.seek': 'Looking for an internship · Cluj-Napoca or remote',
    'link.newtab': ' (opens in a new tab)', 'link.code': 'Code on GitHub', 'ch.case': 'Case study',
    'b.label': 'Android app · in progress, v0.6',
    'b.lede': 'Take a photo of a receipt and the app reads it with no internet, item by item. Then you see how much went on bananas, parking or deliveries, by week and by month.',
    'b.alt1': 'Bonix home screen: this month’s spending, the chart and the categories',
    'b.alt2': 'Check receipt screen: the items recognised on a Lidl receipt and the total',
    'b.cap': 'Screenshots from the app, with demo data',
    'b.s1': 'items read correctly from a real Lidl receipt, exact total 64.77 lei',
    'b.s2': 'on a real Carrefour receipt, 26.23 lei',
    'b.s3': 'automated tests, with Lidl, Kaufland and Carrefour receipts',
    'b.s4': 'smooth animations, measured on the phone',
    'b.t5': '4 languages', 'b.t6': '5 themes',
    'b.code': 'The code goes on GitHub once I clean the project up.',
    'f.label': 'Hardware · university project, 2026', 'f.title': 'FPGA reaction game',
    'f.lede': 'A reaction time game for 4 players, written entirely in VHDL, with no processor and no software. Press too early and it is a fault; at the end the lowest time wins.',
    'f.alt1': 'Render of an FPGA chip labelled TOP_GAME, with traces leaving the pins',
    'f.alt2': 'The 7-segment display: player 1, round 3, 247 milliseconds',
    'f.cap': 'The chip and the game display, rendered from the project',
    'f.s1': 'players × rounds, with a random delay of 1–5 s',
    'f.s2': 'VHDL files, a state machine with 11 states',
    'f.s3': 'precision, from the board’s 100 MHz clock',
    'f.s4': 'skips the round, resets the player or, held for 2 s, the whole game',
    'f.t5': '7-segment display', 'f.case': 'Case study + simulation',
    'a.label': 'About', 'a.title': 'I like understanding a system from the bottom up.',
    'a.lede': 'I’m 20 and I study in Cluj. At university I went from logic gates to VHDL and C++, and at home I build the app I use every day. I’m looking for a team I can learn from.',
    'a.h1': 'Education', 'a.school': 'Technical University of Cluj-Napoca', 'a.prog': 'Computer Science and Information Technology, 2nd year (2025 – present)',
    'a.h2': 'I use', 'a.use': 'C/C++ and VHDL at university, Flutter and Dart in Bonix. Java and SQL I’m learning this year.',
    'a.h3': 'Languages', 'a.lang': 'Romanian, native. English, B2.',
    'a.h4': 'CV, one page', 'cv.ro': 'Romanian', 'cv.en': 'English',
    'c.title': 'Let’s talk.', 'c.lead': 'Have an internship or a project I could help with? Send me an email.',
    'c.copy': 'Copy', 'c.copied': 'Copied', 'c.cv': 'PDF, one page',
    'foot.top': 'Back to top'
  };
  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'ro';
  var RO = { 'c.copied': 'Copiat' };
  $$('[data-i18n]').forEach(function (el) { RO[el.getAttribute('data-i18n')] = el.textContent; });
  $$('[data-i18n-aria]').forEach(function (el) { RO['aria:' + el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });
  $$('[data-i18n-alt]').forEach(function (el) { RO['alt:' + el.getAttribute('data-i18n-alt')] = el.getAttribute('alt'); });
  function t(k) { return lang === 'en' && EN[k] != null ? EN[k] : RO[k]; }

  /* ================= litere care glisează ================= */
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

  /* ================= numele: pe un rând (desktop) sau două (telefon), cât încape ================= */
  var nameEl = $('.name');
  function fitName() {
    if (!nameEl) return;
    var box = nameEl.parentNode;
    var avail = box.clientWidth;
    nameEl.style.fontSize = '100px';
    var stacked = false; /* „Denis Călin” încape pe un rând și pe telefon */
    var w = 0;
    if (stacked) $$('.name-w', nameEl).forEach(function (x) { w = Math.max(w, x.getBoundingClientRect().width); });
    else w = $('.name-row', nameEl).getBoundingClientRect().width;
    if (!w) return;
    var size = 100 * avail * (stacked ? 0.98 : 0.92) / w;
    var vh = window.innerHeight;
    size = Math.min(size, stacked ? vh * 0.12 : vh * 0.17, 150);
    nameEl.style.fontSize = size.toFixed(2) + 'px';
  }
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(fitName, 80); });

  /* ================= bara de sus + capitolul curent ================= */
  var top = $('.top'), card = $('.card');
  function onScroll() { if (top) top.classList.toggle('is-solid', window.scrollY > (card ? card.offsetHeight * 0.6 : 40)); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var navLinks = $$('.chapters a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) io2.observe(s); });
  }

  /* ================= dezvăluiri (o singură dată) ================= */
  var items = $$('.chapter');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('is-in'); });

  /* ================= copiază emailul ================= */
  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var out = b.parentNode.querySelector('.copied');
      function done() { if (out) { out.textContent = t('c.copied'); setTimeout(function () { out.textContent = ''; }, 2200); } }
      if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute('data-copy')).then(done, function () {});
    });
  });

  /* ================= ora din Cluj ================= */
  var clock = $('.clock');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit' });
    var tick = function () { $('.clock-t').textContent = fmt.format(new Date()); };
    tick(); clock.hidden = false; setInterval(tick, 20000);
  }

  /* ================= „metal lichid”: shader WebGL în primul ecran =================
     Un câmp de înălțime (fbm deformat) tratat ca o foaie de crom: normala reflectă un „studio” cu
     dungi de lumină. Grafit, rece, mai luminos spre margini și întunecat în centru, sub text.
     Rezoluție pe jumătate, ~30 fps, oprit când nu se vede; fără GPU rămâne gradientul din CSS. */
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
      'float fb(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);for(int k=0;k<3;k++){v+=a*n(p);p=R*p*2.02+3.1;a*=.5;}return v;}',
      'float H(vec2 p,float T){vec2 q=vec2(fb(p+T*.6),fb(p+vec2(5.2,1.3)-T*.5));return fb(p*1.1+1.8*q+vec2(T*.3,-T*.2));}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;',
      ' float T=t*.11;vec2 mm=(m-.5)*vec2(r.x/r.y,1.);',
      ' p+=.06*normalize(p-mm+1e-4)*exp(-3.*length(p-mm));',
      ' vec2 sp=p*.85;float e=.01;',
      ' float h0=H(sp,T),hx=H(sp+vec2(e,0.),T),hy=H(sp+vec2(0.,e),T);',
      ' vec3 N=normalize(vec3((h0-hx)/e*.16,(h0-hy)/e*.16,1.));',
      ' vec3 R=reflect(vec3(0.,0.,-1.),N);',
      ' float s=R.y*.5+.5;',
      ' float band=pow(abs(sin(s*5.+R.x*1.6+T*.6)),10.);',
      ' float soft=smoothstep(.2,1.,s);',
      ' vec3 hi=mix(vec3(.86,.89,.94),tint,amt);',
      ' vec3 base=mix(vec3(.42,.45,.5),tint*.55,amt*.8);',
      ' vec3 c=mix(vec3(.03,.032,.037),base,soft*.75);',
      ' c+=hi*band*.95;',
      ' c+=mix(vec3(.45,.52,.62),tint,amt)*pow(max(R.x,0.),4.)*.45;',
      ' float d=length((uv-.5)*vec2(r.x/r.y,1.)*vec2(.9,1.25));',
      ' c*=mix(1.,mix(.28,1.,smoothstep(.1,.7,d)),vig);',
      ' c*=1.-dark;',
      ' c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.02;',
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
    var NEUTRAL = [.86, .89, .94];
    function rgb(el) { var q = el.style.getPropertyValue('--c').trim().split(/\s+/).map(Number); return [q[0] / 255, q[1] / 255, q[2] / 255]; }
    var stops = $$('.card, .chapter').map(function (el) {
      var isCard = el.classList.contains('card'), colored = !!el.style.getPropertyValue('--c');
      return { el: el, tint: colored ? rgb(el) : NEUTRAL, amt: colored ? .75 : 0, dark: isCard ? 0 : (colored ? .4 : .62), vig: isCard ? 1 : 0 };
    });
    var cur = { tint: NEUTRAL.slice(), amt: 0, dark: 0, vig: 1 };
    function target() {
      var c = window.scrollY + window.innerHeight * .5, zone = window.innerHeight * .55, i = 0;
      for (var k = 0; k < stops.length; k++) if (stops[k].el.offsetTop <= c) i = k;
      var A = stops[i], B = stops[Math.min(i + 1, stops.length - 1)];
      var f = B === A ? 0 : Math.max(0, Math.min(1, (c - (B.el.offsetTop - zone)) / zone));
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
  metal();
})();
