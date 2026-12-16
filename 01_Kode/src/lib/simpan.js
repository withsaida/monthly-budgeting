// Penyimpanan di localStorage (Iterasi 2). Satu key berisi semua "hitungan".
// Bentuk data:
//   { versi: 1, aktifId: "...", hitungan: [{ id, judul, bulan, tahun, daftar: [pos...], dibuat, diubah }] }
// Field lama yang tidak dikenal (mis. targetTabungan dari versi sebelumnya) diabaikan dan tidak disimpan ulang.
// Semua fungsi di sini aman: tidak ada yang melempar error ke pemanggil.

export const kunci = 'monthly-budgeting-v1'
// data yang tidak bisa dibaca dicadangkan ke sini sebelum ditimpa, supaya tidak hilang diam-diam
const kunciCadangan = 'monthly-budgeting-v1-cadangan'
const versiSekarang = 1

export const judulBawaan = 'Rencana Bulan Ini'
export const maksJudul = 30

const kategoriSah = ['pokok', 'sampingan', 'tabungan']
const satuanSah = ['tiap hari', 'per kali']

// id unik untuk hitungan. randomUUID hanya ada di halaman aman (https atau localhost),
// jadi ada cadangan sederhana kalau tidak tersedia.
function buatId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `h-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

// buat satu hitungan baru. Tanpa argumen: kosong, bulan dan tahun berjalan, judul bawaan.
export function buatHitungan({ judul = judulBawaan, bulan, tahun, daftar = [] } = {}) {
  const sekarang = new Date()
  const waktu = Date.now()
  return {
    id: buatId(),
    judul,
    bulan: bulan ?? sekarang.getMonth() + 1,
    tahun: tahun ?? sekarang.getFullYear(),
    daftar,
    dibuat: waktu,
    diubah: waktu,
  }
}

// id pos berikutnya yang pasti belum dipakai di hitungan mana pun
export function idPosBerikutnya(semuaHitungan) {
  let maks = 0
  for (const h of semuaHitungan) {
    for (const pos of h.daftar) {
      if (Number.isSafeInteger(pos.id) && pos.id > maks) maks = pos.id
    }
  }
  return maks + 1
}

// keadaan awal: satu hitungan kosong
function keadaanAwal() {
  const h = buatHitungan()
  return { aktifId: h.id, hitungan: [h] }
}

// ----- membersihkan data dari localStorage (bisa saja rusak atau diedit manual) -----

// pos valid atau null kalau bentuknya tidak masuk akal
function bersihkanPos(p) {
  if (!p || typeof p !== 'object') return null
  if (typeof p.nama !== 'string' || p.nama.trim() === '') return null
  if (!Number.isSafeInteger(p.nominal) || p.nominal <= 0) return null
  if (!kategoriSah.includes(p.kategori) || !satuanSah.includes(p.satuan)) return null
  const kali = Number.isSafeInteger(p.jumlahKali) && p.jumlahKali >= 1 ? p.jumlahKali : 1
  return {
    id: p.id,
    nama: p.nama,
    nominal: p.nominal,
    kategori: p.kategori,
    satuan: p.satuan,
    jumlahKali: kali,
  }
}

// hitungan valid atau null. `idPosBaru` = fungsi pemberi id pos baru kalau ada id yang bentrok.
function bersihkanHitungan(h, idPosBaru) {
  if (!h || typeof h !== 'object') return null
  if (typeof h.id !== 'string' || h.id === '') return null

  const sekarang = new Date()
  const waktu = Date.now()

  // pos: buang yang rusak, beri id baru kalau id-nya bukan angka atau kembar
  const dipakai = new Set()
  const daftar = []
  for (const mentah of Array.isArray(h.daftar) ? h.daftar : []) {
    const pos = bersihkanPos(mentah)
    if (!pos) continue
    if (!Number.isSafeInteger(pos.id) || pos.id < 1 || dipakai.has(pos.id)) {
      pos.id = idPosBaru()
    }
    dipakai.add(pos.id)
    daftar.push(pos)
  }

  const judul = typeof h.judul === 'string' ? h.judul.slice(0, maksJudul) : judulBawaan
  return {
    id: h.id,
    judul,
    bulan: Number.isInteger(h.bulan) && h.bulan >= 1 && h.bulan <= 12 ? h.bulan : sekarang.getMonth() + 1,
    tahun: Number.isInteger(h.tahun) && h.tahun >= 1900 && h.tahun <= 2200 ? h.tahun : sekarang.getFullYear(),
    daftar,
    dibuat: Number.isFinite(h.dibuat) ? h.dibuat : waktu,
    diubah: Number.isFinite(h.diubah) ? h.diubah : waktu,
  }
}

// simpan teks mentah yang tidak bisa dipakai ke key cadangan (gagal pun tidak apa-apa)
function cadangkan(mentah) {
  try {
    localStorage.setItem(kunciCadangan, mentah)
  } catch {
    // tidak ada yang bisa dilakukan; lanjut saja
  }
}

// muat: baca localStorage. Selalu mengembalikan { aktifId, hitungan (minimal satu) }, tidak pernah error.
export function muat() {
  let mentah = null
  try {
    mentah = localStorage.getItem(kunci)
  } catch {
    // penyimpanan diblokir browser: mulai kosong, di memori saja
    return keadaanAwal()
  }
  if (mentah === null) return keadaanAwal() // belum pernah menyimpan

  let data = null
  try {
    data = JSON.parse(mentah)
  } catch {
    data = null // bukan JSON yang sah
  }

  // rusak atau versi tak dikenal: cadangkan dulu, lalu mulai dari awal
  if (!data || typeof data !== 'object' || data.versi !== versiSekarang || !Array.isArray(data.hitungan)) {
    cadangkan(mentah)
    return keadaanAwal()
  }

  // penghitung id pos untuk memperbaiki id yang bentrok; mulai dari atas id terbesar yang ada
  let idPos = 0
  for (const h of data.hitungan) {
    for (const p of Array.isArray(h?.daftar) ? h.daftar : []) {
      if (Number.isSafeInteger(p?.id) && p.id > idPos) idPos = p.id
    }
  }
  const idPosBaru = () => ++idPos

  // bersihkan tiap hitungan; id hitungan yang kembar dibuang (yang pertama dipakai)
  const idTerlihat = new Set()
  const hitungan = []
  for (const mentahH of data.hitungan) {
    const h = bersihkanHitungan(mentahH, idPosBaru)
    if (!h || idTerlihat.has(h.id)) continue
    idTerlihat.add(h.id)
    hitungan.push(h)
  }
  if (hitungan.length === 0) return keadaanAwal()

  // aktifId tak ditemukan: pakai hitungan yang terakhir diubah
  let aktifId = data.aktifId
  if (!idTerlihat.has(aktifId)) {
    aktifId = [...hitungan].sort((a, b) => b.diubah - a.diubah)[0].id
  }
  return { aktifId, hitungan }
}

// tulis: simpan semuanya. true = berhasil, false = penyimpanan tidak tersedia atau penuh.
export function tulis({ aktifId, hitungan }) {
  try {
    localStorage.setItem(kunci, JSON.stringify({ versi: versiSekarang, aktifId, hitungan }))
    return true
  } catch {
    return false
  }
}
