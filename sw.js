/* Ilova kabi ishlash: vositalar internetsiz ham ochiladi. Fayllar oʻzgarganda VER ni oshiring */
var VER = 'al-v3';
var ASOS = ['vositalar.html', 'summa.html', 'alifbo.html', 'kredit.html', 'valyuta.html', 'qr.html', 'pdf.html', 'savol.html', 'bellashuv.html', 'xarakter.html', 'rezyume.html', 'test-tuzish.html', 'nishonlar.html', 'v.css', 'v.js', 'soz.js', 'savollar.js', 'nishon.js', 'kasblar.js', 'pdfyoz.js', 'lib/qrcode.js', 'kurs.json', 'favicon.svg', 'fon.css', 'fon.js'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VER).then(function (c) { return Promise.all(ASOS.map(function (u) { return c.add(u).catch(function () {}); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('al-') === 0 && x !== VER; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || r.headers.has('range')) return;
  var shrift = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !shrift) return;
  if (/^\/(admin|media\/)/.test(u.pathname)) return;
  if (shrift || /^\/(lib|3d|img)\//.test(u.pathname)) { e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (x) { if (x.ok) { var k = x.clone(); caches.open(VER).then(function (c) { c.put(r, k); }); } return x; }); })); return; }
  /* Sahifalar: avval internet (yangi nusxa), boʻlmasa saqlangani */
  e.respondWith(fetch(r).then(function (x) { if (x.ok && x.type === 'basic') { var k = x.clone(); caches.open(VER).then(function (c) { c.put(r, k); }); } return x; }, function () { return caches.match(r, { ignoreSearch: true }).then(function (m) { return m || (r.mode === 'navigate' ? caches.match('vositalar.html') : Response.error()); }); }));
});
