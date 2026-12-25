/* alisher.live — yengil 3D koʻrsatuvchi (kutubxonasiz WebGL). Yorugʻlik va soyalar Blenderda oldindan pishirilgan. */
function UCH3D(cv, o) {
  var gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true }) || cv.getContext('experimental-webgl');
  if (!gl) return null;
  gl.getExtension('OES_element_index_uint');
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
  var p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec3 a;attribute vec2 u;uniform mat4 m;uniform vec3 q;uniform float s;varying vec2 v;void main(){v=u;gl_Position=m*vec4(q+a*s,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D k,t;uniform float n;void main(){gl_FragColor=vec4(mix(texture2D(k,v).rgb,texture2D(t,v).rgb,n),1.);}'));
  gl.linkProgram(p); gl.useProgram(p);
  var U = {}; ['m', 'q', 's', 'k', 't', 'n'].forEach(function (x) { U[x] = gl.getUniformLocation(p, x); });
  gl.enable(gl.DEPTH_TEST); gl.uniform1i(U.k, 0); gl.uniform1i(U.t, 1);
  var S = { a: o.a || .55, e: o.e || .3, n: o.tun ? 1 : 0, soni: 0, tayyor: false }, maqsad = S.n, tur = 0, M = null, kerak = true, korin = true, tort = false, oxir = 0, va = 0, yon = -1, bor = {};
  function rasm(i, src) {
    if (bor[i]) return bor[i];
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([120, 120, 120]));
    return bor[i] = new Promise(function (ok, no) { var im = new Image(); im.onload = function () {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); kerak = true; ok(); }; im.onerror = no; im.src = src; });
  }
  function yukla() {
    return fetch(o.mesh).then(function (r) { if (!r.ok) throw new Error(r.status); return /\.json$/.test(o.mesh) ? r.json().then(function (j) { var t = atob(j.b), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u.buffer; }) : r.arrayBuffer(); }).then(function (b) {
      var d = new DataView(b), nv = d.getUint32(0, true), ni = d.getUint32(4, true), big = d.getUint32(24, true), x = 28;
      gl.uniform3f(U.q, d.getFloat32(8, true), d.getFloat32(12, true), d.getFloat32(16, true)); gl.uniform1f(U.s, d.getFloat32(20, true));
      function bf(t, n, l) { gl.bindBuffer(t, gl.createBuffer()); gl.bufferData(t, new Uint8Array(b, x, l), gl.STATIC_DRAW); x += l; }
      /* 3×uint16 = 6 bayt; ayrim telefonlar 4 baytga karrali qadamni talab qiladi, shuning uchun 8 baytga kengaytiramiz */
      var src = new Uint16Array(b, x, nv * 3), P = new Uint16Array(nv * 4), i; for (i = 0; i < nv; i++) { P[i * 4] = src[i * 3]; P[i * 4 + 1] = src[i * 3 + 1]; P[i * 4 + 2] = src[i * 3 + 2]; }
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, P, gl.STATIC_DRAW); x += nv * 6;
      var a = gl.getAttribLocation(p, 'a'), u = gl.getAttribLocation(p, 'u'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.UNSIGNED_SHORT, true, 8, 0);
      bf(gl.ARRAY_BUFFER, 2, nv * 4); gl.enableVertexAttribArray(u); gl.vertexAttribPointer(u, 2, gl.UNSIGNED_SHORT, true, 4, 0);
      bf(gl.ELEMENT_ARRAY_BUFFER, 1, ni * (big ? 4 : 2)); M = { n: ni, t: big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
    });
  }
  function kamera() {
    var w = cv.width, h = cv.height, as = w / h, f = 1 / Math.tan(.30), R = o.r || 13, k = Math.min(1, as / (o.as || 1.02)); f *= k;
    var ce = Math.cos(S.e), se = Math.sin(S.e), ca = Math.cos(S.a), sa = Math.sin(S.a), y0 = o.y == null ? 1.3 : o.y;
    /* koʻrish = suril(0,0,-R) · Rx(e) · Ry(a) · suril(0,-y0,0) */
    var V = [ca, se * sa, -ce * sa, 0, 0, ce, se, 0, sa, -se * ca, ce * ca, 0, 0, -ce * y0, -se * y0 - R / .6, 1], n = 4, z = 60, A = (z + n) / (n - z), B = 2 * z * n / (n - z), m = [];
    for (var i = 0; i < 4; i++) { m[i * 4] = V[i * 4] * f / as; m[i * 4 + 1] = V[i * 4 + 1] * f; m[i * 4 + 2] = V[i * 4 + 2] * A + V[i * 4 + 3] * B; m[i * 4 + 3] = -V[i * 4 + 2]; }
    return m;
  }
  function olcham() { var d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; kerak = true; } }
  var kam = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function kadr(t) {
    requestAnimationFrame(kadr); if (!korin || !M || document.hidden) { oxir = t; return; }
    var dt = Math.min(.05, (t - oxir) / 1000 || 0); oxir = t;
    if (!tort) { if (Math.abs(va) > .001) { S.a += va * dt; va *= Math.pow(.04, dt); kerak = true; } else if (!kam.matches && t > tur) { /* oldi koʻrinib tursin: ohista chapga va oʻngga tebranadi */ var b = Math.atan2(Math.sin(S.a), Math.cos(S.a)); if (b > .75) yon = -1; else if (b < -.75) yon = 1; S.a += .11 * yon * dt; kerak = true; } }
    if (Math.abs(S.n - maqsad) > .002) { S.n += (maqsad - S.n) * Math.min(1, dt * (kam.matches ? 60 : 3.5)); kerak = true; }
    if (!kerak) return; kerak = false; S.soni++;
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    var m = kamera(); gl.uniformMatrix4fv(U.m, false, new Float32Array(m)); gl.uniform1f(U.n, S.n); gl.drawElements(gl.TRIANGLES, M.n, M.t, 0);
    if (o.nuqta) o.nuqta.forEach(function (q) { var x = q.p[0], y = q.p[1], z = q.p[2], W = m[3] * x + m[7] * y + m[11] * z + m[15]; q.el.style.transform = 'translate(-50%,-100%) translate(' + ((m[0] * x + m[4] * y + m[8] * z + m[12]) / W * .5 + .5) * cv.clientWidth + 'px,' + (.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / W * .5) * cv.clientHeight + 'px)'; });
  }
  var px, py, pt;
  cv.addEventListener('pointerdown', function (e) { tort = true; px = e.clientX; py = e.clientY; pt = e.timeStamp; va = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', function (e) { if (!tort) return; var dx = e.clientX - px, dy = e.clientY - py, d = Math.max(1, e.timeStamp - pt) / 1000; S.a += dx * .008; S.e = Math.max(.08, Math.min(.95, S.e + dy * .005)); va = Math.max(-4, Math.min(4, dx * .008 / d)); px = e.clientX; py = e.clientY; pt = e.timeStamp; kerak = true; });
  ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { tort = false; tur = performance.now() + 3500; }); });
  cv.addEventListener('keydown', function (e) { var k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { S.a += k * .2; tur = performance.now() + 3500; kerak = true; e.preventDefault(); } });
  if (window.ResizeObserver) new ResizeObserver(olcham).observe(cv); addEventListener('resize', olcham); olcham();
  if (window.IntersectionObserver) new IntersectionObserver(function (x) { korin = x[0].isIntersecting; }).observe(cv);
  S.tun = function (y) { maqsad = y ? 1 : 0; kerak = true; return rasm(y ? 1 : 0, y ? o.tunR : o.kunR); };
  S.boshla = function () { return Promise.all([yukla(), rasm(o.tun ? 1 : 0, o.tun ? o.tunR : o.kunR)]).then(function () { S.tayyor = true; kerak = true; requestAnimationFrame(kadr); }); };
  S.yangi = function () { kerak = true; };
  return S;
}
