/* Website order lewat WhatsApp. Data dari data.js atau Google Sheets (config.js). Semua isi contoh. */
(function () {
  var Q = new URLSearchParams(location.search);
  var C = window.CONFIG || {};
  var KODE = Q.get('t') || C.toko || 'kopi';
  var T = TOKO[KODE] || TOKO.kopi;
  var D = document, R = document.documentElement;
  var REDUKSI = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'toko-' + KODE;
  var HARI = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
  var rp = function (n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var byId = function (id) { return T.menu.filter(function (m) { return m.id === id; })[0]; };
  var ls = { get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- tema warna + mode gelap ---------- */
  function pasangTema() {
    var TM = { cokelat: ['#8B5A34', '#F4EBE1', '#FBF8F4'], matcha: ['#4F7A3A', '#E9F1E1', '#F8FAF4'], pink: ['#C2577A', '#FBE7EE', '#FFF9FA'], navy: ['#24365E', '#E6EAF3', '#F8F9FC'], oranye: ['#D9692A', '#FCEBDD', '#FFFAF5'], hitam: ['#1E1E1E', '#EFEFEF', '#FAFAFA'] }[Q.get('tema')];
    if (TM) { T.aksen = TM[0]; T.aksenMuda = TM[1]; T.latar = TM[2]; }
    /* warna aksen dihitung supaya teks selalu terbaca (kontras minimal 4.5:1, standar WCAG AA) */
    var W = warnaAman(T.aksen, T.aksenMuda, T.latar);
    R.style.setProperty('--a-l', W.al); R.style.setProperty('--a-d', W.ad); R.style.setProperty('--on-a-l', W.onl); R.style.setProperty('--on-a-d', W.ond);
    R.style.setProperty('--at-l', W.atl); R.style.setProperty('--at-d', W.atd); R.style.setProperty('--am-d', W.amd);
    R.style.setProperty('--am-l', T.aksenMuda); R.style.setProperty('--bg-l', T.latar);
  }
  function hexRgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgbHex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function lum(c) { c = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function kontras(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function campur(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  function sampai(c, ke, lawan, min) { for (var t = 0; t <= 1.001; t += .04) { var x = campur(c, ke, t); if (lawan.every(function (l) { return kontras(x, l) >= min; })) return x; } return ke; }
  function warnaAman(aksen, muda, latar) {
    var A = hexRgb(aksen), M = hexRgb(muda), L = hexRgb(latar), H = [0, 0, 0], P = [255, 255, 255];
    var cardD = [30, 26, 23], bgD = [20, 18, 16];
    /* terang: tombol aksen dengan tulisan putih, teks aksen di atas latar muda */
    var al = sampai(A, H, [P], 4.5), atl = sampai(A, H, [M, L, P], 4.5);
    /* gelap: aksen yang terlalu gelap (misal tema Hitam) dibuat terang supaya tombol tetap kelihatan */
    var ad = kontras(A, cardD) < 2.2 ? campur(A, P, .9) : A;
    var ond = kontras(ad, P) >= 4.5 ? P : (kontras(ad, bgD) >= 4.5 ? bgD : sampai(ad, H, [ad], 4.5));
    if (ond !== P && kontras(ad, ond) < 4.5) ad = sampai(ad, P, [bgD], 7);
    var MU = [169, 160, 151], pct = .24, amD = campur(cardD, ad, pct);
    while (pct > .08 && kontras(MU, amD) < 4.5) { pct -= .02; amD = campur(cardD, ad, pct); }
    var atd = sampai(campur(ad, P, .5), P, [amD, cardD, bgD], 4.5);
    return { al: rgbHex(al), ad: rgbHex(ad), onl: '#ffffff', ond: rgbHex(ond), atl: rgbHex(atl), atd: rgbHex(atd), amd: rgbHex(amD) };
  }
  var GELAP = ls.get('toko-gelap', null);
  if (GELAP === null) GELAP = matchMedia('(prefers-color-scheme: dark)').matches;
  if (Q.get('gelap')) GELAP = Q.get('gelap') === '1';
  function pasangGelap() { R.classList.toggle('gelap', !!GELAP); var mt = D.querySelector('meta[name=theme-color]'); if (mt) mt.content = GELAP ? '#141210' : (T.latar || '#ffffff'); }

  /* ---------- bahasa ---------- */
  var BHS = Q.get('bahasa') || ls.get('toko-bahasa', 'id');
  var EN = {
    'Buka, tutup': 'Open, closes', 'Tutup, buka': 'Closed, opens', 'Tutup sementara': 'Temporarily closed', 'Libur hari ini': 'Closed today',
    'Siap': 'Ready in', 'Lagi rame, siap': 'Busy now, ready in', 'Bisa diantar': 'Delivery available', 'Cari menu, misal': 'Search menu, e.g.',
    'Pesan lagi?': 'Order again?', 'Pesan lagi': 'Reorder', 'Semua': 'All', '+ Tambah': '+ Add', 'item': 'item', 'Habis': 'Sold out', 'Habis hari ini': 'Sold out today', 'Favorit': 'Favorite',
    'Cara pesan': 'How to order', 'Pilih menu': 'Pick a menu', 'Cek keranjang': 'Check your cart', 'Pilih ambil sendiri, diantar, atau makan di tempat.': 'Choose pickup, delivery, or dine in.',
    'Kirim lewat WhatsApp': 'Send via WhatsApp', 'Pesan sudah tersusun rapi, tinggal tekan kirim.': 'Your order is written for you, just tap send.',
    'Lokasi dan jam': 'Location and hours', 'Senin sampai Jumat': 'Monday to Friday', 'Sabtu dan Minggu': 'Saturday and Sunday', 'sampai': 'to', 'Buka Maps': 'Open Maps', 'Telepon': 'Call', 'Peta ilustrasi': 'Illustration map',
    'Pesan cepat lewat WhatsApp.': 'Quick ordering via WhatsApp.', 'Lihat pesanan': 'View order', 'Bagikan menu': 'Share menu',
    'Dingin atau panas': 'Cold or hot', 'Ukuran': 'Size', 'Gula': 'Sugar', 'Es': 'Ice', 'Level pedas': 'Spice level', 'Kemasan': 'Packaging', 'Tambahan': 'Extras', 'boleh lebih dari satu': 'pick any',
    'Cocok dipasangkan': 'Goes well with', 'Hemat Rp5.000 kalau beli bareng': 'Save Rp5.000 together', 'Catatan kecil (opsional)': 'Small note (optional)', 'Tulisan kartu, misal: Selamat ulang tahun, Bu': 'Card message, e.g. Happy birthday, Mom',
    'Tambah': 'Add', 'Simpan': 'Save', 'Pesanan kamu': 'Your order', 'Ubah': 'Edit', '+ Tambah menu lain': '+ Add more', 'Cara ambil': 'How to get it', 'Ambil sendiri': 'Pickup', 'Diantar': 'Delivery', 'Makan di tempat': 'Dine in',
    'Ongkir': 'Delivery', 'Waktu': 'Time', 'Sekarang': 'Now', 'Pilih jam': 'Pick a time', 'Nama kamu': 'Your name', 'Catatan untuk toko (opsional)': 'Note for the shop (optional)', 'Kode promo': 'Promo code', 'Hemat': 'Save',
    'Subtotal': 'Subtotal', 'Total': 'Total', 'Pesan via WhatsApp': 'Order via WhatsApp', 'Pesan sudah terisi otomatis, kamu tinggal tekan kirim.': 'The message is filled in, just tap send.',
    'Keranjang masih kosong': 'Your cart is empty', 'Yuk pilih menu favoritmu dulu.': 'Pick your favorite menu first.', 'Lihat menu': 'See menu',
    'Pesan rame-rame': 'Group order', 'Kumpulkan pesanan teman, kirim sekali.': 'Collect friends\u2019 orders, send once.', 'Aktif': 'On', 'Mulai': 'Start', 'Selesai': 'Stop', 'Untuk siapa?': 'For whom?', 'Nama teman': 'Friend\u2019s name',
    'Kartu stempel': 'Stamp card', 'Info pembayaran dikirim penjual lewat chat WhatsApp.': 'The seller will send payment details in the WhatsApp chat.', 'Beli 9, gratis 1. Stempel tersimpan di HP ini.': 'Buy 9, get 1 free. Stamps are saved on this phone.', 'Selamat, kamu dapat 1 gratis. Tunjukkan ke kasir.': 'You got 1 free. Show this to the cashier.',
    'Kata pelanggan': 'What customers say', 'contoh': 'sample', 'Pesanan dikirim ke WhatsApp': 'Order sent to WhatsApp', 'Tinggal bayar, lalu kirim bukti bayar di chat yang sama.': 'Pay, then send the proof in the same chat.',
    'Total bayar': 'Total to pay', 'Transfer': 'Transfer', 'Contoh QRIS': 'Sample QRIS', 'Salin': 'Copy', 'Tersalin': 'Copied', 'Kembali ke menu': 'Back to menu', 'Stempel kamu': 'Your stamps',
    'Masuk keranjang': 'Added to cart', 'Pesanan diubah': 'Order updated', 'ditambahkan': 'added', 'Paket masuk keranjang': 'Bundle added', 'Toko sedang tutup': 'The shop is closed', 'Isi nama kamu dulu ya': 'Please fill in your name',
    'Normal': 'Normal', 'Dingin': 'Cold', 'Panas': 'Hot', 'Es normal': 'Normal ice', 'Es sedikit': 'Less ice', 'Tanpa es': 'No ice',
    'Tidak pedas': 'Not spicy', 'Sedang': 'Mild', 'Pedas': 'Spicy', 'Ekstra': 'Extra hot', 'Kotak biasa': 'Regular box', 'Kotak hadiah': 'Gift box', 'Lilin': 'Candle', 'Kartu ucapan': 'Greeting card', 'Telur': 'Egg', 'Kerupuk': 'Crackers', 'Keju': 'Cheese',
    'Mode gelap': 'Dark mode', 'Ganti bahasa': 'Change language', 'Tutup': 'Close', 'orang': 'people', 'Saya': 'Me', 'Keranjang': 'Cart',
    'Meja': 'Table', '(dari QR di meja)': '(from table QR)', 'Nomor meja diisi otomatis kalau scan QR di meja': 'Table number fills in when you scan the table QR', 'siap': 'ready', 'misal 15.30': 'e.g. 15.30', 'Kurangi': 'Less', 'Tambah satu': 'More'
  };
  var t = function (s) { return BHS === 'en' && EN[s] ? EN[s] : s; };
  /* teks dari data/Sheets: pakai versi Inggris kalau diisi, kalau kosong tetap bahasa Indonesia */
  var en = function (o, k, kEn) { return BHS === 'en' && o && o[kEn || (k + '_en')] ? o[kEn || (k + '_en')] : (o ? o[k] : ''); };
  var NM = function (m) { return en(m, 'nama'); };
  var KT = function (m) { return en(m, 'ket'); };
  var MNT = function (v) { return BHS === 'en' ? String(v || '').replace(/\bmenit\b/g, 'min').replace(/besok pagi/g, 'tomorrow morning') : v; };
  var KAT = function (k) { return BHS === 'en' && T.kategoriEn && T.kategoriEn[k] ? T.kategoriEn[k] : t(k); };

  /* ---------- ikon garis (SVG) ---------- */
  var S = function (p, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  function kubus(n) {
    if (!n) return S('<rect x="10" y="12" width="12" height="12" rx="2" stroke-dasharray="2.5 2.5"/><path d="M7 27 25 7"/>', 'i-gula');
    var pos = n === 3 ? [[5, 16], [17, 16], [11, 6]] : [[11, 12]];
    return S(pos.map(function (p, i) { return '<g class="kb" style="--i:' + i + '"><rect x="' + p[0] + '" y="' + p[1] + '" width="10" height="10" rx="2"/><path d="M' + (p[0] + 3) + ' ' + (p[1] + 3) + 'h.01"/></g>'; }).join(''), 'i-gula');
  }
  function es(n) {
    var c = [[10, 15], [17, 19], [12, 21]].slice(0, n);
    return S('<path d="M7 7h18l-2 20H9z"/>' + c.map(function (p, i) { return '<g class="eb" style="--i:' + i + '"><rect x="' + p[0] + '" y="' + p[1] + '" width="5" height="5" rx="1" transform="rotate(12 ' + (p[0] + 2.5) + ' ' + (p[1] + 2.5) + ')"/></g>'; }).join('') + (n ? '' : '<path d="M10 22c2-1 4 1 6 0s4-1 6 0"/>'), 'i-es');
  }
  function cabai(n) {
    var one = function (x, i) { return '<g class="cb" style="--i:' + i + '"><path transform="translate(' + x + ' 0)" d="M6 11c3 0 4 3 3 8s-3 8-5 9c1-4 0-12 2-17z"/><path transform="translate(' + x + ' 0)" d="M6 11c0-2 1-4 3-5"/></g>'; };
    if (!n) return S('<path d="M14 11c3 0 4 3 3 8s-3 8-5 9c1-4 0-12 2-17z" stroke-dasharray="2.4 2.4"/><path d="M7 27 25 7"/>', 'i-cabai');
    var xs = n === 1 ? [8] : n === 2 ? [3, 13] : [0, 9, 18];
    return S(xs.map(one).join(''), 'i-cabai');
  }
  var ikon = {
    reg: S('<path d="M11 11h10l-1.3 15h-7.4z"/><path d="M10 11h12M13 8h6"/>'),
    lg: S('<path d="M8 7h16l-2 20H10z"/><path d="M7 7h18M12 4h8"/>'),
    dingin: S('<path d="M16 4v24M5.6 10l20.8 12M5.6 22l20.8-12"/><path d="m13 6 3 2 3-2M13 26l3-2 3 2"/>'),
    panas: S('<path d="M6 14h16v6a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M22 16h2a3 3 0 0 1 0 6h-2.5"/><path class="uapk" d="M11 10c-1-1.5 1-2.5 0-4M16 10c-1-1.5 1-2.5 0-4"/>'),
    boba: S('<path d="M8 8h16l-2 19H10z"/><path d="M19 3l-3 9"/><circle cx="12.5" cy="23" r="1.5"/><circle cx="16.5" cy="24" r="1.5"/><circle cx="19" cy="21" r="1.5"/><circle cx="14" cy="19.5" r="1.5"/>'),
    foam: S('<path d="M8 13h16l-2 14H10z"/><path d="M8 13c-2 0-2-4 1-4 0-3 4-4 6-2 2-2 7-1 7 2 3 0 3 4 1 4"/>'),
    shot: S('<path d="M10 9h12l-1.5 17h-9z"/><path d="M11 15h10"/><path d="M14 4c1 1 1 2 0 3M18 4c1 1 1 2 0 3"/>'),
    telur: S('<path d="M16 5c5 0 9 8 9 13a9 9 0 0 1-18 0C7 13 11 5 16 5z"/><circle cx="16" cy="19" r="3.5"/>'),
    kerupuk: S('<path d="M5 17c3-6 8-9 11-9s8 3 11 9c-3 4-8 7-11 7S8 21 5 17z"/><path d="M11 15h.01M16 13h.01M21 15h.01M13 19h.01M19 19h.01"/>'),
    keju: S('<path d="M4 22 26 10v12z"/><path d="M4 22l7-11 15-1"/><circle cx="15" cy="18" r="1.6"/><circle cx="21" cy="16" r="1.2"/>'),
    mayo: S('<path d="M12 4h8v4l2 3v14a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V11l2-3z"/><path d="M12 8h8M13 18h6"/>'),
    lilin: S('<path d="M12 14h8v14h-8z"/><path d="M16 14v-3"/><path d="M16 3c2 3 2 5 0 7-2-2-2-4 0-7z"/>'),
    kartu: S('<rect x="5" y="8" width="22" height="16" rx="2"/><path d="m5 10 11 8 11-8"/>'),
    biasa: S('<path d="M5 12h22v14H5z"/><path d="M5 12l3-5h16l3 5"/>'),
    hadiah: S('<rect x="5" y="12" width="22" height="15" rx="1.5"/><path d="M3 12h26M16 12v15"/><path d="M16 12c-3-6-9-5-7-1M16 12c3-6 9-5 7-1"/>'),
    cek: S('<path class="cekp" d="m8 16 5 5 11-11"/>'),
    cari: S('<circle cx="14" cy="14" r="8"/><path d="m20 20 6 6"/>'),
    tas: S('<path d="M7 11h18l-1.5 16h-15z"/><path d="M12 11V9a4 4 0 0 1 8 0v2"/>'),
    motor: S('<circle cx="8" cy="22" r="4"/><circle cx="24" cy="22" r="4"/><path d="M8 22h6l4-7h4l2 7M18 15l-2-5h-3M22 15h3"/>'),
    meja: S('<path d="M4 12h24M8 12v14M24 12v14M6 18h20"/>'),
    jam: S('<circle cx="16" cy="16" r="11"/><path d="M16 9v7l5 3"/>'),
    kilat: S('<path d="M18 3 8 18h7l-2 11 11-16h-7z"/>'),
    pin: S('<path d="M16 28s9-8 9-15a9 9 0 0 0-18 0c0 7 9 15 9 15z"/><circle cx="16" cy="13" r="3"/>'),
    telp: S('<path d="M8 4h5l2 6-3 2a15 15 0 0 0 8 8l2-3 6 2v5a2 2 0 0 1-2 2C14 26 6 18 6 6a2 2 0 0 1 2-2z"/>'),
    edit: S('<path d="M20 6l6 6-14 14H6v-6z"/><path d="m17 9 6 6"/>'),
    ulang: S('<path d="M6 16a10 10 0 0 1 17-7l3 3"/><path d="M26 5v7h-7"/><path d="M26 16A10 10 0 0 1 9 23l-3-3"/><path d="M6 27v-7h7"/>'),
    tiket: S('<path d="M4 10a2 2 0 0 0 2-2h20a2 2 0 0 0 2 2v4a2 2 0 0 0 0 4v4a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-4a2 2 0 0 0 0-4z"/><path d="M13 8v16" stroke-dasharray="2 2"/>'),
    plus: S('<path d="M16 8v16M8 16h16"/>'), min: S('<path d="M8 16h16"/>'), x: S('<path d="m9 9 14 14M23 9 9 23"/>'),
    bulan: S('<path d="M25 19A10 10 0 1 1 13 7a8 8 0 0 0 12 12z"/>'),
    matahari: S('<circle cx="16" cy="16" r="5"/><path d="M16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1"/>'),
    bagi: S('<circle cx="23" cy="8" r="3.5"/><circle cx="9" cy="16" r="3.5"/><circle cx="23" cy="24" r="3.5"/><path d="m12 14 8-4M12 18l8 4"/>'),
    orang: S('<circle cx="12" cy="11" r="4"/><path d="M4 26c0-5 4-8 8-8s8 3 8 8"/><circle cx="22" cy="12" r="3"/><path d="M21 18c4 0 7 3 7 7"/>'),
    salin: S('<rect x="10" y="10" width="15" height="17" rx="2"/><path d="M7 21V7a2 2 0 0 1 2-2h11"/>'),
    api: S('<path d="M16 28c-5 0-9-3-9-8 0-6 6-8 6-14 4 2 6 6 5 9 2-1 3-3 3-5 3 3 4 6 4 10 0 5-4 8-9 8z"/>'),
    toa: S('<path d="M5 13v6h4l9 6V7l-9 6z"/><path d="M22 12a5 5 0 0 1 0 8M25 9a9 9 0 0 1 0 14"/>'),
    bintang: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="m16 3 3.9 8.2 8.9 1.2-6.5 6.2 1.6 8.9L16 23.2l-7.9 4.3 1.6-8.9-6.5-6.2 8.9-1.2z"/></svg>',
    wa: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2.1 0-4.1-.6-5.8-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.4-.2-.7-.3z"/></svg>'
  };

  /* ---------- opsi per tipe ---------- */
  function grupOpsi(m) {
    if (!m) return { g: [], top: [] };
    if (m.tipe === 'minum') {
      var g = [];
      if (!m.panasSaja) g.push({ k: 'suhu', l: 'Dingin atau panas', o: [{ v: 'Dingin', i: ikon.dingin }, { v: 'Panas', i: ikon.panas }] });
      g.push({ k: 'ukuran', l: 'Ukuran', o: [{ v: 'Regular', i: ikon.reg }, { v: 'Large', i: ikon.lg, h: 5000 }] });
      g.push({ k: 'gula', l: 'Gula', o: [{ v: 'Normal', i: kubus(3) }, { v: 'Less sugar', i: kubus(1) }, { v: 'No sugar', i: kubus(0) }] });
      g.push({ k: 'es', l: 'Es', jika: function (p) { return p.suhu !== 'Panas' && !m.panasSaja; }, o: [{ v: 'Es normal', i: es(3) }, { v: 'Es sedikit', i: es(1) }, { v: 'Tanpa es', i: es(0) }] });
      return { g: g, top: [{ v: 'Boba', i: ikon.boba, h: 4000 }, { v: 'Cheese foam', i: ikon.foam, h: 6000 }, { v: 'Extra shot', i: ikon.shot, h: 5000 }] };
    }
    if (m.tipe === 'makan') return { g: [{ k: 'pedas', l: 'Level pedas', o: [0, 1, 2, 3].map(function (n) { return { v: ['Tidak pedas', 'Sedang', 'Pedas', 'Ekstra'][n], i: cabai(n) }; }) }], top: [{ v: 'Telur', i: ikon.telur, h: 4000 }, { v: 'Kerupuk', i: ikon.kerupuk, h: 2000 }] };
    if (m.tipe === 'camilan') return { g: [], top: [{ v: 'Keju', i: ikon.keju, h: 3000 }, { v: 'Mayo', i: ikon.mayo, h: 2000 }] };
    if (m.tipe === 'kue') return { g: [{ k: 'kemasan', l: 'Kemasan', o: [{ v: 'Kotak biasa', i: ikon.biasa }, { v: 'Kotak hadiah', i: ikon.hadiah, h: 10000 }] }], top: [{ v: 'Lilin', i: ikon.lilin, h: 2000 }, { v: 'Kartu ucapan', i: ikon.kartu, h: 5000 }] };
    return { g: [], top: [] };
  }
  function awalPilihan(m) { var p = {}; grupOpsi(m).g.forEach(function (g) { p[g.k] = g.o[0].v; }); return p; }
  function hargaBaris(b) {
    if (b.paket) return T.paket.harga;
    var m = byId(b.id); if (!m) return 0;
    var o = grupOpsi(m), h = m.harga;
    o.g.forEach(function (g) { g.o.forEach(function (x) { if (b.p[g.k] === x.v && x.h) h += x.h; }); });
    o.top.forEach(function (x) { if (b.top.indexOf(x.v) > -1) h += x.h; });
    return h;
  }
  function labelOpsi(b, tr) {
    if (b.paket) return [];
    var f = tr ? t : function (s) { return s; };
    var m = byId(b.id), o = grupOpsi(m), out = [];
    o.g.forEach(function (g) { if (!g.jika || g.jika(b.p)) { var v = b.p[g.k]; if (v && !/^(Normal|Es normal|Regular|Kotak biasa)$/.test(v)) out.push(g.k === 'pedas' && v !== 'Tidak pedas' ? ((tr && BHS === 'en') ? 'Spice ' : 'Pedas level ') + (g.o.map(function (x) { return x.v; }).indexOf(v)) : f(v)); } });
    return out.concat(b.top.map(function (x) { return '+ ' + f(x); }));
  }
  var namaBaris = function (b) { return b.paket ? T.paket.judul : (byId(b.id) || {}).nama || '?'; };
  var namaTampil = function (b) { return b.paket ? en(T.paket, 'judul') : NM(byId(b.id) || {}) || '?'; };
  var fotoBaris = function (b) { return b.paket ? T.paket.foto[0] : (byId(b.id) || {}).foto; };
  var adaBaris = function (b) { return b.paket || byId(b.id); };

  /* ---------- Google Sheets (opsional, lihat config.js) ---------- */
  function parseCSV(txt) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < txt.length; i++) {
      var ch = txt[i];
      if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && txt[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return String(c).trim() !== ''; }); });
  }
  function keObjek(rows) {
    var h = rows[0].map(function (x) { return String(x).split('(')[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); });
    return rows.slice(1).map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = String(r[i] == null ? '' : r[i]).trim(); }); return o; });
  }
  var ya = function (v) { return /^(ya|y|yes|1|true|benar|v|x|on|aktif|centang|\u2713|\u2714|\u2611)$/i.test(String(v || '').trim()); };
  var angka = function (v) { return +String(v || '').replace(/[^\d]/g, '') || 0; };
  var jamKe = function (v) { var m = String(v || '').match(/(\d{1,2})/); return m ? +m[1] : null; };
  /* foto: terima link Google Drive (Bagikan > Siapa saja yang memiliki link) atau link gambar langsung */
  function fotoURL(v) {
    v = String(v || '').trim(); if (!v) return '';
    var m = v.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{10,})/) || v.match(/docs\.google\.com\/uc\?(?:export=\w+&)?id=([\w-]{10,})/);
    return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w800' : v;
  }
  /* jam: "08.00-22.00", "8-22", "08:30 - 21:00", atau "libur" */
  function rentang(v) {
    v = String(v || '').trim().toLowerCase(); if (!v) return undefined;
    if (/libur|tutup|off/.test(v)) return null;
    var m = v.match(/(\d{1,2})(?:[.:](\d{2}))?\s*(?:-|sampai|s\/d|–)\s*(\d{1,2})(?:[.:](\d{2}))?/);
    return m ? [+m[1] * 60 + (+m[2] || 0), +m[3] * 60 + (+m[4] || 0)] : undefined;
  }
  function menitKe(v) { var m = String(v || '').match(/(\d{1,2})(?:[.:](\d{2}))?/); return m ? +m[1] * 60 + (+m[2] || 0) : null; }
  function nomorWA(v) { var n = String(v || '').replace(/[^\d]/g, ''); if (n.indexOf('0') === 0) n = '62' + n.slice(1); return n; }
  function jenisKe(v) { v = String(v || '').toLowerCase().trim(); return /^minum/.test(v) ? 'minum' : /^makan/.test(v) ? 'makan' : /^(camil|cemil|snack)/.test(v) ? 'camilan' : /^(kue|roti|cake)/.test(v) ? 'kue' : 'lain'; }
  function terapkanMenu(list) {
    var menu = list.filter(function (r) { return r.nama; }).map(function (r, i) {
      var stok = r.stok === '' || r.stok == null ? null : angka(r.stok);
      return { id: (r.id || r.nama).toLowerCase().replace(/[^a-z0-9]+/g, '-') || ('m' + i), nama: r.nama, nama_en: r.nama_en || '', ket_en: r.keterangan_en || '', kat: r.kategori || 'Lainnya', harga: angka(r.harga), foto: fotoURL(r.foto), tipe: jenisKe(r.jenis || r.tipe), coret: angka(r.harga_coret), fav: ya(r.favorit), habis: ya(r.habis) || stok === 0, panasSaja: ya(r.panas_saja), ket: r.keterangan || '' };
    });
    if (!menu.length) return;
    T.menu = menu; var kat = []; menu.forEach(function (m) { if (kat.indexOf(m.kat) < 0) kat.push(m.kat); });
    T.kategori = ['Semua'].concat(kat); T.pasangan = {};
    T.kategoriEn = {}; list.forEach(function (r) { if (r.kategori && r.kategori_en) T.kategoriEn[r.kategori] = r.kategori_en; });
    /* data milik klien: buang isi contoh yang tidak ada di Sheets */
    T.klien = true; T.paket = null; T.ulasan = null; T.uap = false;
    T.contohCari = (menu[0].nama.split(/\s+/)[0] || '').toLowerCase();
    var fp = menu.filter(function (m) { return m.foto; })[0]; T.heroCadangan = fp ? fp.foto : '';
  }
  function terapkanInfo(rows) {
    var I = {}, alias = { nomor_wa: 'wa', whatsapp: 'wa', no_wa: 'wa', banner_promo: 'banner', promo: 'banner', nama_toko: 'nama', estimasi_siap: 'estimasi', jam_buka_senin: 'jam_senin', jam_buka_selasa: 'jam_selasa', jam_buka_rabu: 'jam_rabu', jam_buka_kamis: 'jam_kamis', jam_buka_jumat: 'jam_jumat', jam_buka_sabtu: 'jam_sabtu', jam_buka_minggu: 'jam_minggu', jam_buka_jum_at: 'jam_jumat', pesan_tutup: 'pesan_tutup', link_maps: 'maps', google_maps: 'maps', foto_qris: 'qris', foto_utama: 'hero', jam_minggu: 'jam_minggu' };
    rows.forEach(function (r, i) {
      var k = String(r[0] || '').split('(')[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
      if (!k || (i === 0 && /^(kunci|key|pengaturan|nama_pengaturan|setting)$/.test(k))) return;
      I[alias[k] || k] = String(r[1] == null ? '' : r[1]).trim();
    });
    if (I.nama) { T.nama = I.nama; T.inisial = I.nama.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
    ['slogan', 'judul', 'slogan_en', 'judul_en', 'banner_en', 'alamat', 'estimasi', 'banner', 'libur', 'maps'].forEach(function (k) { if (I[k] !== undefined) T[k] = I[k]; });
    if (I.qris) T.qris = fotoURL(I.qris); if (I.hero) { T.hero = fotoURL(I.hero); T.heroDariSheets = true; }
    if (I.wa) T.wa = nomorWA(I.wa); if (I.telepon) T.telepon = nomorWA(I.telepon);
    if (menitKe(I.jam_buka) != null) T.bukaM = menitKe(I.jam_buka); if (menitKe(I.jam_tutup) != null) T.tutupM = menitKe(I.jam_tutup);
    T.jadwal = T.jadwal || {};
    HARI.forEach(function (h) { var r = rentang(I['jam_' + h]); if (r !== undefined) T.jadwal[h] = r; });
    if (I.tutup_sementara !== undefined) T.tutupSementara = ya(I.tutup_sementara);
    if (I.pesan_tutup) T.pesanTutup = I.pesan_tutup;
    if (I.banner_aktif !== undefined && !ya(I.banner_aktif)) T.banner = '';
    if (I.kode_promo) { var kp = I.kode_promo.split(':'); T.promo = { kode: kp[0].trim(), persen: +(kp[1] || 10) }; } else if (I.kode_promo === '') T.promo = null;
    if (I.ongkir) T.area = I.ongkir.split(';').map(function (s) { var p = s.split(':'); return { n: (p[0] || '').trim(), o: angka(p[1]), e: (p[2] || '').trim() }; }).filter(function (a) { return a.n; });
    if (I.bank || I.norek) T.bank = { nama: I.bank || '', norek: I.norek || '', an: I.atas_nama || T.nama };
    if (I.paket_aktif !== undefined && !ya(I.paket_aktif)) T.paket = null;
    T.klien = true;
    if (!I.qris) T.qris = ''; if (!(I.bank || I.norek)) T.bank = null;
    if (I.kode_promo === undefined) T.promo = null;
    if (I.banner === undefined) T.banner = '';
    if (!I.ongkir) T.area = [];
    if (I.judul === undefined) T.judul = I.slogan_judul || T.nama;
    if (I.jam_ramai !== undefined) T.jamRame = String(I.jam_ramai).split(/[^\d]+/).filter(Boolean).map(Number); else T.jamRame = [];
    if (I.estimasi_ramai) T.estimasiRame = I.estimasi_ramai;
    T.slogan_en = I.slogan_en || ''; T.judul_en = I.judul_en || ''; T.banner_en = I.banner_en || '';
  }
  function ambil(url) {
    return new Promise(function (ok, gagal) {
      var x = new AbortController(), w = setTimeout(function () { x.abort(); }, 7000);
      fetch(url, { signal: x.signal, cache: 'no-store' }).then(function (r) { clearTimeout(w); if (!r.ok) throw 0; return r.text(); }).then(ok, gagal);
    });
  }
  function muatSheets() {
    var kerja = [];
    if (C.menuCSV) kerja.push(ambil(C.menuCSV).then(function (s) { terapkanMenu(keObjek(parseCSV(s))); }).catch(function () { console.warn('Menu Sheets gagal dimuat, pakai data contoh'); }));
    if (C.infoCSV) kerja.push(ambil(C.infoCSV).then(function (s) { terapkanInfo(parseCSV(s)); }).catch(function () { console.warn('Info Sheets gagal dimuat, pakai data contoh'); }));
    return Promise.all(kerja).then(function () { if (T.klien && T.heroCadangan && !T.heroDariSheets) T.hero = T.heroCadangan; });
  }

  /* ---------- state ---------- */
  var st = { kat: 'Semua', cari: '', cart: [], ambil: 'Ambil sendiri', area: 0, waktu: 'Sekarang', jam: '', nama: '', catatan: '', voucher: '', grup: false, orang: [], aktif: 0 };
  var sv = ls.get(KEY, null); if (sv) { st.cart = sv.cart || []; st.grup = !!sv.grup; st.orang = sv.orang || []; }
  var meja = Q.get('meja'); if (meja) st.ambil = 'Makan di tempat';
  function simpan() { ls.set(KEY, { cart: st.cart, grup: st.grup, orang: st.orang }); }
  var lastOrder = function () { return ls.get(KEY + '-last', null); };
  var stempel = function () { return ls.get(KEY + '-stempel', 0); };
  var sekarang = new Date();
  var jamNow = Q.get('jam') ? +Q.get('jam') : sekarang.getHours();
  var mnNow = Q.get('jam') ? jamNow * 60 : jamNow * 60 + sekarang.getMinutes();
  function statusToko() {
    if (T.tutupSementara) return { buka: false, teks: t('Tutup sementara'), pesan: T.pesanTutup || '' };
    var hr = HARI[sekarang.getDay()], lib = String(T.libur || '').toLowerCase(), tgl = sekarang.toISOString().slice(0, 10);
    if (lib && (lib.indexOf(hr) > -1 || lib.indexOf(tgl) > -1)) return { buka: false, teks: t('Libur hari ini') };
    var j = jadwalHari(sekarang.getDay());
    if (j === null) return { buka: false, teks: t('Libur hari ini') };
    var b = mnNow >= j[0] && mnNow < j[1];
    return { buka: b, teks: b ? t('Buka, tutup') + ' ' + jj(j[1]) : t('Tutup, buka') + ' ' + jj(j[0]) };
  }
  var jj = function (m) { var h = Math.floor(m / 60) % 24, mm = m % 60; return (h < 10 ? '0' : '') + h + '.' + (mm < 10 ? '0' : '') + mm; };
  var rame = function () { return (T.jamRame || []).indexOf(jamNow) > -1; };
  var estimasi = function () { return rame() && T.estimasiRame ? T.estimasiRame : T.estimasi; };

  /* ---------- halaman ---------- */
  var MUAT = {}, SEEN = {};
  function gambar(src, alt, cls) {
    if (!src) return '<div class="ph ' + (cls || '') + '" aria-hidden="true">' + esc((alt || '?')[0]) + '</div>';
    return '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" class="' + (cls || '') + (MUAT[src] ? ' ok' : '') + '">';
  }
  function jumlahItem() { return st.cart.reduce(function (a, b) { return a + b.qty; }, 0); }
  function kartu(m, i) {
    var di = st.cart.filter(function (b) { return !b.paket && b.id === m.id; }).reduce(function (a, b) { return a + b.qty; }, 0);
    return '<article class="kartu' + (m.habis ? ' habis' : '') + (SEEN[m.id] || REDUKSI ? ' tampil' : '') + '" data-id="' + esc(m.id) + '" style="--d:' + (i % 2) * 70 + 'ms">' +
      '<button class="kartu-btn" data-buka="' + esc(m.id) + '"' + (m.habis ? ' disabled' : '') + ' aria-label="' + esc(NM(m) + ', ' + rp(m.harga)) + '"></button>' +
      '<div class="foto">' + gambar(m.foto, NM(m)) + (m.fav ? '<span class="lencana">' + t('Favorit') + '</span>' : '') + (m.habis ? '<span class="lencana abu">' + t('Habis') + '</span>' : '') + '</div>' +
      '<div class="isi"><h3>' + esc(NM(m)) + '</h3><p>' + esc(KT(m)) + '</p><div class="baris"><b>' + (m.coret > m.harga ? '<s>' + rp(m.coret) + '</s>' : '') + rp(m.harga) + '</b>' +
      (m.habis ? '<span class="kabari">' + t('Habis hari ini') + '</span>' : '<span class="tambah' + (di ? ' ada' : '') + '" aria-hidden="true">' + (di ? ikon.cek + di + ' ' + t('item') : t('+ Tambah')) + '</span>') +
      '</div></div></article>';
  }
  var KREDIT = C.kreditFooter === undefined ? 'Website oleh Nugraha Shop' : C.kreditFooter;
  var NAMAHARI = { id: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
  function jadwalHari(i) { var h = HARI[i]; if (T.jadwal && T.jadwal[h] !== undefined) return T.jadwal[h]; return [T.bukaM != null ? T.bukaM : T.buka * 60, T.tutupM != null ? T.tutupM : T.tutup * 60]; }
  function jadwalRingkas() {
    var urut = [1, 2, 3, 4, 5, 6, 0], out = [], nm = NAMAHARI[BHS === 'en' ? 'en' : 'id'];
    var teks = function (r) { return r === null ? t('Libur') : jj(r[0]) + ' ' + t('sampai') + ' ' + jj(r[1]); };
    urut.forEach(function (d) { var x = teks(jadwalHari(d)), L = out[out.length - 1]; if (L && L.x === x) L.b = d; else out.push({ a: d, b: d, x: x }); });
    return out.map(function (g) { return [nm[g.a] + (g.a !== g.b ? ' ' + t('sampai') + ' ' + nm[g.b] : ''), g.x]; });
  }
  /* Daftar contoh web order: toko bawaan + contoh terpisah JAJANIN. */
  var CONTOH_LUAR = [{ nama: 'JAJANIN', sub: 'Jajanan', sub_en: 'Snacks', href: 'jajanin.html', aksen: '#9A5A43' }];
  function daftarContoh() {
    var dalam = Object.keys(TOKO).map(function (k) {
      return { nama: k === 'kue' ? 'Dapur Rara' : TOKO[k].nama, sub: k === 'kopi' ? 'Kafe' : 'Kue', sub_en: k === 'kopi' ? 'Cafe' : 'Cake', href: '?t=' + k, aksen: TOKO[k].aksen, aktif: k === KODE };
    });
    return dalam.concat(CONTOH_LUAR);
  }
  function tombolContoh() {
    return '<div class="contoh-list">' + daftarContoh().map(function (c) {
      var sub = BHS === 'en' ? c.sub_en : c.sub;
      var isi = '<i style="--dot:' + esc(c.aksen) + '"></i><span><b>' + esc(c.nama) + '</b><small>' + esc(sub) + '</small></span>' + (c.aktif ? '<em aria-label="' + t('Sedang dibuka') + '">\u2713</em>' : '<em aria-hidden="true">\u2192</em>');
      return c.aktif ? '<span class="contoh-btn aktif" aria-current="page">' + isi + '</span>' : '<a class="contoh-btn" href="' + esc(c.href) + '">' + isi + '</a>';
    }).join('') + '</div>';
  }
  function halaman() {
    var sts = statusToko();
    var menu = T.menu.filter(function (m) { return (st.kat === 'Semua' || m.kat === st.kat) && (!st.cari || (m.nama + ' ' + (m.nama_en || '')).toLowerCase().indexOf(st.cari.toLowerCase()) > -1); });
    var lo = lastOrder(), p = T.paket, n = jumlahItem(), stp = stempel() % 10;
    var mapsUrl = T.maps || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(T.nama + ' ' + T.alamat));
    return (!C.menuCSV && window.self === window.top ? '<nav class="contoh-atas" aria-label="' + t('Contoh web order lain') + '"><span class="contoh-label">' + t('Contoh web order lain') + '</span>' + tombolContoh() + '</nav>' : '') + '<header class="atas"><div class="logo" aria-hidden="true">' + esc(T.inisial) + '</div><div class="nm"><b>' + esc(T.nama) + '</b>' +
      '<span class="status ' + (sts.buka ? 'on' : 'off') + '"><i></i>' + sts.teks + '</span></div>' +
      '<button class="ib teks" data-bahasa aria-label="' + t('Ganti bahasa') + '">' + (BHS === 'en' ? 'ID' : 'EN') + '</button>' +
      '<button class="ib" data-gelap aria-label="' + t('Mode gelap') + '" aria-pressed="' + !!GELAP + '">' + (GELAP ? ikon.matahari : ikon.bulan) + '</button>' +
      '<button class="ib" data-keranjang aria-label="' + t('Keranjang') + ', ' + n + ' ' + t('item') + '">' + ikon.tas + (n ? '<span class="nb">' + n + '</span>' : '') + '</button></header>' +
      (T.banner ? '<div class="banner" role="note">' + ikon.toa + '<span>' + esc(en(T, 'banner')) + '</span></div>' : '') +
      '<section class="hero"><div class="hero-f">' + gambar(T.hero, '', 'kb') + '</div>' +
      (T.uap && !REDUKSI ? '<div class="uap" aria-hidden="true"><i></i><i></i><i></i></div>' : '') +
      '<div class="hero-t"><h1>' + esc(en(T, 'judul')) + '</h1><p>' + esc(en(T, 'slogan')) + '</p>' +
      '<div class="hero-i">' + (rame() ? '<span class="rame">' + ikon.api + t('Lagi rame, siap') + ' ' + esc(MNT(estimasi())) + '</span>' : '<span>' + ikon.jam + t('Siap') + ' ' + esc(MNT(estimasi())) + '</span>') + (T.area && T.area.length ? '<span>' + ikon.motor + t('Bisa diantar') + '</span>' : '') + '</div></div></section>' +
      (!sts.buka ? '<div class="tutupinfo">' + ikon.jam + '<span>' + sts.teks + '. ' + (sts.pesan ? esc(sts.pesan) + ' ' : '') + (BHS === 'en' ? 'You can still browse the menu.' : 'Menu tetap bisa dilihat.') + '</span></div>' : '') +
      '<label class="cari">' + ikon.cari + '<span class="sr">' + t('Cari menu, misal') + '</span><input id="cari" type="search" placeholder="' + t('Cari menu, misal') + ': ' + esc(T.contohCari || '') + '" value="' + esc(st.cari) + '"></label>' +
      (lo ? '<div class="lagi"><div class="lagi-i">' + ikon.ulang + '</div><div><b>' + t('Pesan lagi?') + '</b><span>' + esc(lo.ringkas) + '</span></div><button data-lagi>' + t('Pesan lagi') + '</button></div>' : '') +
      '<div class="rame2' + (st.grup ? ' on' : '') + '"><div class="lagi-i">' + ikon.orang + '</div><div><b>' + t('Pesan rame-rame') + (st.grup ? ' <em>' + t('Aktif') + '</em>' : '') + '</b><span>' + (st.grup && st.orang.length ? esc(st.orang.join(', ')) : t('Kumpulkan pesanan teman, kirim sekali.')) + '</span></div><button data-grup aria-pressed="' + st.grup + '">' + (st.grup ? t('Selesai') : t('Mulai')) + '</button></div>' +
      '<nav class="chips" aria-label="Kategori"><span class="ind" aria-hidden="true"></span>' + T.kategori.map(function (k) { return '<button class="chip' + (k === st.kat ? ' on' : '') + '" data-kat="' + esc(k) + '" aria-pressed="' + (k === st.kat) + '">' + esc(KAT(k)) + '</button>'; }).join('') + '</nav>' +
      '<section class="grid">' + menu.map(kartu).join('') + '</section>' +
      (p ? '<section class="paket"><div class="pk-f">' + gambar(p.foto[0], '') + gambar(p.foto[1], '') + '</div><div class="pk-t"><span class="tag">' + t('Hemat') + ' ' + rp(p.normal - p.harga) + '</span><b>' + esc(en(p, 'judul')) + '</b><span>' + esc(en(p, 'isi')) + '</span><div><s>' + rp(p.normal) + '</s> <b>' + rp(p.harga) + '</b></div></div><button class="tambah" data-paket>' + t('+ Tambah') + '</button></section>' : '') +
      '<section class="stempel"><div class="sp-h"><div><b>' + t('Kartu stempel') + '</b><span>' + (stp >= 9 ? t('Selamat, kamu dapat 1 gratis. Tunjukkan ke kasir.') : t('Beli 9, gratis 1. Stempel tersimpan di HP ini.')) + '</span></div><strong>' + Math.min(stp, 9) + '/9</strong></div><div class="sp-d">' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<i class="' + (i < stp ? 'isi' : '') + (i === 9 ? ' gratis' : '') + '" style="--i:' + i + '">' + (i === 9 ? (BHS === 'en' ? 'FREE' : 'GRATIS') : (i < stp ? ikon.cek : '')) + '</i>'; }).join('') + '</div></section>' +
      (T.ulasan ? '<section class="ulasan"><h2>' + t('Kata pelanggan') + ' <small>' + t('contoh') + '</small></h2><div class="ul-r">' + T.ulasan.map(function (u) { u = { n: u.n, b: u.b, t: en(u, 't') }; return '<figure><div class="bt" aria-label="' + u.b + ' bintang">' + [1, 2, 3, 4, 5].map(function (s) { return '<i class="' + (s <= u.b ? 'on' : '') + '">' + ikon.bintang + '</i>'; }).join('') + '</div><blockquote>' + esc(u.t) + '</blockquote><figcaption>' + esc(u.n) + '</figcaption></figure>'; }).join('') + '</div></section>' : '') +
      '<section class="langkah"><h2>' + t('Cara pesan') + '</h2><ol><li><i>1</i><div><b>' + t('Pilih menu') + '</b><span>' + esc(BHS === 'en' ? 'Set sugar, ice, or spice with a tap.' : T.langkah1) + '</span></div></li>' +
      '<li><i>2</i><div><b>' + t('Cek keranjang') + '</b><span>' + t('Pilih ambil sendiri, diantar, atau makan di tempat.') + '</span></div></li>' +
      '<li><i>3</i><div><b>' + t('Kirim lewat WhatsApp') + '</b><span>' + t('Pesan sudah tersusun rapi, tinggal tekan kirim.') + '</span></div></li></ol></section>' +
      '<section class="lokasi"><h2>' + t('Lokasi dan jam') + '</h2><a class="peta" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener">' + ikon.pin + '<span>' + esc(T.alamat) + '</span><small>' + t('Peta ilustrasi') + '</small></a>' +
      '<div class="jamb">' + jadwalRingkas().map(function (r) { return '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>' +
      '<div class="dua"><a class="btn2" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener">' + ikon.pin + t('Buka Maps') + '</a><a class="btn2" href="tel:+' + esc(T.telepon || T.wa) + '">' + ikon.telp + t('Telepon') + '</a></div></section>' +
      '<button class="bagi" data-bagi>' + ikon.bagi + t('Bagikan menu') + '</button>' +
      (!C.menuCSV ? '<nav class="contoh" aria-label="' + t('Contoh web order lain') + '"><span class="contoh-label">' + t('Ini toko contoh. Lihat contoh lain:') + '</span>' + tombolContoh() + '</nav>' : '') +
      '<footer class="kaki"><b>' + esc(T.nama) + '</b><span>' + t('Pesan cepat lewat WhatsApp.') + '</span>' + (KREDIT ? '<small>' + esc(KREDIT) + '</small>' : '') + '</footer>';
  }
  function bar() {
    var n = jumlahItem(); if (!n) return '';
    var tot = st.cart.reduce(function (a, b) { return a + hargaBaris(b) * b.qty; }, 0);
    return '<button class="bar" data-keranjang><span class="bdg"><span class="bn">' + n + '</span></span><span class="bt2">' + n + ' ' + t('item') + ' · <span class="bt-h" data-v="' + tot + '">' + rp(tot) + '</span></span><b>' + t('Lihat pesanan') + '</b></button>';
  }

  /* ---------- popup atur pesanan ---------- */
  var draft = null, editIdx = -1, BARU = null;
  function popItem() {
    var m = byId(draft.id), o = grupOpsi(m), h = hargaBaris(draft) * draft.qty;
    var ps = T.pasangan && T.pasangan[m.id] && byId(T.pasangan[m.id]);
    var b = function (k, v) { return BARU && BARU.k === k && BARU.v === v ? ' baru' : ''; };
    return '<div class="pop item" role="dialog" aria-modal="true" aria-label="' + esc(NM(m)) + '"><span class="tarik" aria-hidden="true"></span><button class="tutup" data-tutup aria-label="' + t('Tutup') + '">' + ikon.x + '</button>' +
      '<div class="pi-f">' + gambar(m.foto, NM(m)) + '</div>' +
      '<div class="pi-h"><div><h3>' + esc(NM(m)) + (m.fav ? ' <span class="lencana kecil">' + t('Favorit') + '</span>' : '') + '</h3><p>' + esc(KT(m)) + '</p></div><b>' + rp(m.harga) + '</b></div>' +
      (st.grup ? '<div class="grup"><div class="gl">' + t('Untuk siapa?') + '</div><div class="orang">' + st.orang.map(function (nm, i) { return '<button class="og' + (draft.org === nm ? ' on' : '') + '" data-org="' + i + '" aria-pressed="' + (draft.org === nm) + '">' + esc(nm) + '</button>'; }).join('') +
        '<label class="og-baru"><input id="orangBaru" placeholder="' + t('Nama teman') + '" maxlength="20"><button data-orangbaru aria-label="' + t('Tambah') + '">' + ikon.plus + '</button></label></div></div>' : '') +
      o.g.map(function (g) {
        if (g.jika && !g.jika(draft.p)) return '';
        return '<div class="grup" role="group" aria-label="' + t(g.l) + '"><div class="gl">' + t(g.l) + '</div><div class="opsi n' + g.o.length + '">' + g.o.map(function (x) {
          var on = draft.p[g.k] === x.v;
          return '<button class="ob' + (on ? ' on' : '') + b(g.k, x.v) + '" data-o="' + g.k + '|' + x.v + '" aria-pressed="' + on + '">' + (on ? '<span class="ck">' + ikon.cek + '</span>' : '') + x.i + '<span>' + t(x.v) + '</span>' + (x.h ? '<em>+' + (x.h / 1000) + 'rb</em>' : '') + '</button>';
        }).join('') + '</div></div>';
      }).join('') +
      (o.top.length ? '<div class="grup" role="group"><div class="gl">' + t('Tambahan') + ' <small>' + t('boleh lebih dari satu') + '</small></div><div class="tops">' + o.top.map(function (x) {
        var on = draft.top.indexOf(x.v) > -1;
        return '<button class="tp' + (on ? ' on' : '') + b('top', x.v) + '" data-t="' + x.v + '" aria-pressed="' + on + '">' + x.i + '<span>' + t(x.v) + '</span><em>+' + rp(x.h) + '</em>' + (on ? '<span class="ck">' + ikon.cek + '</span>' : '') + '</button>';
      }).join('') + '</div></div>' : '') +
      (ps && !ps.habis ? '<div class="pasang">' + gambar(ps.foto, NM(ps)) + '<div><small>' + t('Cocok dipasangkan') + '</small><b>' + esc(NM(ps)) + '</b><span>' + t('Hemat Rp5.000 kalau beli bareng') + '</span></div><button data-pasang="' + esc(ps.id) + '" aria-label="' + t('Tambah') + ' ' + esc(ps.nama) + '">' + ikon.plus + '</button></div>' : '') +
      (draft.top.indexOf('Kartu ucapan') > -1 ? '<label class="cat kartuu">' + ikon.kartu + '<input id="kartuItem" placeholder="' + t('Tulisan kartu, misal: Selamat ulang tahun, Bu') + '" value="' + esc(draft.kartu || '') + '"></label>' : '') +
      '<label class="cat">' + ikon.edit + '<input id="catItem" placeholder="' + t('Catatan kecil (opsional)') + '" value="' + esc(draft.cat || '') + '"></label>' +
      '<div class="pi-b"><div class="qty"><button data-q="-1" aria-label="' + t('Kurangi') + '">' + ikon.min + '</button><b aria-live="polite">' + draft.qty + '</b><button data-q="1" aria-label="' + t('Tambah satu') + '">' + ikon.plus + '</button></div>' +
      '<button class="utama" data-masuk><span>' + (editIdx > -1 ? t('Simpan') : t('Tambah')) + '</span> · <span class="hrg" data-v="' + h + '">' + rp(h) + '</span></button></div></div>';
  }

  /* ---------- popup keranjang ---------- */
  function hitung() {
    var sub = st.cart.reduce(function (a, b) { return a + hargaBaris(b) * b.qty; }, 0);
    var ong = st.ambil === 'Diantar' && T.area && T.area[st.area] ? T.area[st.area].o : 0;
    var pot = T.promo && st.voucher.trim().toUpperCase() === T.promo.kode.toUpperCase() ? Math.round(sub * T.promo.persen / 100) : 0;
    return { sub: sub, ong: ong, pot: pot, tot: sub + ong - pot };
  }
  function baris(b, i) {
    return '<li><div class="li-f">' + gambar(fotoBaris(b), namaTampil(b)) + '</div><div class="ln"><b>' + esc(namaTampil(b)) + '</b><div class="mini">' + labelOpsi(b, true).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + (b.kartu ? '<span>' + ikon.kartu + '</span>' : '') + '</div>' +
      '<div class="lr"><strong>' + rp(hargaBaris(b) * b.qty) + '</strong>' + (b.paket ? '' : '<button class="ubah" data-ubah="' + i + '">' + ikon.edit + t('Ubah') + '</button>') + '</div></div>' +
      '<div class="qty v"><button data-cq="' + i + '|1" aria-label="' + t('Tambah satu') + '">' + ikon.plus + '</button><b>' + b.qty + '</b><button data-cq="' + i + '|-1" aria-label="' + t('Kurangi') + '">' + ikon.min + '</button></div></li>';
  }
  function popKosong() {
    return '<div class="pop kosong" role="dialog" aria-modal="true" aria-label="' + t('Keranjang') + '"><span class="tarik" aria-hidden="true"></span><button class="tutup" data-tutup aria-label="' + t('Tutup') + '">' + ikon.x + '</button>' +
      '<svg class="ilus" viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="80" cy="108" rx="46" ry="6" fill="currentColor" stroke="none" opacity=".08"/><path d="M48 44h64l-6 60H54z" fill="var(--am)"/><path d="M62 44V36a18 18 0 0 1 36 0v8"/><path class="mata" d="M68 66h.01M92 66h.01" stroke-width="5"/><path d="M70 80c6 5 14 5 20 0"/><path class="bint" d="M124 26v10M119 31h10M34 54v8M30 58h8" stroke-width="2"/></svg>' +
      '<h3>' + t('Keranjang masih kosong') + '</h3><p>' + t('Yuk pilih menu favoritmu dulu.') + '</p><button class="utama" data-tutup>' + t('Lihat menu') + '</button></div>';
  }
  function popCart() {
    if (!st.cart.length) return popKosong();
    var h = hitung(), sts = statusToko();
    var cara = [{ v: 'Ambil sendiri', i: ikon.tas }, { v: 'Diantar', i: ikon.motor }, { v: 'Makan di tempat', i: ikon.meja }].filter(function (c) { return c.v !== 'Diantar' || (T.area && T.area.length); });
    var daftar;
    if (st.grup) {
      var grup = {}, urut = [];
      st.cart.forEach(function (b, i) { var o = b.org || t('Saya'); if (!grup[o]) { grup[o] = []; urut.push(o); } grup[o].push(i); });
      daftar = urut.map(function (o) { var s = grup[o].reduce(function (a, i) { return a + hargaBaris(st.cart[i]) * st.cart[i].qty; }, 0); return '<li class="og-h"><span>' + ikon.orang + esc(o) + '</span><b>' + rp(s) + '</b></li>' + grup[o].map(function (i) { return baris(st.cart[i], i); }).join(''); }).join('');
    } else daftar = st.cart.map(baris).join('');
    return '<div class="pop cart" role="dialog" aria-modal="true" aria-label="' + t('Pesanan kamu') + '"><span class="tarik" aria-hidden="true"></span><button class="tutup" data-tutup aria-label="' + t('Tutup') + '">' + ikon.x + '</button><h3 class="ct">' + t('Pesanan kamu') + (st.grup ? ' <small>' + t('Pesan rame-rame') + '</small>' : '') + '</h3>' +
      '<ul class="lines">' + daftar + '</ul><button class="lain" data-tutup>' + t('+ Tambah menu lain') + '</button>' +
      '<div class="grup" role="group"><div class="gl">' + t('Cara ambil') + '</div><div class="opsi n3">' + cara.map(function (c) {
        var on = st.ambil === c.v; return '<button class="ob' + (on ? ' on' : '') + (BARU && BARU.k === 'ambil' && BARU.v === c.v ? ' baru' : '') + '" data-ambil="' + c.v + '" aria-pressed="' + on + '">' + (on ? '<span class="ck">' + ikon.cek + '</span>' : '') + c.i + '<span>' + t(c.v) + '</span></button>';
      }).join('') + '</div></div>' +
      (st.ambil === 'Diantar' ? '<div class="area">' + T.area.map(function (a, i) { return '<button class="ar' + (i === st.area ? ' on' : '') + '" data-area="' + i + '" aria-pressed="' + (i === st.area) + '"><b>' + esc(a.n) + '</b><span>' + t('Ongkir') + ' ' + rp(a.o) + ' · ' + esc(MNT(a.e)) + '</span></button>'; }).join('') + '</div>' : '') +
      (st.ambil === 'Makan di tempat' ? '<div class="meja">' + ikon.meja + (meja ? t('Meja') + ' ' + esc(meja) + ' ' + t('(dari QR di meja)') : t('Nomor meja diisi otomatis kalau scan QR di meja')) + '</div>' : '') +
      '<div class="grup" role="group"><div class="gl">' + t('Waktu') + '</div><div class="opsi n2">' +
      '<button class="ob row' + (st.waktu === 'Sekarang' ? ' on' : '') + '" data-waktu="Sekarang" aria-pressed="' + (st.waktu === 'Sekarang') + '">' + ikon.kilat + '<span>' + t('Sekarang') + '<small>' + t('siap') + ' ' + esc(MNT(estimasi())) + '</small></span></button>' +
      '<button class="ob row' + (st.waktu === 'Pilih jam' ? ' on' : '') + '" data-waktu="Pilih jam" aria-pressed="' + (st.waktu === 'Pilih jam') + '">' + ikon.jam + '<span>' + t('Pilih jam') + '<small>' + esc(st.jam || t('misal 15.30')) + '</small></span></button></div>' +
      (st.waktu === 'Pilih jam' ? '<input id="jamAmbil" class="jamin" type="time" value="' + esc((st.jam || '15.30').replace('.', ':')) + '" aria-label="' + t('Pilih jam') + '">' : '') + '</div>' +
      '<div class="isian"><input id="nama" placeholder="' + t('Nama kamu') + '" value="' + esc(st.nama) + '" autocomplete="name"><input id="catatan" placeholder="' + t('Catatan untuk toko (opsional)') + '" value="' + esc(st.catatan) + '"></div>' +
      (T.promo ? '<label class="voucher">' + ikon.tiket + '<input id="voucher" placeholder="' + t('Kode promo') + '" value="' + esc(st.voucher) + '" autocapitalize="characters">' + (h.pot ? '<em>' + t('Hemat') + ' ' + rp(h.pot) + '</em>' : '') + '</label>' : '') +
      '<div class="ringkas"><div><span>' + t('Subtotal') + '</span><span>' + rp(h.sub) + '</span></div>' + (h.ong ? '<div><span>' + t('Ongkir') + ' ' + esc(T.area[st.area].n) + '</span><span>' + rp(h.ong) + '</span></div>' : '') +
      (h.pot ? '<div class="hemat"><span>' + t('Kode promo') + '</span><span>-' + rp(h.pot) + '</span></div>' : '') + '<div class="tot"><b>' + t('Total') + '</b><b class="tot-h" data-v="' + h.tot + '">' + rp(h.tot) + '</b></div></div>' +
      '<button class="wa' + (sts.buka ? '' : ' mati') + '" data-kirim' + (sts.buka ? '' : ' aria-disabled="true"') + '>' + ikon.wa + (sts.buka ? t('Pesan via WhatsApp') : t('Toko sedang tutup')) + '</button><p class="kecil">' + t('Pesan sudah terisi otomatis, kamu tinggal tekan kirim.') + '</p></div>';
  }

  /* ---------- setelah kirim ---------- */
  var SUKSES = null;
  function qrSvg(teks) {
    if (!window.qrcode) return '';
    var q = qrcode(0, 'M'); q.addData(teks); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
  }
  function bayarHTML(tab) {
    var adaQ = !!T.qris || !T.klien, adaB = !!T.bank;
    if (!adaQ && !adaB) return '<p class="bayar-chat">' + t('Info pembayaran dikirim penjual lewat chat WhatsApp.') + '</p>';
    if (!adaQ) tab = 'tf'; if (!adaB) tab = 'qris';
    var tabs = adaQ && adaB ? '<div class="tabs" role="tablist"><button role="tab" aria-selected="' + (tab === 'qris') + '" class="' + (tab === 'qris' ? 'on' : '') + '" data-tab="qris">QRIS</button><button role="tab" aria-selected="' + (tab === 'tf') + '" class="' + (tab === 'tf' ? 'on' : '') + '" data-tab="tf">' + t('Transfer') + '</button></div>' : '';
    return tabs + (tab === 'qris' ? '<div class="qris">' + (T.qris ? '<img src="' + esc(T.qris) + '" alt="QRIS">' : qrSvg('CONTOH QRIS ' + T.nama + '. Bukan kode bayar asli.') + '<small>' + t('Contoh QRIS') + '</small>') + '</div>'
      : '<div class="rek"><div><small>' + esc(T.bank.nama) + ', a.n. ' + esc(T.bank.an) + '</small><b>' + esc(T.bank.norek) + '</b></div><button data-salin="' + esc(T.bank.norek.replace(/\s/g, '')) + '">' + ikon.salin + '<span>' + t('Salin') + '</span></button></div>');
  }
  function popSukses() {
    var s = SUKSES, tab = s.tab || 'qris', stp = s.stpBaru, lama = s.klaim ? 0 : s.stpLama;
    return '<div class="pop sukses" role="dialog" aria-modal="true" aria-label="' + t('Pesanan dikirim ke WhatsApp') + '"><button class="tutup" data-selesai aria-label="' + t('Tutup') + '">' + ikon.x + '</button>' +
      '<div class="ok-c"><svg viewBox="0 0 52 52" aria-hidden="true"><circle class="okc" cx="26" cy="26" r="23" fill="none" stroke="currentColor" stroke-width="3"/><path class="okp" d="m15 27 7 7 15-15" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<h3>' + t('Pesanan dikirim ke WhatsApp') + '</h3><p class="sub">' + t('Tinggal bayar, lalu kirim bukti bayar di chat yang sama.') + '</p>' +
      '<div class="tb"><span>' + t('Total bayar') + '</span><b>' + rp(s.tot) + '</b></div>' +
      bayarHTML(tab) +
      '<div class="sp-mini"><span>' + t('Stempel kamu') + '</span><div class="sp-d kecil">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<i class="' + (i < stp ? 'isi' : '') + (i >= lama && i < stp ? ' cap' : '') + '" style="--i:' + (i - lama) + '">' + (i < stp ? ikon.cek : '') + '</i>'; }).join('') + '</div><b>' + Math.min(stp, 9) + '/9</b></div>' +
      '<button class="utama" data-selesai>' + t('Kembali ke menu') + '</button></div>';
  }

  /* ---------- pesan WhatsApp ---------- */
  function barisWA(L, b, no) {
    L.push(no + '. *' + namaBaris(b) + '* x' + b.qty + '  ' + rp(hargaBaris(b) * b.qty));
    var o = labelOpsi(b); if (o.length) L.push('   ' + o.join(', '));
    if (b.kartu) L.push('   Kartu: "' + b.kartu + '"');
    if (b.cat) L.push('   _' + b.cat + '_');
  }
  function pesanWA(klaim) {
    var h = hitung(), L = ['Halo *' + T.nama + '*, saya mau pesan:', ''];
    var isi = st.cart.filter(adaBaris);
    if (st.grup) {
      var grup = {}, urut = [], no = 1;
      var saya = st.nama.trim() || 'Saya';
      isi.forEach(function (b) { var o = (!b.org || b.org === 'Saya' || b.org === 'Me') ? saya : b.org; if (!grup[o]) { grup[o] = []; urut.push(o); } grup[o].push(b); });
      L[0] = 'Halo *' + T.nama + '*, kami mau pesan rame-rame (' + urut.length + ' orang):';
      urut.forEach(function (o) {
        var sub = grup[o].reduce(function (a, b) { return a + hargaBaris(b) * b.qty; }, 0);
        L.push('*' + o + '*  (' + rp(sub) + ')');
        grup[o].forEach(function (b) { barisWA(L, b, no++); });
        L.push('');
      });
      L.pop();
    } else isi.forEach(function (b, i) { barisWA(L, b, i + 1); });
    L.push('', 'Subtotal: ' + rp(h.sub));
    if (h.ong) L.push('Ongkir (' + T.area[st.area].n + '): ' + rp(h.ong));
    if (h.pot) L.push('Kode promo ' + T.promo.kode + ': -' + rp(h.pot));
    L.push('*Total: ' + rp(h.tot) + '*', '');
    L.push('Cara ambil: ' + st.ambil + (st.ambil === 'Makan di tempat' && meja ? ', Meja ' + meja : '') + (st.ambil === 'Diantar' && T.area[st.area] ? ' (' + T.area[st.area].n + ')' : ''));
    L.push('Waktu: ' + (st.waktu === 'Sekarang' ? 'Sekarang' : 'Jam ' + (st.jam || '-')));
    L.push('Nama: ' + (st.nama.trim() || '-'));
    if (st.catatan.trim()) L.push('Catatan: ' + st.catatan.trim());
    if (klaim) L.push('', 'Kartu stempel sudah 9/9, saya mau klaim 1 gratis.');
    return L.join('\n');
  }
  function catatPesanan(klaim) {
    var url = C.catatPesananURL; if (!url) return;
    var h = hitung(), data = {
      waktu: new Date().toISOString(), toko: T.nama, nama: st.nama.trim(), ambil: st.ambil + (meja && st.ambil === 'Makan di tempat' ? ' meja ' + meja : '') + (st.ambil === 'Diantar' && T.area[st.area] ? ' ' + T.area[st.area].n : ''),
      jam_ambil: st.waktu === 'Sekarang' ? 'Sekarang' : st.jam, pesanan: st.cart.filter(adaBaris).map(function (b) { return (b.org ? b.org + ': ' : '') + namaBaris(b) + ' x' + b.qty + (labelOpsi(b).length ? ' (' + labelOpsi(b).join(', ') + ')' : ''); }).join('; '),
      jumlah: jumlahItem(), total: h.tot, kode_promo: h.pot ? T.promo.kode : '', catatan: st.catatan.trim(), rame_rame: st.grup ? 'ya' : '', klaim_gratis: klaim ? 'ya' : ''
    };
    var body = JSON.stringify(data);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain;charset=utf-8' }))) return;
      fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- render ---------- */
  var hal, barw, lapis, mode = null, asal = null, fokusLama = null, menutup = false;
  function catatHarga() { var o = {}; ['.hrg', '.tot-h', '.bt-h'].forEach(function (s) { var e = D.querySelector(s); if (e) o[s] = +e.dataset.v; }); return o; }
  function gulirHarga(o) {
    if (REDUKSI) return;
    Object.keys(o).forEach(function (s) {
      var e = D.querySelector(s); if (!e) return;
      var a = o[s], b = +e.dataset.v; if (a === b || isNaN(a)) return;
      var t0 = performance.now(); e.classList.add('gulir');
      (function f(n) { var k = Math.min(1, (n - t0) / 380), q = 1 - Math.pow(1 - k, 3); e.textContent = rp(k < 1 ? Math.round((a + (b - a) * q) / 100) * 100 : b); if (k < 1) requestAnimationFrame(f); else e.classList.remove('gulir'); })(t0);
    });
  }
  var indLama = null, chipScroll = 0;
  function pasangInd() {
    var nav = D.querySelector('.chips'); if (!nav) return;
    var on = nav.querySelector('.chip.on'), ind = nav.querySelector('.ind'); if (!on || !ind) return;
    nav.scrollLeft = chipScroll;
    var x = on.offsetLeft, w = on.offsetWidth, tr = function (x, w) { return 'translateX(' + x + 'px) scaleX(' + (w / 100) + ')'; };
    if (indLama && !REDUKSI) { ind.style.transition = 'none'; ind.style.transform = tr(indLama.x, indLama.w); ind.getBoundingClientRect(); ind.style.transition = ''; }
    ind.style.transform = tr(x, w); indLama = { x: x, w: w };
    var kiri = x - 16, kanan = x + w + 16 - nav.clientWidth;
    if (nav.scrollLeft > kiri) nav.scrollTo({ left: kiri, behavior: REDUKSI ? 'auto' : 'smooth' }); else if (nav.scrollLeft < kanan) nav.scrollTo({ left: kanan, behavior: REDUKSI ? 'auto' : 'smooth' });
  }
  var io = ('IntersectionObserver' in window && !REDUKSI) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampil'); SEEN[e.target.dataset.id] = 1; io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function rapikanGambar(root) {
    root.querySelectorAll('img:not(.ok)').forEach(function (im) { if (im.complete && im.naturalWidth) { im.classList.add('ok'); MUAT[im.getAttribute('src')] = 1; } });
  }
  function renderHal() {
    var nav = D.querySelector('.chips'); if (nav) chipScroll = nav.scrollLeft;
    hal.innerHTML = halaman();
    rapikanGambar(hal);
    hal.querySelectorAll('.kartu:not(.tampil)').forEach(function (k) { if (io) io.observe(k); else { k.classList.add('tampil'); SEEN[k.dataset.id] = 1; } });
    pasangInd();
  }
  function renderBar() {
    var ada = !!barw.firstChild, h = bar();
    barw.innerHTML = h;
    if (h && !ada && !REDUKSI) { var b = barw.firstChild; b.animate && b.animate([{ transform: 'translateY(90px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.2,.9,.3,1.15)' }); }
    D.body.classList.toggle('adabar', !!h);
  }
  function isiLapis() { return mode === 'item' ? popItem() : mode === 'cart' ? popCart() : mode === 'sukses' ? popSukses() : ''; }
  function renderLapis(anim) {
    var old = lapis.querySelector('.pop'), sc = old ? old.scrollTop : 0;
    if (!mode) { lapis.innerHTML = ''; lapis.className = ''; D.body.classList.remove('kunci'); return; }
    lapis.innerHTML = '<div class="redup" data-tutup></div><div class="tengah">' + isiLapis() + '</div>';
    lapis.className = 'on'; D.body.classList.add('kunci');
    var pop = lapis.querySelector('.pop'); pop.setAttribute('tabindex', '-1');
    rapikanGambar(lapis);
    if (anim) { bukaAnim(pop); try { pop.focus({ preventScroll: true }); } catch (e) {} } else pop.scrollTop = sc;
    BARU = null;
  }
  function render() { var o = catatHarga(); renderHal(); renderBar(); renderLapis(); gulirHarga(o); }
  function segar(semua) { var o = catatHarga(); if (semua) renderHal(); renderBar(); renderLapis(); gulirHarga(o); }
  function bukaAnim(pop) {
    if (REDUKSI || !pop.animate) return;
    lapis.querySelector('.redup').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
    var r = pop.getBoundingClientRect();
    var ox = asal ? Math.max(0, Math.min(r.width, asal.x - r.left)) : r.width / 2, oy = asal ? Math.max(0, Math.min(r.height, asal.y - r.top)) : r.height / 2;
    pop.style.transformOrigin = ox + 'px ' + oy + 'px';
    pop.animate([{ transform: 'scale(.55)', opacity: 0 }, { transform: 'scale(1.025)', opacity: 1, offset: .55 }, { transform: 'scale(.993)', offset: .8 }, { transform: 'scale(1)', opacity: 1 }], { duration: 440, easing: 'cubic-bezier(.2,.8,.3,1)' });
    asal = null;
  }
  function setMode(m, ev) {
    var dariKosong = !mode;
    if (dariKosong) fokusLama = D.activeElement;
    if (ev && ev.clientX != null) asal = { x: ev.clientX, y: ev.clientY };
    mode = m; renderLapis(true);
  }
  function tutup(lalu) {
    if (!mode || menutup) return;
    var pop = lapis.querySelector('.pop'), red = lapis.querySelector('.redup');
    var akhir = function () { menutup = false; mode = null; renderLapis(); if (lalu) lalu(); if (fokusLama && fokusLama.focus && D.contains(fokusLama)) try { fokusLama.focus({ preventScroll: true }); } catch (e) {} };
    if (!pop || REDUKSI || !pop.animate) { akhir(); return; }
    menutup = true;
    var now = getComputedStyle(pop).transform; if (now === 'none') now = 'translateY(0)';
    pop.animate([{ transform: now, opacity: 1 }, { transform: 'translateY(28px) scale(.96)', opacity: 0 }], { duration: 190, easing: 'ease-in', fill: 'forwards' }).onfinish = akhir;
    red.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190, fill: 'forwards' });
  }
  function bukaItem(id, idx, ev) {
    var m = byId(id); if (!m || m.habis) return;
    editIdx = idx == null ? -1 : idx;
    draft = idx == null ? { id: id, p: awalPilihan(m), top: [], qty: 1, cat: '' } : JSON.parse(JSON.stringify(st.cart[idx]));
    if (st.grup && !draft.org) draft.org = st.orang[st.aktif] || st.orang[0];
    setMode('item', ev);
  }

  /* ---------- efek ---------- */
  function getar(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 6); } catch (e) {} }
  function toast(s) { var e = D.getElementById('toast'); e.textContent = s; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 1700); }
  function rectGambar(el) { if (!el) return null; var r = el.getBoundingClientRect(); return r.width ? r : null; }
  function mendarat() {
    var b = barw.querySelector('.bar'); if (!b) return;
    var bn = b.querySelector('.bn'), bd = b.querySelector('.bdg');
    if (REDUKSI || !b.animate) return;
    b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.045)' }, { transform: 'scale(.985)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' });
    if (bn) bn.animate([{ transform: 'translateY(70%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    if (bd) {
      var p = D.createElement('span'); p.className = 'plus1'; p.textContent = '+1'; p.setAttribute('aria-hidden', 'true');
      var r = bd.getBoundingClientRect(); p.style.left = (r.left + r.width / 2) + 'px'; p.style.top = r.top + 'px';
      D.body.appendChild(p);
      p.animate([{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-22px) scale(1.1)', opacity: 1, offset: .35 }, { transform: 'translate(-50%,-38px) scale(1)', opacity: 0 }], { duration: 700, easing: 'ease-out' }).onfinish = function () { p.remove(); };
    }
  }
  function terbang(src, r) {
    var tgt = barw.querySelector('.bdg');
    if (REDUKSI || !r || !tgt || !D.body.animate) { mendarat(); return; }
    var s = Math.min(r.width, r.height, 96), f = D.createElement('div');
    f.className = 'terbang'; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = src ? '<img src="' + esc(src) + '" alt="">' : '';
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    f.style.width = f.style.height = s + 'px'; f.style.left = (cx - s / 2) + 'px'; f.style.top = (cy - s / 2) + 'px';
    D.body.appendChild(f);
    var tr = tgt.getBoundingClientRect(), dx = tr.left + tr.width / 2 - cx, dy = tr.top + tr.height / 2 - cy, k = [];
    for (var i = 0; i <= 14; i++) { var u = i / 14; k.push({ transform: 'translate(' + (dx * u).toFixed(1) + 'px,' + (dy * u - 150 * 4 * u * (1 - u)).toFixed(1) + 'px) scale(' + (1 - .78 * u).toFixed(3) + ') rotate(' + (u * 18).toFixed(1) + 'deg)', opacity: u > .9 ? .4 : 1 }); }
    f.animate(k, { duration: 680, easing: 'cubic-bezier(.45,.05,.55,.95)' }).onfinish = function () { f.remove(); mendarat(); getar(12); };
  }
  function konfeti() {
    if (REDUKSI) return;
    var w = D.getElementById('konfeti'); if (!w || !w.animate) return;
    var warna = ['var(--a)', '#F5C451', '#7CC6A4', '#F08FA8', '#8FB4F0'];
    for (var i = 0; i < 34; i++) {
      var c = D.createElement('i'), a = (Math.random() * 300 - 150) * Math.PI / 180;
      c.style.background = warna[i % warna.length]; c.style.left = '50%'; c.style.top = '34%';
      if (i % 3 === 0) c.style.borderRadius = '50%';
      w.appendChild(c);
      var jx = Math.sin(a) * (90 + Math.random() * 120), jy = -Math.abs(Math.cos(a)) * (80 + Math.random() * 120);
      c.animate([{ transform: 'translate(0,0) rotate(0) scale(.4)', opacity: 1 }, { transform: 'translate(' + jx + 'px,' + jy + 'px) rotate(' + (Math.random() * 360) + 'deg) scale(1)', opacity: 1, offset: .4 }, { transform: 'translate(' + (jx * 1.2) + 'px,' + (jy + 260) + 'px) rotate(' + (Math.random() * 720) + 'deg) scale(.9)', opacity: 0 }], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = (function (c) { return function () { c.remove(); }; })(c);
    }
  }
  function salin(teks) {
    var ok = function () { toast(t('Nomor rekening disalin')); getar(10); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(ok, function () { cadang(); });
    else cadang();
    function cadang() { var a = D.createElement('textarea'); a.value = teks; D.body.appendChild(a); a.select(); try { D.execCommand('copy'); ok(); } catch (e) {} a.remove(); }
  }
  function linkMenu() {
    var u = location.origin + location.pathname, q = new URLSearchParams();
    if (Q.get('t')) q.set('t', Q.get('t')); if (Q.get('tema')) q.set('tema', Q.get('tema'));
    var s = q.toString(); return u + (s ? '?' + s : '');
  }
  function tambahOrang(nm) {
    nm = String(nm || '').trim().slice(0, 20); if (!nm) return;
    var i = st.orang.indexOf(nm); if (i < 0) { st.orang.push(nm); i = st.orang.length - 1; }
    st.aktif = i; if (draft) draft.org = nm; simpan();
  }

  /* ---------- event ---------- */
  function onInput(e) {
    var id = e.target.id, v = e.target.value;
    if (id === 'cari') { st.cari = v; var pos = e.target.selectionStart; renderHal(); var c = D.getElementById('cari'); c.focus(); try { c.setSelectionRange(pos, pos); } catch (x) {} }
    if (id === 'catItem') draft.cat = v;
    if (id === 'kartuItem') draft.kartu = v;
    if (id === 'nama' || id === 'catatan') { st[id] = v; if (id === 'nama') e.target.classList.remove('salah'); }
    if (id === 'voucher') st.voucher = v;
  }
  function onChange(e) {
    var id = e.target.id;
    if (id === 'voucher') segar();
    if (id === 'jamAmbil') { st.jam = (e.target.value || '').replace(':', '.'); segar(); }
  }
  function onKey(e) {
    if (e.key === 'Escape' && mode) { e.preventDefault(); tutup(); }
    if (e.key === 'Enter' && e.target.id === 'orangBaru') { e.preventDefault(); tambahOrang(e.target.value); segar(true); }
  }
  function onClick(e) {
    var el = e.target.closest('button, [data-tutup], a'); if (!el || el.tagName === 'A') return;
    var d = el.dataset;
    if (el.tagName === 'BUTTON') getar(6);
    if (d.tutup !== undefined) { tutup(); return; }
    if (d.kat) { st.kat = d.kat; renderHal(); return; }
    if (d.buka) { bukaItem(d.buka, null, e); return; }
    if (d.o) { var kv = d.o.split('|'); if (draft.p[kv[0]] !== kv[1]) { BARU = { k: kv[0], v: kv[1] }; draft.p[kv[0]] = kv[1]; } segar(); return; }
    if (d.t) { var i = draft.top.indexOf(d.t); if (i > -1) draft.top.splice(i, 1); else { draft.top.push(d.t); BARU = { k: 'top', v: d.t }; } segar(); return; }
    if (d.q) { draft.qty = Math.max(1, Math.min(99, draft.qty + +d.q)); segar(); return; }
    if (d.org) { st.aktif = +d.org; draft.org = st.orang[+d.org]; segar(); return; }
    if (d.orangbaru !== undefined) { var ob = D.getElementById('orangBaru'); tambahOrang(ob && ob.value); segar(true); return; }
    if (d.pasang) {
      var pm = byId(d.pasang), pr = rectGambar(el.parentNode.querySelector('img'));
      st.cart.push({ id: pm.id, p: awalPilihan(pm), top: [], qty: 1, cat: '', org: st.grup ? draft.org : undefined }); simpan();
      segar(true); terbang(pm.foto, pr); toast(NM(pm) + ' ' + t('ditambahkan')); return;
    }
    if (d.masuk !== undefined) {
      var mm = byId(draft.id), r0 = rectGambar(lapis.querySelector('.pi-f img, .pi-f .ph')), ubah = editIdx > -1;
      if (st.grup && !draft.org) draft.org = st.orang[st.aktif] || t('Saya');
      if (ubah) st.cart[editIdx] = draft; else st.cart.push(draft);
      simpan(); renderHal(); renderBar();
      if (ubah) { tutup(function () { mode = 'cart'; renderLapis(true); }); toast(t('Pesanan diubah')); }
      else { tutup(); terbang(mm.foto, r0); toast(t('Masuk keranjang')); }
      return;
    }
    if (d.paket !== undefined) {
      var pr2 = rectGambar(el.parentNode.querySelector('.pk-f img'));
      st.cart.push({ paket: true, p: {}, top: [], qty: 1, cat: '', org: st.grup ? st.orang[st.aktif] : undefined }); simpan();
      renderHal(); renderBar(); terbang(T.paket.foto[0], pr2); toast(t('Paket masuk keranjang')); return;
    }
    if (d.keranjang !== undefined) { setMode('cart', e); return; }
    if (d.ubah) { var ix = +d.ubah; mode = null; bukaItem(st.cart[ix].id, ix, e); return; }
    if (d.cq) { var p = d.cq.split('|'), b2 = st.cart[+p[0]]; b2.qty += +p[1]; if (b2.qty < 1) st.cart.splice(+p[0], 1); simpan(); segar(true); return; }
    if (d.ambil) { if (st.ambil !== d.ambil) BARU = { k: 'ambil', v: d.ambil }; st.ambil = d.ambil; segar(); return; }
    if (d.area) { st.area = +d.area; segar(); return; }
    if (d.waktu) { st.waktu = d.waktu; if (d.waktu === 'Pilih jam' && !st.jam) st.jam = '15.30'; segar(); return; }
    if (d.lagi !== undefined) { var lo = lastOrder(); if (lo) { st.cart = lo.cart.filter(adaBaris); simpan(); renderHal(); renderBar(); setMode('cart', e); } return; }
    if (d.grup !== undefined) {
      st.grup = !st.grup; if (st.grup && !st.orang.length) st.orang = [t('Saya')]; st.aktif = 0; simpan();
      toast(st.grup ? t('Pesan rame-rame aktif. Pilih nama di tiap menu.') : t('Pesan rame-rame selesai'));
      segar(true); return;
    }
    if (d.bahasa !== undefined) { BHS = BHS === 'en' ? 'id' : 'en'; ls.set('toko-bahasa', BHS); R.lang = BHS; indLama = null; render(); return; }
    if (d.gelap !== undefined) { GELAP = !GELAP; ls.set('toko-gelap', GELAP); pasangGelap(); renderHal(); return; }
    if (d.bagi !== undefined) {
      var teks = t('Cek menu') + ' ' + T.nama + ', ' + t('bisa pesan langsung lewat WhatsApp') + ': ' + linkMenu();
      window.open('https://wa.me/?text=' + encodeURIComponent(teks), '_blank'); return;
    }
    if (d.salin) { salin(d.salin); return; }
    if (d.tab) { SUKSES.tab = d.tab; segar(); return; }
    if (d.selesai !== undefined) { st.cart = []; st.catatan = ''; st.voucher = ''; simpan(); tutup(function () { SUKSES = null; renderHal(); renderBar(); }); return; }
    if (d.kirim !== undefined) {
      if (!statusToko().buka) { toast(t('Toko sedang tutup')); getar([12, 50, 12]); return; }
      if (!st.nama.trim()) {
        toast(t('Isi nama kamu dulu ya')); var n = D.getElementById('nama');
        if (n) { n.classList.add('salah'); n.focus(); if (!REDUKSI && n.animate) n.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 320 }); }
        getar([12, 50, 12]); return;
      }
      st.cart = st.cart.filter(adaBaris);
      var lama = stempel(), klaim = lama >= 9, items = jumlahItem();
      var baru = klaim ? Math.min(9, Math.max(0, items - 1)) : Math.min(9, lama + items);
      var teksWA = pesanWA(klaim), hh = hitung();
      catatPesanan(klaim);
      var w = window.open('https://wa.me/' + T.wa + '?text=' + encodeURIComponent(teksWA), '_blank');
      var ring = st.cart.map(function (b) { return namaBaris(b) + (b.qty > 1 ? ' x' + b.qty : ''); }).join(', ');
      ls.set(KEY + '-last', { cart: st.cart, ringkas: ring });
      ls.set(KEY + '-stempel', baru);
      SUKSES = { tot: hh.tot, stpLama: lama, stpBaru: baru, klaim: klaim, tab: 'qris', wa: teksWA };
      mode = 'sukses'; renderLapis(true); renderHal(); konfeti(); getar([10, 40, 20]);
      if (!w) { var u = 'https://wa.me/' + T.wa + '?text=' + encodeURIComponent(teksWA); setTimeout(function () { location.href = u; }, 900); }
      return;
    }
  }

  /* ---------- geser ke bawah untuk menutup (HP) ---------- */
  var sw = null, swBaru = 0;
  /* dimulai hanya kalau pop-up sudah di posisi paling atas; arah ditentukan setelah jari bergerak 6px */
  function swAwal(x, y, target) {
    var pop = target && target.closest && target.closest('.pop');
    if (!pop || menutup || target.closest('input, textarea, select')) return;
    sw = { x: x, y: y, pop: pop, dy: 0, aktif: false, batal: false, jejak: [[y, Date.now()]] };
  }
  function swPindah(x, y, e) {
    if (!sw || sw.batal) return;
    var dx = x - sw.x, dy = y - sw.y;
    if (!sw.aktif) {
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
      if (dy <= 0 || Math.abs(dx) > Math.abs(dy) || sw.pop.scrollTop > 0) { sw.batal = true; return; }
      sw.aktif = true; sw.y = y; dy = 0; sw.pop.style.transition = 'none'; sw.pop.classList.add('tarikan');
    }
    if (e && e.cancelable) e.preventDefault();
    sw.dy = dy; sw.jejak.push([y, Date.now()]); if (sw.jejak.length > 6) sw.jejak.shift();
    /* efek karet: makin jauh ditarik, makin berat */
    var geser = dy > 0 ? (dy <= 80 ? dy : 80 + (dy - 80) * .55) : -Math.min(14, Math.sqrt(-dy) * 2);
    sw.pop.style.transform = 'translateY(' + geser.toFixed(1) + 'px)';
    var red = lapis.querySelector('.redup'); if (red) red.style.opacity = String(Math.max(.35, 1 - Math.max(0, dy) / 360));
  }
  function swAkhir() {
    if (!sw) return; var g = sw; sw = null;
    if (!g.aktif) return;
    swBaru = Date.now();
    var j = g.jejak, a = j[0], z = j[j.length - 1], v = (z[1] - a[1]) > 0 ? (z[0] - a[0]) / (z[1] - a[1]) : 0;
    var red = lapis.querySelector('.redup'), p = g.pop; p.classList.remove('tarikan');
    if (g.dy > 80 || (v > .55 && g.dy > 24)) { getar(8); tutup(); return; }
    p.style.transition = 'transform .32s cubic-bezier(.2,.9,.3,1.25)'; p.style.transform = '';
    if (red) { red.style.transition = 'opacity .25s'; red.style.opacity = ''; }
  }
  function swMulai(e) { if (e.touches.length === 1) swAwal(e.touches[0].clientX, e.touches[0].clientY, e.target); }
  function swGerak(e) { if (e.touches.length === 1) swPindah(e.touches[0].clientX, e.touches[0].clientY, e); }
  function swSelesai() { swAkhir(); }
  /* mouse/pen ikut pakai pointer events; sentuhan memakai touch events supaya bisa menahan scroll halaman */
  function pDown(e) { if (e.pointerType === 'touch' || e.button !== 0) return; if (e.target.tagName === 'IMG') e.preventDefault(); swAwal(e.clientX, e.clientY, e.target); }
  function pMove(e) { if (e.pointerType === 'touch' || !sw) return; swPindah(e.clientX, e.clientY, e); }
  function pUp(e) { if (e.pointerType === 'touch') return; swAkhir(); }

  /* ---------- pembuka ---------- */
  function tutupSplash(mulai) {
    var s = D.getElementById('splash'); if (!s) return;
    var tunggu = Math.max(0, 850 - (Date.now() - mulai));
    try { sessionStorage.setItem('toko-splash', '1'); } catch (e) {}
    setTimeout(function () { s.classList.add('pergi'); setTimeout(function () { s.remove(); }, 380); }, tunggu);
  }
  function siapkanSplash() {
    var s = D.getElementById('splash'); if (!s) return;
    var skip = Q.get('splash') === '0' || REDUKSI; try { if (sessionStorage.getItem('toko-splash')) skip = true; } catch (e) {}
    if (skip) { s.remove(); return; }
    var l = s.querySelector('.sp-i'); if (l) l.textContent = T.inisial;
    var n = s.querySelector('.sp-n'); if (n) n.textContent = T.nama;
  }

  /* ---------- teks EN tambahan ---------- */
  var EN2 = {
    'Libur': 'Closed', 'Isi nama kamu dulu ya': 'Please fill in your name', 'Masuk keranjang': 'Added to cart', 'Pesanan diubah': 'Order updated', 'ditambahkan': 'added',
    'Paket masuk keranjang': 'Bundle added to cart', 'Nomor rekening disalin': 'Account number copied', 'Saya': 'Me', 'Pesan rame-rame aktif. Pilih nama di tiap menu.': 'Group order on. Pick a name for each item.',
    'Pesan rame-rame selesai': 'Group order off', 'Pesan online': 'Order online', 'Ini toko contoh. Lihat contoh lain:': 'This is a sample shop. See another sample:', 'Contoh web order lain': 'More order website samples', 'Sedang dibuka': 'Open now', 'Cek menu': 'Check out the menu of', 'bisa pesan langsung lewat WhatsApp': 'order straight on WhatsApp'
  };
  Object.keys(EN2).forEach(function (k) { if (!EN[k]) EN[k] = EN2[k]; });

  /* ---------- mulai ---------- */
  hal = D.getElementById('hal'); barw = D.getElementById('barw'); lapis = D.getElementById('lapis');
  pasangTema(); pasangGelap(); R.lang = BHS; D.title = T.nama + ' | ' + t('Pesan online');
  siapkanSplash();
  D.addEventListener('input', onInput); D.addEventListener('change', onChange); D.addEventListener('keydown', onKey); D.addEventListener('click', onClick);
  D.addEventListener('load', function (e) { var im = e.target; if (im.tagName === 'IMG') { im.classList.add('ok'); MUAT[im.getAttribute('src')] = 1; } }, true);
  D.addEventListener('error', function (e) { var im = e.target; if (im.tagName === 'IMG') { im.classList.add('ok', 'rusak'); } }, true);
  lapis.addEventListener('touchstart', swMulai, { passive: true }); lapis.addEventListener('touchmove', swGerak, { passive: false }); lapis.addEventListener('touchend', swSelesai); lapis.addEventListener('touchcancel', swSelesai);
  lapis.addEventListener('pointerdown', pDown); addEventListener('pointermove', pMove); addEventListener('pointerup', pUp); addEventListener('pointercancel', pUp);
  /* klik yang terjadi sesudah menarik pop-up tidak dihitung sebagai tap */
  D.addEventListener('click', function (e) { if (Date.now() - swBaru < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
  addEventListener('resize', function () { indLama = null; pasangInd(); });
  var mulai = Date.now();
  window.__toko = { st: st, render: render, bukaItem: bukaItem, pesanWA: pesanWA, setMode: function (m) { mode = m; renderLapis(true); }, draft: function () { return draft; }, T: T, byId: byId, awal: awalPilihan, statusToko: statusToko, terapkanMenu: terapkanMenu, terapkanInfo: terapkanInfo, parseCSV: parseCSV, keObjek: keObjek, fotoURL: fotoURL };
  if (C.menuCSV || C.infoCSV) muatSheets().then(function () { pasangTema(); pasangGelap(); siapkanSplash(); D.title = T.nama + ' | ' + t('Pesan online'); render(); tutupSplash(mulai); window.__toko.siap = true; });
  else { render(); tutupSplash(mulai); window.__toko.siap = true; }
})();
