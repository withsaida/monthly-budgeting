import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// defineConfig menerima fungsi: Vite memberi tahu perintah apa yang sedang jalan.
export default defineConfig(({ command, isPreview }) => ({
  plugins: [svelte()],
  // base = awalan alamat semua berkas (JS, CSS, ikon).
  // GitHub Pages "project page" tayang di /monthly-budgeting/, bukan di akar domain.
  // Saat build dan saat `npm run preview` (isPreview) pakai awalan itu. `vite preview`
  // dihitung sebagai command 'serve', jadi harus dicek lewat isPreview, bukan command saja.
  // Saat `npm run dev` tetap '/' agar http://localhost:5173/ bisa dibuka biasa.
  base: command === 'build' || isPreview ? '/monthly-budgeting/' : '/',
}))
