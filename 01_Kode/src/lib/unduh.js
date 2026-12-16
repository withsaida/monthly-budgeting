// Fungsi bersama untuk Unduh PNG dan Unduh PDF (Iterasi 3).
// Dua tombol memakai gambar dan nama berkas yang dibuat di sini, jadi tidak ditulis dua kali.

import { toPng } from 'html-to-image'

// buatGambar: "memotret" satu elemen HTML (kertas struk) menjadi gambar PNG.
// Hasilnya berupa data URL (teks panjang berisi gambar) plus ukuran asli elemen dalam piksel layar.
export async function buatGambar(elemen) {
  // Tunggu font selesai dimuat. Kalau tidak, foto bisa terambil dengan font cadangan.
  // fonts.ready = janji ("promise") yang selesai setelah semua font siap.
  await document.fonts.ready

  const lebar = elemen.offsetWidth
  const tinggi = elemen.offsetHeight

  const dataUrl = await toPng(elemen, {
    pixelRatio: 2, // 2x lebih rapat supaya tajam di layar HP/retina
    cacheBust: true, // hindari gambar/font lama dari cache browser
    // tanpa backgroundColor: area di luar tepi bergerigi dibiarkan transparan
  })
  return { dataUrl, lebar, tinggi }
}

// namaBerkas: "{judul} {labelBulan}.{ekstensi}", hanya huruf, angka, spasi, titik, _ dan -.
// Karakter lain (/ \ : * ? " < > | emoji, dll.) dibuang. Kalau hasilnya kosong, pakai "struk".
export function namaBerkas(judul, labelBulan, ekstensi) {
  const mentah = `${judul} ${labelBulan}`
  // \p{L} = huruf apa pun (termasuk beraksen), \p{N} = angka; flag u mengaktifkannya.
  // ^ di dalam [] artinya "selain ini", jadi semua yang BUKAN karakter aman dibuang.
  const bersih = mentah
    .replace(/[^\p{L}\p{N} ._-]/gu, '')
    .replace(/\s+/g, ' ') // spasi berurutan jadi satu
    .replace(/^[ .]+|[ .]+$/g, '') // spasi/titik di ujung dibuang (Windows tidak suka)
  return `${bersih || 'struk'}.${ekstensi}`
}

// picuUnduh: membuat tautan <a download> sementara lalu mengkliknya, seperti menekan "simpan sebagai".
function picuUnduh(url, nama) {
  const a = document.createElement('a')
  a.href = url
  a.download = nama
  document.body.appendChild(a)
  a.click()
  a.remove()
}

// unduhPng: foto kertas lalu simpan sebagai .png
export async function unduhPng(elemen, judul, labelBulan) {
  const { dataUrl } = await buatGambar(elemen)
  picuUnduh(dataUrl, namaBerkas(judul, labelBulan, 'png'))
}

// unduhPdf: foto kertas lalu bungkus gambarnya di PDF satu halaman.
export async function unduhPdf(elemen, judul, labelBulan) {
  // import() dinamis: jsPDF baru diunduh browser saat fungsi ini jalan (tombol PDF diklik),
  // bukan saat halaman dibuka. Vite memisahkannya jadi berkas JS tersendiri.
  const [{ dataUrl, lebar, tinggi }, { jsPDF }] = await Promise.all([
    buatGambar(elemen),
    import('jspdf'),
  ])

  const margin = 16 // margin kecil di sekeliling kertas (satuan pt)
  const lebarHalaman = lebar + 2 * margin
  const tinggiHalaman = tinggi + 2 * margin

  // Ukuran halaman mengikuti rasio gambar, jadi struk memenuhi halaman tanpa terpotong.
  const pdf = new jsPDF({
    unit: 'pt',
    format: [lebarHalaman, tinggiHalaman],
    orientation: tinggiHalaman >= lebarHalaman ? 'portrait' : 'landscape',
  })

  // latar krem (--latar #f5f1e8 = rgb 245,241,232) supaya tepi bergerigi terlihat rapi
  pdf.setFillColor(245, 241, 232)
  pdf.rect(0, 0, lebarHalaman, tinggiHalaman, 'F')
  pdf.addImage(dataUrl, 'PNG', margin, margin, lebar, tinggi)

  pdf.save(namaBerkas(judul, labelBulan, 'pdf'))
}
