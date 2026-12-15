# Gaya tampilan Monthly Budgeting

Acuan untuk butir I1-09 sampai I1-11 (K45, K47). Berasal dari mockup interaktif "Mockup Monthly Budgeting" di claude.ai. Angka di sini adalah patokan; kalau ada yang tidak pas di layar, boleh disesuaikan sedikit, tapi jarak dan warna tetap diambil dari daftar ini.

## Warna

| Nama | Nilai | Dipakai untuk |
|---|---|---|
| latar halaman | `#F5F1E8` | latar halaman input |
| kartu | `#FFFFFF` | kartu formulir dan daftar |
| teks | `#1E2B26` | teks utama |
| teks pudar | `#5B6A63` | label, rincian kecil |
| garis kolom | `#D5DCD8` | border kolom isian dan tombol pil |
| baris pos | `#F8F6F0` | latar tiap baris pos |
| hijau utama | `#1F6F54` | tombol utama, pilihan terpilih |
| hijau muda | `#E3F0E9` (teks `#1B5C45`) | label "31 hari" |
| tombol ikon | `#EEF3EF` | tombol kecil di pemilih bulan |
| panel gelap | `#1E2B26` | panel total, halaman struk |
| kuning aksen | `#F2C14E` (teks `#1E2B26`) | tombol Cetak struk |
| teks di atas gelap | `#E6EDE8` dan `#C9D4CE` | label di panel gelap |
| fokus | `#7FB89F` | garis fokus keyboard (outline 3px) |
| kategori pokok | `#1F6F54` | titik warna |
| kategori sampingan | `#B45F06` | titik warna |
| kategori tabungan | `#2B5FA6` | titik warna |

## Huruf

- Antarmuka: Plus Jakarta Sans (400, 500, 600, 700), cadangan `system-ui, sans-serif`.
- Struk: IBM Plex Mono (400, 500, 600), cadangan `ui-monospace, monospace`.
- Dimuat lewat tag `<link>` Google Fonts di `index.html`.

## Skala jarak (satu-satunya nilai margin, padding, dan gap)

Simpan sebagai variabel CSS di `src/app.css`: 4, 8, 12, 16, 20, 24, 32, 48 px (misalnya `--j1` sampai `--j8`). Tidak ada angka jarak di luar skala ini.

## Bentuk

- Sudut: kolom isian 12px, tombol 14px, kartu 20px, tombol pil dan label 999px.
- Bayangan kartu: `0 1px 2px rgba(30,43,38,.06), 0 8px 24px rgba(30,43,38,.06)`.
- Tinggi sentuh minimal 44px untuk semua tombol; kolom isian 48px; tombol utama 52px.
- Border kolom isian dan tombol pil: 1.5px.

## Halaman input (I1-10)

- Wadah: lebar maksimal 1040px, di tengah, padding 24px (atas) dan 20px (samping).
- Kepala: logo persegi hijau 44px berisi ikon struk, judul "Monthly Budgeting" (22px, 700), subjudul "Rencana uang saku bulanan" (13px, teks pudar). Di kanan: pemilih bulan dan tahun dalam kapsul putih, dengan label jumlah hari ("31 hari") berupa kapsul hijau muda. Bulan dan tahun tetap dua `<select>` yang diberi gaya sama; tombol panah di mockup boleh diabaikan.
- Badan: dua kolom dengan `display: flex; flex-wrap: wrap; gap: 20px`. Kolom kiri (formulir) `flex: 1 1 320px`; kolom kanan (daftar dan ringkasan) `flex: 1.5 1 420px`. Di layar sempit keduanya bertumpuk, jadi tidak perlu media query.
- Formulir: kartu putih, padding 24, judul "Tambah pos" (16px, 700), label 13px/600 teks pudar di atas kolom isian. Kategori dan Satuan boleh tetap `<select>` dengan gaya kolom isian yang sama (tombol pil hanya kalau mudah dan tidak mengubah logika). Tombol Tambah atau Simpan: hijau utama, penuh, tinggi 52, teks putih 15px/700. Tombol Batal: pinggiran 1.5px, latar putih.
- Daftar: kartu putih, padding 24. Pos dikelompokkan per kategori: judul kelompok (titik warna 10px, huruf besar 12px/700, jarak antar huruf 0.08em, subtotal di kanan 13px/600). Tiap pos satu baris `background: #F8F6F0`, radius 14, padding 10 14, `flex-wrap: wrap`: nama 15px/600, rincian 13px teks pudar, total 15px/700, lalu tombol Ubah dan Hapus 44x44 (ikon pensil dan tempat sampah, tanpa latar).
- Panel ringkasan: latar `#1E2B26`, teks putih, radius 20, padding 24. Isi: "Total alokasi <bulan tahun>" (13px), angka total 32px/700, satu baris titik-warna + nama kategori + subtotal per kategori, lalu tombol Cetak struk kuning (tinggi 52, ikon printer di kiri teks).
- Kategori tanpa pos dan daftar kosong tidak menghasilkan baris apa pun (K40). Tombol Cetak struk nonaktif kalau daftar kosong.

## Halaman struk (I1-09)

- Latar halaman `#1E2B26`, padding 32 atas, 20 samping, 56 bawah; isi rata tengah, jarak antar bagian 20. Judul "Struk bulan ini" 18px/700 putih.
- Kertas: lebar `min(100%, 340px)`, putih, padding 28 24 0, IBM Plex Mono 13px, tinggi baris 1.5. Bayangan `filter: drop-shadow(0 12px 24px rgba(0,0,0,.35))` pada pembungkus (pembungkus `overflow: hidden`).
- Isi: "RENCANA BULAN INI" (15px/600, jarak huruf .06em, tengah), label bulan, garis ganda (`border-top: 3px double`). Tiap kategori: baris huruf besar 600 dengan subtotal di kanan; tiap pos menjorok 8px, nama di kiri dengan rincian 12px teks pudar di bawahnya (`31 x Rp 20.000`), total di kanan. Lalu garis putus-putus (`1.5px dashed`), "TOTAL ALOKASI" dan total (15px/600), garis ganda, teks tengah 12px "Semoga cukup sampai akhir bulan".
- Tepi bawah bergerigi: `<svg viewBox="0 0 100 10" preserveAspectRatio="none">` berisi `<polygon>` putih dengan 28 gigi; lebar `calc(100% + 48px)` dengan margin kiri-kanan -24px.
- Di bawah kertas: tombol Kembali (pinggiran 1.5px `#C9D4CE`, teks putih), Unduh PNG dan Unduh PDF (`disabled`, latar `#34453D`, teks `#9FB0A7`), tinggi 48, radius 14, teks 15px/700; di bawahnya teks 12px `#C9D4CE` "Tombol unduh aktif di Iterasi 3".

## Animasi mencetak (I1-11)

- Klik Cetak struk: halaman pindah ke keadaan "mencetak" selama sekitar 2,9 detik, lalu ke struk.
- Printer di atas kertas: lebar `min(100%, 380px)`, latar `#34453D`, radius 22 22 8 8, padding 16 20 14; teks "Mencetak struk…" (13px/600, `#E6EDE8`); bar progres 160x4px, latar `#4B5E54`, isi `#F2C14E` melebar dari 0 ke 100% dalam 2,6 detik linear. Di bawahnya garis celah lebar 92%, tinggi 8px, `#0F1613`.
- Kertas meluncur dari atas: `translateY(-102%)` ke `0` selama 2,6 detik dengan `cubic-bezier(.3,.7,.35,1)`, tertahan di akhir (`forwards`). Keluar dari celah karena pembungkus kertas `overflow: hidden`.
- Setelah selesai, printer hilang, kertas tetap di posisi, dan tombol Kembali serta unduh muncul.
- Kalau perangkat memilih mengurangi gerak (`prefers-reduced-motion: reduce`), animasi dilewati dan halaman langsung pindah ke struk.

## Responsif

Diuji di lebar laptop (sekitar 1280px) dan HP (390px). Tidak boleh ada gulir mendatar, teks terpotong, atau tombol yang bertumpuk di atas elemen lain.
