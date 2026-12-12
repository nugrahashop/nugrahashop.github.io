(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var T = window.TEMA, URUT = window.TEMA_URUT;
  var dasar = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  var st = { tema: 'jawa', warna: null, buka: null, nama: '' };

  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('tampil'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('tampil'); }, 1800); }
  function salin(teks, pesan) {
    var ok = function () { toast(pesan); };
    if (navigator.clipboard) navigator.clipboard.writeText(teks).then(ok, function () { prompt('Salin link ini:', teks); });
    else prompt('Salin link ini:', teks);
  }
  function wa(teks) { return 'https://wa.me/' + window.WA_NOMOR + '?text=' + encodeURIComponent(teks); }
  function bukaDefault(k) { return T[k].buka; }
  function urlDemo(lengkap) {
    var p = new URLSearchParams();
    p.set('tema', st.tema);
    if (st.warna && st.warna !== T[st.tema].accent) p.set('warna', st.warna.replace('#', ''));
    if (st.buka && st.buka !== bukaDefault(st.tema)) p.set('buka', st.buka);
    if (st.nama) p.set('to', st.nama);
    return (lengkap ? dasar : '') + 'demo.html?' + p.toString();
  }

  function chip(teks, aktif, klik) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = teks;
    b.setAttribute('aria-pressed', aktif ? 'true' : 'false'); b.addEventListener('click', klik); return b;
  }
  function gambar() {
    var t = $('#pilihTema'); t.innerHTML = '';
    URUT.forEach(function (k) { t.appendChild(chip(T[k].nama, k === st.tema, function () { st.tema = k; st.warna = null; st.buka = null; perbarui(); })); });
    var w = $('#pilihWarna'); w.innerHTML = '';
    var aktifW = st.warna || T[st.tema].accent;
    T[st.tema].warna.forEach(function (c, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.style.background = c;
      b.setAttribute('aria-label', 'Warna ' + (i + 1)); b.setAttribute('aria-pressed', c === aktifW ? 'true' : 'false');
      b.addEventListener('click', function () { st.warna = c; perbarui(); }); w.appendChild(b);
    });
    var bk = $('#pilihBuka'); bk.innerHTML = '';
    var aktifB = st.buka || bukaDefault(st.tema);
    Object.keys(window.PEMBUKA).forEach(function (k) { bk.appendChild(chip(window.PEMBUKA[k], k === aktifB, function () { st.buka = k; perbarui(); })); });
  }
  function perbarui() {
    gambar();
    var fr = $('#demo'), baru = urlDemo(false);
    if (fr.getAttribute('src') !== baru) {
      fr.classList.add('pudar');
      setTimeout(function () { fr.onload = function () { fr.classList.remove('pudar'); }; fr.src = baru; setTimeout(function () { fr.classList.remove('pudar'); }, 1500); }, 220);
    }
    $('#bukaPenuh').href = urlDemo(false);
    $('#orderTema').href = wa('Halo, saya mau pesan undangan digital tema ' + T[st.tema].nama + '. Contoh yang saya pilih: ' + urlDemo(true));
  }

  $('#tombolCoba').addEventListener('click', function () {
    st.nama = $('#namaCoba').value.replace(/[<>]/g, '').trim().slice(0, 40);
    perbarui(); toast(st.nama ? 'Sampul sekarang menyapa ' + st.nama : 'Nama dikosongkan');
  });
  $('#namaCoba').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#tombolCoba').click(); });
  $('#bagikan').addEventListener('click', function () { salin(urlDemo(true), 'Link demo tersalin'); });

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa('Halo, saya mau tanya harga undangan digital.'); a.target = '_blank'; a.rel = 'noopener';
  });

  /* katalog tema */
  var grid = $('#gridTema');
  URUT.forEach(function (k) {
    var c = document.createElement('article'); c.className = 'kartu-tema';
    var im = document.createElement('img'); im.src = 'kt-' + k + '.webp'; im.alt = 'Ilustrasi tema ' + T[k].nama; im.loading = 'lazy'; im.width = 480; im.height = 640;
    var d = document.createElement('div'), h = document.createElement('h3'), b = document.createElement('button');
    h.textContent = T[k].nama; b.type = 'button'; b.className = 'tombol garis'; b.textContent = 'Coba di demo';
    b.addEventListener('click', function () { st.tema = k; st.warna = null; st.buka = null; perbarui(); document.querySelector('.panggung').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    d.appendChild(h); d.appendChild(b); c.appendChild(im); c.appendChild(d); grid.appendChild(c);
  });

  perbarui();
})();
