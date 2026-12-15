# Catatan keputusan — Monthly Budgeting

Draf 11 Des 2026. Isinya dikumpulkan dari percakapan awal perencanaan proyek ini.

Cara pakai: setiap keputusan baru dan setiap perubahan konsep dicatat di sini. Bagian A berisi keputusan yang **berlaku sekarang**: baris yang sudah tidak berlaku boleh diganti atau dihapus. Syaratnya, perubahannya harus tercatat di bagian C (Riwayat perubahan).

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
| K10 | Rencana iterasi: Iterasi 0 (dokumen, repo, kerangka Svelte lokal, papan tugas), 1 (MVP), 2 (simpan data dan template bulanan), 3 (export dan tabungan), 4 (polish, cek build lokal, deploy ke GitHub Pages sebagai garis finis), lalu v2.0 | Disetujui pemilik; deploy dipindah ke akhir lewat K24 | 11 Des 2026 | Terkunci |
| K11 | Dokumen proyek dibuat lebih dulu di folder lokal `Monthly Budgeting/00_Admin/`: `PRD.md`, `ROADMAP.md`, `catatan_keputusan.md`. Formatnya mengikuti contoh dokumen skripsi pemilik, diperkecil. Setiap keputusan dan perubahan konsep dicatat di file ini | Permintaan pemilik | 11 Des 2026 | Terkunci |
| K12 | Claude tidak langsung mengeksekusi: jelaskan dulu, tunggu persetujuan, baru kerjakan | Permintaan pemilik | 11 Des 2026 | Terkunci |
| K13 | Struktur folder (akar = folder `Monthly Budgeting`, sekaligus akar repo): `00_Admin` (PRD, roadmap, catatan keputusan), `01_Kode` (aplikasi Svelte), `02_Desain` (sketsa struk, referensi, tangkapan layar README), `99_Arsip` (berkas tak terpakai, dipindah bukan dihapus). Folder `01_Naskah` dari contoh skripsi tidak dipakai karena tidak ada dokumentasi tertulis. Menggantikan lokasi awal `docs/` | Permintaan pemilik: rapi di GitHub, wajib ada admin, kode, dan arsip; sisanya menyesuaikan kebutuhan | 11 Des 2026 | Terkunci |
| K14 | Jumlah hari untuk pos satuan "tiap hari" dihitung **otomatis** dari bulan dan tahun yang dipilih (Januari 31, Februari 28, kabisat 29, dan seterusnya). Karena itu ada fitur pilih bulan dan tahun di MVP (I1-04) | Usulan pemilik, lebih akurat daripada selalu 30 hari | 11 Des 2026 | Terkunci |
| K16 | Tempat membangun: Claude Code di komputer pemilik, dengan arahan langkah demi langkah. Commit memakai akun GitHub pemilik | Commit atas nama pemilik, bisa menjalankan server lokal; pemilik meminta diarahkan | 11 Des 2026 | Terkunci |
| K17 | Repo dibuat **private** dulu, lalu diubah ke **publik** sebelum deploy ke GitHub Pages (Iterasi 0, I0-03). Menggantikan rencana awal repo langsung publik. Catatan: GitHub Pages pada paket gratis hanya jalan untuk repo publik, dan riwayat commit ikut terlihat setelah publik, jadi jangan pernah menaruh kunci rahasia atau data pribadi di repo | Pemilik ingin mulai private, sama seperti repo `osint-lite-pipeline` | 14 Des 2026 | Terkunci |
| K18 | Git for Windows sudah terpasang (versi 2.56.0.windows.4) dan identitas global sudah diatur: `user.name` = `withsaida`, email noreply GitHub, branch awal `main`. Login GitHub lewat browser sudah pernah dilakukan saat clone repo `osint-lite-pipeline`. Tidak perlu instal atau mengatur ulang. Commit di proyek ini memakai identitas itu, tanpa trailer Claude | Sudah dikerjakan di chat lain di project ini (15 Nov 2026), dicek ulang oleh Claude lewat pencarian percakapan | 14 Des 2026 | Terkunci |
| K19 | Folder proyek dipindah ke luar OneDrive | Mencegah masalah sinkronisasi OneDrive dengan `node_modules` dan `.git` | 14 Des 2026 | Terkunci |
| K20 | Lokasi folder proyek yang baru: `C:\Users\saida\projects\Monthly Budgeting` (sejajar dengan repo `osint-lite-pipeline`). Isinya sudah dicek utuh setelah dipindah. Lokasi lama di OneDrive tidak dipakai lagi | Pemindahan sesuai K19 | 14 Des 2026 | Terkunci |
| K21 | Repo GitHub dibuat kosong (tanpa README, .gitignore, license; hash SHA-1 bawaan): `withsaida/monthly-budgeting`, status Private (K17). Alamat situs nanti: `withsaida.github.io/monthly-budgeting` | Nama dari usulan Claude, disetujui pemilik | 14 Des 2026 | Terkunci |
| K22 | Claude Code sudah terpasang di komputer pemilik (versi 2.1.322) dan Node.js juga sudah terpasang (versi 26.13.0), dicek lewat PowerShell. Tidak perlu instal apa pun lagi untuk memulai Svelte | Syarat K16 dan kebutuhan Svelte terpenuhi | 14 Des 2026 | Terkunci |
| K23 | Pembagian peran: Claude Code yang mengerjakan pembuatan proyek dan kode; Claude di chat menjelaskan alur dan konsep sebelum tiap langkah, termasuk istilah baru (Svelte, Vite, dan seterusnya). Pemilik menyetujui tiap langkah | Pemilik ingin tetap paham prosesnya | 14 Des 2026 | Terkunci |
| K24 | Deploy ke GitHub Pages dipindah dari Iterasi 0 (I0-03) ke Iterasi 4 sebagai butir terakhir (I4-04), jadi garis finis proyek. Sebelumnya dilakukan cek `npm run build` di laptop (I4-03). Repo tetap private sampai saat deploy, lalu diubah ke publik. Mengubah rencana K10 | Peluncuran jadi penutup; build lokal menangkap masalah lebih dulu tanpa mempublikkan apa pun | 14 Des 2026 | Terkunci |
| K25 | Teknologi: Svelte biasa dengan Vite (bukan SvelteKit, usulan Claude) dan JavaScript biasa (bukan TypeScript). TypeScript boleh ditambah nanti | Pemilik memilih opsi yang paling singkat dan mudah; cukup untuk latihan logika proyek kecil | 14 Des 2026 | Terkunci |
| K26 | Aturan catatan: perubahan konsep dan keputusan dicatat di `catatan_keputusan.md`. Butir yang dipindah atau tidak jadi dikerjakan di PRD dan roadmap boleh dihapus dan nomornya dirapikan, tanpa meninggalkan tanda "dipindah". Riwayatnya cukup di bagian C | Permintaan pemilik: satu tempat untuk mencatat semua perubahan | 14 Des 2026 | Terkunci |
| K27 | Kategori pos untuk MVP: tiga saja (pokok, sampingan, tabungan), dikunci. Penambahan kategori atau fitur dibahas setelah MVP selesai | Menjaga MVP kecil | 14 Des 2026 | Terkunci |
| K28 | Bahasa antarmuka Indonesia dan mata uang Rupiah | Keputusan pemilik | 14 Des 2026 | Terkunci |
| K29 | Peran Claude: pendamping, bertindak sebagai mentor dan tools. Pemilik adalah murid yang sedang belajar. Claude boleh memberi arahan, tantangan, dan penjelasan terhadap hal yang ditanyakan pemilik | Tujuan proyek adalah belajar | 14 Des 2026 | Terkunci |
| K30 | Fitur export/download hasil (struk) disediakan, sesuai butir I3-01 di rencana. Cadangan data berupa export/import berkas JSON tidak ditambahkan ke rencana, kecuali pemilik memintanya nanti | Sesuai jawaban pemilik atas P8 | 14 Des 2026 | Terkunci |
| K31 | Kebiasaan Git: commit tiap satu butir roadmap selesai; push tiap iterasi selesai, dan juga di akhir sesi kerja kalau berhenti di tengah iterasi. Awalan pesan commit (`feat:`, `docs:`, `fix:`) opsional | Proyek kecil, jadi push tidak perlu sering; commit per butir menjaga riwayat rapi | 14 Des 2026 | Terkunci |
| K32 | Papan GitHub Projects memakai templat Board bawaan GitHub dengan kolom Todo, In Progress, Done (bukan To do, Doing, Done). Issue dari repo `monthly-budgeting` diimpor otomatis ke papan. Isi 7 Issue Iterasi 1 mengikuti tabel kebutuhan Iterasi 1 di PRD | Nama bawaan GitHub dipakai apa adanya supaya tidak perlu diatur ulang; impor otomatis menghemat pemasangan kartu satu per satu | 14 Des 2026 | Terkunci |
| K33 | Ubah pos memakai formulir yang sama dengan tambah pos: tombol "Tambah" berganti jadi "Simpan", ditambah tombol "Batal". Hapus pos langsung tanpa dialog konfirmasi. Tiap pos punya id unik dari penghitung sederhana, tanpa pustaka tambahan | Pilihan pemilik untuk I1-02 (cara A) | 14 Des 2026 | Terkunci |
| K34 | Ide "tolak pos bernama sama" dijadikan butir roadmap I1-03, dikerjakan sesudah I1-02 di-commit. Nama dibandingkan tanpa membedakan huruf besar atau kecil; pos kembar ditolak, bukan digabung, dengan pesan "Nama pos sudah ada"; saat Ubah, pos tidak dibandingkan dengan dirinya sendiri | Pemilik memilih menolak, bukan menggabung, dan ingin ide ini dikerjakan sebagai butir kecil sendiri supaya I1-02 tidak melebar | 14 Des 2026 | Terkunci |
| K35 | Nomor butir Iterasi 1 dirapikan agar sejajar dengan urutan kerja: I1-03 tolak pos bernama sama (dulu I1-08), I1-04 pos per bulan atau per hari (dulu I1-03), I1-05 pilih bulan dan tahun (dulu I1-07), I1-06 total (dulu I1-04), I1-07 format Rupiah (dulu I1-06), I1-08 tampilan struk (dulu I1-05). Rujukan di PRD, roadmap, K14, K32, dan K34 disesuaikan; judul Issue di GitHub diganti pemilik | Daftar sebelumnya melompat (I1-07 di tengah, I1-08 di ujung). Format Rupiah ditaruh sebelum tampilan struk karena struk memakainya | 14 Des 2026 | Terkunci |
| K36 | Posisi I1-04 dan I1-05 ditukar: I1-04 sekarang pilih bulan dan tahun, I1-05 pos per bulan atau per hari (K35 mencatat urutan sebelum ditukar). Rujukan di PRD, roadmap, dan K14 disesuaikan; judul dua Issue di GitHub ditukar pemilik | Pos per hari butuh bulan terpilih, jadi pemilih bulan dikerjakan lebih dulu; uji Januari dan Februari 28 atau 29 bisa lewat tombol, tidak perlu mengubah kode | 15 Des 2026 | Terkunci |
| K37 | Bukti selesai I1-04 disempitkan: cukup jumlah hari yang tampil ikut berubah saat bulan atau tahun diganti. Pengaruhnya ke total diuji di I1-05 dan I1-06 | Total pos baru ada di I1-05, jadi bukti lama tidak bisa dipenuhi di I1-04; saran dari Claude Code, disetujui pemilik | 15 Des 2026 | Terkunci |
| K38 | Satuan pos ada dua pilihan, dipilih pengguna saat membuat pos: **tiap hari** (nominal dikali jumlah hari bulan terpilih, otomatis) dan **per kali** (nominal dikali Jumlah kali yang diketik; nilai awal 1, diisi sekali saat pos dibuat dan bisa diubah lewat Ubah). Pos bernilai tetap sebulan, seperti kos, memakai per kali x 1. Menggantikan rencana lama "per bulan atau per hari" (K14 tetap berlaku untuk tiap hari) | Contoh pemilik: makan dikali jumlah hari bulan itu; gym tidak menentu, 3 sampai 5 kali sebulan, jadi jumlah kalinya diketik sendiri. Label "per bulan" dihindari karena menyesatkan | 15 Des 2026 | Terkunci |
| K39 | Kalau satuan pos diganti dari per kali ke tiap hari lalu disimpan, Jumlah kali disimpan sebagai 1. Selama belum disimpan, angka di formulir tidak hilang. Dicoba dulu, boleh diubah kalau tidak cocok | Pilihan pemilik (cara A): tidak ada angka tersembunyi di data pos | 15 Des 2026 | Terkunci |
| K40 | Ringkasan total (I1-06): baris kategori hanya tampil kalau kategori itu punya minimal satu pos, diikuti satu baris "Total". Kalau daftar kosong, seluruh ringkasan tidak tampil (tidak ada "Total: 0") | Ketentuan pemilik untuk I1-06 | 15 Des 2026 | Terkunci |
| K41 | Iterasi 1 dipecah lagi: I1-07 format Rupiah di tampilan, dengan fungsi `formatRupiah` di berkas `src/lib/format.js` (pertama kali memakai `export` dan `import`); I1-08 (baru) kolom Nominal memunculkan titik langsung saat diketik (kolom teks, kursor dijaga, data tetap angka); tampilan struk bergeser ke I1-09. Penomoran dirapikan agar sejajar urutan kerja | Pemilik memilih titik langsung di kolom; fungsi format dipakai bersama oleh daftar, kolom, dan struk | 15 Des 2026 | Terkunci |
| K42 | Nominal harus bilangan bulat. Isian pecahan seperti 1.20 atau 1,20 memunculkan peringatan. Dikerjakan di I1-08, bukan di I1-07 | Usulan pemilik; kolom angka yang sekarang bisa membaca `1.000` sebagai 1, jadi pengecekan lebih tepat dibuat saat kolomnya diganti di I1-08 | 15 Des 2026 | Terkunci |
| K43 | Nominal maksimal 12 digit. Ketikan atau tempelan yang melebihi ditolak seluruhnya, nilai lama tetap, dengan pesan "Nominal maksimal 12 digit" | Angka yang terlalu besar kehilangan ketepatan di JavaScript, apalagi setelah dikali; usulan Claude Code, disetujui pemilik | 15 Des 2026 | Terkunci |
| K44 | Teks yang ditempel di kolom Nominal tidak diperiksa khusus: tanda selain digit dibuang tanpa peringatan, jadi menempel 1,20 atau 1.20 menghasilkan 120. Mengubah sebagian K42: peringatan pecahan hanya berlaku untuk ketikan | Pilihan pemilik (cara B) | 15 Des 2026 | Terkunci |
| K45 | Butir tampilan struk dipecah tiga: I1-09 halaman struk (tombol Cetak struk, struk bergaya kertas kasir, tombol Kembali), I1-10 percantik halaman input (responsif laptop dan HP, jarak dari satu skala tetap), I1-11 animasi mencetak struk sebelum pindah halaman. Tombol Unduh PNG dan PDF disiapkan tampilannya (nonaktif) di I1-09; mekanisme unduh tetap I3-01. Acuan desain: mockup "Mockup Monthly Budgeting" di claude.ai | Pemilik ingin halaman input lebih bagus, struk di halaman sendiri, animasi cetak, dan tampilan unduh disiapkan lebih dulu; mockup disetujui pemilik | 15 Des 2026 | Terkunci |
| K46 | Pindah halaman memakai satu variabel `halaman` (`input` atau `struk`) dan `{#if}`, tanpa router. Konsekuensi: tombol Back browser tidak kembali ke halaman input, refresh membawa kembali ke input. Router dipertimbangkan setelah localStorage (Iterasi 2), dan kalau dipakai berbasis `#` karena GitHub Pages tidak menyajikan alamat biasa saat refresh | Hanya dua halaman, data masih di memori, jadi alamat struk belum berguna; pemilik menyerahkan pilihan pada usulan Claude | 15 Des 2026 | Terkunci |
| K47 | I1-09, I1-10, dan I1-11 dikerjakan sekaligus dalam satu sesi Claude Code dan satu cabang (`i1-09-halaman-struk`), diuji sekali di akhir, dengan satu commit kode dan satu commit dokumen; ketiganya dicentang bersamaan. Mengubah sebagian K31 (commit per butir) khusus untuk ketiga butir ini. Claude Code membangun berurutan I1-09, I1-10, I1-11 dan menjalankan `npm run build` di tiap tahap. Spesifikasi gaya tampilan disimpan di `02_Desain/gaya_tampilan.md` | Pemilik lelah menjalankan dan meng-commit tiap butir; urutan tahap dan cek build menjaga kesalahan tetap mudah ditelusuri | 15 Des 2026 | Terkunci |

## B. Perlu diputuskan atau dikonfirmasi

Tidak ada yang terbuka saat ini.

| No | Hal | Kenapa penting | Kapan dibahas |
| -- | --- | -------------- | ------------- |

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
| 14 Des 2026 | K23, K24, K25, K10 | K23 sampai K25 ditambahkan, K10 diubah sebagian | Pembagian peran Claude Code dan Claude chat; deploy dipindah ke Iterasi 4 sebagai garis finis; Svelte biasa + Vite + JavaScript |
| 14 Des 2026 | K22, P11 | K22 ditambahkan, P11 ditutup | Claude Code 2.1.322 dan Node.js 26.13.0 ternyata sudah terpasang |
| 14 Des 2026 | K21, P3 | K21 ditambahkan, P3 ditutup | Repo `withsaida/monthly-budgeting` dibuat private dan kosong |
| 14 Des 2026 | P2, P9 | Ditutup, jadi K18 dan K19 | P2 terjawab oleh pengaturan Git yang sudah ada; P9 diputuskan pemilik (pindah), lokasi baru jadi P10 |
| 14 Des 2026 | K26 | Ditambahkan | Aturan baru: baris lama boleh diganti atau dihapus, perubahan dicatat di bagian C; I0-03 (deploy) dihapus dari Iterasi 0 di PRD dan roadmap, I0-04 dinomori ulang jadi I0-03 |
| 14 Des 2026 | K27, K28, K29, K30 | Ditambahkan | Kategori MVP tiga, bahasa Indonesia dan Rupiah, peran Claude sebagai mentor dan tools, export/download hasil |
| 14 Des 2026 | P5, P6, P7, P8 | Ditutup, jadi K27, K28, K29, K30 | Dijawab pemilik |
| 14 Des 2026 | K10, K11, K15, K17, K13 | Dirapikan | K15 dihapus (digantikan K17); K10 disesuaikan dengan rencana terbaru; K11, K13, K17 disesuaikan teksnya |
| 14 Des 2026 | K31 | Ditambahkan | Commit per butir roadmap, push per iterasi |
| 14 Des 2026 | K32 | Ditambahkan | Papan GitHub Projects dengan kolom Todo, In Progress, Done; 7 Issue Iterasi 1 dibuat dan diimpor otomatis; PRD disesuaikan |
| 14 Des 2026 | K33 | Ditambahkan | Cara ubah dan hapus pos (I1-02) diputuskan pemilik |
| 14 Des 2026 | K34 | Ditambahkan | I1-03 (tolak nama sama) ditambahkan ke roadmap dan PRD |
| 14 Des 2026 | K35 | Ditambahkan | Penomoran ulang butir Iterasi 1; rujukan di K14, K32, dan K34 disesuaikan |
| 15 Des 2026 | K36 | Ditambahkan | Posisi I1-04 dan I1-05 ditukar; rujukan di PRD, roadmap, dan K14 disesuaikan |
| 15 Des 2026 | K37, K38 | Ditambahkan | Bukti selesai I1-04 disempitkan; satuan pos tiap hari atau per kali menggantikan per bulan atau per hari (I1-05); PRD dan roadmap disesuaikan |
| 15 Des 2026 | K39 | Ditambahkan | Nasib Jumlah kali saat satuan diganti ke tiap hari (I1-05) diputuskan pemilik |
| 15 Des 2026 | K40 | Ditambahkan | Cara tampil ringkasan total (I1-06) ditetapkan pemilik |
| 15 Des 2026 | K41 | Ditambahkan | I1-07 dipecah jadi format tampilan dan titik langsung di kolom (I1-08, baru); struk jadi I1-09; PRD dan roadmap disesuaikan |
| 15 Des 2026 | K42 | Ditambahkan | Syarat bilangan bulat untuk nominal dimasukkan ke I1-08; PRD dan roadmap disesuaikan |
| 15 Des 2026 | K43, K44 | Ditambahkan | Batas 12 digit dan perlakuan teks tempel (I1-08) diputuskan pemilik; K44 mengubah sebagian K42; PRD dan roadmap disesuaikan |
| 15 Des 2026 | K45, K46 | Ditambahkan | Tampilan struk dipecah jadi I1-09 sampai I1-11, tombol unduh disiapkan nonaktif, dan navigasi halaman memakai variabel `halaman`; PRD dan roadmap disesuaikan |
| 15 Des 2026 | K47 | Ditambahkan | I1-09 sampai I1-11 dikerjakan sekaligus, satu cabang dan dua commit; K31 dikecualikan untuk ketiganya; gaya tampilan dicatat di 02_Desain/gaya_tampilan.md |
