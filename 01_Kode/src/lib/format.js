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
