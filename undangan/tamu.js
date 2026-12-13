(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var dasar = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  $('#alamat').value = dasar + 'surat.html?tema=joglo';
  $('#pesan').value = 'Kepada Yth. {nama},\n\nTanpa mengurangi rasa hormat, kami mengundang Anda di acara pernikahan kami. Undangan lengkap bisa dibuka di sini:\n{link}\n\nTerima kasih.';
  var hasilTeks = [];

  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('tampil'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('tampil'); }, 1800); }
  function salin(teks, pesan) {
    if (navigator.clipboard) navigator.clipboard.writeText(teks).then(function () { toast(pesan); }, function () { prompt('Salin:', teks); });
    else prompt('Salin:', teks);
  }
  function linkTamu(nama) {
    var a = $('#alamat').value.trim();
    try {
      var u = new URL(a, location.href); u.searchParams.set('to', nama); return u.toString();
    } catch (e) { return a + (a.indexOf('?') < 0 ? '?' : '&') + 'to=' + encodeURIComponent(nama); }
  }

  $('#buat').addEventListener('click', function () {
    var nama = $('#daftar').value.split('\n').map(function (s) { return s.replace(/[<>]/g, '').trim(); }).filter(Boolean).slice(0, 500);
    var ul = $('#hasil'); ul.innerHTML = ''; hasilTeks = [];
    if (!nama.length) { toast('Tulis minimal satu nama'); return; }
    nama.forEach(function (n) {
      var link = linkTamu(n);
      var pesan = $('#pesan').value.split('{nama}').join(n).split('{link}').join(link);
      hasilTeks.push(n + ': ' + link);
      var li = document.createElement('li');
      var b = document.createElement('b'); b.textContent = n;
      var u = document.createElement('p'); u.className = 'url'; u.textContent = link;
      var d = document.createElement('div'); d.className = 'dua';
      var s = document.createElement('button'); s.type = 'button'; s.className = 'tombol garis'; s.textContent = 'Salin link';
      s.addEventListener('click', function () { salin(link, 'Link ' + n + ' tersalin'); });
      var w = document.createElement('a'); w.className = 'tombol'; w.textContent = 'Kirim via WA'; w.target = '_blank'; w.rel = 'noopener';
      w.href = 'https://wa.me/?text=' + encodeURIComponent(pesan);
      d.appendChild(s); d.appendChild(w); li.appendChild(b); li.appendChild(u); li.appendChild(d); ul.appendChild(li);
    });
    $('#salinSemua').disabled = false;
    toast(nama.length + ' link jadi');
  });
  $('#salinSemua').addEventListener('click', function () { salin(hasilTeks.join('\n'), 'Semua link tersalin'); });
})();
