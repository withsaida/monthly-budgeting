<script>
  import { formatRupiah } from './format.js'
  import { unduhPng, unduhPdf } from './unduh.js'

  // $props: pintu masuk data dari luar. Seperti kotak pos komponen ini: App.svelte yang
  // mengisi, Struk.svelte hanya membaca dan menampilkan. Komponen ini tidak menghitung apa pun.
  //  judul      : judul struk dari hitungan aktif, ditulis biasa; kapital diatur CSS (.kop)
  //  labelBulan : teks seperti "Januari 2026"
  //  kelompok   : [{ kategori, subtotal, persen, pos: [{ nama, rincian, total }] }]
  //  totalSemua : total keseluruhan (angka)
  //  (tiap kelompok juga membawa `persen`: teks seperti "61%" atau "<1%", sudah dihitung App)
  //  onkembali  : fungsi yang dipanggil saat tombol Kembali diklik
  //  mencetak   : true selama animasi (I1-11); `= false` adalah nilai bawaan kalau tidak diisi
  let { judul = 'Rencana Bulan Ini', labelBulan, kelompok, totalSemua, onkembali, mencetak = false } = $props()

  // ----- unduh (Iterasi 3) -----
  // bind:this di markup mengisi variabel ini dengan elemen .kertas yang asli (bukan salinan),
  // jadi hanya kertas yang difoto, tanpa tombol dan latar gelap.
  let kertas = $state(null)
  // sibuk: null = tidak ada proses; 'png' atau 'pdf' = sedang menyiapkan berkas itu. Tombol dikunci selama sibuk.
  let sibuk = $state(null)
  let galat = $state('') // pesan kalau gagal

  // dibungkus try/catch supaya kegagalan (font, memori, dll.) tidak membuat halaman rusak
  async function unduh(jenis) {
    if (sibuk || !kertas) return
    sibuk = jenis
    galat = ''
    try {
      // satu fungsi untuk dua tombol; yang berbeda hanya pembuat berkasnya
      const buat = jenis === 'pdf' ? unduhPdf : unduhPng
      await buat(kertas, judul, labelBulan)
    } catch (e) {
      console.error(e)
      galat = 'Gagal membuat berkas, coba lagi'
    } finally {
      sibuk = null // jalan baik berhasil maupun gagal
    }
  }

  // titik-titik tepi bergerigi (28 gigi) untuk <polygon>, dihitung sekali saja
  const jumlahGigi = 28
  const lebarGigi = 100 / jumlahGigi
  // tiap gigi: satu ujung (y=10) dan satu lembah (y=2), disusun dari kanan ke kiri
  const gigi = Array.from({ length: jumlahGigi }, (_, n) => {
    const i = jumlahGigi - n
    return `${((i - 0.5) * lebarGigi).toFixed(2)},10 ${((i - 1) * lebarGigi).toFixed(2)},2`
  }).join(' ')
  const titik = `0,0 100,0 100,2 ${gigi}`
</script>

<div class="halaman">
  <h1 class="judul">Struk bulan ini</h1>

  <div class="alur">
    <!-- printer hanya ada selama animasi. {#if} membuangnya dari halaman begitu `mencetak` false -->
    {#if mencetak}
      <div class="printer">
        <p class="teks-printer">Mencetak struk…</p>
        <div class="progres"><div class="isi"></div></div>
      </div>
      <div class="celah"></div>
    {/if}

    <div class="pembungkus">
    <!-- class:meluncur: kelas "meluncur" dipasang hanya saat mencetak = true -->
    <div class="kertas" class:meluncur={mencetak} bind:this={kertas}>
      <p class="kop">{judul}</p>
      <p class="bulan">{labelBulan}</p>
      <div class="ganda"></div>

      {#each kelompok as grup (grup.kategori)}
        <section class="kategori">
          <div class="baris kat">
            <span>{grup.kategori}</span>
            <span>{formatRupiah(grup.subtotal)}</span>
          </div>

          <!-- {#each} untuk baris pos: satu <div> per pos di dalam kategori ini -->
          {#each grup.pos as pos (pos.data.id)}
            <div class="baris pos">
              <div class="kiri">
                <span>{pos.nama}</span>
                <small>{pos.rincian}</small>
              </div>
              <span>{formatRupiah(pos.total)}</span>
            </div>
          {/each}
        </section>
      {/each}

      <div class="putus"></div>

      <!-- persen tiap kategori terhadap total, seperti baris diskon di struk belanja.
           Hanya spasi (tanpa garis baru). Kalau persen kosong (total 0) barisnya tidak dibuat. -->
      <div class="blok-persen">
        {#each kelompok as grup (grup.kategori)}
          {#if grup.persen}
            <div class="baris pos">
              <span>{grup.kategori}</span>
              <span>{grup.persen}</span>
            </div>
          {/if}
        {/each}
      </div>

      <div class="baris total">
        <span>TOTAL ALOKASI</span>
        <span>{formatRupiah(totalSemua)}</span>
      </div>

      <div class="ganda"></div>
      <p class="penutup">Semoga cukup sampai akhir bulan</p>

      <svg class="gerigi" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <polygon points={titik} fill="#fff" />
      </svg>
    </div>
    </div>
  </div>

  <!-- tombol baru muncul setelah kertas selesai keluar -->
  {#if !mencetak}
    <div class="tombol">
      <button class="kembali" onclick={onkembali}>Kembali</button>
      <button class="unduh" disabled={mencetak || sibuk !== null} onclick={() => unduh('png')}>
        {sibuk === 'png' ? 'Menyiapkan...' : 'Unduh PNG'}
      </button>
      <button class="unduh" disabled={mencetak || sibuk !== null} onclick={() => unduh('pdf')}>
        {sibuk === 'pdf' ? 'Menyiapkan...' : 'Unduh PDF'}
      </button>
    </div>
    {#if galat}
      <p class="galat" role="alert">{galat}</p>
    {/if}
  {/if}
</div>

<!-- <style> di komponen: gayanya HANYA berlaku untuk markup di berkas ini. Svelte menambahkan
     tanda khusus ke tiap elemen, jadi `.baris` di sini tidak akan mengubah `.baris` di berkas lain.
     Seperti aturan rumah yang hanya berlaku di rumah itu. -->
<style>
  .halaman {
    background: #1e2b26;
    min-height: 100vh;
    box-sizing: border-box;
    padding: var(--j7) var(--j5) var(--j8);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--j5);
    color: #fff;
  }

  .judul {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #fff;
  }

  /* alur: printer (kalau ada), celah, lalu kertas, bertumpuk rapat tanpa jarak */
  .alur {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .printer {
    width: min(100%, 380px);
    background: #34453d;
    border-radius: 22px 22px 8px 8px;
    padding: var(--j4) var(--j5) var(--j3);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--j2);
  }

  .teks-printer {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: #e6ede8;
  }

  .progres {
    width: 160px;
    max-width: 100%;
    height: 4px;
    background: #4b5e54;
    border-radius: 999px;
    overflow: hidden;
  }

  /* @keyframes: daftar pose animasi, dari awal (from) sampai akhir (to). Seperti storyboard dua panel. */
  .isi {
    height: 100%;
    background: #f2c14e;
    animation: isi-bar 2.6s linear forwards;
  }

  @keyframes isi-bar {
    from { width: 0; }
    to { width: 100%; }
  }

  /* celah tempat kertas keluar */
  .celah {
    width: min(92%, 350px);
    height: 8px;
    background: #0f1613;
  }

  .meluncur {
    animation: luncur 2.6s cubic-bezier(0.3, 0.7, 0.35, 1) forwards;
  }

  @keyframes luncur {
    from { transform: translateY(-102%); }
    to { transform: translateY(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .isi,
    .meluncur {
      animation: none;
    }
  }

  /* pembungkus: bayangan di sini; overflow hidden dipakai animasi kertas (I1-11) */
  .pembungkus {
    width: min(100%, 340px);
    overflow: hidden;
    filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.35));
  }

  .kertas {
    background: #fff;
    color: #1e2b26;
    padding: var(--j6) var(--j6) 0;
    font-family: 'IBM Plex Mono', ui-monospace, monospace;
    font-size: 13px;
    line-height: 1.5;
    text-align: left;
  }

  .kop {
    margin: 0;
    text-align: center;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase; /* huruf kapital diatur di sini, teksnya sendiri ditulis biasa */
    overflow-wrap: anywhere; /* judul panjang boleh patah baris, lebar kertas tetap */
  }

  .bulan {
    margin: 0 0 var(--j3);
    text-align: center;
  }

  .ganda {
    border-top: 3px double #1e2b26;
    margin: var(--j3) 0;
  }

  .putus {
    border-top: 1.5px dashed #1e2b26;
    margin: var(--j3) 0;
  }

  .kategori {
    margin-bottom: var(--j3);
  }

  .baris {
    display: flex;
    justify-content: space-between;
    gap: var(--j3);
  }

  .kat {
    text-transform: uppercase;
    font-weight: 600;
  }

  .pos {
    margin-left: var(--j2);
  }

  .blok-persen {
    margin-bottom: var(--j3);
  }

  .kiri {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  small {
    font-size: 12px;
    color: #5b6a63;
  }

  .total {
    font-size: 15px;
    font-weight: 600;
  }

  .penutup {
    margin: 0;
    padding-bottom: var(--j3);
    text-align: center;
    font-size: 12px;
  }

  .gerigi {
    display: block;
    width: calc(100% + 2 * var(--j6));
    margin: 0 calc(-1 * var(--j6));
    height: 12px;
  }

  .tombol {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--j3);
  }

  button {
    min-height: 48px;
    padding: 0 var(--j5);
    border-radius: 14px;
    font: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
  }

  .kembali {
    background: transparent;
    border: 1.5px solid #c9d4ce;
    color: #fff;
  }

  .unduh {
    background: #f2c14e;
    border: 1.5px solid #f2c14e;
    color: #1e2b26;
  }

  .unduh:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .galat {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: #f2c14e;
  }

  button:focus-visible {
    outline: 3px solid #7fb89f;
  }
</style>
