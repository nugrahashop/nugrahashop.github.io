/* Undangan v3.2: animasi scroll per section, ikon tergambar + idle, sulur progres, percikan ketuk */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var D = document, H = D.documentElement;
  H.classList.add('anim');
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var NS = 'http://www.w3.org/2000/svg';
  function svg(vb, isi, kelas) {
    var w = D.createElement('span'); w.innerHTML = '<svg viewBox="' + vb + '" aria-hidden="true" class="' + (kelas || '') + '">' + isi + '</svg>';
    return w.firstChild;
  }
  function acak(a, b) { return a + Math.random() * (b - a); }

  /* ---------- ikon judul section (sesuai makna) ---------- */
  var IKON = {
    'Menuju hari bahagia': ['ik-jam', '<circle cx="12" cy="12" r="8.5"/><path class="jarum" d="M12 12V7"/><path class="jarum-m" d="M12 12l3.5 2"/>'],
    'Acara': ['ik-cincin', '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path class="kilat" d="M12 3v3M10.5 4.5h3"/>'],
    'Cerita kami': ['ik-hati', '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>'],
    'Galeri': ['ik-kamera', '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle class="lensa" cx="12" cy="13" r="3.5"/>'],
    'Dresscode': ['ik-gantung', '<path d="M12 7a2 2 0 10-2-2"/><path d="M12 7v1.5L3.5 15a1 1 0 00.6 1.8h15.8a1 1 0 00.6-1.8L12 8.5"/>'],
    'Kartu masuk': ['ik-qr', '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><path class="pindai" d="M6 12h12"/>'],
    'Ucapan & kehadiran': ['ik-pesan', '<path d="M5 5h14a1 1 0 011 1v9a1 1 0 01-1 1h-7l-4 3v-3H5a1 1 0 01-1-1V6a1 1 0 011-1z"/><path class="hati-kecil" d="M12 13s-2.6-1.6-2.6-3.4a1.4 1.4 0 012.6-.8 1.4 1.4 0 012.6.8C14.6 11.4 12 13 12 13z"/>'],
    'Amplop digital': ['ik-hadiah', '<path d="M4 11h16v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9zM3 8h18v3H3zM12 8v13"/><path class="pita" d="M12 8C10 4 7 4.5 7.5 6.5S12 8 12 8zM12 8c2-4 5-3.5 4.5-1.5S12 8 12 8z"/>'],
    'Turut mengundang': ['ik-keluarga', '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 19c0-3 2.2-5 5-5s5 2 5 5M11 19c0-3 2.2-5 5-5s5 2 5 5"/>']
  };
  $$('.judul').forEach(function (h) {
    var t = h.textContent.trim(), ik = IKON[t];
    if (ik) { var s = svg('0 0 24 24', ik[1], 'ikon-judul ' + ik[0]); h.parentNode.insertBefore(s, h); }
    var o = svg('0 0 120 12', '<path d="M2 6h46M72 6h46"/><path d="M60 1.5l4.5 4.5L60 10.5 55.5 6z"/>', 'orn-judul');
    h.parentNode.insertBefore(o, h.nextSibling);
  });

  /* ---------- semua ikon garis: tergambar saat terlihat ---------- */
  var ikon = $$('svg').filter(function (s) { return !s.closest('.qr'); });
  ikon.forEach(function (s) {
    if (s.closest('.qr')) return;
    s.classList.add('ika');
    $$('path, circle, rect, line, polyline', s).forEach(function (p, i) { p.setAttribute('pathLength', '1'); p.style.setProperty('--k', i); });
    s.style.setProperty('--dl', acak(0, 3.2).toFixed(2) + 's');
  });

  /* ---------- pecah teks (per kata / per huruf) ---------- */
  function pecah(el, mode) {
    var t = el.textContent; el.textContent = ''; el.setAttribute('aria-label', t);
    var bagian = mode === 'huruf' ? t.split('') : t.split(/(\s+)/);
    var n = 0;
    bagian.forEach(function (b) {
      if (/^\s+$/.test(b)) { el.appendChild(D.createTextNode(b)); return; }
      var s = D.createElement('span'); s.className = 'kt'; s.textContent = b; s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', n++); el.appendChild(s);
    });
    return el;
  }
  pecah($('.tgl-sampul'), 'kata');
  pecah($('#tamuNama'), 'kata');
  pecah($('.trima'), 'huruf');

  /* kutipan: per baris (dihitung dari posisi kata) */
  var kutip = $('.kutip');
  if (kutip) {
    pecah(kutip, 'kata');
    var hitBaris = function () {
      var top = null, baris = -1;
      $$('.kt', kutip).forEach(function (w) { if (w.offsetTop !== top) { top = w.offsetTop; baris++; } w.style.setProperty('--b', baris); });
    };
    hitBaris(); if (D.fonts && D.fonts.ready) D.fonts.ready.then(hitBaris);
  }

  /* stagger */
  [['.hitung > div'], ['.galeri button'], ['.dress span'], ['.form > *'], ['.cerita li']].forEach(function (a) {
    $$(a[0]).forEach(function (el, i) { el.style.setProperty('--i', i); });
  });
  $$('.kartu.rv').forEach(function (el, i) { el.style.setProperty('--r', (i % 2 ? 3 : -3) + 'deg'); });

  /* ---------- pengamat: tambah .on saat terlihat ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); if (e.target.classList.contains('penutup')) hujanKelopak(); } });
  }, { threshold: .2, rootMargin: '0px 0px -6% 0px' });
  $$('.ika, .orn-judul, .kutip, .cerita, .penutup, .qr-kartu').forEach(function (el) { if (!el.closest('.sampul')) io.observe(el); });
  /* ikon di sampul tergambar saat sampul terbuka */
  var sampul = $('#sampul');
  new MutationObserver(function () {
    if (sampul.classList.contains('terbuka')) $$('.ika', sampul).forEach(function (s) { setTimeout(function () { s.classList.add('on'); }, 900); });
  }).observe(sampul, { attributes: true, attributeFilter: ['class'] });

  /* ---------- hitung mundur: detik berdenyut, menit berganti berkilau ---------- */
  function amati(sel, kelas) {
    var b = $(sel); if (!b) return; var kotak = b.parentNode;
    new MutationObserver(function () { kotak.classList.remove(kelas); void kotak.offsetWidth; kotak.classList.add(kelas); }).observe(b, { childList: true, characterData: true, subtree: true });
  }
  amati('[data-h="s"]', 'detak'); amati('[data-h="m"]', 'kilau');

  /* ---------- tombol musik: gelombang 3 bar ---------- */
  var mus = $('#musik');
  if (mus) { var g = D.createElement('span'); g.className = 'gel'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<i></i><i></i><i></i>'; mus.appendChild(g); }

  /* ---------- riak saat tombol ditekan ---------- */
  D.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.tombol, .chip, .mp-ig, .musik');
    if (!b) return;
    var r = b.getBoundingClientRect(), s = D.createElement('span'), d = Math.max(r.width, r.height) * 2;
    s.className = 'riak2'; s.style.width = s.style.height = d + 'px';
    s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
  }, { passive: true });

  /* ---------- percikan kelopak/kilau di titik ketukan ---------- */
  var aktifPercik = 0;
  function warnaAksen() { return getComputedStyle(H).getPropertyValue('--accent').trim() || '#c9a45c'; }
  D.addEventListener('pointerdown', function (e) {
    if (D.body.classList.contains('terkunci') || aktifPercik > 24) return;
    if (e.target.closest && e.target.closest('input, textarea, .layar, .galeri')) return;
    var c = warnaAksen(), n = 7;
    for (var i = 0; i < n; i++) {
      var p = D.createElement('i'); p.className = 'percik' + (i % 2 ? ' bulat' : '');
      p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px'; p.style.background = i % 3 ? c : '#fff6dc';
      D.body.appendChild(p); aktifPercik++;
      var a = (i / n) * 6.283 + acak(-.3, .3), jr = acak(26, 54);
      var an = p.animate([
        { transform: 'translate(-50%,-50%) scale(.4) rotate(0deg)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + Math.cos(a) * jr + 'px), calc(-50% + ' + (Math.sin(a) * jr + 14) + 'px)) scale(1) rotate(' + acak(-160, 160) + 'deg)', opacity: 0 }
      ], { duration: 700, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
      (function (el) { an.onfinish = function () { el.remove(); aktifPercik--; }; })(p);
    }
  }, { passive: true });

  /* ---------- penutup: kelopak turun 3 detik ---------- */
  function hujanKelopak() {
    var c = warnaAksen(), mulai = Date.now();
    var t = setInterval(function () {
      if (Date.now() - mulai > 3000) { clearInterval(t); return; }
      for (var k = 0; k < 2; k++) {
        var p = D.createElement('i'); p.className = 'percik jatuh'; p.style.left = acak(4, 96) + 'vw'; p.style.top = '-20px';
        p.style.background = Math.random() < .5 ? c : '#fff3e6'; D.body.appendChild(p);
        var dur = acak(2600, 3800), x = acak(-60, 60);
        var an = p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 0 }, { opacity: .9, offset: .1 },
          { transform: 'translate(' + x + 'px,' + (innerHeight + 40) + 'px) rotate(' + acak(180, 540) + 'deg)', opacity: .2 }], { duration: dur, easing: 'linear', fill: 'forwards' });
        (function (el) { an.onfinish = function () { el.remove(); }; })(p);
      }
    }, 140);
  }

  /* ---------- sulur progres di tepi kiri ---------- */
  var sul = D.createElementNS(NS, 'svg'); sul.setAttribute('class', 'sulur'); sul.setAttribute('aria-hidden', 'true');
  D.body.appendChild(sul);
  var batang, daun = [];
  function bangunSulur() {
    var h = innerHeight, d = 'M9 0', y;
    sul.setAttribute('viewBox', '0 0 18 ' + h);
    for (y = 0; y < h; y += 40) d += ' Q' + (y / 40 % 2 ? 15 : 3) + ' ' + (y + 20) + ' 9 ' + (y + 40);
    sul.innerHTML = '<path class="jalur" d="' + d + '"/><path class="isi" pathLength="1" d="' + d + '"/>';
    batang = sul.querySelector('.isi'); daun = [];
    for (y = 60; y < h - 20; y += 80) {
      var kiri = (y / 80) % 2 < 1, dd = kiri ? 'M9 ' + y + 'c-4-1-7-4-7-8 4 0 7 3 7 8z' : 'M9 ' + y + 'c4-1 7-4 7-8-4 0-7 3-7 8z';
      var p = D.createElementNS(NS, 'path'); p.setAttribute('d', dd); p.setAttribute('class', 'daun'); p.style.transformOrigin = '9px ' + y + 'px';
      sul.appendChild(p); daun.push({ el: p, y: y / h });
    }
    gulir();
  }
  /* ---------- parallax halus ---------- */
  var para = $$('.orn, .mp-orn, .ikon-hias, .ikon-judul').map(function (el) {
    return { el: el, f: el.classList.contains('orn') ? .18 : el.classList.contains('mp-orn') ? .1 : .06 };
  });
  var heroFoto = $('#fotoUtama'), geser = $('.geser'), jadwal = false;
  function gulir() {
    jadwal = false;
    var maks = Math.max(1, D.documentElement.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, scrollY / maks));
    if (batang) { batang.style.strokeDashoffset = (1 - p).toFixed(4); daun.forEach(function (d) { d.el.classList.toggle('tumbuh', d.y <= p + .002); }); }
    var vh = innerHeight;
    para.forEach(function (o) {
      var r = o.el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      o.el.style.translate = '0 ' + (((r.top + r.height / 2) - vh / 2) * -o.f).toFixed(1) + 'px';
    });
    if (heroFoto && scrollY < vh * 1.2) heroFoto.style.translate = '0 ' + (scrollY * .28).toFixed(1) + 'px';
    if (geser) geser.classList.toggle('pergi', scrollY > 40);
  }
  addEventListener('scroll', function () { if (!jadwal) { jadwal = true; requestAnimationFrame(gulir); } }, { passive: true });
  addEventListener('resize', bangunSulur);
  bangunSulur();
  /* sulur & penanda tampil setelah isi undangan dibuka */
  new MutationObserver(function () { if (!D.body.classList.contains('terkunci') && !D.body.classList.contains('isi-buka')) { D.body.classList.add('isi-buka'); gulir(); } })
    .observe(D.body, { attributes: true, attributeFilter: ['class'] });
})();
