<script>
  // import: ambil fungsi-fungsi dari berkas lib/format.js (I1-07, I1-08)
  import { formatRupiah, formatRibuan, bacaAngka } from './lib/format.js'
  // Struk.svelte: komponen kedua. Seperti kartu cetakan terpisah; App hanya menyerahkan datanya.
  import Struk from './lib/Struk.svelte'

  // $state: nilai yang dipantau Svelte. Kalau berubah, tampilan ikut diperbarui.
  let nama = $state('')
  let nominal = $state(null) // null = isian angka masih kosong
  let kategori = $state('pokok')
  let satuan = $state('tiap hari') // 'tiap hari' atau 'per kali' (I1-05)
  let jumlahKali = $state(1) // hanya dipakai kalau satuan = 'per kali'
  let pesan = $state('')
  let daftar = $state([])
  let idSedangDiubah = $state(null) // null = mode tambah, angka = sedang mengubah pos itu
  // halaman yang sedang tampil: 'input', 'cetak' (animasi), atau 'struk' (K46, I1-11).
  // Seperti saklar tiga posisi, tanpa router.
  let halaman = $state('input')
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
  let labelBulan = $derived(`${namaBulan[bulan - 1]} ${tahun}`)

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
        <select aria-label="Bulan" bind:value={bulan}>
          <!-- i mulai dari 0, sedangkan nomor bulan mulai dari 1 -->
          {#each namaBulan as namanya, i}
            <!-- value={...} dengan kurung kurawal: nilainya tetap angka, bukan teks -->
            <option value={i + 1}>{namanya}</option>
          {/each}
        </select>
        <select aria-label="Tahun" bind:value={tahun}>
          {#each daftarTahun as t}
            <option value={t}>{t}</option>
          {/each}
        </select>
        <span class="hari">{jumlahHari} hari</span>
      </div>
    </header>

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
                  <span class="panel-kat">{baris.kategori}</span>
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
    font-size: 15px;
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
  form input,
  form select {
    width: 100%;
    min-height: 48px;
    padding: 0 var(--j4);
    background: var(--kartu);
    border: 1.5px solid var(--garis);
    border-radius: var(--sudut-kolom);
    font: inherit;
    font-size: 15px;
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
  .baris-pos {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--j1) var(--j3);
    padding: var(--j3) var(--j4);
    background: var(--baris-pos);
    border-radius: var(--sudut-tombol);
  }
  .nama {
    flex: 1 1 120px;
    min-width: 0;
    font-size: 15px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .rincian {
    flex: 1 1 140px;
    font-size: 13px;
    color: var(--teks-pudar);
  }
  .total {
    margin-left: auto;
    font-size: 15px;
    font-weight: 700;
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
