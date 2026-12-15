// Fungsi untuk urusan tampilan angka (I1-07).

// formatRupiah: ubah angka menjadi teks Rupiah, contoh 1250000 -> "Rp 1.250.000".
// Hanya untuk ditampilkan. Data pos tetap disimpan sebagai angka.
// `export`: supaya fungsi ini bisa dipakai berkas lain.
export function formatRupiah(angka) {
  // 'id-ID': gaya Indonesia, jadi pemisah ribuannya titik
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0, // tanpa angka di belakang koma
  }).format(angka)
}

// formatRibuan: seperti formatRupiah tapi tanpa "Rp", contoh 1250000 -> "1.250.000" (I1-08).
// Dipakai untuk teks di kolom Nominal. null (kolom kosong) menjadi teks kosong.
export function formatRibuan(angka) {
  if (angka === null) {
    return ''
  }
  return new Intl.NumberFormat('id-ID').format(angka)
}

// bacaAngka: kebalikan formatRibuan, contoh "1.250.000" -> 1250000 (I1-08).
export function bacaAngka(teks) {
  // regex /\D/g: seperti saringan. \D = "bukan digit", g = semua, bukan hanya yang pertama.
  const digit = teks.replace(/\D/g, '')
  // tidak ada digit sama sekali berarti kosong: null, bukan 0
  if (digit === '') {
    return null
  }
  return Number(digit) // teks menjadi angka, nol di depan hilang: "007" -> 7
}
