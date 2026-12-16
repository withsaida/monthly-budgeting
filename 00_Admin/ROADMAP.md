# Roadmap — Monthly Budgeting

Satu iterasi dianggap **selesai** kalau: semua butirnya tercentang, bukti selesainya ada, dan perubahan konsep sudah dicatat di `catatan_keputusan.md`.

Cara pakai: setelah satu butir selesai, ubah `[ ]` jadi `[x]`. Kalau butir sudah dikerjakan tapi harus diulang, beri tanda 🔁 di depannya. Butir yang dipindah atau tidak jadi dikerjakan boleh dihapus dan nomornya dirapikan, asal perubahannya dicatat di `catatan_keputusan.md` (K26).

Kode seperti `I1-03` adalah nomor kebutuhan. Penjelasan lengkapnya ada di `PRD.md`.

## Progress

| Iterasi | Isi singkat                               | Status     |
| ------- | ----------------------------------------- | ---------- |
| 0       | Dokumen, repo, kerangka Svelte lokal      | ✅ Selesai |
| 1       | MVP: input pos, total, tampilan struk     | ✅ Selesai |
| 2       | Simpan data, riwayat hitungan, judul struk | ✅ Selesai |
| 3       | Export gambar/PDF dan persentase alokasi  | ✅ Selesai |
| 4       | Polish, build lokal, deploy (garis finis) | 🟨 Sedang dikerjakan |
| v2.0    | Sisa uang saku, persentase per pos, peringatan | ⬜ Belum   |

Legenda: ⬜ Belum · 🟨 Sedang dikerjakan · ✅ Selesai · 🔁 Perlu diulang

---

## Iterasi 0 — Dokumen, repo, kerangka Svelte lokal

- [x] Folder proyek dan tiga dokumen awal dibuat (PRD, roadmap, catatan keputusan)
- [x] Struktur folder dibuat: `00_Admin`, `01_Kode`, `02_Desain`, `99_Arsip` (K13)
- [x] Hal yang masih terbuka di catatan keputusan (bagian B) dijawab (P1 sampai P11 selesai; bagian B kosong)
- [x] I0-01 Repo GitHub dibuat dan terhubung dengan folder lokal (`withsaida/monthly-budgeting`, private; commit pertama terkirim 14 Des 2026)
- [x] I0-02 Proyek Svelte berjalan di komputer sendiri
- [x] I0-03 Papan GitHub Projects dan Issue Iterasi 1 dibuat (7 Issue Iterasi 1, semua di kolom Todo)

**Selesai kalau:** Svelte berjalan di localhost dan papan tugas Iterasi 1 sudah ada.

**Catatan belajar:** local files dan repo GitHub berhasil terhubung

## Iterasi 1 — MVP

- [x] I1-01 Menambah pos (nama, nominal, kategori)
- [x] I1-02 Mengubah dan menghapus pos
- [x] I1-03 Tolak pos dengan nama yang sama (huruf besar atau kecil dianggap sama)
- [x] I1-04 Memilih bulan dan tahun rencana
- [x] I1-05 Satuan pos: tiap hari (dikali jumlah hari bulan terpilih, otomatis) atau per kali (dikali jumlah kali yang diketik)
- [x] I1-06 Total per kategori dan total keseluruhan
- [x] I1-07 Format Rupiah di tampilan (daftar, ringkasan, total)
- [x] I1-08 Kolom Nominal bertitik langsung saat diketik
- [x] I1-09 Halaman struk: tombol Cetak struk, struk bergaya kertas kasir, tombol Kembali, tombol unduh tampil (nonaktif)
- [x] I1-10 Percantik halaman input, responsif untuk laptop dan HP
- [x] I1-11 Animasi mencetak struk

**Selesai kalau:** aku bisa memasukkan pos-pos satu bulan dan muncul struk dengan total yang benar, dengan tampilan yang rapi di laptop dan HP.

**Catatan belajar:** _isi sendiri_

## Iterasi 2 — Simpan data

- [x] I2-01 Data tersimpan di browser dan tetap ada setelah dimuat ulang
- [x] I2-02 Banyak hitungan (judul, bulan, tahun, daftar pos) tersimpan terpisah; riwayat bisa dibuka dan dihapus
- [x] I2-03 Membuat hitungan baru (kosong) atau menggandakan hitungan aktif sebagai titik awal
- [x] I2-04 Judul struk bisa diatur per hitungan

**Selesai kalau:** menutup dan membuka lagi halaman tidak menghilangkan rencana, dan hitungan baru bisa dimulai dari salinan hitungan lain.

**Catatan belajar:** _isi sendiri_

## Iterasi 3 — Export dan persentase

- [x] I3-01 Unduh struk sebagai PNG dan PDF
- [x] I3-02 Persentase tiap kategori terhadap total alokasi (tampil di panel dan struk)

**Selesai kalau:** struk bisa diunduh sebagai PNG dan PDF, dan persentase tiap kategori tampil di panel dan struk.

**Catatan belajar:** _isi sendiri_

## Iterasi 4 — Polish

- [x] I4-01 Tampilan nyaman di HP dan laptop
- [ ] I4-02 README dengan tangkapan layar dan link demo (README sudah ditulis; menunggu tangkapan layar dan link demo aktif)
- [x] I4-03 `npm run build` berhasil di komputer sendiri
- [ ] I4-04 Repo diubah ke publik dan situs tayang di GitHub Pages (garis finis)

**Selesai kalau:** repo siap ditunjukkan sebagai portofolio dan situs tayang di GitHub Pages.

**Catatan belajar:** _isi sendiri_

## v2.0 — Hitung lanjutan

- [ ] V2-01 Uang saku dan sisa
- [ ] V2-02 Persentase tiap pos (persentase tiap kategori sudah ada sejak I3-02)
- [ ] V2-03 Peringatan kalau alokasi melebihi uang saku

**Selesai kalau:** struk menampilkan sisa dan persentase, dan peringatan muncul saat alokasi melebihi uang saku.

**Catatan belajar:** _isi sendiri_

---

## Catatan perubahan

Catat setiap kali kamu mundur, mengulang butir, atau mengubah konsep. Satu baris per kejadian. Alasan lengkapnya ada di `catatan_keputusan.md`.

| Tanggal     | Dari | Ke  | Butir yang terdampak          | Alasan                                                                                                                                                                   |
| ----------- | ---- | --- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 11 Des 2026 | -    | I0  | Dokumen awal                  | PRD, roadmap, dan catatan keputusan pertama dibuat                                                                                                                       |
| 14 Des 2026 | I0   | I4  | I4-03, I4-04                  | Deploy ke GitHub Pages dipindah dari Iterasi 0 ke Iterasi 4 sebagai garis finis; cek `npm run build` ditambah sebelum deploy (K24)                                       |
| 14 Des 2026 | I0   | I0  | I0-01                         | Selesai: repo dibuat, folder lokal dihubungkan, commit pertama di-push ke GitHub                                                                                         |
| 14 Des 2026 | I0   | I0  | I0-02                         | Selesai: kerangka Svelte + Vite (JavaScript) dibuat di `01_Kode`, halaman bawaan tampil di `localhost:5173`                                                              |
| 14 Des 2026 | I0   | I0  | I0-03                         | Selesai: papan GitHub Projects dibuat, 7 Issue Iterasi 1 dibuat dan masuk kolom Todo; Iterasi 0 selesai (K32)                                                            |
| 14 Des 2026 | I0   | I0  | I0-01, I4-04                  | Repo dibuat private dulu, publik sebelum deploy (K17); Git dan identitas sudah siap (K18); folder dipindah ke luar OneDrive (K19)                                        |
| 11 Des 2026 | I0   | I0  | Struktur folder, I1-04, I1-05 | Folder `docs` diganti `00_Admin` dan ditambah `01_Kode`, `02_Desain`, `99_Arsip` (K13); jumlah hari pos per hari otomatis dari bulan terpilih, maka I1-04 ditambah (K14) |
| 14 Des 2026 | I1   | I1  | I1-03                         | Ditambahkan: ide "tolak pos bernama sama" dijadikan butir roadmap (K34) |
| 14 Des 2026 | I1   | I1  | I1-03 sampai I1-08            | Penomoran ulang butir Iterasi 1 agar sejajar dengan urutan kerja (K35)                                                                                                    |
| 14 Des 2026 | I1   | I1  | I1-04, I1-05                  | Posisi ditukar: pilih bulan dan tahun menjadi I1-04, pos per bulan atau per hari menjadi I1-05, karena pos per hari butuh bulan terpilih (K36)                            |
| 15 Des 2026 | I1   | I1  | I1-04, I1-05                  | I1-04: bukti selesai hanya jumlah hari yang berubah (K37). I1-05: pos memakai satuan tiap hari atau per kali, bukan per bulan atau per hari (K38)                         |
| 15 Des 2026 | I1   | I1  | I1-07 sampai I1-09            | I1-07 dipecah: format Rupiah di tampilan (I1-07) dan titik langsung di kolom Nominal (I1-08, butir baru); tampilan struk bergeser ke I1-09 (K41) |
| 15 Des 2026 | I1   | I1  | I1-08                         | Ditambah syarat: nominal harus bilangan bulat, isian seperti 1.20 atau 1,20 memunculkan peringatan (K42)                                                                 |
| 15 Des 2026 | I1   | I1  | I1-08                         | Selesai dan lolos tes manual. Nominal dibatasi 12 digit (K43); peringatan pecahan hanya untuk ketikan, teks tempel cukup dibersihkan (K44) |
| 15 Des 2026 | I1   | I1  | I1-09 sampai I1-11            | Tampilan struk dipecah tiga: halaman struk (I1-09), percantik halaman input (I1-10), animasi mencetak (I1-11); tombol unduh disiapkan nonaktif, pengaktifannya tetap I3-01 (K45). Pindah halaman memakai variabel `halaman` (K46) |
| 15 Des 2026 | I1   | I1  | I1-09 sampai I1-11            | Dikerjakan sekaligus dalam satu sesi dan satu cabang, satu commit kode dan satu commit dokumen (K47); acuan gaya di `02_Desain/gaya_tampilan.md` |
| 15 Des 2026 | I1   | I1  | I1-09 sampai I1-11            | Selesai dan lolos tes manual (struk, tampilan responsif, animasi mencetak); Iterasi 1 selesai (K47) |
| 16 Des 2026 | I2   | I2  | I2-01 sampai I2-04            | Konsep "hitungan" menggantikan rencana per bulan; dikerjakan sekaligus (K48). Selesai dan lolos tes manual; template ditunda (K49) |
| 16 Des 2026 | I3   | I3  | I3-01, I3-02                  | Target tabungan sempat dibangun lalu dibatalkan; I3-02 diganti persentase alokasi per kategori (K52). Unduh PNG dan PDF memakai opsi gambar dibungkus PDF (K51); cadangan data tidak dibuat (K53). Dikerjakan sekaligus dan lolos tes manual |
| 16 Des 2026 | I4   | I4  | I4-01 sampai I4-03            | Persiapan deploy dikerjakan sekaligus: sisa template diarsipkan, README di akar, `base` dan workflow Pages (K54, K55), input 16px (K56). I4-01 dan I4-03 lolos uji; I4-02 menunggu tangkapan layar; I4-04 menunggu repo dijadikan publik |

## Ide di luar rencana (parkir dulu)

Ide yang muncul di tengah jalan dicatat di [`bank_ide.md`](bank_ide.md), tidak langsung dikerjakan.
