# PRD — Monthly Budgeting (Kalkulator Budget Bulanan)

11 Des 2026 · Versi 0.1 (draf awal, belum dikunci)

## Ringkasan dan tujuan

Monthly Budgeting adalah web kecil untuk menyusun alokasi uang saku bulanan. Pengguna memasukkan pos-pos pengeluaran (pokok, sampingan, tabungan) beserta nominalnya, lalu hasilnya tampil sebagai "struk belanja" yang bisa dipakai sebagai panduan membagi uang selama satu bulan. Web ini ditayangkan lewat GitHub Pages.

Ini proyek **for fun**, bukan proyek yang harus selesai cepat. Tujuannya:

- Melatih logika pemrograman.
- Membiasakan alur kerja GitHub (repo, branch, commit, issue, deploy).
- Menambah isi portofolio.
- Mengisi waktu luang, sebagai selingan dari skripsi.

Bukan tujuan: membangun karier atau roadmap web developer.

- **Nama kerja:** Monthly Budgeting.
- **Pengguna:** pemilik proyek sendiri (mahasiswa dengan uang saku bulanan).
- **Hasil akhir:** situs yang tayang di GitHub Pages, repo GitHub yang rapi, dan README yang layak untuk portofolio.

## Contoh gambaran struk

```
================================
      RENCANA BULAN INI
      Desember 2026
================================
POKOK
  Kos                 Rp 900.000
  Makan (31 x 20.000) Rp 620.000
SAMPINGAN
  Entertainment       Rp 200.000
TABUNGAN
  Tabungan            Rp 300.000
--------------------------------
TOTAL ALOKASI       Rp 2.020.000
================================
```

Contoh di atas hanya gambaran bentuk. Angka dan tampilan akhir diputuskan saat Iterasi 1.

## Cara kerja proyek

Metodologi: **Agile solo ala Kanban**, versi ringan.

- Pekerjaan dipecah jadi iterasi kecil (Iterasi 0 sampai 4, lalu v2.0).
- Satu tugas = satu GitHub Issue = satu cabang (branch), cukup kecil untuk selesai dalam 1 sampai 2 jam.
- Papan GitHub Projects: Todo, In Progress, Done (K32).
- Commit tiap satu butir roadmap selesai; push tiap iterasi selesai (dan di akhir sesi kalau berhenti di tengah iterasi), lihat K31.
- Tiap iterasi punya kriteria "selesai kalau" yang ditulis **sebelum** mulai.
- Tidak ada tenggat keras. Boleh libur kalau skripsi sedang padat.

Tidak dipakai: Waterfall (terlalu kaku), CRISP-DM (untuk proyek data mining), Scrum penuh (terlalu banyak ritual untuk satu orang).

## Struktur folder

Folder proyek ini sekaligus akar repo GitHub. Penomorannya mengikuti kebiasaan pada proyek skripsi pemilik, disesuaikan dengan kebutuhan proyek ini.

```
Monthly Budgeting/
├── README.md          (dibuat di Iterasi 0)
├── .github/workflows/ (otomatisasi deploy; harus di akar repo, dibuat di Iterasi 0)
├── 00_Admin/          PRD, roadmap, catatan keputusan
├── 01_Kode/           aplikasi Svelte
├── 02_Desain/         sketsa tampilan struk, referensi, tangkapan layar untuk README
└── 99_Arsip/          berkas yang tidak terpakai lagi
```

Aturan: berkas yang sudah tidak dipakai tidak dihapus, tapi dipindah ke `99_Arsip`. Folder tidak ditambah kecuali ada kebutuhan nyata, dan penambahannya dicatat di catatan keputusan.

## Ruang lingkup

**Masuk (v1):**

- Input pos pengeluaran: nama, nominal, kategori (tiga saja untuk MVP: pokok, sampingan, tabungan; penambahan dibahas setelah MVP selesai).
- Total per kategori dan total keseluruhan.
- Output bergaya struk belanja.
- Data tersimpan di browser.
- Riwayat hitungan (banyak hitungan tersimpan, dibuat baru atau digandakan).
- Export struk jadi gambar atau PDF.
- Persentase tiap kategori terhadap total alokasi.
- Antarmuka berbahasa Indonesia dengan mata uang Rupiah.
- Deploy ke GitHub Pages.

**Rencana v2.0 (dikerjakan setelah ide utama selesai):**

- Sisa uang saku.
- Persentase tiap pos (persentase tiap kategori sudah masuk v1, K52).
- Peringatan kalau alokasi melebihi uang saku.

**Tidak masuk:**

- Login, akun, backend, dan database.
- Tracking pengeluaran harian secara real-time (di-skip, dianggap terlalu jauh).
- Sinkronisasi data antar perangkat.
- Aplikasi mobile.
- Kategori tambahan di luar tiga kategori MVP (dibahas setelah MVP selesai).

## Kebutuhan

Setiap kebutuhan punya bukti selesai yang bisa dicek.

### Iterasi 0: Kerangka dan deploy

| ID    | Yang harus bisa                                   | Bukti selesai                              |
| ----- | ------------------------------------------------- | ------------------------------------------ |
| I0-01 | Repo GitHub dibuat dan terhubung dengan folder lokal | Repo ada, commit pertama masuk             |
| I0-02 | Proyek Svelte (dengan Vite, JavaScript biasa) berjalan di komputer sendiri | Halaman "Hello" tampil di localhost       |
| I0-03 | Papan GitHub Projects dan Issue Iterasi 1 dibuat  | Papan dan daftar issue ada                 |

### Iterasi 1: MVP

| ID    | Yang harus bisa                                                         | Bukti selesai                                    |
| ----- | ----------------------------------------------------------------------- | ------------------------------------------------ |
| I1-01 | Menambah pos: nama, nominal (Rp), kategori (pokok / sampingan / tabungan) | Pos baru muncul di daftar                        |
| I1-02 | Mengubah dan menghapus pos                                              | Perubahan langsung terlihat                      |
| I1-03 | Menolak pos dengan nama yang sama; "Makan" dan "makan" dianggap sama. Saat Ubah, pos tidak dibandingkan dengan dirinya sendiri | Menambah "makan" setelah "Makan" ditolak dengan pesan "Nama pos sudah ada"; mengubah pos tanpa mengganti nama tetap bisa disimpan |
| I1-04 | Memilih bulan dan tahun rencana; jumlah harinya mengikuti kalender | Ganti bulan atau tahun, jumlah hari yang tampil ikut berubah; pengaruhnya ke total diuji di I1-05 dan I1-06 |
| I1-05 | Tiap pos punya satuan: tiap hari atau per kali. Tiap hari: nominal dikali jumlah hari bulan yang dipilih (otomatis; Februari 28, tahun kabisat 29). Per kali: nominal dikali Jumlah kali yang diketik pengguna (nilai awal 1; pos bernilai tetap sebulan seperti kos memakai per kali x 1) | Makan Rp 20.000 tiap hari: Januari 620.000, Februari 2027 560.000; gym Rp 50.000 per kali x 4 = 200.000; kos Rp 900.000 per kali x 1 = 900.000 |
| I1-06 | Total per kategori dan total keseluruhan dihitung otomatis              | Angka cocok dengan hitungan manual               |
| I1-07 | Angka uang di daftar dan ringkasan tampil dalam format Rupiah; fungsi `formatRupiah` disimpan di `src/lib/format.js`. Hanya tampilan: data tetap angka | Contoh: 1250000 tampil Rp 1.250.000; total tetap benar |
| I1-08 | Kolom Nominal memunculkan titik pemisah ribuan langsung saat diketik; data yang disimpan tetap angka (K41). Nominal harus bilangan bulat; ketikan titik atau koma ditolak dengan peringatan (K42). Maksimal 12 digit (K43). Teks tempel hanya dibersihkan dari tanda selain digit, tanpa peringatan (K44) | Ketik 1250000, kolom menampilkan 1.250.000, subtotal tetap benar; kolom kosong dan hapus digit di tengah angka tidak merusak isian; mengetik titik atau koma memunculkan peringatan; digit ke-13 ditolak |
| I1-09 | Halaman struk: tombol Cetak struk di halaman input membuka halaman struk (pindah halaman memakai variabel `halaman`, K46). Struk bergaya kertas kasir: font monospace, garis, rincian tiap pos, subtotal kategori, total, bulan. Ada tombol Kembali; tombol Unduh PNG dan PDF tampil tapi nonaktif (K45). Kategori kosong dan daftar kosong tidak menghasilkan output (K40) | Klik Cetak struk, struk muncul dengan total yang benar; Kembali membawa ke halaman input dengan data utuh |
| I1-10 | Percantik halaman input: warna, huruf, kartu, jarak (margin dan padding) dari satu skala tetap, responsif untuk laptop dan HP (K45). Acuan: mockup "Mockup Monthly Budgeting" di claude.ai | Tangkapan layar di laptop dan lebar HP 390 px tampil rapi, tanpa elemen terpotong |
| I1-11 | Animasi mencetak struk (kertas keluar dari printer, sekitar 3 detik) sebelum pindah ke halaman struk; dilewati kalau perangkat mematikan animasi (K45) | Klik Cetak struk, animasi tampil, lalu halaman struk terbuka |

### Iterasi 2: Simpan data

| ID    | Yang harus bisa                                   | Bukti selesai                        |
| ----- | ------------------------------------------------- | ------------------------------------ |
| I2-01 | Data tersimpan di localStorage (satu key `monthly-budgeting-v1`, tanpa backend); data kosong, rusak, atau berversi tak dikenal tidak membuat aplikasi error, dan penyimpanan yang tidak tersedia diberi catatan | Muat ulang, data tetap ada; isi localStorage dirusak, layar tetap tampil |
| I2-02 | Satu "hitungan" = judul, bulan, tahun, dan daftar pos. Pengguna boleh punya banyak hitungan, termasuk beberapa di bulan yang sama; tersimpan otomatis per id. Riwayat (buka-tutup) menampilkan semua hitungan terbaru dulu dengan aksi Buka dan Hapus (konfirmasi dua langkah) | Dua hitungan di bulan yang sama tidak saling menimpa; menghapus hitungan aktif membuka yang terbaru lainnya |
| I2-03 | Tombol Hitungan baru (kosong) dan Gandakan (salinan hitungan aktif, judul + " (salinan)", pos beride baru) | Salinan langsung aktif dan mengubahnya tidak mengubah aslinya |
| I2-04 | Kolom Judul struk (maks 30 karakter, bawaan "Rencana Bulan Ini") tampil di struk menggantikan teks tetap | Judul panjang patah baris, lebar kertas tetap |

### Iterasi 3: Export dan persentase

| ID    | Yang harus bisa                                    | Bukti selesai                         |
| ----- | -------------------------------------------------- | ------------------------------------- |
| I3-01 | Mengunduh struk sebagai PNG (library `html-to-image`) dan PDF (gambar struk dibungkus `jsPDF`, dimuat hanya saat tombol PDF diklik); hanya kertas yang difoto; nama berkas dari judul dan bulan (K51) | Berkas PNG dan PDF bisa dibuka, tajam, font struk benar |
| I3-02 | Persentase tiap kategori terhadap total alokasi, dibulatkan bulat dengan jumlah tepat 100% (K52); tampil di panel ringkasan dan di struk, di bawah garis putus-putus dan di atas TOTAL ALOKASI | Contoh Rp 1.550.000 / 510.000 / 500.000 menjadi 61% / 20% / 19%; ikut terunduh di PNG dan PDF |

### Iterasi 4: Polish

| ID    | Yang harus bisa                                    | Bukti selesai                          |
| ----- | -------------------------------------------------- | -------------------------------------- |
| I4-01 | Tampilan nyaman di HP dan laptop; kolom isian berukuran huruf 16px supaya iOS tidak memperbesar layar saat difokuskan (K56) | Dicek di mode perangkat browser (lebar HP dan laptop) dan lewat `npm run preview` |
| I4-02 | README di akar repo (K54) lengkap dengan tangkapan layar (`02_Desain/tangkapan/input-desktop.png`, `input-hp.png`, `cetak-struk.png`) dan link demo | README terisi, gambar tampil, link demo bisa dibuka |
| I4-03 | `npm run build` berhasil di komputer sendiri; `base` `/monthly-budgeting/` aktif hanya saat build dan preview (K55) | Folder `dist` terbentuk tanpa error; `npm run preview` terbuka di `/monthly-budgeting/` |
| I4-04 | Repo diubah ke publik, Pages diatur ke sumber GitHub Actions, lalu push ke `main` menjalankan `.github/workflows/deploy.yml` (K55) dan situs tayang (garis finis) | Link publik bisa dibuka |

### v2.0

| ID    | Yang harus bisa                                    | Bukti selesai                          |
| ----- | -------------------------------------------------- | -------------------------------------- |
| V2-01 | Memasukkan uang saku dan menghitung sisanya        | Sisa tampil di struk                   |
| V2-02 | Persentase tiap pos terhadap uang saku             | Persentase tampil dan jumlahnya masuk akal |
| V2-03 | Peringatan kalau total alokasi melebihi uang saku  | Peringatan muncul saat melebihi        |

## Alat dan teknologi

| Lapisan   | Pilihan                     | Alasan                                          |
| --------- | --------------------------- | ----------------------------------------------- |
| Framework | Svelte + Vite, JavaScript biasa | Sedikit kode, mudah dibaca, cepat dipelajari |
| Hosting   | GitHub Pages                | Gratis, statis, cocok tanpa backend             |
| Penyimpanan data | Browser (localStorage) | Tanpa backend dan database                      |
| Kerja     | GitHub Issues dan Projects  | Sekaligus latihan kebiasaan GitHub              |

Detail teknis (misalnya alat build dan cara deploy) diputuskan di Iterasi 0 dan dicatat di catatan keputusan.

## Risiko

| Risiko                                             | Dampak                         | Penanganan                                           |
| -------------------------------------------------- | ------------------------------ | ---------------------------------------------------- |
| Waktu bentrok dengan skripsi                       | Proyek mandek                  | Tugas kecil, tanpa tenggat keras, boleh libur        |
| Fitur terus bertambah (scope creep)                | Tidak ada yang selesai         | Ide baru masuk catatan keputusan, dikerjakan setelah iterasi berjalan |
| Pengaturan deploy ke GitHub Pages membingungkan    | Masalah baru ketahuan di akhir | `npm run build` dicek di laptop sebelum deploy (I4-03); deploy sebagai butir terakhir (K24) |
| Data di browser hilang kalau cache dihapus         | Rencana bulanan hilang         | Dicatat sebagai batasan; cadangan data tidak dibuat, diterima sebagai batasan (K30, K53) |

## Kriteria selesai

Sebuah iterasi dianggap selesai kalau semua butirnya tercentang di roadmap, bukti selesainya ada, dan perubahan konsep sudah dicatat di `catatan_keputusan.md`.

Proyek v1 dianggap selesai kalau pemilik bisa menyusun alokasi satu bulan penuh dan memakai struknya sebagai panduan.

## Catatan untuk Claude yang mengerjakan proyek ini

Tujuan proyek adalah **belajar dan bersenang-senang**, jadi pemilik harus paham apa yang dikerjakan.

**Peran Claude:** pendamping, bertindak sebagai mentor dan tools. Pemilik adalah murid yang sedang belajar. Claude boleh memberi arahan, tantangan, dan penjelasan terhadap hal yang ditanyakan pemilik (K29).

1. Baca `PRD.md`, `ROADMAP.md`, dan `catatan_keputusan.md` di folder `00_Admin`. Tanyakan posisi terakhir: iterasi mana dan butir mana. Kode aplikasi ada di `01_Kode`.
2. **Jangan langsung eksekusi.** Jelaskan dulu apa yang akan dibuat dan kenapa, tunggu persetujuan, baru kerjakan.
3. Kerjakan satu iterasi sekali, urut dari Iterasi 0. Jangan melompat tanpa mengingatkan dampaknya.
4. Belajar bertahap: jelaskan dengan bahasa sederhana, langkah kecil, dan beri ruang agar pemilik mencoba sendiri bagian logikanya.
5. Jangan menambah pekerjaan di luar PRD tanpa bertanya.
6. **Setiap keputusan, terutama perubahan konsep, dicatat di `catatan_keputusan.md`.** Baris yang sudah tidak berlaku boleh diganti atau dihapus, asal perubahannya tercatat di bagian Riwayat perubahan (K26).
7. Commit ke GitHub memakai identitas git pemilik, tanpa trailer `Co-Authored-By` Claude, kecuali pemilik meminta sebaliknya.
8. Jangan bilang sesuatu berhasil sebelum dijalankan dan dicek.
