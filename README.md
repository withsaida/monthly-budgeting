# Monthly Budgeting

Aplikasi web untuk membagi uang saku bulanan ke beberapa pos (makan, transport, tabungan, dan sebagainya). Isi nominal tiap pos, lalu aplikasi menghitung total alokasinya dan mencetaknya menjadi struk yang bisa diunduh.

## Demo

https://withsaida.github.io/monthly-budgeting/

## Fitur

- Pos pengeluaran dikelompokkan per kategori (pokok, sampingan, tabungan).
- Nominal bisa dihitung tiap hari atau per kali, mengikuti jumlah hari dalam bulan yang dipilih.
- Banyak hitungan sekaligus, lengkap dengan riwayat untuk membuka, menggandakan, dan menghapus.
- Judul struk bisa diganti sesuka hati.
- Persentase tiap kategori terhadap total ditampilkan di panel dan di struk.
- Struk bisa diunduh sebagai PNG atau PDF.

## Tangkapan layar

Tampilan laptop:

![Halaman input di laptop](02_Desain/tangkapan/input-desktop.png)

Tampilan HP:

![Halaman input di HP](02_Desain/tangkapan/input-hp.png)

Struk hasil unduhan (PNG):

![Struk hasil unduhan](02_Desain/tangkapan/cetak-struk.png)

## Menjalankan di komputer sendiri

Butuh [Node.js](https://nodejs.org/) versi 20.19 atau lebih baru (atau 22.12+).

```bash
cd 01_Kode
npm install
npm run dev
```

Lalu buka alamat yang muncul di terminal (biasanya http://localhost:5173/).

## Teknologi

- [Svelte 5](https://svelte.dev/)
- [Vite](https://vite.dev/)
- [html-to-image](https://github.com/bubkoo/html-to-image) untuk mengubah struk menjadi gambar PNG
- [jsPDF](https://github.com/parallax/jsPDF) untuk membuat berkas PDF

## Catatan

- Data hanya tersimpan di browser (localStorage) pada perangkat yang kamu pakai. Kalau data browser dibersihkan, hitungan ikut hilang.
- Tidak ada server dan tidak ada akun; tidak ada data yang dikirim ke mana pun.

## Struktur folder

- `00_Admin` : dokumen proyek
- `01_Kode` : aplikasi
- `02_Desain` : catatan desain dan tangkapan layar
- `99_Arsip` : berkas lama yang tidak dipakai

Proyek ini dibuat sebagai latihan belajar.
