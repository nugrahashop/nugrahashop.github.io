/* Undangan v4: 6 tema, pembuka khusus per tema, fitur v4 (QR, kado, cerita, ucapan live, kalender, ID/EN) */
(function () {
  'use strict';
  var CONFIG = { SHEETS_URL: '' }; /* isi URL Web App Google Apps Script milik mempelai untuk ucapan & RSVP asli */
  var q = new URLSearchParams(location.search);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var gerakMin = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  function keAtas() { /* lompat ke atas seketika, tanpa perjalanan scroll (scroll-behavior smooth) */
    var de = document.documentElement, lama = de.style.scrollBehavior;
    de.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    requestAnimationFrame(function () { window.scrollTo(0, 0); de.style.scrollBehavior = lama; });
  }
  var diFrame = window.self !== window.top;

  var FONT = 'https://fonts.googleapis.com/css2?display=swap&family=';
  var TEMA4 = {
    marun: { nama: 'Marun Songket', ket: 'Merah marun, songket, benang emas', buka: 'lipat', foto: 'minang',
      font: FONT + 'Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Cormorant+SC:wght@500;600',
      tgl: '2027-08-14', hari: ['Sabtu, 14 Agustus 2027', 'Saturday, 14 August 2027'], pendek: '14 . 08 . 2027',
      jam: ['08.00 WIB', '11.00 WIB'], tempat: 'Pendopo Kencana', alamat: 'Jl. Contoh Merdeka No. 8, Palembang', kota: 'Palembang',
      kutip: ['Kami tidak sedang mencari yang sempurna. Kami memilih untuk saling menjaga, setiap hari, sampai seterusnya.', 'We were never looking for perfect. We chose to look after each other, every day, for always.'], sumber: 'Arya & Laras',
      kelopak: ['#ffffff', '#f6efe0', '#f3e6c8'], warnaUI: '#7a1e2c', baru: true, terus: true,
      dress: [['#7a1e2c','Marun'],['#c9a467','Emas'],['#e9dcc1','Krem'],['#2f5d50','Hijau zamrud'],['#5a2340','Ungu tua']] },
    biru: { nama: 'Biru Kabut', ket: 'Kabut, bukit pinus, embun, bulan pucat', buka: 'kabut', foto: 'floral',
      font: FONT + 'Allura&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Cormorant+SC:wght@500',
      tgl: '2027-09-19', hari: ['Minggu, 19 September 2027', 'Sunday, 19 September 2027'], pendek: '19 . 09 . 2027',
      jam: ['09.00 WIB', '11.30 WIB'], tempat: 'Rumah Kabut Garden', alamat: 'Jl. Contoh Lembah No. 3, Lembang, Bandung Barat', kota: 'Lembang',
      kutip: ['Seperti kabut pagi yang pelan-pelan tersingkap, kami menemukan jalan pulang di satu sama lain.', 'Like morning mist slowly lifting, we found our way home in each other.'], sumber: 'Arya & Laras',
      kelopak: ['#ffffff', '#e6eef5', '#cfdce8'], warnaUI: '#3f5873', baru: true, terus: true,
      dress: [['#a8bfd4','Biru debu'],['#c9d4c0','Sage'],['#e8eef4','Biru kabut'],['#8aa1b8','Biru baja'],['#d9c7a7','Champagne']] },
    jawa: { nama: 'Jawa Keraton', ket: 'Sogan, emas, wayang dan gamelan', buka: 'gunungan', foto: 'jawa',
      font: FONT + 'Cinzel:wght@500;600&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500',
      tgl: '2027-03-20', hari: ['Sabtu, 20 Maret 2027', 'Saturday, 20 March 2027'], pendek: '20 . 03 . 2027',
      jam: ['08.00 WIB', '11.00 WIB'], tempat: 'Pendopo Sekar Arum', alamat: 'Jl. Contoh Keraton No. 21, Yogyakarta', kota: 'Yogyakarta',
      kutip: ['Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.', 'And among His signs is that He created for you spouses from among yourselves, so that you may find tranquility in them, and He placed between you affection and mercy.'], sumber: 'QS. Ar-Rum: 21',
      kelopak: ['#e8cf8f', '#d4b06a', '#fff3cf'], kilau: true, warnaUI: '#a07a36', baru: true, terus: true,
      dress: [['#5a3a22','Sogan'],['#c9a467','Emas'],['#e9dcc1','Krem'],['#6b7a3f','Hijau lumut'],['#8c3b2e','Merah bata']] },
    minimal: { nama: 'Minimalis Modern', ket: 'Garis geometris, lengkung, huruf besar', buka: 'geser', foto: 'putih',
      font: FONT + 'Playfair+Display:ital,wght@0,500;0,600;1,500&family=Plus+Jakarta+Sans:wght@400;500;600',
      tgl: '2027-07-10', hari: ['Sabtu, 10 Juli 2027', 'Saturday, 10 July 2027'], pendek: '10.07.27',
      jam: ['10.00 WIB', '12.00 WIB'], tempat: 'Ruang Teduh Hall', alamat: 'Jl. Contoh Raya No. 45, Surabaya', kota: 'Surabaya',
      kutip: ['Hal-hal kecil yang kami lalui berdua akhirnya membawa kami ke hari ini.', 'All the small things we shared led us to this day.'], sumber: 'Arya & Laras',
      kelopak: ['#ffffff', '#e6ead9', '#cfd8bd'], warnaUI: '#1d1d1b', baru: true, terus: true,
      dress: [['#1d1d1b','Hitam'],['#8a9a7b','Sage'],['#d9d6cf','Abu terang'],['#b8a88f','Taupe'],['#7d6a55','Cokelat lembut']] },
    tropis: { nama: 'Taman Tropis', ket: 'Monstera, palma, kamboja, nuansa Bali', buka: 'daun', foto: 'floral',
      font: FONT + 'Alex+Brush&family=Lora:ital,wght@0,400;0,500;1,400&family=Plus+Jakarta+Sans:wght@400;600',
      tgl: '2027-05-22', hari: ['Sabtu, 22 Mei 2027', 'Saturday, 22 May 2027'], pendek: '22 . 05 . 2027',
      jam: ['15.00 WITA', '17.00 WITA'], tempat: 'Taman Kamboja Villa', alamat: 'Jl. Contoh Sawah No. 7, Ubud, Bali', kota: 'Ubud',
      kutip: ['Di antara hijau daun dan wangi kamboja, kami mengikat janji yang sederhana: tumbuh bersama.', 'Among green leaves and frangipani, we make a simple promise: to grow together.'], sumber: 'Arya & Laras',
      kelopak: ['#ffffff', '#fff6d8', '#f7e08a'], warnaUI: '#2f5d46', baru: true, terus: true,
      dress: [['#2f5d46','Hijau daun'],['#d9a441','Kuning kamboja'],['#f3e3cf','Krem'],['#e8b4b8','Blush'],['#7fb069','Hijau muda']] },
    malam: { nama: 'Malam Berbintang', ket: 'Navy, emas, bulan, lampion, bintang', buka: 'bulan', foto: 'mewah',
      font: FONT + 'Marcellus&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,500;1,500',
      tgl: '2027-10-16', hari: ['Sabtu, 16 Oktober 2027', 'Saturday, 16 October 2027'], pendek: '16 . 10 . 2027',
      jam: ['16.00 WIB', '19.00 WIB'], tempat: 'Grand Ballroom Lumina', alamat: 'Jl. Contoh Bintang No. 1, Jakarta Selatan', kota: 'Jakarta',
      kutip: ['Ada banyak malam yang indah, tapi malam ini ingin kami rayakan bersama orang-orang tersayang.', 'There are many beautiful nights, but this one we want to celebrate with the people we love.'], sumber: 'Arya & Laras',
      kelopak: ['#e8cf8f', '#fff3cf', '#d4b06a'], bintang: true, warnaUI: '#d4b06a', baru: true, terus: true,
      dress: [['#0e1d3b','Navy'],['#d4b06a','Emas'],['#e8cf8f','Emas muda'],['#5a6b8a','Biru abu'],['#8c5a6b','Mawar tua']] },
    floral: { nama: 'Floral Blush', ket: 'Krem, blush, sage, karangan bunga', buka: 'pintubunga', foto: 'floral', baru: true,
      font: FONT + 'Allura&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Cormorant+SC:wght@500;600',
      tgl: '2027-11-20', hari: ['Sabtu, 20 November 2027', 'Saturday, 20 November 2027'], pendek: '20 . 11 . 2027',
      jam: ['09.00 WIB', '11.30 WIB'], tempat: 'Taman Kenanga Hall', alamat: 'Jl. Contoh Melati No. 5, Bandung', kota: 'Bandung',
      kutip: ['Seperti bunga yang mekar pada waktunya, cinta kami tumbuh pelan-pelan dan kini siap dirayakan bersama kalian.', 'Like flowers blooming in their season, our love grew slowly and is now ready to be celebrated with you.'], sumber: 'Arya & Laras',
      kelopak: ['#f3c6cf', '#e8a7b8', '#f7e3e0', '#ffffff'], terus: true, warnaUI: '#b76e79',
      dress: [['#e8b4b8', 'Blush'], ['#c9d4c0', 'Sage'], ['#d9c7a7', 'Champagne'], ['#a8bfd4', 'Biru debu'], ['#c98b86', 'Mawar tua']] },
    joglo: { nama: 'Joglo Nusantara', ket: 'Joglo, hijau rimba, marun emas', buka: 'joglo', foto: 'jawa', baru: true,
      font: FONT + 'Great+Vibes&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Cinzel:wght@500;600',
      tgl: '2027-12-11', hari: ['Sabtu, 11 Desember 2027', 'Saturday, 11 December 2027'], pendek: '11 . 12 . 2027',
      jam: ['08.00 WIB', '11.00 WIB'], tempat: 'Pendopo Joglo Asri', alamat: 'Jl. Contoh Pusaka No. 9, Yogyakarta', kota: 'Yogyakarta',
      kutip: ['Di bawah atap joglo dan rindang pepohonan, kami mengikat janji untuk saling menjaga sampai tua nanti.', 'Beneath the joglo roof and the shade of old trees, we promise to look after each other for the rest of our lives.'], sumber: 'Arya & Laras',
      kelopak: ['#e8cf8f', '#fff3cf', '#d4a94e'], kilau: true, terus: true, warnaUI: '#7a2230',
      dress: [['#1f4d3a', 'Hijau rimba'], ['#7a2230', 'Marun'], ['#c9a467', 'Emas'], ['#5a3a22', 'Sogan'], ['#e9dcc1', 'Krem']] }

  };
  var URUT4 = ['marun', 'biru', 'jawa', 'minimal', 'tropis', 'malam', 'floral', 'joglo'];
  window.TEMA4 = TEMA4; window.TEMA4_URUT = URUT4;

  var KATA = {
    id: { kepada: 'Kepada Yth.', ketukGerbang: 'Ketuk untuk membuka', undanganNikah: 'Undangan Pernikahan', untuk: 'Untuk', bukaUndangan: 'Buka Undangan',
      gantiTema: 'Tema', pilihTema: 'Pilih tema', kamiMenikah: 'Kami menikah', geserLihat: 'Geser untuk melihat', mempelai: 'Mempelai',
      pembukaMempelai: 'Dengan memohon rahmat dan ridha-Nya, kami bermaksud menyelenggarakan pernikahan',
      ortuW: 'Putri pertama dari Bapak Wahyu Santoso & Ibu Rina Lestari', ortuP: 'Putra kedua dari Bapak Hendra Wijaya & Ibu Sari Wulandari',
      saveDate: 'Menuju Hari Bahagia', hari: 'Hari', jam: 'Jam', menit: 'Menit', detik: 'Detik', kalGoogle: 'Google Calendar', kalIcs: 'Kalender HP (.ics)',
      pengingat: 'Sudah termasuk pengingat sehari dan 3 jam sebelum acara.', detailAcara: 'Detail Acara', akad: 'Akad Nikah', resepsi: 'Resepsi', lokasi: 'Lokasi',
      peta: 'Buka Google Maps', ceritaKami: 'Kisah Kami', c1: 'Satu kelas di kursus bahasa, tapi hampir tidak pernah saling sapa.',
      c2: 'Bertemu lagi di kota yang sama, lalu jadi sering pulang bareng.', c3: 'Lamaran sederhana di rumah, disaksikan kedua keluarga.',
      c4: 'Hari yang kami tunggu, dan kami ingin kamu ada di sana.', galeri: 'Galeri', galeriKet: 'Ketuk foto untuk melihat lebih besar.', kado: 'Tanda Kasih',
      kadoKet: 'Doa restu kalian sudah lebih dari cukup. Bila ingin berbagi tanda kasih, bisa lewat sini.', salinNomor: 'Salin nomor', kirimKado: 'Kirim kado',
      salinAlamat: 'Salin alamat', kartuMasuk: 'Kartu Masuk', qrKet: 'Tunjukkan QR ini di meja penerima tamu, kehadiranmu langsung tercatat.',
      rsvpJudul: 'Konfirmasi Kehadiran', nama: 'Nama', hadirTanya: 'Apakah kamu akan hadir?', hadirYa: 'Hadir', hadirTidak: 'Tidak hadir', jumlah: 'Jumlah tamu',
      ucapan: 'Ucapan & doa', kirim: 'Kirim', rkHadir: 'tamu hadir', rkUcapan: 'ucapan',
      demoKet: 'Demo: ucapan baru muncul langsung di sini. Versi asli tersambung ke Google Sheets milik mempelai.',
      turut: 'Turut mengundang keluarga besar kedua mempelai', terimaKasih: 'Terima kasih', penutup: 'Atas doa dan kehadirannya. Sampai jumpa di hari bahagia kami.',
      keAtas: 'Kembali ke atas', contohKet: 'Contoh undangan digital dari Nugraha Shop. Semua nama, tanggal, dan rekening hanya contoh.',
      tersalin: 'Tersalin', isiDulu: 'Isi nama dan ucapan dulu', terkirim: 'Terima kasih, ucapanmu terkirim', baruSaja: 'baru saja', hadirL: 'Hadir', tidakL: 'Tidak hadir', putarUlang: 'Putar Ulang',
      tamuUmum: 'Bapak/Ibu/Saudara/i', icsUnduh: 'File kalender diunduh', dressJudul: 'Panduan Busana', dressKet: 'Kami senang bila kamu memakai warna-warna ini. Ketuk warna favoritmu.', dressHindari: 'Mohon hindari warna putih dan krem terang, khusus untuk mempelai.', dressPilihA: 'Pilihanmu: ', dressPilihB: '. Sampai jumpa, tampil menawan ya!', duluJudul: 'Dulu & Sekarang', duluKet: 'Geser garisnya, lihat perjalanan kami dari 2019 sampai 2027.', kuisJudul: 'Seberapa Kenal Kamu?', kuisKet: 'Tiga pertanyaan ringan tentang Arya & Laras. Berani coba?', kuisUlang: 'Main lagi', navBeranda: 'Beranda', navMempelai: 'Mempelai', navAcara: 'Acara', navGaleri: 'Galeri', navUcapan: 'Ucapan' },
    en: { kepada: 'Dear', ketukGerbang: 'Tap to open', undanganNikah: 'Wedding Invitation', untuk: 'For', bukaUndangan: 'Open Invitation',
      gantiTema: 'Theme', pilihTema: 'Choose a theme', kamiMenikah: 'We are getting married', geserLihat: 'Scroll to explore', mempelai: 'The Couple',
      pembukaMempelai: 'With gratitude and joy, we invite you to celebrate the wedding of',
      ortuW: 'First daughter of Mr. Wahyu Santoso & Mrs. Rina Lestari', ortuP: 'Second son of Mr. Hendra Wijaya & Mrs. Sari Wulandari',
      saveDate: 'Counting Down', hari: 'Days', jam: 'Hours', menit: 'Minutes', detik: 'Seconds', kalGoogle: 'Google Calendar', kalIcs: 'Phone calendar (.ics)',
      pengingat: 'Includes reminders one day and 3 hours before.', detailAcara: 'The Details', akad: 'Ceremony', resepsi: 'Reception', lokasi: 'Venue',
      peta: 'Open Google Maps', ceritaKami: 'Our Story', c1: 'Same language class, yet we barely said hello.',
      c2: 'We met again in the same city and started walking home together.', c3: 'A simple proposal at home, with both families.',
      c4: 'The day we have been waiting for, and we want you there.', galeri: 'Gallery', galeriKet: 'Tap a photo to see it larger.', kado: 'Wedding Gift',
      kadoKet: 'Your prayers and presence mean the most. If you wish to send a gift, you can do so here.', salinNomor: 'Copy number', kirimKado: 'Send a gift',
      salinAlamat: 'Copy address', kartuMasuk: 'Entry Pass', qrKet: 'Show this QR at the reception desk to check in.',
      rsvpJudul: 'RSVP', nama: 'Name', hadirTanya: 'Will you attend?', hadirYa: 'Attending', hadirTidak: 'Not attending', jumlah: 'Number of guests',
      ucapan: 'Wishes & prayers', kirim: 'Send', rkHadir: 'guests attending', rkUcapan: 'wishes',
      demoKet: 'Demo: new wishes appear here instantly. The real version connects to the couple\'s own Google Sheets.',
      turut: 'Together with both families', terimaKasih: 'Thank you', penutup: 'For your prayers and presence. See you on our happy day.',
      keAtas: 'Back to top', contohKet: 'Sample digital invitation by Nugraha Shop. All names, dates and accounts are examples.',
      tersalin: 'Copied', isiDulu: 'Please fill in your name and wish', terkirim: 'Thank you, your wish was sent', baruSaja: 'just now', hadirL: 'Attending', tidakL: 'Not attending', putarUlang: 'Replay',
      tamuUmum: 'Dear Guest', icsUnduh: 'Calendar file downloaded', dressJudul: 'Dress Code', dressKet: 'We would love to see you in these colours. Tap your favourite.', dressHindari: 'Please avoid white and light cream, reserved for the couple.', dressPilihA: 'Your pick: ', dressPilihB: '. See you there, looking lovely!', duluJudul: 'Then & Now', duluKet: 'Drag the line and see our journey from 2019 to 2027.', kuisJudul: 'How Well Do You Know Us?', kuisKet: 'Three light questions about Arya & Laras. Ready?', kuisUlang: 'Play again', navBeranda: 'Home', navMempelai: 'Couple', navAcara: 'Details', navGaleri: 'Gallery', navUcapan: 'Wishes' }
  };

  /* ---------- pilih tema ---------- */
  var kunci = TEMA4[q.get('tema')] ? q.get('tema') : 'marun';
  var T = TEMA4[kunci];
  var bahasa = q.get('lang') === 'en' ? 'en' : 'id';
  try { if (!q.get('lang') && localStorage.getItem('undangan-bahasa') === 'en') bahasa = 'en'; } catch (e) {}
  var tamuQ = (q.get('to') || '').replace(/[<>]/g, '').trim().slice(0, 60);
  function tamu() { return tamuQ || KATA[bahasa].tamuUmum; }
  document.body.classList.add('t-' + kunci, 'b-' + T.buka);
  $('#fontTema').href = 'fonts/' + kunci + '.css';
  document.querySelector('meta[name=theme-color]').setAttribute('content', getComputedStyle(document.body).getPropertyValue('--bg').trim() || '#222');

  /* ---------- teks ---------- */
  function terapkanBahasa() {
    var K = KATA[bahasa]; var bi = bahasa === 'en' ? 1 : 0;
    document.documentElement.lang = bahasa;
    $$('[data-t]').forEach(function (el) { var v = K[el.getAttribute('data-t')]; if (v) el.textContent = v; });
    var isi = { hari: T.hari[bi], tglpendek: T.pendek, kutip: T.kutip[bi], sumber: T.sumber, tempat: T.tempat, alamat: T.alamat, jamakad: T.jam[0], jamresepsi: T.jam[1], tamu: tamu() };
    Object.keys(isi).forEach(function (k) { $$('.isi-' + k).forEach(function (el) { el.textContent = isi[k]; }); });
    if (!tamuQ && $('#rNama').value === KATA[bahasa === 'en' ? 'id' : 'en'].tamuUmum) $('#rNama').value = '';
    tampilUcapan();
    if (T.baru && typeof renderBaru === 'function') renderBaru();
  }

  /* ---------- gambar ---------- */
  /* foto pasangan contoh per tema (fiktif, diganti foto klien asli saat order) */
  var PASANGAN = { marun: 'm/pasangan-marun.webp', biru: 'm/pasangan-biru.webp', jawa: 'm/pasangan-jawa.webp',
    minimal: 'm/pasangan-minimal.webp', tropis: 'm/pasangan-tropis.webp', malam: 'm/pasangan-malam.webp',
    floral: 'm/pasangan-floral.webp', joglo: 'm/pasangan-joglo.webp' };
  $('#fotoPasangan').src = PASANGAN[kunci];
  $('#fotoWanita').src = PASANGAN[kunci];
  $('#fotoPria').src = PASANGAN[kunci];
  $$('.isi-foto-cerita').forEach(function (i) { i.src = 'cp-' + T.foto + '.webp'; });
  $$('.isi-foto-sampul').forEach(function (i) { i.src = 'sp-' + T.foto + '.webp'; });

  /* ---------- panggung sampul per tema ---------- */
  var BURUNG = '<svg viewBox="0 0 44 34" aria-hidden="true"><path class="bd-ekor" d="M8 22L1 30l9 1z"/><path d="M10 24c-2-8 3-15 11-16 6-1 11 3 12 8 1 6-4 11-11 11-5 0-10-1-12-3z"/><circle cx="31" cy="9" r="6"/><path class="bd-paruh" d="M36 8l7 2-7 3z"/><path class="bd-sayap" d="M14 14c5-3 11-1 13 4-4 4-11 4-14 0z"/><circle class="bd-mata" cx="32.5" cy="8" r="1.3"/></svg>';
  var TUMPENG = '<svg viewBox="0 0 64 52" aria-hidden="true"><ellipse class="tp-daun" cx="32" cy="45" rx="30" ry="6"/><path class="tp-nasi" d="M32 4l13 34H19z"/><path class="tp-pita" d="M24 26h16l2 5H22z"/><circle class="tp-lauk" cx="14" cy="40" r="5"/><circle class="tp-lauk2" cx="50" cy="40" r="5"/><circle class="tp-telur" cx="32" cy="41" r="4"/><path class="tp-daun2" d="M6 44c6-6 12-7 18-5-5 4-12 6-18 5zM58 44c-6-6-12-7-18-5 5 4 12 6 18 5z"/></svg>';
  var KILAU = '<i class="kilau-lapis" aria-hidden="true"></i>';
  /* adegan generik standar Joglo: objek PNG terpisah mekar satu-satu lalu menyibak,
     tengah (lengkung/plakat) muncul, hero = clone adegan yang sama */
  function obj(src, kelas) { return '<img class="ad-obj ' + kelas + '" src="' + src + '" alt="" aria-hidden="true" decoding="async">'; }
  function plakatAd(kelas) { return '<div class="ad-plakat ' + (kelas || '') + '"><em data-t="undanganNikah">Undangan Pernikahan</em><span>Arya</span><i>&amp;</i><span>Laras</span><small>' + T.pendek + '</small></div>'; }
  function adegan(nama, tengah, objek, ekstra) {
    return '<div class="ad ad-' + nama + '"><i class="ad-latar" aria-hidden="true"></i>' + tengah +
      '<div class="ad-objek" aria-hidden="true">' + objek + '</div>' + (ekstra || '') + KILAU + '</div>';
  }
  var GANTUNG4 = '<i class="ad-gantung g1" aria-hidden="true"></i><i class="ad-gantung g2" aria-hidden="true"></i><i class="ad-gantung g3" aria-hidden="true"></i><i class="ad-gantung g4" aria-hidden="true"></i>';
  var RONCE4 = '<i class="jg-ronce r1" aria-hidden="true"></i><i class="jg-ronce r2" aria-hidden="true"></i><i class="jg-ronce r3" aria-hidden="true"></i><i class="jg-ronce r4" aria-hidden="true"></i>';
  var PANGGUNG = {
    lipat: adegan('marun',
      '<img class="ad-tengah ad-lengkung-img" src="m/lengkung.webp" alt="" aria-hidden="true">' +
      '<img class="ad-segel" src="m/segel-al.webp" alt="" aria-hidden="true">' + plakatAd(),
      obj('m/obj-marun-songket.webp','o1') +
      obj('m/obj-marun-gulungan.webp','o2 sedang') +
      obj('m/obj-marun-benang.webp','o3') +
      obj('m/obj-marun-gulungan.webp','o4 sedang') +
      obj('m/obj-marun-ornamen.webp','o5 sedang') +
      obj('m/obj-marun-songket.webp','o6') +
      obj('m/obj-marun-benang.webp','o7') +
      obj('m/obj-marun-ornamen.webp','o8 sedang') +
      obj('m/obj-marun-songket.webp','o9') +
      obj('m/obj-marun-benang.webp','o10') +
      obj('m/obj-marun-gulungan.webp','o11 sedang') +
      obj('m/obj-marun-ornamen.webp','o12 sedang'),
      GANTUNG4),
    kabut: adegan('biru',
      '<div class="ad-tengah ad-lengkung-css" aria-hidden="true"><i></i></div>' +
      '<div class="ad-mono" aria-hidden="true"><span>A</span><i>&amp;</i><span>L</span></div>' + plakatAd(),
      obj('m/obj-biru-kabut.webp','o1') +
      obj('m/obj-biru-bukit.webp','o2') +
      obj('m/obj-biru-embun.webp','o3 sedang') +
      obj('m/obj-biru-bukit.webp','o4') +
      obj('m/obj-biru-bulan.webp','o5') +
      obj('m/obj-biru-kabut.webp','o6') +
      obj('m/obj-biru-embun.webp','o7 sedang') +
      obj('m/obj-biru-bukit.webp','o8') +
      obj('m/obj-biru-kabut.webp','o9') +
      obj('m/obj-biru-embun.webp','o10 sedang') +
      obj('m/obj-biru-bulan.webp','o11 sedang') +
      obj('m/obj-biru-kabut.webp','o12'),
      '<i class="ad-kabut k1" aria-hidden="true"></i><i class="ad-kabut k2" aria-hidden="true"></i><i class="ad-kabut k3" aria-hidden="true"></i><i class="ad-kabut k4" aria-hidden="true"></i>'),
    gunungan: adegan('jawa',
      '<img class="ad-tengah ad-gapura" src="m/gapura-batu.webp" alt="" aria-hidden="true">' +
      '<img class="ad-gunungan" src="m/gunungan.webp" alt="" aria-hidden="true">' + plakatAd(),
      obj('m/obj-jawa-gong.webp','o1 sedang') +
      obj('m/obj-jawa-wayang.webp','o2 sempit') +
      obj('m/obj-jawa-janur.webp','o3 sempit') +
      obj('m/obj-jawa-keris.webp','o4 sedang') +
      obj('m/obj-jawa-wayang.webp','o5 sempit') +
      obj('m/obj-jawa-gong.webp','o6 sedang') +
      obj('m/obj-jawa-janur.webp','o7 sempit') +
      obj('m/obj-jawa-gong.webp','o8 sedang') +
      obj('m/obj-jawa-keris.webp','o9 sedang') +
      obj('m/obj-jawa-janur.webp','o10 sempit') +
      obj('m/obj-jawa-wayang.webp','o11 sempit') +
      obj('m/obj-jawa-keris.webp','o12 sedang'),
      GANTUNG4),
    geser: adegan('minimal',
      '<div class="ad-tengah ad-arsip" aria-hidden="true"><i class="ad-garis-atas"></i><i class="ad-cincin c1"></i><i class="ad-cincin c2"></i></div>' + plakatAd('plakat-minimal'),
      obj('m/obj-minimal-lengkung.webp','o1 sedang') +
      obj('m/obj-minimal-daun.webp','o2 sempit') +
      obj('m/obj-minimal-garis.webp','o3 sedang') +
      obj('m/obj-minimal-lengkung.webp','o4 sedang') +
      obj('m/obj-minimal-garis.webp','o5 sedang') +
      obj('m/obj-minimal-titik.webp','o6 sedang') +
      obj('m/obj-minimal-daun.webp','o7 sempit') +
      obj('m/obj-minimal-lengkung.webp','o8 sedang') +
      obj('m/obj-minimal-titik.webp','o9 sedang') +
      obj('m/obj-minimal-daun.webp','o10 sempit') +
      obj('m/obj-minimal-garis.webp','o11 sedang') +
      obj('m/obj-minimal-titik.webp','o12 sedang'),
      '<i class="ad-sage s1" aria-hidden="true"></i><i class="ad-sage s2" aria-hidden="true"></i><i class="ad-sage s3" aria-hidden="true"></i>'),
    daun: adegan('tropis',
      '<img class="ad-tengah ad-karangan ad-palma" src="m/obj-tropis-palma.webp" alt="" aria-hidden="true">' +
      '<img class="ad-kantil-besar" src="m/obj-tropis-kamboja.webp" alt="" aria-hidden="true">' + plakatAd(),
      obj('m/obj-tropis-monstera.webp','o1') +
      obj('m/obj-tropis-palma.webp','o2') +
      obj('m/obj-tropis-kamboja.webp','o3 sedang') +
      obj('m/obj-tropis-palma.webp','o4') +
      obj('m/obj-tropis-burung.webp','o5') +
      obj('m/obj-tropis-monstera.webp','o6') +
      obj('m/obj-tropis-kamboja.webp','o7 sedang') +
      obj('m/obj-tropis-monstera.webp','o8') +
      obj('m/obj-tropis-palma.webp','o9') +
      obj('m/obj-tropis-kamboja.webp','o10 sedang') +
      obj('m/obj-tropis-burung.webp','o11 sedang') +
      obj('m/obj-tropis-monstera.webp','o12')),
    pintubunga: adegan('floral',
      '<img class="ad-tengah ad-karangan" src="m/karangan.webp" alt="" aria-hidden="true">' + plakatAd(),
      obj('m/obj-mawar-blush.webp','o1') + obj('m/bunga-sudut.webp','o2') + obj('m/obj-kantil.webp','o3') +
      obj('m/obj-mawar-blush.webp','o4') + obj('m/bunga-sudut.webp','o5') + obj('m/obj-burung.webp','o6') +
      obj('m/obj-kantil.webp','o7') + obj('m/obj-mawar-blush.webp','o8') + obj('m/bunga-sudut.webp','o9') +
      obj('m/obj-mawar-blush.webp','o10') + obj('m/bunga-sudut.webp','o11') + obj('m/obj-burung.webp','o12'),
      RONCE4),
    joglo: '<div class="jg">' +
      '<img class="jg-lapis jg-langit" src="m/joglo-langit.webp" alt="" aria-hidden="true">' +
      '<i class="jg-lapis jg-kawung" aria-hidden="true"></i>' +
      '<img class="jg-lapis jg-gapura" src="m/gapura-batu.webp" alt="" aria-hidden="true">' +
      '<img class="jg-lapis jg-rumah" src="m/joglo-rumah.webp" alt="" aria-hidden="true">' +
      '<i class="jg-lapis jg-cahaya" aria-hidden="true"></i>' +
      '<img class="jg-lapis jg-mawar kiri" src="m/mawar-merah.webp" alt="" aria-hidden="true">' +
      '<img class="jg-lapis jg-mawar kanan" src="m/mawar-merah.webp" alt="" aria-hidden="true">' +
      '<span class="jg-lapis jg-tumpeng kiri" aria-hidden="true">' + TUMPENG + '</span>' +
      '<span class="jg-lapis jg-tumpeng kanan" aria-hidden="true">' + TUMPENG + '</span>' +
      '<img class="jg-lapis jg-bungadepan" src="m/joglo-bunga-depan.webp" alt="" aria-hidden="true">' +
      '<div class="jg-depan kiri"></div><div class="jg-depan kanan"></div>' +
      '<span class="jg-burung-merah bm1" aria-hidden="true">' + BURUNG + '</span>' +
      '<span class="jg-burung-merah bm2" aria-hidden="true">' + BURUNG + '</span>' +
      '<span class="jg-burung-merah bm3" aria-hidden="true">' + BURUNG + '</span>' +
      '<svg class="jg-burung b1" viewBox="0 0 24 12" aria-hidden="true"><path d="M1 8Q6 2 12 7Q18 2 23 8"/></svg>' +
      '<svg class="jg-burung b2" viewBox="0 0 24 12" aria-hidden="true"><path d="M1 8Q6 2 12 7Q18 2 23 8"/></svg>' +
      '<img class="jg-lapis jg-sudut kiri" src="m/bunga-sudut.webp" alt="" aria-hidden="true">' +
      '<img class="jg-lapis jg-sudut kanan" src="m/bunga-sudut.webp" alt="" aria-hidden="true">' +
      '<i class="jg-ronce r1" aria-hidden="true"></i><i class="jg-ronce r2" aria-hidden="true"></i>' +
      '<i class="jg-ronce r3" aria-hidden="true"></i><i class="jg-ronce r4" aria-hidden="true"></i>' +
      '<div class="jg-mono" aria-hidden="true"><img class="jg-filigri" src="m/joglo-filigri.webp" alt=""><span>A</span><i>&amp;</i><span>L</span></div>' + KILAU +
      '<div class="jg-plakat"><em data-t="undanganNikah">Undangan Pernikahan</em><span>Arya</span><i>&amp;</i><span>Laras</span><small>' + T.pendek + '</small></div>' +
      '<div class="jg-bunga-lapis" aria-hidden="true">' +
      '<img class="jg-obj o1" src="m/obj-mawar-merah.webp" alt="">' +
      '<img class="jg-obj o2" src="m/obj-mawar-blush.webp" alt="">' +
      '<img class="jg-obj o3" src="m/obj-kantil.webp" alt="">' +
      '<img class="jg-obj o4" src="m/obj-mawar-merah.webp" alt="">' +
      '<img class="jg-obj o5" src="m/obj-mawar-blush.webp" alt="">' +
      '<img class="jg-obj o6" src="m/obj-burung.webp" alt="">' +
      '<img class="jg-obj o7" src="m/obj-kantil.webp" alt="">' +
      '<img class="jg-obj o8" src="m/obj-mawar-merah.webp" alt="">' +
      '<img class="jg-obj o9" src="m/obj-mawar-blush.webp" alt="">' +
      '<img class="jg-obj o10" src="m/bunga-sudut.webp" alt="">' +
      '<img class="jg-obj o11" src="m/obj-mawar-merah.webp" alt="">' +
      '<img class="jg-obj o12" src="m/obj-burung.webp" alt="">' +
      '</div></div>',
    bulan: adegan('malam',
      '<div class="ad-tengah ad-bulan" aria-hidden="true"><i class="ad-halo"></i><i class="ad-sabit"></i><i class="ad-sabit-bayang"></i></div>' +
      '<img class="ad-filigri" src="m/joglo-filigri.webp" alt="" aria-hidden="true">' + plakatAd(),
      obj('m/obj-malam-awan.webp','o1') +
      obj('m/obj-malam-lampion.webp','o2 sempit') +
      obj('m/obj-malam-bintang.webp','o3') +
      obj('m/obj-malam-lampion.webp','o4 sempit') +
      obj('m/obj-malam-bulan.webp','o5 sedang') +
      obj('m/obj-malam-bintang.webp','o6') +
      obj('m/obj-malam-lampion.webp','o7 sempit') +
      obj('m/obj-malam-awan.webp','o8') +
      obj('m/obj-malam-bintang.webp','o9') +
      obj('m/obj-malam-lampion.webp','o10 sempit') +
      obj('m/obj-malam-bulan.webp','o11 sedang') +
      obj('m/obj-malam-awan.webp','o12'),
      '<i class="ad-gantung g1" aria-hidden="true"></i><i class="ad-gantung g2" aria-hidden="true"></i><i class="ad-gantung g3" aria-hidden="true"></i><i class="ad-gantung g4" aria-hidden="true"></i>')
  };
  $('#panggung').innerHTML = PANGGUNG[T.buka];
  { /* urutan sampul mulai setelah halaman termuat, bukan saat loading (semua tema) */
    var mulaiSeq = function () { $('#sampul').classList.add('siap'); };
    if (document.readyState === 'complete') setTimeout(mulaiSeq, 60);
    else { addEventListener('load', function () { setTimeout(mulaiSeq, 60); }); setTimeout(mulaiSeq, 900); }
  }

  /* kilau bintang kecil di panggung (tiap butir animasi sendiri, semua tema) */
  if (!gerakMin) {
    var lapisKilau = $('.kilau-lapis');
    if (!lapisKilau) { lapisKilau = document.createElement('i'); lapisKilau.className = 'kilau-lapis'; $('#panggung').appendChild(lapisKilau); }
    for (var ki = 0; ki < 10; ki++) {
      var kb = document.createElement('i'); kb.className = 'butir';
      kb.style.left = (4 + Math.random() * 92) + '%'; kb.style.top = (3 + Math.random() * 90) + '%';
      kb.style.animationDelay = (-Math.random() * 3.4).toFixed(2) + 's';
      kb.style.animationDuration = (2.2 + Math.random() * 2.4).toFixed(2) + 's';
      lapisKilau.appendChild(kb);
    }
  }
  if (T.buka === 'joglo') { /* hero = adegan opening yang sama, terus bergerak (bukan gambar lain) */
    var adeganHero = $('.jg', $('#panggung')).cloneNode(true);
    adeganHero.classList.add('jg-hero'); adeganHero.setAttribute('aria-hidden', 'true');
    var plakatHero = $('.jg-plakat', adeganHero); if (plakatHero) plakatHero.remove();
    var bingkaiHero = $('.hero-bingkai');
    bingkaiHero.insertBefore(adeganHero, $('.hb-isi', bingkaiHero));
  }
  if (T.buka !== 'joglo') { /* hero = adegan opening yang sama (tanpa plakat), terus bergerak */
    var adeganAd = $('.ad', $('#panggung'));
    if (adeganAd) {
      var cloneAd = adeganAd.cloneNode(true);
      cloneAd.classList.add('ad-hero'); cloneAd.setAttribute('aria-hidden', 'true');
      var plakatClone = $('.ad-plakat', cloneAd); if (plakatClone) plakatClone.remove();
      var bingkaiAd = $('.hero-bingkai');
      bingkaiAd.insertBefore(cloneAd, $('.hb-isi', bingkaiAd));
    }
  }
  /* hemat baterai/CPU: animasi dekorasi berhenti saat di luar layar */
  if ('IntersectionObserver' in window && !gerakMin) {
    var ioJeda = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('jeda', !e.isIntersecting); });
    }, { rootMargin: '120px 0px' });
    $$('section').forEach(function (sec) { ioJeda.observe(sec); });
  }
  /* parallax lembut mengikuti sentuhan/kursor di sampul + geser hero saat scroll */
  if (!gerakMin) {
    var sampulEl = $('#sampul'), pxTujuan = 0, pyTujuan = 0, pxKini = 0, pyKini = 0, rafPar = 0;
    function langkahPar() {
      pxKini += (pxTujuan - pxKini) * .06; pyKini += (pyTujuan - pyKini) * .06;
      sampulEl.style.setProperty('--px', pxKini.toFixed(3)); sampulEl.style.setProperty('--py', pyKini.toFixed(3));
      if (Math.abs(pxTujuan - pxKini) > .002 || Math.abs(pyTujuan - pyKini) > .002) rafPar = requestAnimationFrame(langkahPar); else rafPar = 0;
    }
    sampulEl.addEventListener('pointermove', function (e) {
      pxTujuan = (e.clientX / innerWidth - .5) * 2; pyTujuan = (e.clientY / innerHeight - .5) * 2;
      if (!rafPar) rafPar = requestAnimationFrame(langkahPar);
    }, { passive: true });
    var heroEl = $('.hero'), rafGeser = 0, geserTerakhir = -1;
    addEventListener('scroll', function () {
      if (!heroEl || rafGeser || scrollY > innerHeight * 1.3) return;
      rafGeser = requestAnimationFrame(function () {
        rafGeser = 0;
        var g = Math.min(1, Math.max(0, scrollY / innerHeight));
        if (Math.abs(g - geserTerakhir) > .001) { geserTerakhir = g; heroEl.style.setProperty('--geser', g.toFixed(3)); }
      });
    }, { passive: true });
  }

  /* ---------- peta & kalender ---------- */
  var tgl = T.tgl.replace(/-/g, '');
  var jamMulai = parseInt(T.jam[0], 10), zona = /WITA/.test(T.jam[0]) ? 8 : 7;
  function utc(j) { var h = j - zona, d = tgl; return d + 'T' + (h < 10 ? '0' + h : h) + '0000Z'; }
  $('#tombolPeta').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(T.tempat + ' ' + T.kota);
  $('#kalGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Pernikahan Arya & Laras') +
    '&dates=' + utc(jamMulai) + '/' + utc(jamMulai + 6) + '&location=' + encodeURIComponent(T.tempat + ', ' + T.alamat) + '&details=' + encodeURIComponent('Akad ' + T.jam[0] + ', resepsi ' + T.jam[1] + '.');
  $('#kalIcs').addEventListener('click', function () {
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nugraha Shop//Undangan//ID', 'BEGIN:VEVENT', 'UID:arya-laras-' + tgl + '@purnanugraha.my.id',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z', 'DTSTART:' + utc(jamMulai), 'DTEND:' + utc(jamMulai + 6),
      'SUMMARY:Pernikahan Arya & Laras', 'LOCATION:' + (T.tempat + ', ' + T.alamat).replace(/,/g, '\\,'), 'DESCRIPTION:Akad ' + T.jam[0] + '\\, resepsi ' + T.jam[1],
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Besok pernikahan Arya & Laras', 'END:VALARM',
      'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:3 jam lagi pernikahan Arya & Laras', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'Pernikahan-Arya-Laras.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast(KATA[bahasa].icsUnduh);
  });

  /* ---------- hitung mundur ---------- */
  var target = new Date(T.tgl + 'T' + T.jam[0].slice(0, 2) + ':00:00+0' + zona + ':00').getTime();
  function hitung() {
    var d = Math.max(0, target - Date.now()) / 1000;
    var v = { d: Math.floor(d / 86400), h: Math.floor(d % 86400 / 3600), m: Math.floor(d % 3600 / 60), s: Math.floor(d % 60) };
    $$('[data-h]').forEach(function (el) { var n = v[el.getAttribute('data-h')], t = String(n < 10 ? '0' + n : n);
      if (el.textContent !== t) { el.textContent = t; if (!gerakMin) { el.classList.remove('ganti'); void el.offsetWidth; el.classList.add('ganti'); } } });
  }
  hitung(); setInterval(hitung, 1000);

  /* ---------- galeri ---------- */
  ['cp-' + T.foto + '.webp', 'g1.webp', 'g2.webp', 'sp-' + T.foto + '.webp'].forEach(function (src, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'g-item rv'; b.setAttribute('aria-label', 'Foto ' + (i + 1));
    var im = document.createElement('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; b.appendChild(im);
    b.addEventListener('click', function () { $('#layarFoto').src = src; $('#layar').hidden = false; });
    $('#galeri').appendChild(b);
  });
  $('#layarTutup').addEventListener('click', function () { $('#layar').hidden = true; });
  $('#layar').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });

  /* ---------- QR kartu masuk ---------- */
  function buatQR() {
    try { var qr = qrcode(0, 'M'); qr.addData(unescape(encodeURIComponent('UNDANGAN|arya-laras|' + tamu()))); qr.make();
      $('#qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch (e) { $('#qr').textContent = 'QR'; }
  }

  /* ---------- toast & salin ---------- */
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('tampil'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('tampil'); }, 1700); }
  $$('.salin').forEach(function (b) {
    b.addEventListener('click', function () {
      var teks = b.getAttribute('data-salin'), sp = b.querySelector('span'), asal = sp.getAttribute('data-t');
      var ok = function () { b.classList.add('tersalin'); sp.textContent = KATA[bahasa].tersalin; toast(KATA[bahasa].tersalin);
        setTimeout(function () { b.classList.remove('tersalin'); sp.textContent = KATA[bahasa][asal]; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(teks).then(ok, function () { cadangan(teks); ok(); }); else { cadangan(teks); ok(); }
    });
  });
  function cadangan(t) { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }

  /* ---------- RSVP + dinding ucapan live ---------- */
  var KEY = 'undangan-v4-ucapan';
  var CONTOH = [
    { n: 'Dewi', h: 'Hadir', j: 2, p: 'Selamat menempuh hidup baru, semoga selalu rukun dan saling menguatkan.', w: '2 jam lalu' },
    { n: 'Andi & Sinta', h: 'Hadir', j: 2, p: 'Ikut bahagia! Lancar sampai hari H ya.', w: '5 jam lalu' },
    { n: 'Pak Bambang', h: 'Tidak hadir', j: 1, p: 'Mohon maaf belum bisa hadir, doa terbaik untuk kalian berdua.', w: 'kemarin' }
  ];
  var MASUK = [
    { n: 'Rina', h: 'Hadir', j: 1, p: 'Akhirnya! Semoga jadi keluarga yang sakinah, mawaddah, warahmah.' },
    { n: 'Keluarga Pak Joko', h: 'Hadir', j: 4, p: 'Selamat untuk Arya dan Laras, sampai jumpa di acara.' },
    { n: 'Tika', h: 'Hadir', j: 1, p: 'Cantik banget undangannya, ditunggu foto-fotonya ya.' },
    { n: 'Fajar', h: 'Tidak hadir', j: 1, p: 'Lagi di luar kota, tapi doa selalu menyertai. Selamat ya!' }
  ];
  var live = [];
  function ambil() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function tampilUcapan() {
    var ul = $('#dinding'); if (!ul) return; var semua = ambil().concat(live, CONTOH); ul.innerHTML = '';
    var hadir = 0;
    semua.forEach(function (u, i) {
      if (u.h === 'Hadir') hadir += (u.j || 1);
      var li = document.createElement('li'); if (u.baru) li.className = 'baru';
      var b = document.createElement('b'); b.textContent = u.n;
      var s = document.createElement('small'); s.textContent = u.h === 'Hadir' ? KATA[bahasa].hadirL : KATA[bahasa].tidakL;
      var t = document.createElement('time'); t.textContent = u.w || KATA[bahasa].baruSaja;
      var p = document.createElement('p'); p.textContent = u.p;
      li.appendChild(b); li.appendChild(s); li.appendChild(t); li.appendChild(p); ul.appendChild(li); u.baru = false;
    });
    $('#jmlHadir').textContent = hadir; $('#jmlUcapan').textContent = semua.length;
  }
  if (tamuQ) $('#rNama').value = tamuQ;
  $('#rKirim').addEventListener('click', function () {
    var n = $('#rNama').value.trim(), p = $('#rPesan').value.trim();
    if (!n || !p) { toast(KATA[bahasa].isiDulu); return; }
    var u = { n: n.slice(0, 40), h: ($('input[name=hadir]:checked') || {}).value || 'Hadir', j: +$('#rJumlah').value || 1, p: p.slice(0, 240), baru: true };
    var a = ambil(); a.unshift(u); try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, 30))); } catch (e) {}
    if (CONFIG.SHEETS_URL) fetch(CONFIG.SHEETS_URL, { method: 'POST', body: JSON.stringify(u) }).catch(function () {});
    $('#rPesan').value = ''; tampilUcapan(); toast(KATA[bahasa].terkirim);
    var d = $('#dinding'); d.scrollTop = 0;
  });
  /* demo "live": ucapan tamu lain masuk pelan-pelan saat bagian ini terlihat */
  var liveJalan = false;
  function mulaiLive() {
    if (liveJalan) return; liveJalan = true;
    if (CONFIG.SHEETS_URL) {
      var tarik = function () { fetch(CONFIG.SHEETS_URL).then(function (r) { return r.json(); }).then(function (d) { if (Array.isArray(d)) { CONTOH = d; tampilUcapan(); } }).catch(function () {}); };
      tarik(); setInterval(tarik, 20000); return;
    }
    var i = 0; (function berikut() { if (i >= MASUK.length) return; setTimeout(function () { var u = MASUK[i++]; u.baru = true; live.unshift(u); tampilUcapan(); berikut(); }, 6500 + Math.random() * 3000); })();
  }

  /* ---------- reveal & garis cerita ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('muncul'); io.unobserve(e.target); if (e.target.id === 'dinding') mulaiLive(); } });
  }, { threshold: .12 }) : null;
  function amati() { $$('.rv, #dinding').forEach(function (el, i) { io ? io.observe(el) : el.classList.add('muncul'); }); }
  /* tiap objek masuk satu-satu: jeda bertahap per seksi + per anak objek */
  $$('section').forEach(function (s) { $$('.rv', s).forEach(function (el, i) {
    var jeda = Math.min(i, 9) * (T.baru ? 150 : 95);
    el.style.transitionDelay = jeda + 'ms'; el.style.setProperty('--d', jeda + 'ms');
  }); });
  $$('main .rv').forEach(function (rv) {
    var anak = [].slice.call(rv.children).filter(function (c) { return c.tagName !== 'SCRIPT'; });
    if (anak.length < 2) return;
    anak.forEach(function (c, i) { c.classList.add('obj'); c.style.setProperty('--d', Math.min(i, 7) * 115 + 'ms'); });
  });
  function garisCerita() {
    var l = $('#lini'); if (!l) return; var r = l.getBoundingClientRect(), vh = innerHeight;
    var p = Math.min(1, Math.max(0, (vh * .75 - r.top) / r.height)); l.style.setProperty('--p', p.toFixed(3));
  }
  var rafGaris = 0;
  addEventListener('scroll', function () {
    if (rafGaris) return;
    rafGaris = requestAnimationFrame(function () { rafGaris = 0; garisCerita(); });
  }, { passive: true });

  /* ---------- musik ---------- */
  var lagu = $('#lagu'), tMusik = $('#musik');
  function setMusik(m) { tMusik.classList.toggle('main', m); }
  function putar() { lagu.volume = 0; lagu.play().then(function () { setMusik(true); var v = 0, n = setInterval(function () { v = Math.min(.7, v + .05); lagu.volume = v; if (v >= .7) clearInterval(n); }, 150); }, function () {}); }
  tMusik.addEventListener('click', function () { if (lagu.paused) putar(); else { lagu.pause(); setMusik(false); } });

  /* ---------- bahasa ---------- */
  $('#bahasa').addEventListener('click', function () {
    bahasa = bahasa === 'id' ? 'en' : 'id'; try { localStorage.setItem('undangan-bahasa', bahasa); } catch (e) {}
    terapkanBahasa(); buatQR();
  });

  /* ---------- pemilih tema (preview saja, tidak tampil di dalam iframe) ---------- */
  if (!diFrame && q.get('pilih') !== '0') {
    $('#gantiTema').hidden = false;
    URUT4.forEach(function (k) {
      var a = document.createElement('a'); a.className = 'lt-item' + (k === kunci ? ' aktif' : '');
      var p = new URLSearchParams(location.search); p.set('tema', k); if (bahasa === 'en') p.set('lang', 'en'); a.href = '?' + p.toString();
      a.innerHTML = '<i style="background:' + TEMA4[k].warnaUI + '"></i><span></span>'; a.querySelector('span').textContent = TEMA4[k].nama;
      $('#daftarTema').appendChild(a);
    });
    $('#gantiTema').addEventListener('click', function () { $('#lembarTema').hidden = false; });
    $('#lembarTema').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });
  }

  /* ---------- buka sampul ---------- */
  var LAMA = { lipat: 2000, kabut: 2000, gunungan: 2000, geser: 2000, daun: 2000, bulan: 2000, pintubunga: 2000, joglo: 2000 };
  var sudah = false, timerBuka = [];
  function bukaSampul() {
    if (sudah) return; sudah = true;
    /* animasi isi berhenti selama sampul terkunci (hemat CPU saat opening);
       samakan fasenya dengan waktu berjalan supaya tidak mengulang animasi masuk */
    try {
      var tKini = document.timeline.currentTime;
      $$('#isi section, #isi section *').forEach(function (el) {
        if (el.getAnimations) el.getAnimations().forEach(function (a) { try { a.currentTime = tKini; } catch (e) {} });
      });
    } catch (e) {}
    if (lagu.paused) putar();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    keAtas();
    var s = $('#sampul'); s.classList.add('buka');
    timerBuka.push(setTimeout(function () { mulaiKelopak(); }, gerakMin ? 0 : 700));
    var lama = gerakMin ? 50 : LAMA[T.buka];
    timerBuka.push(setTimeout(function () {
      var m = $('#isi'); m.classList.add('tampil'); m.removeAttribute('aria-hidden');
      document.body.classList.remove('terkunci'); keAtas(); s.classList.add('pudar'); tMusik.hidden = false; if (T.baru) { $('#navBawah').hidden = false; document.body.classList.add('ada-nav'); } amati(); garisCerita();
    }, lama));
    timerBuka.push(setTimeout(function () { s.classList.add('selesai'); }, lama + 1000));
  }
  $('#tombolBuka').addEventListener('click', bukaSampul);
  $('#panggung').addEventListener('click', bukaSampul);
  if (T.baru) setTimeout(function () { mulaiKelopak(); }, 1100); /* kelopak/kilau sudah jatuh di sampul */

  /* tombol Putar Ulang (tema baru): tampilkan sampul lagi, jalankan ulang animasi pembuka */
  if (T.baru) {
    var tUlang = document.createElement('button');
    tUlang.type = 'button'; tUlang.className = 'putar-ulang';
    tUlang.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v5h5M5.5 15a8 8 0 102-6.3L4 10"/></svg><span data-t="putarUlang">Putar Ulang</span>';
    document.body.appendChild(tUlang);
    var ulangJalan = false;
    tUlang.addEventListener('click', function () {
      if (ulangJalan) return; ulangJalan = true;
      timerBuka.forEach(clearTimeout); timerBuka = [];
      var s = $('#sampul'), m = $('#isi');
      keAtas();
      m.classList.remove('tampil'); m.setAttribute('aria-hidden', 'true');
      document.body.classList.add('terkunci'); document.body.classList.remove('ada-nav');
      $('#navBawah').hidden = true;
      s.classList.remove('selesai', 'pudar', 'buka');
      sudah = false; mulaiKelopak.jalan = false;
      var cv = $('#kelopak'); if (cv) cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
      /* mulai ulang animasi masuk tiap lapisan */
      s.classList.add('reset'); void s.offsetWidth; s.classList.remove('reset');
      setTimeout(function () { ulangJalan = false; bukaSampul(); }, gerakMin ? 60 : (T.buka === 'joglo' ? 5000 : 4200));
    });
  }

  /* ---------- gerbang opsional (16 pilihan lama) ---------- */
  var gb = q.get('buka');
  var DURASI = { gapura: 3000, bali: 3100, janur: 3000, pintu: 2900, kaca: 2800, besi: 3000, pohon: 3100, lengkung: 2850, wisteria: 3000, tirai: 2850,
    rimbun: 3100, bunga1: 3100, bunga2: 3100, bunga3: 3100, bunga4: 3100, bunga5: 3100 };
  if (gb && DURASI[gb]) {
    document.body.classList.add('g-' + gb); if ((window.BUNGA || []).indexOf(gb) > -1) document.body.classList.add('grup-bunga');
    document.documentElement.style.setProperty('--dur', DURASI[gb] / 1000 + 's');
    var pintu = $('#pintu'), gerbang = $('#gerbang'); pintu.hidden = false; $('#sampul').classList.add('di-balik');
    var bukaGb = function () {
      if (gerbang.classList.contains('buka')) return; putar(); gerbang.classList.add('buka');
      setTimeout(function () { $('#sampul').classList.remove('di-balik'); }, DURASI[gb] * .45);
      setTimeout(function () { pintu.classList.add('selesai'); }, DURASI[gb] + 80);
    };
    gerbang.addEventListener('click', bukaGb);
    gerbang.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bukaGb(); } });
  }

  /* ---------- kelopak / kilau ---------- */
  function mulaiKelopak() {
    if (gerakMin || !T.kelopak || mulaiKelopak.jalan) return; mulaiKelopak.jalan = true;
    var cv = $('#kelopak'), cx = cv.getContext('2d'), W, H, dpr = 1;
    function ukur() { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; } ukur(); addEventListener('resize', ukur);
    var ps = [], kilau = T.kilau || T.bintang;
    function baru(awal) { return { x: Math.random() * W, y: awal ? -Math.random() * H * .6 : -20 * dpr, r: (kilau ? 1.6 + Math.random() * 2 : 4 + Math.random() * 5) * dpr,
      vy: (.45 + Math.random() * .6) * dpr, vx: (Math.random() - .5) * .5 * dpr, a: Math.random() * 6.28, va: (Math.random() - .5) * .03, c: T.kelopak[Math.floor(Math.random() * T.kelopak.length)], f: Math.random() * 6.28 }; }
    for (var i = 0; i < (T.terus ? 14 : 10); i++) ps.push(baru(true));
    var akhir = Date.now() + (T.terus ? 60000 : 9000);
    (function langkah() {
      cx.clearRect(0, 0, W, H);
      ps.forEach(function (p, i) {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / (40 * dpr) + p.f) * .45 * dpr; p.a += p.va; p.f += .05;
        if (p.y > H + 20 * dpr) { if (Date.now() < akhir) ps[i] = baru(false); else p.mati = true; }
        if (p.mati) return;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c;
        if (T.bintang) { cx.globalAlpha = .55 + .45 * Math.sin(p.f); bintang(cx, p.r * 1.6); }
        else if (kilau) { cx.globalAlpha = .5 + .5 * Math.sin(p.f); cx.beginPath(); cx.arc(0, 0, p.r, 0, 6.28); cx.fill(); }
        else { cx.globalAlpha = .7; for (var k = 0; k < 5; k++) { cx.rotate(1.2566); cx.beginPath(); cx.ellipse(0, -p.r * .55, p.r * .32, p.r * .6, 0, 0, 6.28); cx.fill(); } }
        cx.restore();
      });
      if (ps.some(function (p) { return !p.mati; })) requestAnimationFrame(langkah); else cx.clearRect(0, 0, W, H);
    })();
  }
  function bintang(cx, r) { cx.beginPath(); for (var i = 0; i < 8; i++) { var rr = i % 2 ? r * .35 : r, a = i * Math.PI / 4; cx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } cx.closePath(); cx.fill(); }

  /* ---------- langit berbintang (tema malam) ---------- */
  if (T.bintang && !gerakMin) {
    var cv = $('#langit'), cx = cv.getContext('2d'), W, H, dpr = 1, st = [];
    var ukur = function () { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; st = []; for (var i = 0; i < 44; i++) st.push({ x: Math.random() * W, y: Math.random() * H * .8, r: (.4 + Math.random() * 1.3) * dpr, f: Math.random() * 6.28, v: .01 + Math.random() * .03 }); };
    ukur(); addEventListener('resize', ukur);
    (function kerlip() { if (scrollY > innerHeight * 1.4 || document.hidden) { requestAnimationFrame(kerlip); return; } cx.clearRect(0, 0, W, H); st.forEach(function (s) { s.f += s.v; cx.globalAlpha = .25 + .75 * Math.abs(Math.sin(s.f)); cx.fillStyle = '#fff6dc'; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.28); cx.fill(); }); requestAnimationFrame(kerlip); })();
  }

  /* ---------- fitur tema baru (floral & joglo): dresscode, kuis, dulu-sekarang, nav bawah ---------- */
  var KUIS = {
    id: [
      { t: 'Di mana Arya & Laras pertama kali bertemu?', o: ['Kursus bahasa', 'Kantor pos', 'Pasar malam'], b: 0 },
      { t: 'Siapa yang lebih dulu menyapa setelah bertahun-tahun?', o: ['Arya', 'Laras', 'Kucing tetangga'], b: 1 },
      { t: 'Apa rencana pertama mereka setelah menikah?', o: ['Keliling dunia', 'Bikin kebun kecil', 'Pindah ke bulan'], b: 1 }
    ],
    en: [
      { t: 'Where did Arya & Laras first meet?', o: ['A language class', 'The post office', 'A night market'], b: 0 },
      { t: 'Who said hello first after years apart?', o: ['Arya', 'Laras', 'The neighbour cat'], b: 1 },
      { t: 'What is their first plan after the wedding?', o: ['Travel the world', 'Plant a small garden', 'Move to the moon'], b: 1 }
    ]
  };
  var KUIS_HASIL = {
    id: ['Masih perlu kenalan lagi nih. Nanti ngobrol banyak di acara ya!', 'Lumayan kenal! Sedikit lagi jadi sahabat dekat.', 'Kamu memang orang dekat kami. Sampai jumpa di hari bahagia!'],
    en: ['We clearly need to catch up. Let us chat a lot at the party!', 'Pretty close! Almost best-friend level.', 'You truly know us. See you on the happy day!']
  };
  var kuisIdx = 0, kuisSkor = 0, kuisSelesai = false, dressDipilih = -1;
  function renderBaru() {
    if (!T.baru) return;
    /* dresscode */
    var dw = $('#dressWarna'); dw.innerHTML = '';
    T.dress.forEach(function (d, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'dress-lingkar' + (i === dressDipilih ? ' dipilih' : '');
      b.style.background = d[0]; b.setAttribute('aria-label', d[1]); b.setAttribute('aria-pressed', i === dressDipilih ? 'true' : 'false');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg><span></span>';
      b.querySelector('span').textContent = d[1];
      b.addEventListener('click', function () { dressDipilih = i; renderBaru(); });
      dw.appendChild(b);
    });
    $('#dressPilih').textContent = dressDipilih > -1 ? KATA[bahasa].dressPilihA + T.dress[dressDipilih][1] + KATA[bahasa].dressPilihB : '';
    /* kuis */
    var soal = KUIS[bahasa], bar = $('#kuisBarIsi'), langkah = $('#kuisLangkah'), tanya = $('#kuisTanya'), opsi = $('#kuisOpsi'), hasil = $('#kuisHasil'), ulang = $('#kuisUlang');
    opsi.innerHTML = '';
    if (kuisSelesai) {
      bar.style.width = '100%';
      langkah.textContent = (bahasa === 'en' ? 'Score ' : 'Skor ') + kuisSkor + ' / ' + soal.length;
      tanya.textContent = KUIS_HASIL[bahasa][kuisSkor >= 2 ? 2 : kuisSkor];
      hasil.textContent = ''; ulang.hidden = false;
    } else {
      var q = soal[kuisIdx];
      bar.style.width = (kuisIdx / soal.length * 100) + '%';
      langkah.textContent = (bahasa === 'en' ? 'Question ' : 'Pertanyaan ') + (kuisIdx + 1) + ' / ' + soal.length;
      tanya.textContent = q.t; hasil.textContent = ''; ulang.hidden = true;
      q.o.forEach(function (o, i) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'kuis-pil'; b.textContent = o;
        b.addEventListener('click', function () {
          var benar = i === q.b; if (benar) kuisSkor++;
          b.classList.add(benar ? 'benar' : 'salah');
          $$('.kuis-pil', opsi).forEach(function (x, j) { x.disabled = true; if (j === q.b) x.classList.add('benar'); });
          bar.style.width = ((kuisIdx + 1) / soal.length * 100) + '%';
          setTimeout(function () { kuisIdx++; if (kuisIdx >= soal.length) kuisSelesai = true; renderBaru(); }, 850);
        });
        opsi.appendChild(b);
      });
    }
  }
  if (T.baru) {
    ['#dress', '#dulu', '#kuis'].forEach(function (sel) { $(sel).hidden = false; });
    $('#kuisUlang').addEventListener('click', function () { kuisIdx = 0; kuisSkor = 0; kuisSelesai = false; renderBaru(); });
    /* slider dulu & sekarang */
    var bd = $('#banding'), rng = $('#bdRange');
    function setBanding(v) { bd.style.setProperty('--x', v + '%'); if (rng.value != v) rng.value = v; }
    setBanding(50);
    rng.addEventListener('input', function () { setBanding(+rng.value); });
    var seret = false;
    function dariSentuh(e) { var r = bd.getBoundingClientRect(); var x = (e.touches ? e.touches[0].clientX : e.clientX); setBanding(Math.max(2, Math.min(98, (x - r.left) / r.width * 100))); }
    bd.addEventListener('pointerdown', function (e) { if (e.target === rng) return; seret = true; dariSentuh(e); });
    addEventListener('pointermove', function (e) { if (seret) dariSentuh(e); }, { passive: true });
    addEventListener('pointerup', function () { seret = false; });
    /* nav bawah: tandai bagian aktif */
    var tautan = $$('#navBawah a');
    var ioNav = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) tautan.forEach(function (a) { a.classList.toggle('aktif', a.getAttribute('data-nav') === e.target.id); }); });
    }, { rootMargin: '-40% 0px -55% 0px' }) : null;
    if (ioNav) ['atas', 'mempelai', 'acara', 'galeriSek', 'rsvp'].forEach(function (id) { var el = document.getElementById(id); if (el) ioNav.observe(el); });
    if (tautan[0]) tautan[0].classList.add('aktif');
  }


  terapkanBahasa(); buatQR();
  if (q.get('langsung') === '1') { sudah = true; $('#sampul').classList.add('selesai'); var m = $('#isi'); m.classList.add('tampil'); m.removeAttribute('aria-hidden'); document.body.classList.remove('terkunci'); tMusik.hidden = false; if (T.baru) { $('#navBawah').hidden = false; document.body.classList.add('ada-nav'); } amati(); }
})();
