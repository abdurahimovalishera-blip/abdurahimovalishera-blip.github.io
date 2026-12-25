/* alisher.live — vositalar uchun umumiy yordamchilar.
   AI — rezyume matnini yaxshilash (Worker'ga GEMINI_KEY qoʻyilgach true qilinadi).
   PROC_API — «Jarayonlar boti» Worker manzili. Boʻsh boʻlsa xato xabari pochta orqali yuboriladi. */
(function () {
  'use strict';
  var V = window.V = { PROC_API: 'https://alisher-jarayon.abdurahimovalishera.workers.dev', AI: false, SITE: 'https://alisher.live/', MAIL: 'mralisheruz1@gmail.com' };
  var framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  V.$ = function (s, r) { return (r || document).querySelector(s); };
  V.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  V.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  V.get = function (k, d) { try { var v = localStorage.getItem('v_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  V.set = function (k, v) { try { localStorage.setItem('v_' + k, JSON.stringify(v)); } catch (e) {} };
  V.sp = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0'); };
  V.today = function (d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  V.OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  V.HAFTA = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];

  var tt;
  V.toast = function (m) {
    var t = document.getElementById('v-toast');
    if (!t) { t = document.createElement('div'); t.id = 'v-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = m; requestAnimationFrame(function () { t.classList.add('on'); });
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2600);
  };
  V.copy = function (s) {
    function old() {
      var a = document.createElement('textarea'); a.value = s; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove();
      V.toast(ok ? 'Nusxalandi' : 'Nusxa olinmadi, matnni qoʻlda belgilang');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(function () { V.toast('Nusxalandi'); }, old); else old();
  };
  V.dialog = function (html) {
    var d = document.createElement('dialog'); d.className = 'v'; d.innerHTML = html; document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x]')) d.close(); });
    d.showModal(); return d;
  };
  V.save = function (blob, name) {
    var u = URL.createObjectURL(blob);
    if (framed) {
      V.dialog('<h2>Fayl tayyor</h2><p>' + V.esc(name) + ', ' + Math.max(1, Math.round(blob.size / 1024)) + ' KB. Sinov nusxasida yuklab olish yopiq, saytda fayl telefoningizga tushadi.</p>' + (/^image/.test(blob.type) ? '<img alt="' + V.esc(name) + '" src="' + u + '">' : '') + '<div class="r"><button data-x class="p">Yopish</button></div>');
      return;
    }
    var a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  };
  V.tg = function (text, url) { return 'https://t.me/share/url?url=' + encodeURIComponent(url || V.SITE) + '&text=' + encodeURIComponent(text || ''); };
  V.share = function (text, url) {
    if (navigator.share && !framed) { navigator.share({ text: text, url: url }).catch(function () {}); return; }
    V.dialog('<h2>Ulashish</h2><p>' + V.esc(text) + '</p><div class="r" style="margin-top:14px"><a class="p" target="_blank" rel="noopener" href="' + V.esc(V.tg(text, url)) + '">Telegram</a><button data-c>Nusxa olish</button></div>')
      .querySelector('[data-c]').onclick = function () { V.copy(text + '\n' + (url || '')); };
  };
  V.post = function (path, body) {
    if (!V.PROC_API) return Promise.reject(new Error('off'));
    return fetch(V.PROC_API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  };
  V.report = function (extra) {
    var page = document.title;
    var d = V.dialog('<h2>Xato topdingizmi?</h2><p>Nima notoʻgʻri ekanini yozing, tuzatamiz.</p><textarea id="v-rep" aria-label="Xato haqida" maxlength="1000"></textarea><div class="r"><button data-x>Bekor qilish</button><button class="p" data-s>Yuborish</button></div>');
    var t = d.querySelector('textarea'); if (extra) t.value = extra + '\n\n';
    d.querySelector('[data-s]').onclick = function () {
      var m = t.value.trim(); if (m.length < 4) { t.focus(); return; }
      V.post('/xato', { page: page, text: m }).then(function () { d.close(); V.toast('Rahmat! Xabaringiz yuborildi'); }, function () {
        d.innerHTML = '<h2>Xabarni yuborish</h2><p>Matn pochta dasturida ochiladi. Ochilmasa, nusxa olib shu manzilga yuboring: <b>' + V.MAIL + '</b></p><div class="r" style="margin-top:14px"><button data-c>Nusxa olish</button><a class="p" href="mailto:' + V.MAIL + '?subject=' + encodeURIComponent('Saytdagi xato: ' + page) + '&body=' + encodeURIComponent(m) + '">Pochtani ochish</a></div>';
        d.querySelector('[data-c]').onclick = function () { V.copy(page + ': ' + m); };
      });
    };
  };
  /* Kiritilgan maʼlumotni brauzerda eslab qolish: V.keep('sahifa', ['id1','id2'], qaytaHisobla) */
  V.keep = function (page, ids, cb) {
    var s = V.get('k_' + page, {});
    ids.forEach(function (i) {
      var e = document.getElementById(i); if (!e) return; var c = e.type === 'checkbox';
      if (s[i] != null) { if (c) e.checked = s[i]; else e.value = s[i]; }
      function w() { s[i] = c ? e.checked : e.value; V.set('k_' + page, s); if (cb) cb(); }
      e.addEventListener('input', w); if (e.tagName === 'SELECT') e.addEventListener('change', w);
    });
    if (cb) cb();
  };
  V.lib = function (src) { V._l = V._l || {}; return V._l[src] || (V._l[src] = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { delete V._l[src]; no(new Error('Kutubxona yuklanmadi')); }; document.head.appendChild(s); })); };

  /* Yutuq nishonlari: hisoblagichlar shu brauzerda saqlanadi */
  V.NISHON = [
    ['registon', 'Registon', 'Birinchi vositadan foydalaning', 'vosita', 1], ['kalon', 'Minorai Kalon', 'Kunlik savolga 7 kun ketma-ket javob bering', 'ketma', 7],
    ['ichan', 'Ichan-qalʼa', 'Bellashuvda bir marta gʻalaba qozoning', 'galaba', 1], ['teleminora', 'Toshkent teleminorasi', 'Bitta oʻyinda 10 tadan 10 ta toʻgʻri javob bering', 'ontalik', 1],
    ['chorsu', 'Chorsu gumbazi', '5 xil vositani sinab koʻring', 'turli', 5], ['oqsaroy', 'Oqsaroy', 'Kunlik savolda 10 ta toʻgʻri javob toʻplang', 'kunlik_ok', 10],
    ['chimyon', 'Chimyon togʻlari', 'Xarakter testini yakunlang', 'xarakter', 1], ['moynoq', 'Moʻynoq kemasi', 'Rezyume tuzing', 'rezyume', 1],
    ['ark', 'Buxoro arki', '10 ta bellashuv oʻynang', 'bellashuv', 10], ['fayoztepa', 'Fayoztepa', 'Oʻz testingizni tuzing', 'test', 1],
    ['nurota', 'Nurota chashmasi', 'Jami 100 ta savolga toʻgʻri javob bering', 'togri', 100], ['atlas', 'Margʻilon atlasi', '30 kun ketma-ket kunlik savolga javob bering', 'ketma', 30]
  ];
  V.cnt = function (k) { return V.get('c_' + k, 0); };
  V.up = function (k, to) { /* to berilsa — eng katta qiymat sifatida yoziladi */
    var o = V.cnt(k), n = to != null ? Math.max(o, to) : o + 1; V.set('c_' + k, n);
    V.NISHON.forEach(function (b) { if (b[3] === k && o < b[4] && n >= b[4]) { V.set('b_' + b[0], V.today()); setTimeout(function () { V.toast('Yangi nishon: ' + b[1]); }, 900); } });
  };
  V.used = function (name) { var u = V.get('used', []); if (u.indexOf(name) < 0) { u.push(name); V.set('used', u); V.up('turli', u.length); } V.up('vosita'); };

  document.addEventListener('click', function (e) { if (e.target.closest('[data-xato]')) V.report(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !framed) addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  /* ---------- Qaytish: sahifa tepasidagi «← Vositalar» koʻrinmay qolsa, pastda doimiy tugma chiqadi ---------- */
  function qaytish() {
    if (document.querySelector('.qayt') || framed && !document.querySelector('.back')) return;
    var b = document.createElement('a'); b.href = 'vositalar.html'; b.textContent = '← Vositalar'; b.hidden = true; b.id = 'v-qayt';
    var st = document.createElement('style'); st.textContent = '#v-qayt{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;align-items:center;min-height:46px;padding:0 18px;border-radius:23px;background:#0A1322;color:#fff;border:1.5px solid #00E8B5;font:600 16px/1 Onest,system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.35)}#v-qayt[hidden]{display:none}body{padding-bottom:74px}@media print{#v-qayt{display:none}body{padding-bottom:0}}';
    document.head.appendChild(st); document.body.appendChild(b);
    var kut = 0;
    function qara() { kut = 0; b.hidden = Array.prototype.some.call(document.querySelectorAll('a.back[href]'), function (e) { var r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > 6 && r.top < innerHeight; }); }
    function sora() { if (!kut) kut = requestAnimationFrame(qara); }
    addEventListener('scroll', sora, { passive: true }); addEventListener('resize', sora);
    new MutationObserver(sora).observe(document.querySelector('main') || document.body, { childList: true, subtree: true }); qara();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', qaytish); else qaytish();
})();
