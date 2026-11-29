/* Denis-Alexandru Călin · v10: i18n, litere care glisează, numele potrivit pe lățime, contur luminos după mouse,
   cifre care se numără, bento care apare, teanc de carduri la scroll, shader „metal lichid” pe toată pagina. */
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
    'nav.overview': 'Overview', 'nav.work': 'Work', 'nav.contact': 'Contact',
    'hero.pill': 'Available for an internship · 2026',
    'hero.lede': '2nd year Computer Engineering student at UTCN. I build mobile apps and hardware, from logic gates up to the phone screen.',
    'cta.work': 'See the work', 'cta.cv': 'Download CV',
    'bento.h': 'Overview',
    't1.tag': 'Android app', 't1.p': 'Reads receipts offline, item by item, and shows you where the money goes.', 't1.s': 'items read correctly from a real Lidl receipt',
    't2.tag': 'Hardware · VHDL', 't2.h': 'FPGA reaction game', 't2.s': 'players × rounds, no processor, 1 ms precision',
    't3.tag': 'Education', 't3.s': 'Computer Science and Information Technology, 2nd year',
    't4.s': 'Looking for an internship, in Cluj or remote',
    't5.tag': 'I use', 't5.j': 'Java (learning)', 't5.s': 'SQL (learning)', 't5.l': 'Romanian native, English B2',
    't6.l': 'Download, one page',
    'link.newtab': ' (opens in a new tab)', 'link.code': 'Code on GitHub', 'ch.case': 'Case study',
    'work.h': 'Work',
    'b.label': 'Android app · in progress, v0.6',
    'b.lede': 'Take a photo of a receipt and the app reads it with no internet, item by item. Then you see how much went on bananas, parking or deliveries, by week and by month.',
    'b.alt1': 'Bonix home screen: this month’s spending, the chart and the categories',
    'b.alt2': 'Check receipt screen: the items recognised on a Lidl receipt and the total',
    'b.cap': 'Screenshots from the app, with demo data',
    'b.s1': 'items on a real Lidl receipt, exact total 64.77 lei', 'b.s2': 'on a real Carrefour receipt', 'b.s3': 'automated tests', 'b.s4': 'smooth animations, measured on the phone',
    'b.t5': '4 languages', 'b.t6': '5 themes', 'b.code': 'The code goes on GitHub once I clean the project up.',
    'f.label': 'Hardware · university project, 2026', 'f.title': 'FPGA reaction game',
    'f.lede': 'A reaction time game for 4 players, written entirely in VHDL, with no processor and no software. Press too early and it is a fault; at the end the lowest time wins.',
    'f.alt1': 'Render of an FPGA chip labelled TOP_GAME, with traces leaving the pins',
    'f.alt2': 'The 7-segment display: player 1, round 3, 247 milliseconds',
    'f.cap': 'The chip and the game display, rendered from the project',
    'f.s1': 'players × rounds, random delay of 1–5 s', 'f.s2': 'VHDL files, state machine with 11 states', 'f.s3': 'precision, from the 100 MHz clock', 'f.s4': 'skips the round, resets the player or the whole game',
    'f.t5': '7-segment display', 'f.case': 'Case study + simulation',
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

  /* ================= cifre care se numără ================= */
  function countUp(el) {
    var to = +el.getAttribute('data-to'), t0 = performance.now(), d = 1200;
    (function step(now) {
      var p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ================= bento + cifre: o singură dată, când intră pe ecran ================= */
  $$('.bento .tile').forEach(function (el, i) { el.style.setProperty('--k', i); });
  var watch = $$('.bento, .count');
  if ('IntersectionObserver' in window && !reduce && !root.classList.contains('shot')) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.classList.contains('count')) countUp(e.target); else e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    watch.forEach(function (el) { io.observe(el); });
  } else watch.forEach(function (el) { el.classList.add('is-in'); });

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

  /* ================= ora din Cluj ================= */
  var clockT = $('.clock-t');
  if (clockT && window.Intl) {
    var fmt = new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit' });
    var tick = function () { clockT.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 15000);
  }

  /* ================= „metal lichid”: shader WebGL fix pe toată pagina ================= */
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
    var stops = $$('[data-stop]').map(function (el) {
      var isHero = el.classList.contains('hero'), colored = !!el.style.getPropertyValue('--c');
      return { el: el, tint: colored ? rgb(el) : NEUTRAL, amt: colored ? .8 : 0, dark: isHero ? 0 : (colored ? .3 : .42), vig: isHero ? 1 : 0 };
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
