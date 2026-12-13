/* Halaman jualan undangan: hanya 8 tema v4 (tema lama & gerbang sudah dihapus) */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var WA = '6285706077696';
  var TEMA = [
    ['joglo', 'Joglo Nusantara', 'Bunga menyibak, gerbang batu dan rumah joglo menyambut.'],
    ['marun', 'Marun Songket', 'Tirai kain songket terbuka, segel emas muncul.'],
    ['jawa', 'Jawa Keraton', 'Gunungan wayang, keris, dan gamelan, tanpa bunga.'],
    ['floral', 'Floral Blush', 'Karangan bunga blush mekar pelan-pelan.'],
    ['biru', 'Biru Kabut', 'Lapisan kabut menyibak di bukit pinus berembun.'],
    ['tropis', 'Taman Tropis', 'Daun monstera besar menyibak seperti pintu hutan.'],
    ['malam', 'Malam Berbintang', 'Bulan sabit terbit, lampion melayang naik.'],
    ['minimal', 'Minimalis Modern', 'Garis halus menggambar dirinya sendiri, bersih dan tenang.']
  ];
  var dasar = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  var st = { tema: 'joglo', nama: '' };
  var gerakMin = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('tampil'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('tampil'); }, 1800); }
  function salin(teks, pesan) {
    var ok = function () { toast(pesan); };
    if (navigator.clipboard) navigator.clipboard.writeText(teks).then(ok, function () { prompt('Salin link ini:', teks); });
    else prompt('Salin link ini:', teks);
  }
  function wa(teks) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(teks); }
  function namaTema(k) { for (var i = 0; i < TEMA.length; i++) if (TEMA[i][0] === k) return TEMA[i][1]; return k; }
  function urlDemo(lengkap, pilih) {
    var p = new URLSearchParams();
    p.set('tema', st.tema);
    if (pilih) p.set('pilih', '0');
    p.set('to', st.nama || 'Ibu Sari');
    return (lengkap ? dasar : '') + 'surat.html?' + p.toString();
  }
  function lihatHP() {
    var hp = document.querySelector('.hp'), r = hp.getBoundingClientRect();
    if (r.top < 60 || r.top > innerHeight * .5) window.scrollBy({ top: r.top - 72, behavior: gerakMin ? 'auto' : 'smooth' });
  }

  var wadah = $('#pilihTema');
  TEMA.forEach(function (t) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'kartu-pil';
    b.dataset.tema = t[0]; b.setAttribute('aria-pressed', t[0] === st.tema ? 'true' : 'false');
    var im = document.createElement('img'); im.src = 'kt-v4-' + t[0] + '.webp'; im.alt = ''; im.width = 240; im.height = 320; im.decoding = 'async';
    var s = document.createElement('span'); s.textContent = t[1];
    b.appendChild(im); b.appendChild(s);
    b.addEventListener('click', function () { st.tema = t[0]; perbarui(); lihatHP(); });
    wadah.appendChild(b);
  });

  function perbarui() {
    [].forEach.call(wadah.children, function (el) {
      var aktif = el.dataset.tema === st.tema;
      el.setAttribute('aria-pressed', aktif ? 'true' : 'false');
      if (aktif) {
        var kiri = el.offsetLeft - wadah.offsetLeft, kanan = kiri + el.offsetWidth;
        if (kiri < wadah.scrollLeft || kanan > wadah.scrollLeft + wadah.clientWidth)
          wadah.scrollTo({ left: kiri - 16, behavior: gerakMin ? 'auto' : 'smooth' });
      }
    });
    for (var i = 0; i < TEMA.length; i++) if (TEMA[i][0] === st.tema) $('#temaKet').textContent = TEMA[i][2];
    var fr = $('#demo'), baru = urlDemo(false, true);
    if (fr.getAttribute('src') !== baru) {
      fr.classList.add('pudar');
      setTimeout(function () {
        fr.onload = function () { fr.classList.remove('pudar'); };
        fr.src = baru;
        setTimeout(function () { fr.classList.remove('pudar'); }, 1500);
      }, 220);
    }
    $('#bukaPenuh').href = urlDemo(false, false);
    $('#orderTema').href = wa('Halo, saya mau pesan undangan digital tema ' + namaTema(st.tema) + '. Contoh yang saya pilih: ' + urlDemo(true, false));
  }

  $('#tombolCoba').addEventListener('click', function () {
    st.nama = $('#namaCoba').value.replace(/[<>]/g, '').trim().slice(0, 40);
    perbarui(); toast(st.nama ? 'Sampul sekarang menyapa ' + st.nama : 'Nama dikosongkan');
  });
  $('#namaCoba').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#tombolCoba').click(); });
  $('#bagikan').addEventListener('click', function () { salin(urlDemo(true, false), 'Link demo tersalin'); });

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa('Halo, saya mau tanya harga undangan digital.'); a.target = '_blank'; a.rel = 'noopener';
  });
  document.querySelectorAll('[data-wa-paket]').forEach(function (a) {
    a.href = wa('Halo, saya mau tanya harga undangan digital paket ' + a.getAttribute('data-wa-paket') + '.');
  });

  /* muncul pelan saat digeser */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !gerakMin) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('muncul'); io.unobserve(e.target); } });
    }, { threshold: .08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('muncul'); });
  }

  /* tombol WA melayang: muncul setelah hero, sembunyi dekat CTA akhir */
  var melayang = document.querySelector('.wa-melayang'), akhir = $('#pesan');
  function aturMelayang() {
    var lewat = scrollY > innerHeight * .9;
    var dekatAkhir = akhir && akhir.getBoundingClientRect().top < innerHeight * .85;
    melayang.classList.toggle('tampil', lewat && !dekatAkhir);
  }
  addEventListener('scroll', aturMelayang, { passive: true });
  aturMelayang();

  perbarui();
})();
