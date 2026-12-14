
// =====================================================================
//  ISI BAGIAN INI SETELAH KONFIRMASI DENGAN CLIENT
// =====================================================================
//
//  PARAMS = daftar parameter pengecekan (baris di tabel & item di sisi OB).
//  Jumlah item boleh diubah, tapi lihat catatan di README.txt kalau
//  database-nya masih dipakai bersama website checklist toilet.
//
export const PARAMS = [
  'Parameter 1 (isi di js/constants.js)',
  'Parameter 2 (isi di js/constants.js)',
  'Parameter 3 (isi di js/constants.js)',
  'Parameter 4 (isi di js/constants.js)',
  'Parameter 5 (isi di js/constants.js)',
  'Parameter 6 (isi di js/constants.js)',
  'Parameter 7 (isi di js/constants.js)',
  'Parameter 8 (isi di js/constants.js)'
];

export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April',
  'Mei', 'Juni', 'Juli', 'Agustus',
  'September', 'Oktober', 'November', 'Desember'
];

//  LOKASI = daftar ruangan di dropdown.
//    v = kode unik (huruf kecil, tanpa spasi). Jangan diubah setelah ada data,
//        karena dipakai sebagai kunci di database.
//    t = nama ruangan yang tampil di dropdown dan di lembar formulir
//    g = nama kelompok/gedung (judul grup di dropdown)
//    p = pemegang/penanggung jawab ruangan (boleh dikosongkan)
export const LOKASI = [
  { v: 'ruang-01', t: 'Ruangan 1 (ganti nama)', g: 'Gedung A (ganti nama)', p: '' },
  { v: 'ruang-02', t: 'Ruangan 2 (ganti nama)', g: 'Gedung A (ganti nama)', p: '' },
  { v: 'ruang-03', t: 'Ruangan 3 (ganti nama)', g: 'Gedung B (ganti nama)', p: '' }
];

export const LOK = {};

LOKASI.forEach(function(l){
  LOK[l.v]=l.t;
});

export const PEMEGANG = {};

LOKASI.forEach(function(l){
  PEMEGANG [l.v] = l.p;
});
