<script>
  // $state: nilai yang dipantau Svelte. Kalau berubah, tampilan ikut diperbarui.
  let nama = $state('')
  let nominal = $state(null) // null = isian angka masih kosong
  let kategori = $state('pokok')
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

  function kosongkanFormulir() {
    pesan = ''
    nama = ''
    nominal = null
  }

  // isi formulir dengan data pos yang mau diubah
  function mulaiUbah(pos) {
    idSedangDiubah = pos.id
    nama = pos.nama
    nominal = pos.nominal
    kategori = pos.kategori
    pesan = ''
  }

  // keluar dari mode ubah, kembali ke mode tambah
  function batal() {
    idSedangDiubah = null
    kategori = 'pokok'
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
      daftar.push({ id: idBerikutnya, nama: nama.trim(), nominal: nominal, kategori: kategori })
      idBerikutnya += 1
      kosongkanFormulir()
    } else {
      // mode ubah: find mencari satu pos yang id-nya cocok, lalu isinya diperbarui
      const pos = daftar.find((p) => p.id === idSedangDiubah)
      pos.nama = nama.trim()
      pos.nominal = nominal
      pos.kategori = kategori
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
  <label>Nominal (Rp) <input type="number" bind:value={nominal} /></label>
  <label>
    Kategori
    <select bind:value={kategori}>
      <option value="pokok">pokok</option>
      <option value="sampingan">sampingan</option>
      <option value="tabungan">tabungan</option>
    </select>
  </label>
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
      {pos.nama} - {pos.nominal} - {pos.kategori}
      <button onclick={() => mulaiUbah(pos)}>Ubah</button>
      <button onclick={() => hapus(pos.id)}>Hapus</button>
    </li>
  {/each}
</ul>
