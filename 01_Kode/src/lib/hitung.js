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
