/* JPEG sahifalardan PDF yigʻuvchi (kutubxonasiz). P: [{pw,ph,x,y,w,h,iw,ih,j:Uint8Array}] */
function PDFYOZ(P) {
  var enc = new TextEncoder(), parts = [], pos = 0, off = [];
  function put(d) { var b = typeof d === 'string' ? enc.encode(d) : d; parts.push(b); pos += b.length; }
  function obj(n, s) { off[n] = pos; put(n + ' 0 obj\n' + s + '\nendobj\n'); }
  function f(n) { return (+n).toFixed(2); }
  put('%PDF-1.4\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, '<</Type/Catalog/Pages 2 0 R>>');
  obj(2, '<</Type/Pages/Count ' + P.length + '/Kids[' + P.map(function (_, i) { return (3 + i * 3) + ' 0 R'; }).join(' ') + ']>>');
  P.forEach(function (p, i) {
    var n = 3 + i * 3, c = 'q ' + f(p.w) + ' 0 0 ' + f(p.h) + ' ' + f(p.x) + ' ' + f(p.ph - p.y - p.h) + ' cm /I Do Q';
    obj(n, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + f(p.pw) + ' ' + f(p.ph) + ']/Resources<</XObject<</I ' + (n + 2) + ' 0 R>>>>/Contents ' + (n + 1) + ' 0 R>>');
    obj(n + 1, '<</Length ' + c.length + '>>\nstream\n' + c + '\nendstream');
    off[n + 2] = pos; put((n + 2) + ' 0 obj\n<</Type/XObject/Subtype/Image/Width ' + p.iw + '/Height ' + p.ih + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + p.j.length + '>>\nstream\n'); put(p.j); put('\nendstream\nendobj\n');
  });
  var N = 3 + P.length * 3, x = pos, s = 'xref\n0 ' + N + '\n0000000000 65535 f \n';
  for (var i = 1; i < N; i++) s += ('000000000' + off[i]).slice(-10) + ' 00000 n \n';
  put(s + 'trailer\n<</Size ' + N + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF');
  return new Blob(parts, { type: 'application/pdf' });
}
