# Catatan keputusan — Monthly Budgeting

Draf 11 Des 2026. Isinya dikumpulkan dari percakapan awal perencanaan proyek ini.

Cara pakai: setiap keputusan baru, terutama perubahan konsep, ditambah sebagai baris baru di bawah. **Jangan hapus baris lama.** Kalau sebuah keputusan berubah, tulis di kolom "Status" (misalnya "Diganti K12") dan catat di bagian C.

## A. Keputusan terkunci

| No  | Keputusan | Alasan | Kapan | Status |
| --- | --------- | ------ | ----- | ------ |
| K1  | Proyek: kalkulator budget bulanan untuk uang saku. Pengguna menyusun alokasi per pos, hasilnya tampil sebagai "struk belanja" yang jadi panduan membagi uang sebulan | Ide asli pemilik | 11 Des 2026 | Terkunci |
| K2  | Tujuan proyek: for fun. Melatih logika, membiasakan GitHub, isi portofolio, dan mengisi waktu luang. Bukan untuk mengejar roadmap web developer | Pernyataan pemilik; proyek jadi selingan skripsi | 11 Des 2026 | Terkunci |
| K3  | Skala: proyek kecil dulu | Selingan dari skripsi, jadi harus ringan | 11 Des 2026 | Terkunci |
| K4  | Fitur "tracking pengeluaran harian real-time" tidak dikerjakan | Dianggap terlalu jauh dari ide utama | 11 Des 2026 | Terkunci (parkir) |
| K5  | Tanpa login, backend, dan database. Pemakaian bersifat sekali kunjung, data disimpan di browser | Menjaga proyek sederhana; cocok dengan GitHub Pages | 11 Des 2026 | Terkunci |
| K6  | Hosting: GitHub Pages (situs statis) | Gratis dan cocok untuk situs tanpa backend | 11 Des 2026 | Terkunci |
| K7  | Fitur sisa uang saku, persentase tiap pos, dan peringatan kalau melebihi uang saku masuk **v2.0**, dikerjakan setelah ide utama selesai. Total sederhana tetap masuk MVP karena struk butuh total | Keputusan pemilik: fitur ini menarik tapi nanti | 11 Des 2026 | Terkunci |
| K8  | Framework: Svelte. Belajarnya bertahap | Cepat dipelajari, hasilnya langsung terasa, cocok untuk proyek kecil | 11 Des 2026 | Terkunci |
| K9  | Metodologi: Agile solo ala Kanban. Tugas kecil, satu Issue, satu cabang, papan GitHub Projects. Waterfall, CRISP-DM, dan Scrum penuh tidak dipakai | Ringan, sekaligus melatih kebiasaan GitHub | 11 Des 2026 | Terkunci |
| K10 | Rencana iterasi disetujui: Iterasi 0 (deploy kerangka), 1 (MVP), 2 (simpan data dan template bulanan), 3 (export dan tabungan), 4 (polish), lalu v2.0 | Disetujui pemilik | 11 Des 2026 | Terkunci |
| K11 | Dokumen proyek dibuat lebih dulu di folder lokal `Projects/Monthly Budgeting/docs/`: `PRD.md`, `ROADMAP.md`, `catatan_keputusan.md`. Formatnya mengikuti contoh dokumen skripsi pemilik, diperkecil. Setiap keputusan dan perubahan konsep dicatat di file ini | Permintaan pemilik | 11 Des 2026 | Terkunci |
| K12 | Claude tidak langsung mengeksekusi: jelaskan dulu, tunggu persetujuan, baru kerjakan | Permintaan pemilik | 11 Des 2026 | Terkunci |
| K13 | Struktur folder (akar = folder `Monthly Budgeting`, sekaligus akar repo): `00_Admin` (PRD, roadmap, catatan keputusan), `01_Kode` (aplikasi Svelte), `02_Desain` (sketsa struk, referensi, tangkapan layar README), `99_Arsip` (berkas tak terpakai, dipindah bukan dihapus). Folder `01_Naskah` dari contoh skripsi tidak dipakai karena tidak ada dokumentasi tertulis. Menggantikan lokasi `docs/` di K11 | Permintaan pemilik: rapi di GitHub, wajib ada admin, kode, dan arsip; sisanya menyesuaikan kebutuhan | 11 Des 2026 | Terkunci |
| K14 | Jumlah hari untuk pos "per hari" dihitung **otomatis** dari bulan dan tahun yang dipilih (Januari 31, Februari 28, kabisat 29, dan seterusnya). Karena itu ada fitur pilih bulan dan tahun di MVP (I1-07) | Usulan pemilik, lebih akurat daripada selalu 30 hari | 11 Des 2026 | Terkunci |
| K15 | Repo GitHub berstatus publik | Dibutuhkan GitHub Pages gratis; pemilik setuju | 11 Des 2026 | Diubah K17 |
| K16 | Tempat membangun: Claude Code di komputer pemilik, dengan arahan langkah demi langkah. Commit memakai akun GitHub pemilik | Commit atas nama pemilik, bisa menjalankan server lokal; pemilik meminta diarahkan | 11 Des 2026 | Terkunci |
| K17 | Repo dibuat **private** dulu, lalu diubah ke **publik** sebelum deploy ke GitHub Pages (Iterasi 0, I0-03). Menggantikan K15 yang langsung publik. Catatan: GitHub Pages pada paket gratis hanya jalan untuk repo publik, dan riwayat commit ikut terlihat setelah publik, jadi jangan pernah menaruh kunci rahasia atau data pribadi di repo | Pemilik ingin mulai private, sama seperti repo `osint-lite-pipeline` | 14 Des 2026 | Terkunci |
| K18 | Git for Windows sudah terpasang (versi 2.56.0.windows.4) dan identitas global sudah diatur: `user.name` = `withsaida`, email noreply GitHub, branch awal `main`. Login GitHub lewat browser sudah pernah dilakukan saat clone repo `osint-lite-pipeline`. Tidak perlu instal atau mengatur ulang. Commit di proyek ini memakai identitas itu, tanpa trailer Claude | Sudah dikerjakan di chat lain di project ini (15 Nov 2026), dicek ulang oleh Claude lewat pencarian percakapan | 14 Des 2026 | Terkunci |
| K19 | Folder proyek dipindah ke luar OneDrive | Mencegah masalah sinkronisasi OneDrive dengan `node_modules` dan `.git` | 14 Des 2026 | Terkunci |
| K21 | Repo GitHub dibuat kosong (tanpa README, .gitignore, license; hash SHA-1 bawaan): `withsaida/monthly-budgeting`, status Private (K17). Alamat situs nanti: `withsaida.github.io/monthly-budgeting` | Nama dari usulan Claude, disetujui pemilik | 14 Des 2026 | Terkunci |
| K20 | Lokasi folder proyek yang baru: `C:\Users\saida\projects\Monthly Budgeting` (sejajar dengan repo `osint-lite-pipeline`). Isinya sudah dicek utuh setelah dipindah. Lokasi lama di OneDrive tidak dipakai lagi | Pemindahan sesuai K19 | 14 Des 2026 | Terkunci |

## B. Perlu diputuskan atau dikonfirmasi

| No | Hal | Kenapa penting | Kapan dibahas |
| -- | --- | -------------- | ------------- |
| P11 | Instal Claude Code di komputer: belum ada catatan di project ini, akan dibahas di chat lain | Syarat K16 | Iterasi 0 |
| P5 | Kategori: tetap tiga (pokok, sampingan, tabungan) atau pemilik bisa menambah kategori sendiri | Mempengaruhi desain data | Iterasi 1 |
| P6 | Bahasa dan mata uang tampilan: Indonesia dan Rupiah | Mempengaruhi teks antarmuka dan format angka | Iterasi 1 |
| P7 | Bagian logika hitung ditulis sendiri oleh pemilik dengan Claude sebagai pendamping, atau dibuatkan Claude | Menentukan seberapa besar latihan logikanya | Iterasi 1 |
| P8 | Cadangan data: apakah perlu tombol export atau import berkas karena data di browser bisa hilang | Mengurangi risiko kehilangan data | Iterasi 2 |

## C. Riwayat perubahan

| Tanggal     | Keputusan | Berubah jadi apa | Alasan |
| ----------- | --------- | ---------------- | ------ |
| 11 Des 2026 | K1 sampai K12, P1 sampai P8 | Ditambahkan | Catatan keputusan pertama dari percakapan perencanaan |
| 11 Des 2026 | K11 | Lokasi dokumen diubah dari `docs/` ke `00_Admin/` (K13) | Struktur folder baru atas permintaan pemilik |
| 11 Des 2026 | K13, K14, K15, K16 | Ditambahkan | Struktur folder, jumlah hari otomatis, repo publik, dan Claude Code lokal diputuskan |
| 11 Des 2026 | P1, P4 | Ditutup, jadi K16 dan K14 | Keputusan pemilik |
| 11 Des 2026 | P3 | Dipersempit jadi nama repo saja | Visibilitas sudah diputuskan (K15) |
| 11 Des 2026 | P9 | Ditambahkan | Folder proyek berada di OneDrive; risiko sinkronisasi dengan `node_modules` dan `.git` |
| 14 Des 2026 | K15 | Diubah jadi K17 | Repo dibuat private dulu, publik sebelum deploy Pages |
| 14 Des 2026 | K17, K18, K19, P10, P11 | Ditambahkan | Private dulu; Git dan identitas sudah siap dari chat lain; pindah ke luar OneDrive; lokasi baru dan instal Claude Code masih terbuka |
| 14 Des 2026 | K19, K20, P10 | K20 ditambahkan, P10 ditutup | Folder sudah dipindah ke `C:\Users\saida\projects\Monthly Budgeting` dan akses Claude diberikan ulang untuk lokasi itu |
| 14 Des 2026 | K21, P3 | K21 ditambahkan, P3 ditutup | Repo `withsaida/monthly-budgeting` dibuat private dan kosong |
| 14 Des 2026 | P2, P9 | Ditutup, jadi K18 dan K19 | P2 terjawab oleh pengaturan Git yang sudah ada; P9 diputuskan pemilik (pindah), lokasi baru jadi P10 |
