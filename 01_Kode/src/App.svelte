<script>
  // import: ambil fungsi-fungsi dari berkas lib/format.js (I1-07, I1-08)
  import { formatRupiah, formatRibuan, bacaAngka } from './lib/format.js'
  // Struk.svelte: komponen kedua. Seperti kartu cetakan terpisah; App hanya menyerahkan datanya.
  import Struk from './lib/Struk.svelte'
  // simpan.js: baca/tulis localStorage. hitung.js: hitungan hari dan total (juga dipakai Riwayat).
  import { muat, tulis, buatHitungan, idPosBerikutnya, judulBawaan, maksJudul } from './lib/simpan.js'
  import { hariDalamBulan, hitungTotalPos, hitungTotalHitungan, bagiPersen, labelPersen } from './lib/hitung.js'

  // ----- hitungan: data utama aplikasi (Iterasi 2) -----
  // `semua` = daftar SEMUA hitungan, `aktifId` = hitungan yang sedang dibuka.
  // Dimuat dari localStorage sekali saat aplikasi dibuka; muat() tidak pernah error dan
  // selalu mengembalikan minimal satu hitungan.
  const awal = muat()
  let semua = $state(awal.hitungan)
  let aktifId = $state(awal.aktifId)

  // JAMINAN TIDAK SALING MENIMPA: judul, bulan, tahun, dan daftar pos TIDAK disalin ke variabel
  // terpisah. Semua dibaca dan diubah langsung lewat `aktif`, yaitu objek hitungan di dalam
  // `semua` yang id-nya = aktifId. Jadi hanya ada satu salinan data, dan setiap perubahan
  // otomatis jatuh ke hitungan yang sedang dibuka (tak mungkin masuk ke hitungan lain).
  let aktif = $derived(semua.find((h) => h.id === aktifId))

  // $state: nilai yang dipantau Svelte. Kalau berubah, tampilan ikut diperbarui.
  // Yang di bawah ini hanya isian formulir sementara, bukan data hitungan.
  let nama = $state('')
  let nominal = $state(null) // null = isian angka masih kosong
  let kategori = $state('pokok')
  let satuan = $state('tiap hari') // 'tiap hari' atau 'per kali' (I1-05)
  let jumlahKali = $state(1) // hanya dipakai kalau satuan = 'per kali'
  let pesan = $state('')
  let pesanJudul = $state('') // pesan validasi khusus kolom Judul struk
  let idSedangDiubah = $state(null) // null = mode tambah, angka = sedang mengubah pos itu
  let idKonfirmasiHapus = $state(null) // id hitungan yang sedang ditanya "Yakin hapus?"
  let penyimpananGagal = $state(false) // true = localStorage tidak tersedia atau penuh
  // halaman yang sedang tampil: 'input', 'cetak' (animasi), atau 'struk' (K46, I1-11).
  // Seperti saklar tiga posisi, tanpa router. Setelah refresh selalu mulai di 'input' (K46).
  let halaman = $state('input')
  // penghitung id pos; mulai di atas id terbesar yang sudah ada supaya tidak bentrok.
  // Tidak ditampilkan jadi tidak perlu $state
  let idBerikutnya = idPosBerikutnya(awal.hitungan)

  // pos hitungan aktif; untuk MEMBACA saja. Untuk mengubah, tulis lewat aktif.daftar
  let daftar = $derived(aktif.daftar)

  // ----- bulan dan tahun rencana (I1-04) -----
  const namaBulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ]
  const tahunSekarang = new Date().getFullYear()
  // 7 pilihan: tahun lalu sampai 5 tahun ke depan. Tahun hitungan aktif ikut dimasukkan
  // (dan diurutkan), supaya hitungan lama tetap tampil benar di dropdown.
  let daftarTahun = $derived(
    [...new Set([...Array.from({ length: 7 }, (_, i) => tahunSekarang - 1 + i), aktif.tahun])].sort(
      (a, b) => a - b,
    ),
  )

  // $derived: dihitung ulang otomatis setiap bulan atau tahun hitungan aktif berubah.
  let jumlahHari = $derived(hariDalamBulan(aktif.bulan, aktif.tahun))

  // total satu pos (I1-05). Dihitung setiap kali ditampilkan, tidak disimpan di data pos,
  // jadi angkanya ikut berubah saat bulan atau tahun diganti.
  function totalPos(pos) {
    return hitungTotalPos(pos, jumlahHari)
  }

  // judul yang dipakai di mana-mana: kalau kosong, pakai judul bawaan (tidak pernah kosong)
  function judulTampil(hitungan) {
    return hitungan.judul.trim() || judulBawaan
  }

  // ----- total per kategori dan keseluruhan (I1-06) -----
  const daftarKategori = ['pokok', 'sampingan', 'tabungan']

  // map: ubah tiap nama kategori menjadi satu baris ringkasan.
  // filter: ambil pos di kategori itu saja.
  // reduce: seperti celengan. Mulai dari 0, lalu total tiap pos dimasukkan satu per satu.
  // filter terakhir: kategori yang tidak punya pos dibuang.
  let ringkasan = $derived(
    daftarKategori
      .map((k) => {
        const isi = daftar.filter((pos) => pos.kategori === k)
        return {
          kategori: k,
          jumlahPos: isi.length,
          total: isi.reduce((celengan, pos) => celengan + totalPos(pos), 0),
        }
      })
      .filter((baris) => baris.jumlahPos > 0),
  )

  // total keseluruhan: celengan yang sama, tapi untuk semua pos di `daftar`
  let totalSemua = $derived(daftar.reduce((celengan, pos) => celengan + totalPos(pos), 0))

  // ----- persentase tiap kategori terhadap total alokasi (I3-02) -----
  // bagiPersen membagi 100 ke kategori sesuai nilainya (jumlah selalu tepat 100).
  // Hasilnya objek { pokok: '61%', ... }. Kalau total 0, bagiPersen mengembalikan [] dan
  // semua isinya null, jadi tidak ada persen yang tampil. Struk hanya menerima teks jadinya.
  let persenKategori = $derived.by(() => {
    const hasil = bagiPersen(ringkasan.map((baris) => baris.total))
    return Object.fromEntries(
      ringkasan.map((baris, i) => [baris.kategori, hasil.length > 0 ? labelPersen(hasil[i]) : null]),
    )
  })

  // ----- animasi mencetak (I1-11) -----
  const lamaCetak = 2900 // milidetik: sekitar 2,9 detik

  // dipanggil tombol Cetak struk. matchMedia menanyakan pengaturan perangkat;
  // kalau pengguna meminta gerak dikurangi, animasi dilewati.
  function cetakStruk() {
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    halaman = kurangiGerak ? 'struk' : 'cetak'
  }

  // $effect: kode yang jalan otomatis setiap nilai yang dibacanya berubah.
  // Di sini: begitu halaman jadi 'cetak', pasang timer. Fungsi yang di-return adalah "petugas
  // kebersihan": dijalankan sebelum effect jalan lagi atau saat komponen dibuang, jadi timer
  // lama dibatalkan dan tidak menggeser halaman di waktu yang salah.
  $effect(() => {
    if (halaman === 'cetak') {
      const timer = setTimeout(() => (halaman = 'struk'), lamaCetak)
      return () => clearTimeout(timer)
    }
  })

  // ----- data untuk struk (I1-09) -----
  // teks "Januari 2026" untuk kepala struk
  let labelBulan = $derived(`${namaBulan[aktif.bulan - 1]} ${aktif.tahun}`)
  let judulStruk = $derived(judulTampil(aktif))

  // ----- simpan otomatis (Iterasi 2) -----
  // "Tanda isi" tiap hitungan (judul, bulan, tahun, pos) pada penyimpanan terakhir.
  // Dipakai untuk tahu hitungan mana yang BENAR-BENAR berubah, supaya `diubah` hanya
  // diperbarui untuk hitungan itu. Membuka hitungan lain tidak mengubah `diubah`.
  const tandaIsi = new Map()
  const buatTanda = (h) => JSON.stringify([h.judul, h.bulan, h.tahun, h.daftar])
  for (const h of awal.hitungan) tandaIsi.set(h.id, buatTanda(h)) // data awal dari muat()

  // $effect: jalan sekali di awal, lalu setiap ada data hitungan mana pun yang berubah.
  // Yang disimpan selalu SELURUH daftar hitungan, tiap hitungan di dalam objeknya sendiri
  // (per id), jadi isi satu hitungan tidak bisa menggantikan hitungan lain.
  $effect(() => {
    const sekarang = Date.now()
    const idAda = new Set()
    for (const h of semua) {
      idAda.add(h.id)
      const tanda = buatTanda(h)
      const lama = tandaIsi.get(h.id)
      // lama === undefined: hitungan baru dibuat (diubah sudah terisi), cukup dicatat
      if (lama !== undefined && lama !== tanda) {
        h.diubah = sekarang
      }
      tandaIsi.set(h.id, tanda)
    }
    // lupakan catatan hitungan yang sudah dihapus
    for (const id of tandaIsi.keys()) {
      if (!idAda.has(id)) tandaIsi.delete(id)
    }
    // $state.snapshot: salinan biasa dari data (bukan proxy Svelte) supaya bisa di-JSON-kan
    penyimpananGagal = !tulis({ aktifId, hitungan: $state.snapshot(semua) })
  })

  // ----- judul struk (Tahap 3) -----
  // dipanggil setiap isi kolom Judul berubah. Lebih dari 30 karakter dipotong + diberi pesan.
  function ketikJudul(event) {
    const kolom = event.target
    if (kolom.value.length > maksJudul) {
      kolom.value = kolom.value.slice(0, maksJudul)
      pesanJudul = `Judul struk maksimal ${maksJudul} karakter`
    } else {
      pesanJudul = ''
    }
    aktif.judul = kolom.value // langsung ke hitungan aktif
  }

  // ----- riwayat dan berpindah hitungan (Tahap 4) -----
  // satu baris Riwayat per hitungan, yang terakhir diubah paling atas.
  // [...semua] menyalin dulu karena sort mengubah urutan aslinya.
  let riwayat = $derived(
    [...semua]
      .sort((a, b) => b.diubah - a.diubah)
      .map((h) => ({
        id: h.id,
        judul: judulTampil(h),
        label: `${namaBulan[h.bulan - 1]} ${h.tahun}`,
        jumlahPos: h.daftar.length,
        total: hitungTotalHitungan(h),
        waktu: new Date(h.diubah).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      })),
  )

  // jadikan hitungan `id` aktif. Isian formulir, mode ubah, dan pesan error dibersihkan
  // supaya sisa dari hitungan sebelumnya tidak terbawa.
  function pindahKe(id) {
    aktifId = id
    batal() // reset mode ubah, isian form, dan pesan formulir
    pesanJudul = ''
    idKonfirmasiHapus = null
  }

  function hitunganBaru() {
    const h = buatHitungan()
    semua.push(h)
    pindahKe(h.id)
  }

  // salinan hitungan aktif; pos disalin dengan id baru. "tiap hari" otomatis mengikuti
  // jumlah hari bulannya karena totalnya dihitung ulang, bukan disimpan.
  function gandakan() {
    const akhiran = ' (salinan)'
    let dasar = judulTampil(aktif)
    // judul dijaga tetap maksimal 30 karakter
    if (dasar.length + akhiran.length > maksJudul) {
      dasar = dasar.slice(0, maksJudul - akhiran.length).trimEnd()
    }
    const salinanPos = $state.snapshot(aktif.daftar).map((pos) => ({ ...pos, id: idBerikutnya++ }))
    const h = buatHitungan({
      judul: dasar + akhiran,
      bulan: aktif.bulan,
      tahun: aktif.tahun,
      daftar: salinanPos,
    })
    semua.push(h)
    pindahKe(h.id)
  }

  function hapusHitungan(id) {
    const sisa = semua.filter((h) => h.id !== id)
    if (id !== aktifId) {
      semua = sisa // yang dihapus bukan yang sedang dibuka: cukup buang
    } else if (sisa.length === 0) {
      // tidak ada sisa: buat satu hitungan kosong
      const h = buatHitungan()
      semua = [h]
      pindahKe(h.id)
    } else {
      // buka hitungan terbaru (diubah paling akhir) di antara sisanya
      semua = sisa
      pindahKe([...sisa].sort((a, b) => b.diubah - a.diubah)[0].id)
    }
    idKonfirmasiHapus = null
  }

  // rincian satu pos untuk struk, contoh "31 x Rp 20.000"
  function rincianStruk(pos) {
    const kali = pos.satuan === 'tiap hari' ? jumlahHari : pos.jumlahKali
    return `${kali} x ${formatRupiah(pos.nominal)}`
  }

  // kelompok: `ringkasan` (hanya kategori yang punya pos) ditambah daftar pos tiap kategori.
  // Angkanya tetap dari totalPos dan ringkasan, tidak dihitung ulang di tempat lain.
  let kelompok = $derived(
    ringkasan.map((baris) => ({
      kategori: baris.kategori,
      subtotal: baris.total,
      persen: persenKategori[baris.kategori], // teks seperti "61%" atau "<1%", null kalau tak ada
      pos: daftar
        .filter((pos) => pos.kategori === baris.kategori)
        .map((pos) => ({
          data: pos, // pos aslinya, dipakai tombol Ubah
          nama: pos.nama,
          rincian: rincianStruk(pos),
          total: totalPos(pos),
        })),
    })),
  )

  // ----- kolom Nominal bertitik (I1-08) -----
  const maksDigit = 12 // sampai 999 miliar, masih aman dihitung JavaScript

  // dipanggil setiap kali isi kolom Nominal berubah.
  // `event` seperti surat laporan kejadian; event.target = kolom yang sedang diketik.
  function ketikNominal(event) {
    const kolom = event.target
    const angka = bacaAngka(kolom.value)

    // Catat posisi kursor SEBELUM teks ditulis ulang. Seperti pembatas buku, tapi patokannya
    // "sesudah digit ke berapa", bukan "posisi ke berapa", karena titik bisa bertambah atau berkurang.
    // selectionStart = posisi kursor; slice mengambil teks di kirinya.
    let digitDiKiri = hitungDigit(kolom.value.slice(0, kolom.selectionStart))

    if (angka !== null && String(angka).length > maksDigit) {
      pesan = 'Nominal maksimal 12 digit' // ditolak: `nominal` tetap nilai lama
      // digit yang ditolak tidak jadi masuk, jadi tidak ikut dihitung
      digitDiKiri -= hitungDigit(kolom.value) - hitungDigit(formatRibuan(nominal))
    } else {
      // nol di depan ikut terbuang ("05" jadi "5"), jadi jangan ikut dihitung juga
      if (angka !== null) {
        digitDiKiri -= hitungDigit(kolom.value) - String(angka).length
      }
      nominal = angka
    }

    // Tulis ulang teks kolom sendiri. Kalau `nominal` tidak berubah (misalnya yang diketik huruf),
    // Svelte merasa tidak ada yang perlu diperbarui, jadi hurufnya akan tertinggal di kolom.
    kolom.value = formatRibuan(nominal)

    // setSelectionRange(awal, akhir): taruh kursor. Awal = akhir berarti tidak ada teks yang diblok.
    const posisi = posisiSetelahDigit(kolom.value, digitDiKiri)
    kolom.setSelectionRange(posisi, posisi)
  }

  // dipanggil SEBELUM ketikan masuk ke kolom, seperti satpam di pintu (K42).
  // event.data = karakter yang mau masuk.
  function cegahPecahan(event) {
    // teks tempelan tidak dicegat: cukup dibersihkan oleh ketikNominal
    if (event.inputType === 'insertFromPaste') {
      return
    }
    if (event.data === '.' || event.data === ',') {
      event.preventDefault() // tolak: karakternya tidak jadi masuk
      pesan = 'Nominal harus bilangan bulat'
    }
  }

  // berapa banyak digit di dalam teks (titik dan huruf tidak dihitung)
  function hitungDigit(teks) {
    return teks.replace(/\D/g, '').length
  }

  // cari posisi tepat setelah digit ke-`jumlah`, seperti menghitung anak tangga dan melewati bordesnya (titik)
  function posisiSetelahDigit(teks, jumlah) {
    let posisi = 0
    let terhitung = 0
    while (posisi < teks.length && terhitung < jumlah) {
      if (teks[posisi] !== '.') {
        terhitung += 1
      }
      posisi += 1
    }
    return posisi
  }

  function kosongkanFormulir() {
    pesan = ''
    nama = ''
    nominal = null
    jumlahKali = 1
  }

  // isi formulir dengan data pos yang mau diubah
  function mulaiUbah(pos) {
    idSedangDiubah = pos.id
    nama = pos.nama
    nominal = pos.nominal
    kategori = pos.kategori
    satuan = pos.satuan
    jumlahKali = pos.jumlahKali
    pesan = ''
  }

  // keluar dari mode ubah, kembali ke mode tambah
  function batal() {
    idSedangDiubah = null
    kategori = 'pokok'
    satuan = 'tiap hari'
    kosongkanFormulir()
  }

  function hapus(id) {
    // ========== BAGIANMU MULAI DI SINI ==========
    // Langkah 1: buang pos yang id-nya sama dengan `id` dari `daftar`
    aktif.daftar = aktif.daftar.filter((pos) => pos.id !== id) // simpan semua pos selain yang diklik

    // Langkah 2: kalau pos itu sedang diubah, kembali ke mode tambah
    if (id === idSedangDiubah){
      batal()
    }
    // ========== BAGIANMU SELESAI DI SINI =========
  }

  function form(event) {
    event.preventDefault() // cegah browser memuat ulang halaman saat formulir dikirim

    // === BAGIANMU: pengecekan ===
    if (nama.trim() === ''){
      pesan = 'Nama pos belum diisi'
      return
    }

    if (!(nominal > 0)){
      pesan = 'Nominal harus lebih dari 0'
      return
    }

    // Jumlah kali hanya dicek untuk 'per kali'. Kolom kosong (null) dan pecahan juga ditolak.
    if (satuan === 'per kali' && !(Number.isInteger(jumlahKali) && jumlahKali >= 1)) {
      pesan = 'Jumlah kali harus bilangan bulat minimal 1'
      return
    }

    // untuk 'tiap hari', Jumlah kali disimpan sebagai 1 supaya tidak ada angka tersembunyi
    const kaliDisimpan = satuan === 'per kali' ? jumlahKali : 1

    // tolak nama kembar: huruf besar/kecil dan spasi di ujung diabaikan
    const namaBaru = nama.trim().toLowerCase()
    // some: true kalau minimal satu pos memenuhi syarat.
    // p.id !== idSedangDiubah: pos yang sedang diubah tidak dibandingkan dengan dirinya sendiri.
    // Di mode tambah idSedangDiubah = null, jadi semua pos ikut dibandingkan.
    const sudahAda = daftar.some(
      (p) => p.id !== idSedangDiubah && p.nama.toLowerCase() === namaBaru,
    )
    if (sudahAda) {
      pesan = 'Nama pos sudah ada'
      return
    }

    if (idSedangDiubah === null) {
      // mode tambah
      aktif.daftar.push({
        id: idBerikutnya,
        nama: nama.trim(),
        nominal: nominal,
        kategori: kategori,
        satuan: satuan,
        jumlahKali: kaliDisimpan,
      })
      idBerikutnya += 1
      kosongkanFormulir()
    } else {
      // mode ubah: find mencari satu pos yang id-nya cocok, lalu isinya diperbarui
      const pos = aktif.daftar.find((p) => p.id === idSedangDiubah)
      pos.nama = nama.trim()
      pos.nominal = nominal
      pos.kategori = kategori
      pos.satuan = satuan
      pos.jumlahKali = kaliDisimpan
      batal() // selesai menyimpan, kembali ke mode tambah
    }
  }
</script>

{#if halaman === 'input'}
  <div class="wadah">
    <header class="kepala">
      <div class="merek">
        <div class="logo" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
            <path d="M9 8h6M9 12h6" />
          </svg>
        </div>
        <div>
          <h1>Monthly Budgeting</h1>
          <p class="subjudul">Rencana uang saku bulanan</p>
        </div>
      </div>

      <!-- kapsul: bulan, tahun, dan jumlah hari. Tetap dua <select> yang sama seperti sebelumnya -->
      <div class="kapsul">
        <select aria-label="Bulan" bind:value={aktif.bulan}>
          <!-- i mulai dari 0, sedangkan nomor bulan mulai dari 1 -->
          {#each namaBulan as namanya, i}
            <!-- value={...} dengan kurung kurawal: nilainya tetap angka, bukan teks -->
            <option value={i + 1}>{namanya}</option>
          {/each}
        </select>
        <select aria-label="Tahun" bind:value={aktif.tahun}>
          {#each daftarTahun as t}
            <option value={t}>{t}</option>
          {/each}
        </select>
        <span class="hari">{jumlahHari} hari</span>
      </div>
    </header>

    {#if penyimpananGagal}
      <p class="catatan-simpan" role="status">Penyimpanan browser tidak tersedia, data tidak akan bertahan</p>
    {/if}

    <!-- Riwayat: <details> bawaan HTML = bagian buka-tutup tanpa JavaScript tambahan.
         Satu kartu selebar halaman, jadi sama di laptop dan HP; tertutup hanya makan satu baris. -->
    <details class="kartu riwayat">
      <summary>Riwayat <span class="jumlah-riwayat">{semua.length}</span></summary>

      <div class="aksi-buat">
        <button type="button" class="kecil" onclick={hitunganBaru}>Hitungan baru</button>
        <button type="button" class="kecil" onclick={gandakan}>Gandakan</button>
      </div>

      <ul class="daftar-riwayat">
        {#each riwayat as r (r.id)}
          <li class="baris-riwayat" class:aktif={r.id === aktifId}>
            <div class="info-riwayat">
              <span class="judul-riwayat">
                {r.judul}
                {#if r.id === aktifId}<span class="tanda-aktif">Aktif</span>{/if}
              </span>
              <span class="meta-riwayat">{r.label} · {r.jumlahPos} pos · {formatRupiah(r.total)}</span>
              <span class="meta-riwayat">Diubah {r.waktu}</span>
            </div>
            <div class="aksi-riwayat">
              <!-- konfirmasi hapus dua langkah, tanpa window.confirm -->
              {#if idKonfirmasiHapus === r.id}
                <span class="tanya">Yakin hapus?</span>
                <button type="button" class="kecil bahaya" onclick={() => hapusHitungan(r.id)}>Ya</button>
                <button type="button" class="kecil" onclick={() => (idKonfirmasiHapus = null)}>Batal</button>
              {:else}
                {#if r.id !== aktifId}
                  <button type="button" class="kecil" onclick={() => pindahKe(r.id)}>Buka</button>
                {/if}
                <button type="button" class="kecil" onclick={() => (idKonfirmasiHapus = r.id)}>Hapus</button>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    </details>

    <div class="badan">
      <section class="kartu kolom-kiri">
        <h2>{idSedangDiubah === null ? 'Tambah pos' : 'Ubah pos'}</h2>

        <!-- novalidate: matikan gelembung peringatan bawaan browser, kita pakai pesan sendiri -->
        <form onsubmit={form} novalidate>
          <!-- bind:value: isian dan variabel selalu sama, dua arah -->
          <label>
            <span class="label">Nama pos</span>
            <input type="text" bind:value={nama} />
          </label>
          <!-- Kolom ini satu arah, tanpa bind: `nominal` -> teks lewat value, ketikan -> `nominal` lewat oninput.
               Seperti label harga: isinya disalin dari `nominal`, bukan sumber datanya.
               inputmode="numeric": di ponsel yang muncul papan angka. -->
          <label>
            <span class="label">Nominal (Rp)</span>
            <input
              type="text"
              inputmode="numeric"
              value={formatRibuan(nominal)}
              onbeforeinput={cegahPecahan}
              oninput={ketikNominal}
            />
          </label>
          <label>
            <span class="label">Kategori</span>
            <select bind:value={kategori}>
              <option value="pokok">pokok</option>
              <option value="sampingan">sampingan</option>
              <option value="tabungan">tabungan</option>
            </select>
          </label>
          <label>
            <span class="label">Satuan</span>
            <select bind:value={satuan}>
              <option value="tiap hari">Tiap hari</option>
              <option value="per kali">Per kali</option>
            </select>
          </label>
          <!-- {#if}: kolom ini hanya ada di halaman kalau satuannya per kali -->
          {#if satuan === 'per kali'}
            <label>
              <span class="label">Jumlah kali</span>
              <input type="number" bind:value={jumlahKali} />
            </label>
          {/if}
          {#if idSedangDiubah === null}
            <button type="submit" class="utama">Tambah</button>
          {:else}
            <button type="submit" class="utama">Simpan</button>
            <!-- type="button": supaya Batal tidak ikut mengirim formulir -->
            <button type="button" class="batal" onclick={batal}>Batal</button>
          {/if}
        </form>

        {#if pesan}
          <p class="pesan" role="alert">{pesan}</p>
        {/if}
      </section>

      <div class="kolom-kanan">
        <section class="kartu">
          <!-- Judul struk: satu arah ke judul hitungan aktif (value + oninput, tanpa bind),
               supaya batas 30 karakter bisa dipotong sendiri -->
          <label class="judul-struk">
            <span class="label">Judul struk</span>
            <input
              type="text"
              placeholder={judulBawaan}
              value={aktif.judul}
              oninput={ketikJudul}
            />
          </label>
          {#if pesanJudul}
            <p class="pesan pesan-judul" role="alert">{pesanJudul}</p>
          {/if}

          <h2>Daftar pos</h2>
          <!-- satu kelompok per kategori yang punya pos (K40): kategori kosong tidak muncul -->
          {#each kelompok as grup (grup.kategori)}
            <div class="grup">
              <div class="judul-grup">
                <span class="titik" style:background="var(--kat-{grup.kategori})"></span>
                <span class="nama-kat">{grup.kategori}</span>
                <span class="subtotal">{formatRupiah(grup.subtotal)}</span>
              </div>
              <ul>
                <!-- {#each}: buat satu <li> untuk setiap pos di dalam kategori ini -->
                {#each grup.pos as item (item.data.id)}
                  <li class="baris-pos">
                    <span class="nama">{item.nama}</span>
                    <span class="rincian">
                      {#if item.data.satuan === 'tiap hari'}
                        {formatRupiah(item.data.nominal)} x {jumlahHari} hari
                      {:else}
                        {formatRupiah(item.data.nominal)} x {item.data.jumlahKali} kali
                      {/if}
                    </span>
                    <span class="total">{formatRupiah(item.total)}</span>
                    <!-- Ubah dan Hapus satu kelompok: tidak pernah terpisah baris -->
                    <div class="aksi-pos">
                      <button class="ikon" aria-label="Ubah {item.nama}" onclick={() => mulaiUbah(item.data)}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
                        </svg>
                      </button>
                      <button class="ikon" aria-label="Hapus {item.nama}" onclick={() => hapus(item.data.id)}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="M6 6l1 14h10l1-14" />
                          <path d="M10 11v5M14 11v5" />
                        </svg>
                      </button>
                    </div>
                  </li>
                {/each}
              </ul>
            </div>
          {/each}
        </section>

        <!-- panel ringkasan: angka hanya tampil kalau ada pos, jadi tidak pernah muncul "Total: 0" -->
        <section class="panel">
          {#if daftar.length > 0}
            <p class="panel-label">Total alokasi {labelBulan}</p>
            <p class="panel-total">{formatRupiah(totalSemua)}</p>
            <ul class="panel-rinci">
              {#each ringkasan as baris (baris.kategori)}
                <li>
                  <span class="titik" style:background="var(--kat-{baris.kategori})"></span>
                  <!-- persen di samping nama kategori, lebih pudar dari nominal; tidak ada kalau total 0 -->
                  <span class="panel-kat">
                    {baris.kategori}
                    {#if persenKategori[baris.kategori]}<span class="panel-persen">{persenKategori[baris.kategori]}</span>{/if}
                  </span>
                  <span>{formatRupiah(baris.total)}</span>
                </li>
              {/each}
            </ul>
          {/if}
          <button class="cetak" disabled={daftar.length === 0} onclick={cetakStruk}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 9V3h12v6" />
              <rect x="3" y="9" width="18" height="9" rx="2" />
              <path d="M7 14h10v7H7z" />
            </svg>
            Cetak struk
          </button>
        </section>
      </div>
    </div>
  </div>
{:else}
  <!-- halaman 'cetak' dan 'struk' memakai satu Struk yang sama; mencetak = true hanya saat animasi -->
  <Struk
    judul={judulStruk}
    {labelBulan}
    {kelompok}
    {totalSemua}
    mencetak={halaman === 'cetak'}
    onkembali={() => (halaman = 'input')}
  />
{/if}

<!-- <style> di komponen ini hanya berlaku untuk markup App.svelte. Warna dan jarak diambil dari
     variabel di app.css (var(--nama)), seperti mengambil cat dari satu rak yang sama. -->
<style>
  .wadah {
    max-width: 1040px;
    margin: 0 auto;
    padding: var(--j6) var(--j5) var(--j8);
  }

  /* kepala */
  .kepala {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--j4);
    margin-bottom: var(--j6);
  }
  .merek {
    display: flex;
    align-items: center;
    gap: var(--j3);
  }
  .logo {
    width: 44px;
    height: 44px;
    flex: none;
    display: grid;
    place-items: center;
    background: var(--hijau);
    border-radius: var(--sudut-tombol);
  }
  h1 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
  }
  .subjudul {
    margin: 0;
    font-size: 13px;
    color: var(--teks-pudar);
  }

  /* kapsul bulan dan tahun */
  .kapsul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--j2);
    padding: var(--j1) var(--j2);
    background: var(--kartu);
    border: 1.5px solid var(--garis);
    border-radius: 999px;
  }
  .kapsul select {
    min-height: 44px;
    padding: 0 var(--j2);
    border: none;
    background: transparent;
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    color: var(--teks);
    cursor: pointer;
  }
  .hari {
    padding: var(--j1) var(--j3);
    background: var(--hijau-muda);
    color: var(--hijau-muda-teks);
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
  }

  /* badan: dua kolom yang bertumpuk sendiri di layar sempit */
  .badan {
    display: flex;
    flex-wrap: wrap;
    gap: var(--j5);
    align-items: flex-start;
  }
  .kolom-kiri {
    flex: 1 1 320px;
    min-width: 0;
  }
  .kolom-kanan {
    flex: 1.5 1 420px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--j5);
  }

  .kartu {
    background: var(--kartu);
    border-radius: var(--sudut-kartu);
    box-shadow: var(--bayangan);
    padding: var(--j6);
  }
  h2 {
    margin: 0 0 var(--j4);
    font-size: 16px;
    font-weight: 700;
  }

  /* formulir */
  form {
    display: flex;
    flex-direction: column;
    gap: var(--j4);
  }
  label {
    display: flex;
    flex-direction: column;
    gap: var(--j2);
  }
  .label {
    font-size: 13px;
    font-weight: 600;
    color: var(--teks-pudar);
  }
  /* 16px: di bawah itu iOS Safari memperbesar layar otomatis saat kolom difokuskan */
  form input,
  form select {
    width: 100%;
    min-height: 48px;
    padding: 0 var(--j4);
    background: var(--kartu);
    border: 1.5px solid var(--garis);
    border-radius: var(--sudut-kolom);
    font: inherit;
    font-size: 16px;
    color: var(--teks);
  }
  form button {
    min-height: 52px;
    border-radius: var(--sudut-tombol);
    font: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
  }
  .utama {
    background: var(--hijau);
    border: none;
    color: #fff;
  }
  .batal {
    background: var(--kartu);
    border: 1.5px solid var(--garis);
    color: var(--teks);
  }
  .pesan {
    margin: var(--j4) 0 0;
    font-size: 13px;
    font-weight: 600;
    color: var(--kat-sampingan);
  }

  /* daftar per kategori */
  .grup + .grup {
    margin-top: var(--j5);
  }
  .judul-grup {
    display: flex;
    align-items: center;
    gap: var(--j2);
    margin-bottom: var(--j2);
  }
  .titik {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .nama-kat {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .subtotal {
    margin-left: auto;
    font-size: 13px;
    font-weight: 600;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .grup ul {
    display: flex;
    flex-direction: column;
    gap: var(--j2);
  }
  /* .grup jadi "wadah ukuran": aturan @container di bawah mengukur lebar daftar, bukan jendela.
     Jadi tata letak baris mengikuti lebar kartu (satu atau dua kolom), bukan lebar layar. */
  .grup {
    container-type: inline-size;
  }
  /* grid: tiap elemen punya tempat tetap. Beda dengan flex-wrap, tombol tidak bisa
     "terlempar" sendirian ke baris bawah. Bawaan = layar lebar, satu baris. */
  .baris-pos {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) auto auto;
    grid-template-areas: 'nama rincian total aksi';
    align-items: center;
    gap: var(--j1) var(--j3);
    padding: var(--j3) var(--j4);
    background: var(--baris-pos);
    border-radius: var(--sudut-tombol);
  }
  .nama {
    grid-area: nama;
    min-width: 0; /* boleh menyusut, nama panjang patah baris */
    font-size: 15px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .rincian {
    grid-area: rincian;
    min-width: 0;
    font-size: 13px;
    color: var(--teks-pudar);
  }
  .total {
    grid-area: total;
    text-align: right;
    white-space: nowrap;
    font-size: 15px;
    font-weight: 700;
  }
  /* kelompok tombol: lebarnya tetap (kolom auto) dan tidak bisa menyusut */
  .aksi-pos {
    grid-area: aksi;
    /* rata kanan di semua baris: di mode sempit kolomnya ikut selebar .total, jadi tanpa ini
       tombol menempel di kiri kolom dan posisinya bergeser-geser antar baris */
    justify-self: end;
    display: flex;
    flex-shrink: 0;
    flex-wrap: nowrap;
  }
  /* sedang (kartu dua kolom): rincian turun ke baris kedua di bawah nama; tombol tetap di baris 1 */
  @container (max-width: 520px) {
    .baris-pos {
      grid-template-columns: minmax(0, 1fr) auto auto;
      grid-template-areas:
        'nama total aksi'
        'rincian rincian rincian';
    }
  }
  /* sempit (HP): nama + tombol di baris 1, rincian + total di baris 2 */
  @container (max-width: 340px) {
    .baris-pos {
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas:
        'nama aksi'
        'rincian total';
    }
  }
  .ikon {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    padding: 0;
    background: none;
    border: none;
    color: var(--teks);
    cursor: pointer;
  }

  /* judul struk */
  .judul-struk {
    margin-bottom: var(--j4);
  }
  .judul-struk input {
    width: 100%;
    min-height: 48px;
    padding: 0 var(--j4);
    background: var(--kartu);
    border: 1.5px solid var(--garis);
    border-radius: var(--sudut-kolom);
    font: inherit;
    font-size: 16px;
    color: var(--teks);
  }
  .pesan-judul {
    margin: calc(-1 * var(--j2)) 0 var(--j4);
  }

  /* catatan kalau localStorage tidak bisa dipakai */
  .catatan-simpan {
    margin: 0 0 var(--j5);
    padding: var(--j3) var(--j4);
    background: var(--baris-pos);
    border-radius: var(--sudut-tombol);
    font-size: 13px;
    font-weight: 600;
    color: var(--kat-sampingan);
  }

  /* riwayat */
  .riwayat {
    margin-bottom: var(--j5);
    padding: var(--j2) var(--j6);
  }
  summary {
    min-height: 44px;
    display: flex;
    align-items: center;
    gap: var(--j2);
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
  }
  .jumlah-riwayat {
    padding: 0 var(--j2);
    background: var(--hijau-muda);
    color: var(--hijau-muda-teks);
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
  }
  .aksi-buat {
    display: flex;
    flex-wrap: wrap;
    gap: var(--j2);
    margin: var(--j2) 0 var(--j4);
  }
  .kecil {
    min-height: 44px;
    padding: 0 var(--j4);
    background: var(--kartu);
    border: 1.5px solid var(--garis);
    border-radius: var(--sudut-tombol);
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    color: var(--teks);
    cursor: pointer;
  }
  .bahaya {
    background: var(--kat-sampingan);
    border-color: var(--kat-sampingan);
    color: #fff;
  }
  .daftar-riwayat {
    display: flex;
    flex-direction: column;
    gap: var(--j2);
    margin-bottom: var(--j4);
  }
  .baris-riwayat {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--j2) var(--j4);
    padding: var(--j3) var(--j4);
    background: var(--baris-pos);
    border: 1.5px solid transparent;
    border-radius: var(--sudut-tombol);
  }
  .baris-riwayat.aktif {
    border-color: var(--hijau);
  }
  .info-riwayat {
    flex: 1 1 200px;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .judul-riwayat {
    font-size: 15px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .tanda-aktif {
    margin-left: var(--j2);
    padding: 0 var(--j2);
    background: var(--hijau);
    color: #fff;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }
  .meta-riwayat {
    font-size: 13px;
    color: var(--teks-pudar);
  }
  .aksi-riwayat {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--j2);
  }
  .tanya {
    font-size: 13px;
    font-weight: 600;
  }
  .kecil:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--fokus);
  }

  /* panel ringkasan gelap */
  .panel {
    background: var(--gelap);
    color: #fff;
    border-radius: var(--sudut-kartu);
    padding: var(--j6);
  }
  .panel-label {
    margin: 0;
    font-size: 13px;
    color: var(--teks-gelap-1);
  }
  .panel-total {
    margin: var(--j1) 0 var(--j4);
    font-size: 32px;
    font-weight: 700;
    overflow-wrap: anywhere;
  }
  .panel-rinci {
    display: flex;
    flex-direction: column;
    gap: var(--j2);
    margin-bottom: var(--j5);
    font-size: 14px;
    color: var(--teks-gelap-2);
  }
  .panel-rinci li {
    display: flex;
    align-items: center;
    gap: var(--j2);
  }
  .panel-kat {
    margin-right: auto;
  }
  .panel-persen {
    margin-left: var(--j1);
    color: #9fb0a7; /* lebih pudar dari nominal (--teks-gelap-2) */
  }
  .cetak {
    width: 100%;
    min-height: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--j2);
    background: var(--kuning);
    color: var(--teks);
    border: none;
    border-radius: var(--sudut-tombol);
    font: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
  }
  .cetak:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>
