/* Sonni soʻz bilan yozish va yozuvlarni oʻgirish (brauzer va test uchun) */
(function (G) {
  'use strict';
  var UZ = {
    lotin: { o: ['', 'bir', 'ikki', 'uch', 'toʻrt', 'besh', 'olti', 'yetti', 'sakkiz', 'toʻqqiz'], t: ['', 'oʻn', 'yigirma', 'oʻttiz', 'qirq', 'ellik', 'oltmish', 'yetmish', 'sakson', 'toʻqson'], h: 'yuz', b: ['', 'ming', 'million', 'milliard', 'trillion', 'kvadrillion'], z: 'nol' },
    kirill: { o: ['', 'бир', 'икки', 'уч', 'тўрт', 'беш', 'олти', 'етти', 'саккиз', 'тўққиз'], t: ['', 'ўн', 'йигирма', 'ўттиз', 'қирқ', 'эллик', 'олтмиш', 'етмиш', 'саксон', 'тўқсон'], h: 'юз', b: ['', 'минг', 'миллион', 'миллиард', 'триллион', 'квадриллион'], z: 'нол' }
  };
  var yangi = function (s) { return s.replace(/oʻ/g, 'ö').replace(/Oʻ/g, 'Ö').replace(/gʻ/g, 'ğ').replace(/Gʻ/g, 'Ğ').replace(/sh/g, 'ş').replace(/S[hH]/g, 'Ş').replace(/ch/g, 'ç').replace(/C[hH]/g, 'Ç'); };
  function groups(s) { s = String(s).replace(/^0+(?=\d)/, ''); var g = []; for (var i = s.length; i > 0; i -= 3) g.push(+s.slice(Math.max(0, i - 3), i)); return g; }
  function uz(s, L) {
    var g = groups(s), out = [];
    for (var i = g.length - 1; i >= 0; i--) { var n = g[i]; if (!n) continue; if (n >= 100) out.push(L.o[n / 100 | 0], L.h); if (n % 100 >= 10) out.push(L.t[n % 100 / 10 | 0]); if (n % 10) out.push(L.o[n % 10]); if (L.b[i]) out.push(L.b[i]); }
    return out.join(' ') || L.z;
  }
  var RU = { o: ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять', 'десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'], t: ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'], h: ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'],
    b: [null, ['тысяча', 'тысячи', 'тысяч'], ['миллион', 'миллиона', 'миллионов'], ['миллиард', 'миллиарда', 'миллиардов'], ['триллион', 'триллиона', 'триллионов'], ['квадриллион', 'квадриллиона', 'квадриллионов']] };
  function pl(n, f) { n %= 100; if (n > 10 && n < 20) return f[2]; n %= 10; return n === 1 ? f[0] : n > 1 && n < 5 ? f[1] : f[2]; }
  function ru(s, fem) {
    var g = groups(s), out = [];
    for (var i = g.length - 1; i >= 0; i--) { var n = g[i]; if (!n) continue; if (n >= 100) out.push(RU.h[n / 100 | 0]); var m = n % 100, u = m < 20 ? m : m % 10; if (m >= 20) out.push(RU.t[m / 10 | 0]); if (u) out.push((i === 1 || (i === 0 && fem)) && u === 1 ? 'одна' : (i === 1 || (i === 0 && fem)) && u === 2 ? 'две' : RU.o[u]); if (i) out.push(pl(n, RU.b[i])); }
    return out.join(' ') || 'ноль';
  }
  var EN = { o: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], t: ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'], b: ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion'] };
  function en(s) {
    var g = groups(s), out = [];
    for (var i = g.length - 1; i >= 0; i--) { var n = g[i]; if (!n) continue; if (n >= 100) out.push(EN.o[n / 100 | 0], 'hundred'); var m = n % 100; if (m) out.push(m < 20 ? EN.o[m] : EN.t[m / 10 | 0] + (m % 10 ? '-' + EN.o[m % 10] : '')); if (i) out.push(EN.b[i]); }
    return out.join(' ') || 'zero';
  }
  var CUR = {
    uzs: { n: 'soʻm', lotin: ['soʻm', 'tiyin'], kirill: ['сўм', 'тийин'], ru: [['сум', 'сума', 'сумов'], ['тийин', 'тийина', 'тийинов']], en: [['soum', 'soums'], ['tiyin', 'tiyins']] },
    usd: { n: 'AQSH dollari', lotin: ['AQSH dollari', 'sent'], kirill: ['АҚШ доллари', 'цент'], ru: [['доллар США', 'доллара США', 'долларов США'], ['цент', 'цента', 'центов']], en: [['US dollar', 'US dollars'], ['cent', 'cents']] },
    eur: { n: 'yevro', lotin: ['yevro', 'sent'], kirill: ['евро', 'цент'], ru: [['евро', 'евро', 'евро'], ['цент', 'цента', 'центов']], en: [['euro', 'euros'], ['cent', 'cents']] },
    rub: { n: 'Rossiya rubli', lotin: ['Rossiya rubli', 'tiyin'], kirill: ['Россия рубли', 'тийин'], ru: [['российский рубль', 'российских рубля', 'российских рублей'], ['копейка', 'копейки', 'копеек']], en: [['Russian rouble', 'Russian roubles'], ['kopeck', 'kopecks']] },
    yoq: { n: 'birliksiz', lotin: ['', ''], kirill: ['', ''], ru: [['', '', ''], ['', '', '']], en: [['', ''], ['', '']] }
  };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  /* whole — butun qism (matn), frac — 0..99 yoki null, til: lotin|yangi|kirill|ru|en */
  function soz(whole, frac, til, cur) {
    var c = CUR[cur] || CUR.uzs, a, r, f = frac == null ? null : ('0' + frac).slice(-2), last = +String(whole).slice(-3);
    if (til === 'ru') { a = ru(whole, false); r = a + ' ' + pl(last, c.ru[0]) + (f != null && c.ru[1][0] ? ' ' + f + ' ' + pl(+f, c.ru[1]) : ''); }
    else if (til === 'en') { a = en(whole); var one = String(+whole) === '1'; r = a + ' ' + c.en[0][one ? 0 : 1] + (f != null && c.en[1][0] ? ' and ' + f + ' ' + c.en[1][+f === 1 ? 0 : 1] : ''); }
    else { var k = til === 'kirill' ? 'kirill' : 'lotin'; a = uz(whole, UZ[k]); r = a + ' ' + c[k][0] + (f != null && c[k][1] ? ' ' + f + ' ' + c[k][1] : ''); if (til === 'yangi') { a = yangi(a); r = yangi(r).replace(/AQŞ/, 'AQŞ'); } }
    return { son: a, toliq: cap(r.trim().replace(/\s+/g, ' ')) };
  }

  /* ---------- Kirill va lotin ---------- */
  var K = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ч: 'ch', ш: 'sh', щ: 'sh', ы: 'i', э: 'e', ю: 'yu', я: 'ya', ў: 'oʻ', қ: 'q', ғ: 'gʻ', ҳ: 'h', ь: '' };
  var VOW = /[аеёиоуэюяўы]/, isUp = function (c) { return c && c !== c.toLowerCase() && c === c.toUpperCase(); };
  function k2l(s, yan) {
    s = s.replace(/(сент|окт)я(бр)/gi, function (m, a, b) { return a + (isUp(m[a.length]) ? 'А' : 'а') + b; });
    var r = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i], l = c.toLowerCase(), p = (s[i - 1] || '').toLowerCase(), nx = s[i + 1] || '', v;
      if (l === 'е') v = !/[а-яёўқғҳ]/.test(p) || VOW.test(p) || p === 'ъ' || p === 'ь' ? 'ye' : 'e';
      else if (l === 'ц') v = VOW.test(p) ? 'ts' : 's';
      else if (l === 'ъ') v = /[еёюя]/i.test(nx) || p === 'ў' ? '' : 'ʼ';
      else if (l === 'ҳ' && p === 'с') v = 'ʼh';
      else v = K[l];
      if (v === undefined) { r += c; continue; }
      if (c !== l && v) { var up = isUp(nx) || (!/[а-яёўқғҳ]/i.test(nx) && isUp(s[i - 1])); v = up ? v.toUpperCase() : v[0] === 'ʼ' ? 'ʼ' + v.slice(1).toUpperCase() : v[0].toUpperCase() + v.slice(1); }
      r += v;
    }
    return yan ? l2y(r) : r;
  }
  var AP = "[ʻʼ'`‘’´]";
  function norm(s) { /* har xil apostroflarni bir xillashtirish */
    return s.replace(new RegExp('([OoGg])' + AP, 'g'), '$1ʻ').replace(new RegExp('([A-Za-zÖöĞğŞşÇç])' + AP + '(?=[A-Za-zÖöĞğŞşÇç]|$|[^A-Za-z])', 'g'), function (m, a) { return /[OoGg]/.test(a) && m[1] === 'ʻ' ? m : a + 'ʼ'; });
  }
  function l2y(s) {
    s = norm(s);
    return s.replace(/O[ʻ]/g, 'Ö').replace(/oʻ/g, 'ö').replace(/Gʻ/g, 'Ğ').replace(/gʻ/g, 'ğ').replace(/S[hH]/g, 'Ş').replace(/sh/g, 'ş').replace(/C[hH]/g, 'Ç').replace(/ch/g, 'ç').replace(/([sS])ʼ([hH])/g, '$1$2');
  }
  function y2l(s) {
    return s.replace(/[ÖöĞğŞşÇç]/g, function (c, i) {
      var m = { 'Ö': 'Oʻ', 'ö': 'oʻ', 'Ğ': 'Gʻ', 'ğ': 'gʻ', 'Ş': 'Sh', 'ş': 'sh', 'Ç': 'Ch', 'ç': 'ch' }[c], n = s[i + 1] || '';
      return /[ŞÇ]/.test(c) && (isUp(n) || (!/[a-zöğşç]/i.test(n) && isUp(s[i - 1]))) ? m.toUpperCase() : m;
    });
  }
  /* Kirillda «ц» yoki «ь» bilan yoziladigan soʻzlar: lotin oʻzak → kirill oʻzak (oxirgi ь qoʻshimchada tushadi) */
  var LUGAT = 'sirk:цирк,sement:цемент,sentner:центнер,senzura:цензура,sellofan:целлофан,sellyuloza:целлюлоза,silindr:цилиндр,sitrus:цитрус,sikl:цикл,sitata:цитата,sianid:цианид,sivilizatsiya:цивилизация,aksiya:акция,aksiz:акциз,leksiya:лекция,funksiya:функция,konsert:концерт,konsepsiya:концепция,konsern:концерн,konsentr:концентр,instruksiya:инструкция,inspeksiya:инспекция,sanksiya:санкция,auksion:аукцион,kanselyariya:канцелярия,fransuz:француз,fransiya:франция,konstruksiya:конструкция,redaksiya:редакция,seksiya:секция,reaksiya:реакция,fraksiya:фракция,kolleksiya:коллекция,infeksiya:инфекция,direksiya:дирекция,retsept:рецепт,proyeksiya:проекция,korrupsiya:коррупция,opsion:опцион,stansiya:станция,distansiya:дистанция,kvitansiya:квитанция,vaksina:вакцина,litsenziya:лицензия,proporsiya:пропорция,konferensiya:конференция,tendensiya:тенденция,agentsiya:агенция,porsiya:порция,ventilatsiya:вентиляция,' +
    'oktabr:октябрь,sentabr:сентябрь,noyabr:ноябрь,dekabr:декабрь,yanvar:январь,fevral:февраль,aprel:апрель,iyun:июнь,iyul:июль,albom:альбом,film:фильм,filtr:фильтр,parol:пароль,rol:роль,rels:рельс,mebel:мебель,model:модель,motel:мотель,nikel:никель,asfalt:асфальт,batalyon:батальон,pavilyon:павильон,medalyon:медальон,kompyuter:компьютер,intervyu:интервью,kalsiy:кальций,palto:пальто,pult:пульт,pulpa:пульпа,sulfat:сульфат,ansambl:ансамбль,avtomobil:автомобиль,gospital:госпиталь,festival:фестиваль,spektakl:спектакль,avtomagistral:автомагистраль,magistral:магистраль,kontrol:контроль,panel:панель,tunnel:туннель,kabel:кабель,dizel:дизель,shtepsel:штепсель,patrul:патруль,kartel:картель,kreml:кремль,alp:альп,balzam:бальзам,gelmint:гельминт,delfin:дельфин,volt:вольт,kultivator:культиватор,kultura:культура,fakultet:факультет,multfilm:мультфильм,natija:натижа,rezultat:результат,sistema:система,' +
    'obyekt:объект,subyekt:субъект,syezd:съезд,syomka:съёмка,abyekt:объект,premyera:премьера,karyera:карьера,barer:барьер,atelye:ателье,portyera:портьера,pyesa:пьеса,shoir:шоир,feldsher:фельдшер,alpinist:альпинист,buldozer:бульдозер,realniy:реальный'
      .split(',').join(',');
  var DICT = LUGAT.split(',').filter(Boolean).map(function (x) { return x.split(':'); }).filter(function (x) { return x[1]; }).sort(function (a, b) { return b[0].length - a[0].length; });
  var QOSH = /^(ʼ|lar|ning|ni|ga|da|dan|dagi|gacha|cha|li|siz|chi|lik|i|im|ing|si|imiz|ingiz|lari|larni|larning|larga|larda|lardan|iga|ida|idan|ini|ining|dir|ku|mi|ham|ka|qa|sida|siga|sini|sining|sidan|langan|lash)*$/;
  function caseLike(src, w) { if (src.length > 1 && src === src.toUpperCase()) return w.toUpperCase(); return isUp(src[0]) ? w[0].toUpperCase() + w.slice(1) : w; }
  function raw(s) {
    var M = { a: 'а', b: 'б', d: 'д', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'х', y: 'й', z: 'з', c: 'с', 'ö': 'ў', 'ğ': 'ғ', 'ş': 'ш', 'ç': 'ч', 'ʼ': 'ъ' };
    var D = { ya: 'я', yu: 'ю', yo: 'ё', ye: 'е', ts: 'ц' }, r = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i], l = c.toLowerCase(), two = (l + (s[i + 1] || '')).toLowerCase(), prev = r[r.length - 1] || '', v;
      if (D[two]) { v = D[two]; if (two === 'ye' && /[бвгджзйклмнпрстфхцчшқғҳ]/i.test(prev)) v = 'ъе'; if (two === 'ts' && !/[aeiouö]/i.test(s[i - 1] || '')) { v = 'тс'; } i++; }
      else if (l === 'e') v = !prev || !/[а-яёўқғҳ]/i.test(prev) || /[аеёиоуэюяў]/i.test(prev) ? 'э' : 'е';
      else v = M[l];
      if (v === undefined) { r += c; continue; }
      r += c !== l ? (v.length > 1 && !isUp(s[i]) ? v[0].toUpperCase() + v.slice(1) : v.toUpperCase()) : v;
    }
    return r;
  }
  function l2k(s) {
    return l2y(s).replace(/[A-Za-zÖöĞğŞşÇçʼ]+/g, function (w) {
      var lw = w.toLowerCase();
      for (var i = 0; i < DICT.length; i++) {
        var d = DICT[i], st = l2y(d[0]);
        if (lw.indexOf(st) === 0) { var rest = w.slice(st.length); if (QOSH.test(y2l(rest.toLowerCase()))) { var k = d[1]; if (rest) k = k.replace(/ь$/, ''); return caseLike(w.slice(0, st.length), k) + raw(rest); } }
      }
      return raw(w).replace(/^ъ/, 'ъ');
    });
  }
  function aniqla(s) { var k = (s.match(/[а-яёўқғҳ]/gi) || []).length, l = (s.match(/[a-zöğşç]/gi) || []).length; if (k > l) return 'kirill'; return /[ÖöĞğŞşÇç]/.test(s) ? 'yangi' : 'lotin'; }
  function ogir(s, dan, ga) {
    if (dan === ga) return s;
    if (dan === 'kirill') return k2l(s, ga === 'yangi');
    if (ga === 'kirill') return l2k(s);
    return ga === 'yangi' ? l2y(s) : y2l(s);
  }
  var SOZ = { soz: soz, CUR: CUR, ogir: ogir, aniqla: aniqla, yangi: yangi, lugatSoni: DICT.length };
  if (typeof module !== 'undefined') module.exports = SOZ; else G.SOZ = SOZ;
})(this);
