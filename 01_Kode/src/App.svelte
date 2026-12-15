<script>
  // import: ambil fungsi-fungsi dari berkas lib/format.js (I1-07, I1-08)
  import { formatRupiah, formatRibuan, bacaAngka } from './lib/format.js'

  // $state: nilai yang dipantau Svelte. Kalau berubah, tampilan ikut diperbarui.
  let nama = $state('')
  let nominal = $state(null) // null = isian angka masih kosong
  let kategori = $state('pokok')
  let satuan = $state('tiap hari') // 'tiap hari' atau 'per kali' (I1-05)
  let jumlahKali = $state(1) // hanya dipakai kalau satuan = 'per kali'
  let pesan = $state('')
  let daftar = $state([])
  let idSedangDiubah = $state(null) // null = mode tambah, angka = sedang mengubah pos itu
  let idBerikutnya = 1 // penghitung id, tidak ditampilkan jadi tidak perlu $state

  // ----- bulan dan tahun rencana (I1-04) -----
  const namaBulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ]
  const hariIni = new Date()
  const tahunSekarang = hariIni.getFullYear()
  // 7 pilihan: tahun lalu sampai 5 tahun ke depan
  const daftarTahun = Array.from({ length: 7 }, (_, i) => tahunSekarang - 1 + i)

  let bulan = $state(hariIni.getMonth() + 1) // getMonth() mulai dari 0, jadi ditambah 1
  let tahun = $state(tahunSekarang)

  // $derived: dihitung ulang otomatis setiap `bulan` atau `tahun` berubah.
  // Di Date, bulan dihitung dari 0, jadi `bulan` kita (1-12) menunjuk ke bulan BERIKUTNYA.
  // Hari ke-0 = sehari sebelum tanggal 1 = hari terakhir bulan yang kita pilih.
  let jumlahHari = $derived(new Date(tahun, bulan, 0).getDate())

  // total satu pos (I1-05). Dihitung setiap kali ditampilkan, tidak disimpan di data pos,
  // jadi angkanya ikut berubah saat bulan atau tahun diganti.
  function totalPos(pos) {
    if (pos.satuan === 'tiap hari') {
      return pos.nominal * jumlahHari
    }
    return pos.nominal * pos.jumlahKali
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
    daftar = daftar.filter((pos) => pos.id !== id) // simpan semua pos selain yang diklik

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
      daftar.push({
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
      const pos = daftar.find((p) => p.id === idSedangDiubah)
      pos.nama = nama.trim()
      pos.nominal = nominal
      pos.kategori = kategori
      pos.satuan = satuan
      pos.jumlahKali = kaliDisimpan
      batal() // selesai menyimpan, kembali ke mode tambah
    }
  }
</script>

<h1>Monthly Budgeting</h1>

<label>
  Bulan
  <select bind:value={bulan}>
    <!-- i mulai dari 0, sedangkan nomor bulan mulai dari 1 -->
    {#each namaBulan as namanya, i}
      <!-- value={...} dengan kurung kurawal: nilainya tetap angka, bukan teks -->
      <option value={i + 1}>{namanya}</option>
    {/each}
  </select>
</label>
<label>
  Tahun
  <select bind:value={tahun}>
    {#each daftarTahun as t}
      <option value={t}>{t}</option>
    {/each}
  </select>
</label>
<p>{namaBulan[bulan - 1]} {tahun}: {jumlahHari} hari</p>

<!-- novalidate: matikan gelembung peringatan bawaan browser, kita pakai pesan sendiri -->
<form onsubmit={form} novalidate>
  <!-- bind:value: isian dan variabel selalu sama, dua arah -->
  <label>Nama pos <input type="text" bind:value={nama} /></label>
  <!-- Kolom ini satu arah, tanpa bind: `nominal` -> teks lewat value, ketikan -> `nominal` lewat oninput.
       Seperti label harga: isinya disalin dari `nominal`, bukan sumber datanya.
       inputmode="numeric": di ponsel yang muncul papan angka. -->
  <label>
    Nominal (Rp)
    <input
      type="text"
      inputmode="numeric"
      value={formatRibuan(nominal)}
      onbeforeinput={cegahPecahan}
      oninput={ketikNominal}
    />
  </label>
  <label>
    Kategori
    <select bind:value={kategori}>
      <option value="pokok">pokok</option>
      <option value="sampingan">sampingan</option>
      <option value="tabungan">tabungan</option>
    </select>
  </label>
  <label>
    Satuan
    <select bind:value={satuan}>
      <option value="tiap hari">Tiap hari</option>
      <option value="per kali">Per kali</option>
    </select>
  </label>
  <!-- {#if}: kolom ini hanya ada di halaman kalau satuannya per kali -->
  {#if satuan === 'per kali'}
    <label>Jumlah kali <input type="number" bind:value={jumlahKali} /></label>
  {/if}
  {#if idSedangDiubah === null}
    <button type="submit">Tambah</button>
  {:else}
    <button type="submit">Simpan</button>
    <!-- type="button": supaya Batal tidak ikut mengirim formulir -->
    <button type="button" onclick={batal}>Batal</button>
  {/if}
</form>

{#if pesan}
  <p>{pesan}</p>
{/if}

<ul>
  <!-- {#each}: buat satu <li> untuk setiap pos di dalam daftar -->
  {#each daftar as pos (pos.id)}
    <li>
      {pos.nama} ({pos.kategori}):
      {#if pos.satuan === 'tiap hari'}
        {formatRupiah(pos.nominal)} x {jumlahHari} hari
      {:else}
        {formatRupiah(pos.nominal)} x {pos.jumlahKali} kali
      {/if}
      = {formatRupiah(totalPos(pos))}
      <button onclick={() => mulaiUbah(pos)}>Ubah</button>
      <button onclick={() => hapus(pos.id)}>Hapus</button>
    </li>
  {/each}
</ul>

<!-- ringkasan hanya tampil kalau ada pos, jadi tidak pernah muncul "Total: 0" -->
{#if daftar.length > 0}
  {#each ringkasan as baris (baris.kategori)}
    <p>{baris.kategori}: {formatRupiah(baris.total)}</p>
  {/each}
  <p>Total: {formatRupiah(totalSemua)}</p>
{/if}
