CHECKLIST KEBERSIHAN RUANGAN
============================

Dibuat dari struktur website checklist toilet (FM/TU-05).
Beda utamanya: istilah "ruangan", dan efek hover modern (css/effects.css).

BAGIAN YANG HARUS DIISI (setelah konfirmasi client)
---------------------------------------------------
1. js/constants.js  -> PARAMS  : daftar parameter pengecekan
2. js/constants.js  -> LOKASI  : daftar ruangan (kode v, nama t, gedung g, pemegang p)
3. Isi "No Formulir" lewat login Supervisor (kolom No Formulir) - tidak perlu ubah kode.
4. logo.png : ganti kalau logonya beda.

CATATAN DATABASE (Supabase)
---------------------------
js/config.js masih memakai project Supabase yang SAMA dengan website toilet.
- Kode ruangan memakai awalan "ruang-" sehingga data tidak bertabrakan dengan toilet.
- Daftar petugas & PIN (tabel petugas) jadi satu dengan website toilet.
- Fungsi database simpan_checklist (RPC) mungkin membatasi jumlah item (8) atau
  daftar lokasi. Karena itu PARAMS sementara dibuat 8 item. Kalau jumlah
  parameter dari client beda, cek fungsi simpan_checklist di Supabase.
- Kalau mau terpisah total: buat project Supabase baru, jalankan struktur tabel
  yang sama, lalu ganti SUPABASE_URL dan SUPABASE_KEY di js/config.js.

MENJALANKAN
-----------
Buka lewat server (bukan klik dua kali file), mis:  npx serve .
atau upload folder ini ke Netlify.
