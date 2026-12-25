/* Yutuq nishonlari va manzillar rasmlari — oʻzimiz chizgan sodda chiziqli tasvirlar (120×120) */
(function () {
  var I = '#17306B', T = '#2BA6A6', S = '#F2C98B', C = '#F08A6B', W = '#FFFFFF', B = '#9CC3F5';
  var st = ' stroke="' + I + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  function p(d, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + st + '/>'; }
  function r(x, y, w, h, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (f || 'none') + '"' + st + '/>'; }
  function gumbaz(x, y, k, f) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + p('M-14 0C-18-12-8-20 0-27C8-20 18-12 14 0Z', f || T) + p('M-5 0C-7-10-3-18 0-26M5 0C7-10 3-18 0-26') + p('M0-27V-33') + '</g>'; }
  function peshtoq(x, y, w, h, f) { var a = w * .28; return r(x, y, w, h, f || S) + p('M' + (x + w / 2 - a) + ' ' + (y + h) + 'V' + (y + h * .5) + 'Q' + (x + w / 2 - a) + ' ' + (y + h * .3) + ' ' + (x + w / 2) + ' ' + (y + h * .16) + 'Q' + (x + w / 2 + a) + ' ' + (y + h * .3) + ' ' + (x + w / 2 + a) + ' ' + (y + h * .5) + 'V' + (y + h) + 'Z', T); }
  var yer = '<path d="M0 98H120V120H0Z" fill="' + S + '"/>' + p('M0 98H120'), quyosh = '<circle cx="92" cy="26" r="8" fill="' + C + '"' + st + '/>', bulut = p('M24 34h20a5 5 0 0 0-2-9 8 8 0 0 0-15-1 6 6 0 0 0-3 10Z', W);
  var R = {
    registon: quyosh + bulut + r(11, 44, 5, 54, S) + r(104, 44, 5, 54, S) + peshtoq(20, 58, 24, 40) + peshtoq(76, 58, 24, 40) + gumbaz(49, 62, .5) + gumbaz(71, 62, .5) + peshtoq(46, 48, 28, 50) + yer + p('M10 44h7M103 44h7'),
    kalon: bulut + quyosh + p('M46 98L51 34H69L74 98Z', S) + p('M48 34L50 24H70L72 34Z', C) + p('M54 24L60 14L66 24Z', T) + p('M50 46H70M49 58H71M48 70H72M47 84H73') + r(12, 80, 32, 18, S) + gumbaz(28, 80, .55) + r(78, 80, 32, 18, S) + gumbaz(94, 80, .55) + yer,
    ichan: quyosh + p('M38 98L43 40H77L82 98Z', T) + p('M42 50H78M41 62H79M40 76H80M39 88H81') + p('M43 50l6 12 6-12 6 12 6-12 6 12 4-8M41 76l7 12 7-12 7 12 7-12 7 12', 'none') + '<ellipse cx="60" cy="40" rx="17" ry="4" fill="' + S + '"' + st + '/>' + p('M0 98V80h6v-6h6v6h8v-6h6v6h8v18M86 98V80h8v-6h6v6h8v-6h6v6h6v18', S) + yer,
    teleminora: bulut + quyosh + p('M60 10V40') + p('M56 40h8l2 12H54Z', C) + r(50, 52, 20, 6, B) + p('M57 58L54 98M63 58L66 98') + p('M56 72L34 98M64 72L86 98M57 84L47 98M63 84L73 98') + p('M55 66H65M54 80H66') + yer,
    chorsu: quyosh + p('M14 98C14 62 34 44 60 38C86 44 106 62 106 98Z', T) + p('M60 38V30M60 38C44 52 38 74 36 98M60 38C76 52 82 74 84 98M60 38V98M22 74Q60 60 98 74M15 88Q60 76 105 88') + p('M50 98V88a10 10 0 0 1 20 0V98Z', S) + yer,
    oqsaroy: bulut + quyosh + p('M18 98V30L36 26V98Z', S) + p('M102 98V34L84 30V98Z', S) + p('M36 58Q40 46 46 40M84 60Q82 50 76 44') + p('M18 44H36M18 60H36M18 76H36M84 46H102M84 62H102M84 78H102', T) + p('M22 50l5-4 5 4-5 4ZM88 54l5-4 5 4-5 4ZM22 68l5-4 5 4-5 4ZM88 70l5-4 5 4-5 4Z', B) + yer,
    chimyon: quyosh + p('M-4 98L34 40L52 66L74 26L124 98Z', B) + p('M34 40L24 56L32 54L38 60L44 54ZM74 26L62 47L70 45L77 52L84 44L88 46Z', W) + p('M0 98Q30 80 60 92T120 88V98Z', T) + p('M22 98V88M22 74l-7 14h14ZM100 98V88M100 74l-7 14h14Z', T) + yer,
    moynoq: quyosh + bulut + p('M16 72H98L88 94H28Z', C) + r(36, 54, 24, 18, W) + r(42, 59, 6, 6, B) + r(51, 59, 6, 6, B) + p('M70 72V34M70 38L88 56M70 38L54 54') + p('M24 80H92') + p('M0 98Q20 88 40 95T80 93T120 96V98Z', S) + yer,
    ark: bulut + quyosh + p('M4 98L10 56H42V98ZM116 98L110 56H78V98Z', S) + p('M10 56v-5h5v5h6v-5h5v5h6v-5h5v5h5M110 56v-5h-5v5h-6v-5h-5v5h-6v-5h-5v5h-5') + p('M42 98V44H54V98ZM66 98V44H78V98Z', S) + r(54, 60, 12, 38, T) + p('M42 44C42 36 54 36 54 44ZM66 44C66 36 78 36 78 44Z', C) + r(54, 50, 12, 10, W) + yer,
    fayoztepa: quyosh + bulut + r(26, 84, 68, 14, S) + r(34, 74, 52, 10, S) + p('M38 74C38 50 48 42 60 42C72 42 82 50 82 74Z', W) + r(54, 34, 12, 8, C) + p('M60 34V20M53 30h14M55 25h10') + p('M42 62Q60 56 78 62') + yer,
    nurota: quyosh + p('M0 98L26 52L48 74L70 46L120 98Z', S) + p('M54 60h8v-8h6v8h8v14H54Z', C) + p('M12 98C20 84 100 84 108 98C112 112 8 112 12 98Z', B) + p('M34 98q6-5 12 0M56 102q6-5 12 0M78 97q6-5 12 0') + p('M46 90q5-6 12 0l4-3v6l-4-3q-7 6-12 0Z', C),
    atlas: '<g' + st + '>' + '<path d="M10 10H110V110H10Z" fill="' + W + '"/><path d="M10 10h20q8 25 0 50t0 50H10ZM50 10h20q8 25 0 50t0 50H50q-8-25 0-50t0-50ZM90 10h20V110H90q-8-25 0-50t0-50Z" fill="' + C + '"/><path d="M40 20q8 14 0 28q-8-14 0-28ZM40 62q8 14 0 28q-8-14 0-28ZM80 20q8 14 0 28q-8-14 0-28ZM80 62q8 14 0 28q-8-14 0-28Z" fill="' + T + '"/><path d="M60 26q7 12 0 24q-7-12 0-24ZM60 70q7 12 0 24q-7-12 0-24ZM20 40q6 10 0 20q-6-10 0-20ZM100 40q6 10 0 20q-6-10 0-20Z" fill="' + S + '"/></g>'
  };
  R.kol = quyosh + bulut + p('M0 62L24 50L46 60L74 46L120 62V72H0Z', S) + '<path d="M0 66H120V120H0Z" fill="' + B + '"/>' + p('M0 66H120') + p('M20 80q8-5 16 0M60 78q8-5 16 0M36 94q8-5 16 0M80 96q8-5 16 0') + p('M52 90H86L80 98H58Z', C) + p('M68 90V66L84 86H68', W) + p('M8 104V84M14 106V80M20 106V88', T);
  R.qoqon = quyosh + bulut + r(8, 62, 104, 36, S) + peshtoq(44, 48, 32, 50) + r(8, 46, 8, 52, T) + r(104, 46, 8, 52, T) + r(34, 52, 8, 46, T) + r(78, 52, 8, 46, T) + gumbaz(12, 46, .35, C) + gumbaz(108, 46, .35, C) + gumbaz(38, 52, .35, C) + gumbaz(82, 52, .35, C) + p('M20 98V82a5 5 0 0 1 10 0V98M90 98V82a5 5 0 0 1 10 0V98', T) + yer;
  R.zomin = quyosh + p('M0 98L30 54L58 80L86 40L120 98Z', B) + [18, 42, 66, 92, 108].map(function (x, i) { var y = i % 2 ? 96 : 100; return p('M' + x + ' ' + y + 'V' + (y - 8) + 'M' + x + ' ' + (y - 44) + 'l-11 20h5l-9 16h30l-9-16h5Z', T); }).join('') + yer;
  var n = 0;
  window.MANZIL = function (id, ochiq) {
    var c = 'mz' + (++n), k = ochiq === false;
    return '<svg viewBox="0 0 120 120" aria-hidden="true"' + (k ? ' style="filter:grayscale(1);opacity:.38"' : '') + '><defs><clipPath id="' + c + '"><circle cx="60" cy="60" r="56"/></clipPath></defs><circle cx="60" cy="60" r="56" fill="#E6F0FF"/><g clip-path="url(#' + c + ')">' + (R[id] || '') + '</g><circle cx="60" cy="60" r="56" fill="none" stroke="#17306B" stroke-width="3"/></svg>';
  };
  window.MANZIL.ids = Object.keys(R);
})();
