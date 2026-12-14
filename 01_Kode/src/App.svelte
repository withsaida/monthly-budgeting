<script>
  // $state: nilai yang dipantau Svelte. Kalau berubah, tampilan ikut diperbarui.
  let nama = $state('')
  let nominal = $state(null) // null = isian angka masih kosong
  let kategori = $state('pokok')
  let pesan = $state('')
  let daftar = $state([])

  function tambah(event) {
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

    daftar.push({ nama: nama.trim(), nominal: nominal, kategori: kategori })
    pesan = ''
    nama = ''
    nominal = null
  }
</script>

<h1>Monthly Budgeting</h1>

<!-- novalidate: matikan gelembung peringatan bawaan browser, kita pakai pesan sendiri -->
<form onsubmit={tambah} novalidate>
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
  <button type="submit">Tambah</button>
</form>

{#if pesan}
  <p>{pesan}</p>
{/if}

<ul>
  <!-- {#each}: buat satu <li> untuk setiap pos di dalam daftar -->
  {#each daftar as pos}
    <li>{pos.nama} - {pos.nominal} - {pos.kategori}</li>
  {/each}
</ul>
