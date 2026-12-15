// =====================================================================
//  ISI BAGIAN INI SETELAH KONFIRMASI DENGAN CLIENT
// =====================================================================
//
//  PARAMS = daftar parameter pengecekan (baris di tabel & item di sisi OB).
//  Jumlah item boleh diubah, tapi lihat catatan di README.txt kalau
//  database-nya masih dipakai bersama website checklist toilet.
//
export const PARAMS = [
  'Menyapu Lantai',
  'Mengepel Lantai',
  'Membuang Sampah',
  'Membersihkan Debu',
  'Membersihkan Peralatan Makan Dan Minum',
];

export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April',
  'Mei', 'Juni', 'Juli', 'Agustus',
  'September', 'Oktober', 'November', 'Desember'
];

//  NAMA_RUANGAN = daftar ruangan di dropdown. CUKUP ISI NAMANYA SAJA.
//  Satu nama per baris, diapit tanda kutip dan diakhiri koma.
//  Kode ruangan untuk database dibuat otomatis dari nama
//  (mis. "Ruang Rapat Utama" -> "ruang-rapat-utama").
//
//  PENTING: kalau nama ruangan diganti SETELAH ada data tersimpan, data lama
//  tidak akan muncul di nama baru. Ganti nama hanya sebelum dipakai.
export const NAMA_RUANGAN = [
  'R. Kapoksi P.E',
  'R. Program',
  'R. Kapoksi KSPH',
  'R. Staf KSPH',
  'R. Katimker LPK',
  'R. Kepala Pusat',
  'R. Katimker Evaluasi',
  'R. Kabag Tata Usaha',
  'R. SDM dan Rumah Tangga',
  'R. Keuangan',
  'R. Perpustakaan',
  'R. Katimker PH',
  'R. Staf IT'
];

function buatKode(nama) {
  return nama
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'ruangan';
}

const kodeTerpakai = {};

// Bentuk lengkap yang dipakai bagian lain aplikasi: v = kode, t = nama.
// g (gedung/kelompok) dan p (pemegang) dikosongkan: semua petugas bisa mengisi semua ruangan.
export const LOKASI = NAMA_RUANGAN.map(function (nama) {
  let kode = buatKode(nama);
  let n = 1;

  while (kodeTerpakai[kode]) {
    n++;
    kode = buatKode(nama) + '-' + n;
  }

  kodeTerpakai[kode] = true;

  return { v: kode, t: nama, g: '', p: '' };
});

export const LOK = {};

LOKASI.forEach(function(l){
  LOK[l.v]=l.t;
});

export const PEMEGANG = {};

LOKASI.forEach(function(l){
  PEMEGANG [l.v] = l.p;
});
