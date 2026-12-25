/* alisher.live — jonli fon va qaytish tugmasi. Kutubxonasiz.
   Fon past oʻlchamda, sekundiga 24 kadr chiziladi; sahifa yashirinsa toʻxtaydi, qurilma sekin boʻlsa qotib turgan rasmga oʻtadi. */
(function () {
  'use strict';
  var D = document.documentElement, oq = function () { return D.getAttribute('data-theme') === 'light'; };
  /* ---------- 1. Qaytish ---------- */
  var home = document.body.dataset.page === 'home' || location.pathname === '/' || /\/index\.html$/.test(location.pathname);
  var T = { uz: 'Orqaga', ru: 'Назад', en: 'Back' };
  function orqaga() {
    if (window.QAYT && window.QAYT()) return;
    var r = document.referrer; try { r = r && new URL(r).origin === location.origin; } catch (e) { r = false; }
    if (r && history.length > 1) history.back(); else location.href = '/';
  }
  var bar = document.querySelector('header .bar') || document.querySelector('header .wrap') || document.querySelector('header');
  if (!home && bar) {
    var q = document.createElement('button'); q.type = 'button'; q.className = 'qayt';
    q.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span></span>';
    var nom = function () { var s = T[D.lang] || T.uz; q.lastChild.textContent = s; q.setAttribute('aria-label', s); };
    nom(); new MutationObserver(nom).observe(D, { attributes: true, attributeFilter: ['lang'] });
    q.onclick = orqaga; bar.insertBefore(q, bar.firstChild);
  }
  /* ---------- 2. Manzara: yulduz, togʻ, neon panjara (bir marta chiziladi) ---------- */
  var m = document.createElement('canvas'), f = document.createElement('canvas'); m.id = 'manz'; f.id = 'fon'; m.setAttribute('aria-hidden', 'true'); f.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(m, document.body.firstChild); document.body.insertBefore(f, m);
  var W = 0, H = 0;
  function tasod(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function manzara() {
    var k = Math.min(1.5, window.devicePixelRatio || 1), L = oq(), c = m.getContext('2d'), R = tasod(77), i, x;
    W = m.clientWidth; H = m.clientHeight; if (!W || !H) return;
    m.width = W * k; m.height = H * k; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
    if (!L) for (i = 0; i < 90; i++) { c.globalAlpha = .25 + R() * .7; c.fillStyle = '#DDF6FF'; x = R() < .12 ? 1.5 : .8; c.beginPath(); c.arc(R() * W, R() * H * .55, x, 0, 6.3); c.fill(); }
    c.globalAlpha = 1; var h0 = H * .74;
    function tog(b, a, fill, line) {
      var P = [], n = Math.ceil(W / 13) + 1, o = R() * 9;
      for (var j = 0; j <= n; j++) { var u = j * 13; P.push([u, b - a * (.5 + .32 * Math.sin(u * .0052 + o) + .2 * Math.sin(u * .013 + o * 2)) - R() * a * .11]); }
      c.beginPath(); c.moveTo(0, h0); P.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(W, h0); c.closePath(); c.fillStyle = fill; c.fill();
      if (line) { c.beginPath(); P.forEach(function (p, j) { j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.strokeStyle = line; c.lineWidth = 1.2; c.stroke(); }
    }
    tog(h0 - H * .05, H * .17, L ? '#B5D0E4' : '#0A1D38', L ? '#FFFFFF' : 'rgba(0,232,181,.75)');
    tog(h0, H * .13, L ? '#9DBDD6' : '#050F22', null);
    var g = c.createLinearGradient(0, h0, 0, H); g.addColorStop(0, L ? '#C9E0EF' : '#04162B'); g.addColorStop(1, L ? '#E4F1F8' : '#02050D'); c.fillStyle = g; c.fillRect(0, h0, W, H - h0);
    c.strokeStyle = L ? 'rgba(20,110,140,.22)' : 'rgba(56,225,255,.17)'; c.lineWidth = 1; c.beginPath();
    for (i = 1; i < 11; i++) { x = h0 + (H - h0) * Math.pow(i / 10, 2.1); c.moveTo(0, x); c.lineTo(W, x); }
    var s = Math.max(70, W / 14); for (i = -16; i <= 16; i++) { c.moveTo(W / 2 + i * s * .22, h0); c.lineTo(W / 2 + i * s * 2.4, H); }
    c.stroke(); c.fillStyle = L ? '#0F9BB4' : '#00E8B5'; c.globalAlpha = L ? .5 : .9; c.fillRect(0, h0 - 1, W, 1.6); c.globalAlpha = 1;
  }
  /* ---------- 3. Shimol yogʻdusi (WebGL, past oʻlcham) ---------- */
  var g = null; try { g = f.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); } catch (e) {}
  var ut, ur, ul, tayyor = false;
  var FS = 'precision highp float;uniform vec2 r;uniform float t,L;float h(float n){return fract(sin(n*12.9898)*43758.5453);}' +
    'void main(){vec2 u=gl_FragCoord.xy/r;float q=r.x/r.y,x=u.x*clamp(q,.75,2.);vec3 c=mix(vec3(.012,.07,.15),vec3(.008,.016,.04),smoothstep(.3,.95,u.y));vec3 o=mix(vec3(.93,.97,.99),vec3(.70,.85,.95),smoothstep(.3,1.,u.y));' +
    'for(int i=0;i<3;i++){float n=float(i),p=x*(1.25+n*.42)+n*2.7;float y=.60+n*.1+.075*sin(p*1.7+t*.13+n)+.045*sin(p*3.9-t*.19)+.016*sin(p*9.+t*.27);float d=u.y-y;' +
    'float e=.74+.26*sin(p*24.+2.6*sin(p*5.+t*.33));float a=smoothstep(-.04,.025,d)*exp(-max(d,0.)*(7.-n))*e*(.6+.4*sin(p*1.1-t*.1+n*1.9));' +
    'vec3 k=mix(vec3(.0,.93,.70),vec3(.60,.27,1.),clamp(d*4.6+.35*sin(p*1.3+n*2.),0.,1.));c+=k*a*(.60-n*.11);o=mix(o,mix(k,vec3(1.),.35),a*.42);}' +
    'for(int j=0;j<11;j++){float n=float(j)+1.;vec2 s=vec2(h(n)+.035*sin(t*.23+n*2.),fract(h(n+20.)+t*.006*(.4+h(n+40.)))*.66);vec2 d=(u-s)*vec2(q,1.);float b=exp(-dot(d,d)*(2600.+5200.*h(n+7.)))*(.45+.55*sin(t*.9+n*1.7));vec3 k=h(n+3.)<.5?vec3(0.,.95,.75):h(n+3.)<.82?vec3(.2,.8,1.):vec3(.85,.35,1.);c+=k*max(b,0.)*.75;o=mix(o,k*.8,max(b,0.)*.35);}' +
    'gl_FragColor=vec4(mix(c,o,L),1.);}';
  function sozla() {
    if (!g) { f.style.display = 'none'; return; }
    function sh(t, s) { var x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) { g = null; f.style.display = 'none'; return; }
    g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    var a = g.getAttribLocation(p, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    ut = g.getUniformLocation(p, 't'); ur = g.getUniformLocation(p, 'r'); ul = g.getUniformLocation(p, 'L'); tayyor = true;
  }
  function olcham() { if (!tayyor) return; var k = Math.min(1, 300 / Math.max(W, 1), 480 / Math.max(H, 1)); f.width = Math.max(2, W * k | 0); f.height = Math.max(2, H * k | 0); g.viewport(0, 0, f.width, f.height); }
  function chiz(s) { if (!tayyor) return; g.uniform1f(ut, s % 3000 + 40); g.uniform2f(ur, f.width, f.height); g.uniform1f(ul, oq() ? 1 : 0); g.drawArrays(g.TRIANGLES, 0, 3); }
  var sokin = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  var id = 0, old = 0, ich = 0, son = 0, jami = 0;
  function kadr(v) {
    id = 0; if (document.hidden || sokin) return;
    if (old) { var d = v - old; if (son < 90 && d < 400) { son++; jami += d; if (son === 90 && jami / 90 > 30) { sokin = true; D.dataset.fon = 'sokin'; return; } } }
    old = v; if (v - ich >= 40) { ich = v; chiz(v / 1000); }
    if (son < 90) id = requestAnimationFrame(kadr); else id = setTimeout(function () { id = requestAnimationFrame(kadr); }, 34); /* tezlik oʻlchangach, bekorga kadr soʻralmaydi */
  }
  function yur() { old = 0; if (!id && !sokin && tayyor) id = requestAnimationFrame(kadr); }
  function hammasi() { manzara(); olcham(); chiz(performance.now() / 1000); }
  sozla(); hammasi();
  var eni = innerWidth, tr = 0; addEventListener('resize', function () { if (innerWidth === eni && Math.abs(m.clientHeight - H) < 2) return; eni = innerWidth; clearTimeout(tr); tr = setTimeout(hammasi, 120); });
  new MutationObserver(hammasi).observe(D, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', yur);
  /* Ekranda koʻrinmayotgan harakatlar toʻxtab turadi */
  if (window.IntersectionObserver) { var io = new IntersectionObserver(function (e) { e.forEach(function (x) { x.target.classList.toggle('tin', !x.isIntersecting); }); }); Array.prototype.forEach.call(document.querySelectorAll('.uch,#links,#statsBox,.stage'), function (x) { io.observe(x); }); }
  f.addEventListener('webglcontextlost', function (e) { e.preventDefault(); tayyor = false; f.style.display = 'none'; });
  if (document.readyState === 'complete') yur(); else addEventListener('load', function () { setTimeout(yur, 200); });
})();
