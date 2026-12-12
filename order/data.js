/* Data demo. Nanti bisa dibaca dari Google Sheets milik pemilik toko. */
var TOKO = {
  kopi: {
    nama: 'Kedai Teduh', inisial: 'KT', aksen: '#8B5A34', aksenMuda: '#F4EBE1', latar: '#FBF8F4',
    slogan: 'Kopi susu gula aren dan camilan hangat, siap diambil atau diantar.',
    judul: 'Ngopi santai, pesan tinggal ketuk.',
    hero: 'img/kopi-hero.jpg', buka: 8, tutup: 22, wa: '6281200000000',
    alamat: 'Jl. Melati No. 12, Sleman', estimasi: '±10 menit', contohCari: 'aren', langkah1: 'Atur gula, es, atau level pedas tinggal ketuk.',
    kategori: ['Semua', 'Kopi', 'Non kopi', 'Makanan', 'Camilan'],
    menu: [
      { id: 'aren', nama: 'Es Kopi Susu Aren', kat: 'Kopi', harga: 22000, foto: 'img/kopi-aren.jpg', tipe: 'minum', fav: true, ket: 'Espresso, susu segar, gula aren asli.' },
      { id: 'americano', nama: 'Americano', kat: 'Kopi', harga: 18000, foto: 'img/kopi-americano.jpg', tipe: 'minum', ket: 'Hitam, ringan, segar.' },
      { id: 'matcha', nama: 'Matcha Latte', kat: 'Non kopi', harga: 25000, foto: 'img/kopi-matcha.jpg', tipe: 'minum', fav: true, ket: 'Matcha Jepang dan susu.' },
      { id: 'cokelat', nama: 'Cokelat Dingin', kat: 'Non kopi', harga: 22000, foto: 'img/kopi-cokelat.jpg', tipe: 'minum', ket: 'Cokelat pekat, tidak terlalu manis.' },
      { id: 'tubruk', nama: 'Kopi Tubruk', kat: 'Kopi', harga: 12000, foto: 'img/kopi-tubruk.jpg', tipe: 'minum', panasSaja: true, ket: 'Robusta lokal, diseduh panas.' },
      { id: 'thaitea', nama: 'Thai Tea', kat: 'Non kopi', harga: 20000, foto: 'img/kopi-thaitea.jpg', tipe: 'minum', habis: true, ket: 'Teh Thailand dan susu.' },
      { id: 'mie', nama: 'Mie Goreng Telur', kat: 'Makanan', harga: 20000, foto: 'img/kopi-mie.jpg', tipe: 'makan', fav: true, ket: 'Mie goreng sayur, telur ceplok.' },
      { id: 'nasgor', nama: 'Nasi Goreng Teduh', kat: 'Makanan', harga: 24000, foto: 'img/kopi-nasgor.jpg', tipe: 'makan', ket: 'Nasi goreng ayam, acar timun.' },
      { id: 'roti', nama: 'Roti Bakar Cokju', kat: 'Camilan', harga: 16000, foto: 'img/kopi-roti.jpg', tipe: 'camilan', ket: 'Cokelat dan keju leleh.' },
      { id: 'tahu', nama: 'Tahu Cabai Garam', kat: 'Camilan', harga: 15000, foto: 'img/kopi-tahu.jpg', tipe: 'makan', ket: 'Tahu krispi, cabai, bawang.' },
      { id: 'pisang', nama: 'Pisang Goreng', kat: 'Camilan', harga: 14000, foto: 'img/kopi-pisang.jpg', tipe: 'camilan', ket: 'Pisang kepok, tepung renyah.' },
      { id: 'kentang', nama: 'Kentang Goreng', kat: 'Camilan', harga: 15000, foto: 'img/kopi-kentang.jpg', tipe: 'camilan', ket: 'Gurih, garam laut.' }
    ],
    paket: { judul: 'Paket Teduh Pagi', isi: 'Es Kopi Susu Aren + Roti Bakar Cokju', harga: 32000, normal: 38000, foto: ['img/kopi-aren.jpg', 'img/kopi-roti.jpg'] },
    pasangan: { aren: 'roti', matcha: 'pisang', americano: 'roti', mie: 'aren' },
    area: [{ n: 'Sleman', o: 5000, e: '20 menit' }, { n: 'Depok', o: 8000, e: '30 menit' }, { n: 'Kota Yogya', o: 12000, e: '40 menit' }]
  },
  kue: {
    nama: 'Dapur Manis Rara', inisial: 'DR', aksen: '#B8566A', aksenMuda: '#F8E9EC', latar: '#FDF9F8',
    slogan: 'Kue rumahan dipanggang tiap pagi. Bisa untuk hadiah, lengkap dengan kartu ucapan.',
    judul: 'Kue rumahan, manisnya pas.',
    hero: 'img/kue-hero.jpg', buka: 9, tutup: 20, wa: '6281200000001',
    alamat: 'Jl. Kenanga No. 5, Bandung', estimasi: 'besok pagi', contohCari: 'brownies', langkah1: 'Pilih kemasan hadiah, lilin, atau kartu ucapan.',
    kategori: ['Semua', 'Bolu', 'Kue potong', 'Roti', 'Kering'],
    menu: [
      { id: 'tart', nama: 'Tart Stroberi', kat: 'Kue potong', harga: 28000, foto: 'img/kue-tart.jpg', tipe: 'kue', fav: true, ket: 'Vla vanila, stroberi segar.' },
      { id: 'brownies', nama: 'Brownies Fudgy', kat: 'Kue potong', harga: 45000, foto: 'img/kue-brownies.jpg', tipe: 'kue', fav: true, ket: 'Isi 4 potong, cokelat pekat.' },
      { id: 'pandan', nama: 'Bolu Pandan', kat: 'Bolu', harga: 55000, foto: 'img/kue-pandan.jpg', tipe: 'kue', ket: 'Lembut, wangi pandan asli.' },
      { id: 'lapis', nama: 'Lapis Legit', kat: 'Kue potong', harga: 85000, foto: 'img/kue-lapis.jpg', tipe: 'kue', ket: 'Rempah, mentega wisman.' },
      { id: 'croissant', nama: 'Croissant Mentega', kat: 'Roti', harga: 18000, foto: 'img/kue-croissant.jpg', tipe: 'kue', habis: true, ket: 'Renyah berlapis.' },
      { id: 'nastar', nama: 'Nastar Toples', kat: 'Kering', harga: 75000, foto: 'img/kue-nastar.jpg', tipe: 'kue', ket: 'Selai nanas buatan sendiri.' }
    ],
    paket: { judul: 'Paket Hampers Manis', isi: 'Brownies + Nastar + kartu ucapan', harga: 110000, normal: 120000, foto: ['img/kue-brownies.jpg', 'img/kue-nastar.jpg'] },
    pasangan: { tart: 'croissant', brownies: 'nastar' },
    area: [{ n: 'Coblong', o: 8000, e: '30 menit' }, { n: 'Sukajadi', o: 10000, e: '40 menit' }, { n: 'Cimahi', o: 18000, e: '60 menit' }]
  }
};

/* Tambahan data contoh (banner, promo, ulasan, pembayaran). Semua nama dan nomor di sini contoh. */
(function () {
  var k = TOKO.kopi, c = TOKO.kue;
  k.banner = 'Pakai kode TEDUH10, hemat 10% hari ini'; k.promo = { kode: 'TEDUH10', persen: 10 };
  c.banner = 'Pesan hampers H-1, pakai kode MANIS10 hemat 10%'; c.promo = { kode: 'MANIS10', persen: 10 };
  k.uap = true; k.jamRame = [7, 12, 13, 17, 18, 19]; c.jamRame = [10, 11, 16, 17];
  k.estimasiRame = '±20 menit'; c.estimasiRame = 'besok pagi';
  k.telepon = '6281200000000'; c.telepon = '6281200000001';
  k.bank = { nama: 'Bank Contoh', norek: '1234 5678 90', an: 'Kedai Teduh' };
  c.bank = { nama: 'Bank Contoh', norek: '9876 5432 10', an: 'Dapur Manis Rara' };
  k.libur = ''; c.libur = '';
  k.ulasan = [
    { n: 'Dimas', b: 5, t: 'Es kopi arennya pas, nggak kemanisan. Pesan lewat web cepat banget.' },
    { n: 'Sari', b: 5, t: 'Bisa pilih less sugar sama es sedikit, jadi nggak perlu ngetik panjang.' },
    { n: 'Bayu', b: 4, t: 'Mie gorengnya enak, diantar masih hangat.' }
  ];
  c.ulasan = [
    { n: 'Nadia', b: 5, t: 'Tart buat ulang tahun ibu, kartu ucapannya ditulis rapi.' },
    { n: 'Rizky', b: 5, t: 'Brownies fudgy beneran, pesan H-1 aman.' },
    { n: 'Wulan', b: 4, t: 'Kemasan hadiahnya cantik, cocok buat kado.' }
  ];
})();
/* jadwal per hari contoh (menit sejak 00.00); di Google Sheets cukup tulis "08.00-22.00" atau "Libur" */
TOKO.kopi.jadwal = { sabtu: [480, 1380], minggu: [480, 1380] };
TOKO.kue.jadwal = { minggu: [600, 1080] };

/* Versi bahasa Inggris (tombol ID/EN). Kalau kosong, otomatis pakai bahasa Indonesia. Di Google Sheets: kolom nama_en, keterangan_en, kategori_en. */
(function () {
  var E = {
    aren: ['Iced Palm Sugar Milk Coffee', 'Espresso, fresh milk, real palm sugar.'],
    americano: ['Americano', 'Black, light, refreshing.'],
    matcha: ['Matcha Latte', 'Japanese matcha with milk.'],
    cokelat: ['Iced Chocolate', 'Rich chocolate, not too sweet.'],
    tubruk: ['Tubruk Coffee', 'Local robusta, brewed hot.'],
    thaitea: ['Thai Tea', 'Thai tea with milk.'],
    mie: ['Fried Noodles with Egg', 'Stir-fried noodles, vegetables, sunny-side egg.'],
    nasgor: ['Teduh Fried Rice', 'Chicken fried rice with cucumber pickles.'],
    roti: ['Choco Cheese Toast', 'Melted chocolate and cheese.'],
    tahu: ['Salt and Chili Tofu', 'Crispy tofu, chili, garlic.'],
    pisang: ['Fried Banana', 'Kepok banana, crispy batter.'],
    kentang: ['French Fries', 'Savory, sea salt.'],
    tart: ['Strawberry Tart', 'Vanilla custard, fresh strawberries.'],
    brownies: ['Fudgy Brownies', '4 pieces, rich chocolate.'],
    pandan: ['Pandan Chiffon Cake', 'Soft, real pandan aroma.'],
    lapis: ['Lapis Legit Layer Cake', 'Spiced, rich butter.'],
    croissant: ['Butter Croissant', 'Crispy and flaky.'],
    nastar: ['Pineapple Tarts (jar)', 'Homemade pineapple jam.']
  };
  ['kopi', 'kue'].forEach(function (k) { TOKO[k].menu.forEach(function (m) { if (E[m.id]) { m.nama_en = E[m.id][0]; m.ket_en = E[m.id][1]; } }); });
  var k = TOKO.kopi, c = TOKO.kue;
  k.judul_en = 'Relax with coffee, order with a tap.'; k.slogan_en = 'Palm sugar milk coffee and warm snacks, ready for pickup or delivery.';
  c.judul_en = 'Homemade cakes, just sweet enough.'; c.slogan_en = 'Homemade cakes baked every morning. Great as gifts, with a greeting card.';
  k.kategoriEn = { 'Kopi': 'Coffee', 'Non kopi': 'Non-coffee', 'Makanan': 'Food', 'Camilan': 'Snacks' };
  c.kategoriEn = { 'Bolu': 'Sponge cake', 'Kue potong': 'Cake slices', 'Roti': 'Bread', 'Kering': 'Cookies' };
  k.paket.judul_en = 'Teduh Morning Bundle'; k.paket.isi_en = 'Iced Palm Sugar Milk Coffee + Choco Cheese Toast';
  c.paket.judul_en = 'Sweet Hampers Bundle'; c.paket.isi_en = 'Brownies + Pineapple Tarts + greeting card';
  k.banner_en = 'Use code TEDUH10 to save 10% today'; c.banner_en = 'Order hampers a day ahead, use code MANIS10 to save 10%';
  var U = { Dimas: 'The palm sugar iced coffee is just right, not too sweet. Ordering on the site is really fast.', Sari: 'I can pick less sugar and less ice, no long typing.', Bayu: 'The fried noodles are tasty and arrived still warm.', Nadia: 'Tart for my mom\u2019s birthday, the card was written neatly.', Rizky: 'Truly fudgy brownies, ordering a day ahead was fine.', Wulan: 'The gift box is pretty, perfect as a present.' };
  [k, c].forEach(function (s) { (s.ulasan || []).forEach(function (u) { if (U[u.n]) u.t_en = U[u.n]; }); });
})();
