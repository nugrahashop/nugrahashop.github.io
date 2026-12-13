(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var T = window.TEMA, URUT = window.TEMA_URUT;
  var dasar = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  var st = { tema: 'jawa', v4: 'marun', warna: null, buka: null, nama: '' };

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
    if (st.v4) {
      p.set('tema', st.v4); p.set('pilih', '0');
      if (st.buka) p.set('buka', st.buka);
      p.set('to', st.nama || 'Ibu Sari');
      return (lengkap ? dasar : '') + 'surat.html?' + p.toString();
    }
    p.set('tema', st.tema);
    if (st.warna && st.warna !== T[st.tema].accent) p.set('warna', st.warna.replace('#', ''));
    if (st.buka && st.buka !== bukaDefault(st.tema)) p.set('buka', st.buka);
    if (st.nama) p.set('to', st.nama);
    return (lengkap ? dasar : '') + 'demo.html?' + p.toString();
  }

  function kartu(gbr, teks, aktif, klik) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'kartu-pil';
    b.setAttribute('aria-pressed', aktif ? 'true' : 'false');
    var im = document.createElement('img'); im.src = gbr; im.alt = ''; im.width = 240; im.height = 320; im.decoding = 'async';
    var t = document.createElement('span'); t.textContent = teks;
    b.appendChild(im); b.appendChild(t); b.addEventListener('click', function () { klik(); lihatHP(); }); return b;
  }
  function tandai(wadah, aktifIdx) {
    [].forEach.call(wadah.children, function (el, i) { el.setAttribute('aria-pressed', i === aktifIdx ? 'true' : 'false'); });
    var el = wadah.children[aktifIdx]; if (!el) return;
    var kiri = el.offsetLeft - wadah.offsetLeft, kanan = kiri + el.offsetWidth;
    if (kiri < wadah.scrollLeft || kanan > wadah.scrollLeft + wadah.clientWidth) wadah.scrollTo({ left: kiri - 16, behavior: 'smooth' });
  }
  function lihatHP() {
    var hp = document.querySelector('.hp'), r = hp.getBoundingClientRect();
    if (r.top < 60 || r.top > innerHeight * .5) window.scrollBy({ top: r.top - 72, behavior: 'smooth' });
  }
  var KUNCI_BUKA = Object.keys(window.PEMBUKA);
  function bangun() {
    var t = $('#pilihTema');
    (window.TEMA_V4_URUT || []).forEach(function (k) { var el = kartu('kt-v4-' + k + '.webp', window.TEMA_V4[k], false, function () { st.v4 = k; st.warna = null; st.buka = null; perbarui(); }); el.classList.add('baru'); t.appendChild(el); });
    URUT.forEach(function (k) { t.appendChild(kartu('kt-' + k + '.webp', T[k].nama, false, function () { st.v4 = null; st.tema = k; st.warna = null; st.buka = null; perbarui(); })); });
    var bk = $('#pilihBuka');
    KUNCI_BUKA.forEach(function (k) { bk.appendChild(kartu('th-' + k + '.webp', window.PEMBUKA[k], false, function () { st.buka = k; perbarui(); })); });
  }
  function gambar() {
    var nV4 = (window.TEMA_V4_URUT || []).length;
    tandai($('#pilihTema'), st.v4 ? window.TEMA_V4_URUT.indexOf(st.v4) : nV4 + URUT.indexOf(st.tema));
    tandai($('#pilihBuka'), st.v4 ? KUNCI_BUKA.indexOf(st.buka) : KUNCI_BUKA.indexOf(st.buka || bukaDefault(st.tema)));
    var w0 = $('#pilihWarna'); if (st.v4) { w0.innerHTML = ''; return; }
    var w = $('#pilihWarna'); w.innerHTML = '';
    var aktifW = st.warna || T[st.tema].accent;
    T[st.tema].warna.forEach(function (c, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.style.background = c;
      b.setAttribute('aria-label', 'Warna ' + (i + 1)); b.setAttribute('aria-pressed', c === aktifW ? 'true' : 'false');
      b.addEventListener('click', function () { st.warna = c; perbarui(); }); w.appendChild(b);
    });
  }
  function perbarui() {
    gambar();
    var fr = $('#demo'), baru = urlDemo(false);
    if (fr.getAttribute('src') !== baru) {
      fr.classList.add('pudar');
      setTimeout(function () { fr.onload = function () { fr.classList.remove('pudar'); }; fr.src = baru; setTimeout(function () { fr.classList.remove('pudar'); }, 1500); }, 220);
    }
    $('#bukaPenuh').href = urlDemo(false);
    $('#orderTema').href = wa('Halo, saya mau pesan undangan digital tema ' + (st.v4 ? window.TEMA_V4[st.v4] : T[st.tema].nama) + '. Contoh yang saya pilih: ' + urlDemo(true));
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

  document.querySelectorAll('[data-wa-paket]').forEach(function (a) {
    a.href = wa('Halo, saya mau tanya harga undangan digital paket ' + a.getAttribute('data-wa-paket') + '.');
  });

  bangun();
  perbarui();
})();
