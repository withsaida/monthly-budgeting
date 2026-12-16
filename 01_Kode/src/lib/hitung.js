// Fungsi hitung murni (tanpa tampilan), dipakai App untuk hitungan aktif dan untuk Riwayat.

// jumlah hari dalam satu bulan. `bulan` 1-12.
// Di Date, bulan dihitung dari 0, jadi `bulan` kita menunjuk ke bulan BERIKUTNYA;
// hari ke-0 = sehari sebelum tanggal 1 = hari terakhir bulan yang kita pilih.
export function hariDalamBulan(bulan, tahun) {
  return new Date(tahun, bulan, 0).getDate()
}

// total satu pos. `hari` = jumlah hari di bulan hitungannya.
// Tidak disimpan di data pos, jadi ikut berubah kalau bulan atau tahun diganti.
export function hitungTotalPos(pos, hari) {
  if (pos.satuan === 'tiap hari') {
    return pos.nominal * hari
  }
  return pos.nominal * pos.jumlahKali
}

// total seluruh pos dalam satu hitungan (untuk daftar Riwayat)
export function hitungTotalHitungan(hitungan) {
  const hari = hariDalamBulan(hitungan.bulan, hitungan.tahun)
  return hitungan.daftar.reduce((celengan, pos) => celengan + hitungTotalPos(pos, hari), 0)
}

// bagiPersen: ubah daftar angka menjadi daftar persen BULAT yang jumlahnya tepat 100.
// Memakai cara "sisa terbesar" (largest remainder):
//   1. tiap persen dibulatkan ke bawah (lantai),
//   2. selisih sampai 100 dibagikan satu-satu ke angka yang pecahannya paling besar.
// Contoh: [1550000, 510000, 500000] -> [61, 20, 19]  (bukan 60,20,20 hasil pembulatan biasa).
// Total 0 (atau daftar kosong): kembalikan [] supaya pemanggil tidak menampilkan apa pun.
export function bagiPersen(daftarAngka) {
  const total = daftarAngka.reduce((celengan, n) => celengan + n, 0)
  if (!(total > 0)) return []

  // pakai (n * 100) % total untuk sisa, jadi tetap bilangan bulat (tanpa desimal yang bisa meleset)
  const bagian = daftarAngka.map((n, urutan) => ({
    urutan,
    lantai: Math.floor((n * 100) / total),
    sisa: (n * 100) % total,
  }))

  // selisih yang masih harus dibagikan: 100 dikurangi jumlah semua lantai
  let kurang = 100 - bagian.reduce((celengan, b) => celengan + b.lantai, 0)

  // urutkan dari sisa terbesar; kalau sama besar, yang lebih dulu di daftar didahulukan
  const antrean = [...bagian].sort((a, b) => b.sisa - a.sisa || a.urutan - b.urutan)
  for (const b of antrean) {
    if (kurang <= 0) break
    b.lantai += 1
    kurang -= 1
  }

  return bagian.map((b) => b.lantai)
}

// labelPersen: teks untuk ditampilkan. Kategori yang punya nilai tapi persennya jadi 0
// setelah pembulatan ditulis "<1%" (jumlah di balik layar tidak diubah).
export function labelPersen(persen) {
  return persen < 1 ? '<1%' : `${persen}%`
}
