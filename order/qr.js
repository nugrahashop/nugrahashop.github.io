(function () {
  var $ = function (id) { return document.getElementById(id); };
  var C = window.CONFIG || {}, kode = new URLSearchParams(location.search).get('t') || C.toko || 'kopi';
  var T = (window.TOKO && (TOKO[kode] || TOKO.kopi)) || { nama: '' };
  var awal = location.href.replace(/qr\.html.*$/, 'toko.html') + (C.menuCSV ? '' : '?t=' + kode);
  $('link').value = awal; $('nama').value = T.nama || '';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function svg(teks) { var q = qrcode(0, 'M'); q.addData(teks); q.make(); return q.createSvgTag({ cellSize: 4, margin: 4, scalable: true }); }
  function tambah(url, k, v) { return url + (url.indexOf('?') > -1 ? '&' : '?') + k + '=' + encodeURIComponent(v); }
  function buat() {
    var link = $('link').value.trim() || awal, nama = $('nama').value.trim(), n = Math.max(0, Math.min(60, +$('jml').value || 0));
    var h = '<article class="kartu besar"><div class="qr">' + svg(link) + '</div><div><h2>' + esc(nama || 'Pesan online') + '</h2><p>Scan untuk lihat menu dan pesan lewat WhatsApp.</p><small class="url">' + esc(link) + '</small></div></article>';
    for (var i = 1; i <= n; i++) {
      var u = tambah(link, 'meja', i);
      h += '<article class="kartu"><div class="qr">' + svg(u) + '</div><b class="toko">' + esc(nama) + '</b><span class="meja">Meja ' + i + '</span><span class="ajak">Scan, pilih menu, kirim lewat WhatsApp</span></article>';
    }
    $('lembar').innerHTML = h;
  }
  ['link', 'nama', 'jml'].forEach(function (id) { $(id).addEventListener('change', buat); });
  $('segar').addEventListener('click', buat);
  $('cetak').addEventListener('click', function () { buat(); window.print(); });
  buat();
})();
