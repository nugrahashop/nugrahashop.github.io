(function () {
  'use strict';
  var q = new URLSearchParams(location.search);
  var kunci = q.get('tema');
  if (['marun', 'biru', 'minimal', 'tropis', 'malam'].indexOf(kunci) > -1) { location.replace('surat.html' + location.search); return; }
  var T = window.TEMA[kunci] || window.TEMA.jawa;
  if (!window.TEMA[kunci]) kunci = 'jawa';
  var pembuka = window.PEMBUKA[q.get('buka')] ? q.get('buka') : T.buka;
  var warnaQ = (q.get('warna') || '').replace(/[^0-9a-fA-F]/g, '');
  var aksen = /^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(warnaQ) ? '#' + warnaQ : T.accent;
  var tamu = (q.get('to') || '').replace(/[<>]/g, '').trim().slice(0, 60) || 'Bapak/Ibu/Saudara/i';
  var gerakMin = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };

  /* warna */
  function terang(hex) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (r * 299 + g * 587 + b * 114) / 1000;
  }
  var root = document.documentElement.style;
  root.setProperty('--bg', T.bg); root.setProperty('--surface', T.surface); root.setProperty('--ink', T.ink);
  root.setProperty('--muted', T.muted); root.setProperty('--accent', aksen);
  root.setProperty('--on-accent', terang(aksen) > 150 ? '#1b1b1b' : '#ffffff');
  document.querySelector('meta[name=theme-color]').setAttribute('content', T.bg);
  document.body.classList.add('g-' + pembuka, 'pola-' + T.pola);
  var grupBunga = (window.BUNGA || []).indexOf(pembuka) > -1;
  if (grupBunga) document.body.classList.add('grup-bunga');
  document.body.classList.add('terkunci');

  /* isi teks */
  var isi = { hari: T.hari, kutip: T.kutip, sumber: T.sumber, tempatlengkap: T.tempat + ', ' + T.kota };
  document.querySelectorAll('[data-isi]').forEach(function (el) { el.textContent = isi[el.getAttribute('data-isi')] || ''; });
  $('#tamuNama').textContent = tamu;
  $('#pilNama').textContent = tamu;
  $('#sampulFoto').src = 'sp-' + kunci + '.webp';
  $('#qrNama').textContent = tamu;
  $('#fotoUtama').src = 'cp-' + kunci + '.webp';
  $('#fotoWanita').src = 'wn-' + kunci + '.webp';
  $('#fotoPria').src = 'pr-' + kunci + '.webp';
  var ORN = { jawa: 'tropis', floral: 'pink', mewah: 'putih', minang: 'merah', putih: 'putih' }[kunci] || 'pink';
  root.setProperty('--orn-l', 'url(dk-' + ORN + '-l.webp)'); root.setProperty('--orn-r', 'url(dk-' + ORN + '-r.webp)');
  T.dress.forEach(function (c) { var s = document.createElement('span'); s.style.background = c; $('#dress').appendChild(s); });

  /* peta & kalender */
  var tgl = T.tanggal.replace(/-/g, '');
  $('#tombolPeta').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(T.tempat + ' ' + T.kota);
  $('#tombolKalender').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Pernikahan Arya & Laras') +
    '&dates=' + tgl + 'T010000Z/' + tgl + 'T070000Z&location=' + encodeURIComponent(T.tempat + ', ' + T.kota) +
    '&details=' + encodeURIComponent('Akad 08.00 WIB, resepsi 11.00 WIB.');

  /* hitung mundur */
  var target = new Date(T.tanggal + 'T08:00:00+07:00').getTime();
  function hitung() {
    var d = Math.max(0, target - Date.now()) / 1000;
    var v = { d: Math.floor(d / 86400), h: Math.floor(d % 86400 / 3600), m: Math.floor(d % 3600 / 60), s: Math.floor(d % 60) };
    document.querySelectorAll('[data-h]').forEach(function (el) { var n = v[el.getAttribute('data-h')], t = String(n < 10 ? '0' + n : n);
      if (el.textContent !== t) { el.textContent = t; if (!gerakMin) { el.classList.remove('ganti'); void el.offsetWidth; el.classList.add('ganti'); } } });
  }
  hitung(); setInterval(hitung, 1000);

  /* galeri */
  var foto = ['cp-' + kunci + '.webp', 'g1.webp', 'g2.webp'];
  foto.forEach(function (src, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Lihat foto ' + (i + 1));
    var im = document.createElement('img'); im.src = src; im.alt = 'Foto ' + (i + 1); im.loading = 'lazy';
    b.appendChild(im); b.addEventListener('click', function () { bukaLayar(i); }); $('#galeri').appendChild(b);
    var big = document.createElement('img'); big.src = src; big.alt = ''; big.loading = 'lazy'; $('#layarTrack').appendChild(big);
  });
  function bukaLayar(i) {
    $('#layar').hidden = false;
    var tr = $('#layarTrack'); tr.scrollLeft = tr.clientWidth * i;
  }
  $('#layarTutup').addEventListener('click', function () { $('#layar').hidden = true; });

  /* QR kartu masuk */
  try {
    var qr = qrcode(0, 'M'); qr.addData(unescape(encodeURIComponent('UNDANGAN|arya-laras|' + tamu))); qr.make();
    $('#qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  } catch (e) { $('#qr').textContent = 'QR'; }

  /* toast */
  var tId;
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('tampil'); clearTimeout(tId); tId = setTimeout(function () { el.classList.remove('tampil'); }, 1600); }

  /* salin rekening */
  document.querySelectorAll('.salin').forEach(function (b) {
    b.addEventListener('click', function () {
      var teks = b.getAttribute('data-salin');
      var tx = b.querySelector('.teks-salin') || b;
      var ok = function () { b.classList.add('tersalin'); tx.textContent = 'Tersalin'; toast('Tersalin');
        setTimeout(function () { b.classList.remove('tersalin'); tx.textContent = 'Salin nomor'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(teks).then(ok, ok); else ok();
    });
  });

  /* RSVP demo (localStorage) */
  var simpanKey = 'undangan-demo-ucapan';
  var contoh = [
    { n: 'Dewi', h: 'Hadir', p: 'Selamat menempuh hidup baru, semoga selalu rukun.', c: 1 },
    { n: 'Andi', h: 'Belum pasti', p: 'Lancar sampai hari H ya, ikut bahagia.', c: 1 }
  ];
  function ambil() { try { return JSON.parse(localStorage.getItem(simpanKey)) || []; } catch (e) { return []; } }
  function tampilUcapan() {
    var ul = $('#ucapan'); ul.innerHTML = '';
    ambil().concat(contoh).forEach(function (u) {
      var li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'), p = document.createElement('p');
      b.textContent = u.n; s.className = 'label'; s.textContent = u.h + (u.c ? ' · contoh' : ''); p.textContent = u.p;
      li.appendChild(b); li.appendChild(s); li.appendChild(p); ul.appendChild(li);
    });
  }
  var hadir = 'Hadir';
  document.querySelectorAll('[data-hadir]').forEach(function (c) {
    c.addEventListener('click', function () {
      document.querySelectorAll('[data-hadir]').forEach(function (x) { x.classList.remove('aktif'); });
      c.classList.add('aktif'); hadir = c.getAttribute('data-hadir');
    });
  });
  if (tamu !== 'Bapak/Ibu/Saudara/i') $('#rNama').value = tamu;
  $('#rKirim').addEventListener('click', function () {
    var n = $('#rNama').value.trim(), p = $('#rPesan').value.trim();
    if (!n || !p) { toast('Isi nama dan ucapan dulu'); return; }
    var a = ambil(); a.unshift({ n: n.slice(0, 40), h: hadir, p: p.slice(0, 240) });
    try { localStorage.setItem(simpanKey, JSON.stringify(a.slice(0, 20))); } catch (e) {}
    $('#rPesan').value = ''; tampilUcapan(); toast('Terima kasih, ucapan terkirim');
  });
  tampilUcapan();

  /* reveal saat scroll */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('muncul'); io.unobserve(e.target); } });
  }, { threshold: .15 }) : null;
  document.querySelectorAll('section').forEach(function (s) {
    var daftar = [].slice.call(s.querySelectorAll('.rv')); if (s.classList.contains('rv')) daftar.unshift(s);
    daftar.forEach(function (el, i) { el.style.transitionDelay = (i * 75) + 'ms'; });
  });
  document.querySelectorAll('.rv, .mp, .mp-monogram').forEach(function (el) { io ? io.observe(el) : el.classList.add('muncul'); });

  /* musik */
  var lagu = $('#lagu'), tMusik = $('#musik');
  function setMusik(main) { tMusik.classList.toggle('main', main); }
  tMusik.addEventListener('click', function () { if (lagu.paused) { lagu.play().then(function () { setMusik(true); }, function () {}); } else { lagu.pause(); setMusik(false); } });

  /* gerbang: buka dengan ketuk gerbang atau pil */
  var DURASI = { gapura: 3000, bali: 3100, janur: 3000, pintu: 2900, kaca: 2800, besi: 3000, pohon: 3100, lengkung: 2850, wisteria: 3000, tirai: 2850,
    rimbun: 3100, bunga1: 3100, bunga2: 3100, bunga3: 3100, bunga4: 3100, bunga5: 3100 };
  var gerbang = $('#gerbang'), sudahBuka = false, lamaBuka = gerakMin ? 30 : (DURASI[pembuka] || 2700);
  document.documentElement.style.setProperty('--dur', (DURASI[pembuka] || 2700) / 1000 + 's');
  function bukaGerbang() {
    if (sudahBuka) return; sudahBuka = true;
    /* play() dipanggil di dalam ketukan supaya diizinkan browser; suara dinaikkan pelan */
    lagu.volume = 0; lagu.play().then(function () { setMusik(true); }, function () {});
    gerbang.classList.add('buka');
    $('#sampul').classList.add('mulai');
    setTimeout(function () { mulaiKelopak(pembuka === 'pohon' || pembuka === 'wisteria' || grupBunga ? 34 : 22); }, gerakMin ? 0 : lamaBuka * .2);
    setTimeout(function () { $('#sampul').classList.add('terbuka'); tMusik.hidden = false; }, gerakMin ? 30 : lamaBuka * .55);
    var v = 0, naik = setInterval(function () { v = Math.min(.7, v + .05); try { lagu.volume = v; } catch (e) {} if (v >= .7) clearInterval(naik); }, 150);
    setTimeout(function () {
      gerbang.classList.add('hilang');
      $('#tombolBuka').removeAttribute('tabindex'); $('#tombolBuka').focus({ preventScroll: true });
    }, lamaBuka + 80);
  }
  gerbang.addEventListener('click', bukaGerbang);
  gerbang.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bukaGerbang(); } });

  /* buka isi undangan */
  $('#tombolBuka').addEventListener('click', function () {
    if (lagu.paused) lagu.play().then(function () { setMusik(true); }, function () {});
    var main = $('#isi'); main.classList.add('tampil'); main.removeAttribute('aria-hidden');
    $('#sampul').classList.add('buka-isi');
    document.body.classList.remove('terkunci');
    window.scrollTo(0, 0);
    setTimeout(function () { $('#sampul').classList.add('selesai'); }, gerakMin ? 30 : 240);
  });

  /* kelopak / kilau */
  function mulaiKelopak(ledakan) {
    if (gerakMin || T.kelopak === 'none' || mulaiKelopak.jalan) return; mulaiKelopak.jalan = true;
    var cv = $('#kelopak'), cx = cv.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1);
    function ukur() { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
    ukur(); addEventListener('resize', ukur);
    var WARNA_BUNGA = { wisteria: ['#cdb9e8', '#a98fd0', '#f1eafb'], rimbun: ['#f4c6cf', '#ffffff', '#f7dde2', '#9fb89a'], bunga1: ['#ffffff', '#f2f4ee', '#b9cbb3'],
      bunga2: ['#f3b8c4', '#f8d3db', '#ffffff'], bunga3: ['#d4875c', '#e9c9a3', '#b8673f', '#f1e2cc'], bunga4: ['#8e1b2a', '#b3263a', '#e0c07a'], bunga5: ['#b9a2e3', '#9a7fd1', '#efe7fb'],
      pohon: ['#f6d3dc', '#ffffff', '#f2b8c6'], lengkung: ['#f4c6cf', '#ffffff', '#f7dde2'], kaca: ['#f6d6de', '#e6dcf3', '#ffffff'], besi: ['#ffffff', '#f3f1e8', '#c9d8c0'],
      gapura: ['#fffaf0', '#f8e3a6', '#ffffff'], bali: ['#fffaf0', '#f8e3a6', '#f4b860'], janur: ['#f7e7a1', '#f4a37a', '#ffffff'] };
    var warna = WARNA_BUNGA[pembuka] || { melati: ['#ffffff', '#f6efe0'], mawar: ['#f2c4c0', '#e9a9a4', '#f7dcd8'], emas: ['#e8cf8f', '#d4b06a', '#fff3cf'], putih: ['#ffffff', '#ececea'] }[T.kelopak] || ['#fff'];
    var kilau = T.kelopak === 'emas' && !WARNA_BUNGA[pembuka];
    var n = kilau ? 34 : 22, ps = [];
    for (var i = 0; i < n; i++) ps.push(baru(true));
    for (var k = 0; k < (ledakan || 0); k++) { var p = baru(false); p.x = W * (.3 + Math.random() * .4); p.y = -Math.random() * H * .4; p.vy *= 1.8; p.vx = (Math.random() - .5) * 2.2 * dpr; ps.push(p); }
    function baru(awal) {
      return { x: Math.random() * W, y: awal ? Math.random() * H : -20 * dpr, r: (kilau ? 1.5 + Math.random() * 2.2 : 5 + Math.random() * 6) * dpr,
        vy: (0.35 + Math.random() * 0.6) * dpr, vx: (Math.random() - .5) * .4 * dpr, a: Math.random() * 6.28, va: (Math.random() - .5) * .03,
        c: warna[Math.floor(Math.random() * warna.length)], f: Math.random() * 6.28 };
    }
    var akhir = Date.now() + 25000;
    (function langkah() {
      cx.clearRect(0, 0, W, H);
      ps.forEach(function (p, i) {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / (40 * dpr) + p.f) * .5 * dpr; p.vx *= .995; p.a += p.va; p.f += .05;
        if (p.y > H + 20 * dpr || p.x < -40 * dpr || p.x > W + 40 * dpr) { if (Date.now() < akhir || i < (kilau ? 12 : 8)) ps[i] = baru(false); else p.mati = true; }
        if (p.mati) return;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c;
        if (kilau) { cx.globalAlpha = .5 + .5 * Math.sin(p.f); cx.beginPath(); cx.arc(0, 0, p.r, 0, 6.28); cx.fill(); }
        else { cx.globalAlpha = .85; cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * .6, 0, 0, 6.28); cx.fill(); }
        cx.restore();
      });
      if (ps.some(function (p) { return !p.mati; })) requestAnimationFrame(langkah); else cx.clearRect(0, 0, W, H);
    })();
  }
})();
