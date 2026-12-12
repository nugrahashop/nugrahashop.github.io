/*
  PENGATURAN TOKO
  Ini satu-satunya file yang diubah untuk tiap klien (tiap klien punya salinan web dan domainnya sendiri).
  Semua boleh dikosongkan. Kalau kosong, web memakai data contoh di data.js.
  Cara mengisinya ada di PANDUAN_SHEETS.md
*/
var CONFIG = {
  // Data contoh yang dipakai kalau link Sheets kosong: 'kopi' atau 'kue'
  toko: 'kopi',

  // Link CSV tab "Menu" dari Google Sheets
  // (File > Bagikan > Publikasikan ke web > pilih tab Menu > Nilai yang dipisahkan koma (.csv))
  menuCSV: '',

  // Link CSV tab "Info" (nama toko, nomor WA, jam buka per hari, tutup sementara, banner, ongkir)
  infoCSV: '',

  // Link Web App Apps Script untuk mencatat pesanan ke tab "Pesanan" (opsional, boleh kosong)
  catatPesananURL: '',

  // Tulisan kecil di paling bawah. Kosongkan ('') kalau tidak mau ditampilkan.
  kreditFooter: 'Website oleh Nugraha Shop'
};
