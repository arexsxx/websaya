# Portofolio Ervin Khoirus

## Mengisi tautan proyek

Untuk tombol WhatsApp di hero, isi `whatsappNumber` di `src/data/contact.js` dengan nomor kamu berkode negara (awalan `62`). Pesan awal dapat diubah melalui `whatsappMessage`. Tombol otomatis aktif setelah nomor valid diisi; nomor kosong atau tidak valid ditampilkan sebagai tombol nonaktif bertuliskan "Segera tersedia".

Edit objek `links` pada proyek yang sesuai di `src/data/detailproject.js`:

```js
links: {
  website: "",
  figma: "",
  github: "",
},
```

Isi dengan URL lengkap berawalan `https://`. Tautan yang kosong atau tidak valid tidak ditampilkan. Tombol muncul di bawah judul studi kasus dan membuka tab baru. Ringkasan kartu proyek dapat diedit di `src/data/projects.js`.

## SEO dan preview tautan

Domain utama: `https://ervinkhoirus.vercel.app`.

- Judul, deskripsi, canonical, Open Graph, Twitter Card, dan structured data dikelola di `src/seo/metadata.js`.
- Setiap build menghasilkan HTML berisi konten untuk beranda, About, dan empat studi kasus. JavaScript melanjutkan interaksi melalui hydration.
- `dist/sitemap.xml` dan `dist/robots.txt` dibuat otomatis dari daftar halaman yang tersedia. Halaman error tidak masuk sitemap dan menggunakan `noindex`.
- Preview tautan menggunakan PNG 1200 × 630 di `public/assets/seo/`. Ganti gambar yang sesuai jika identitas atau tampilan proyek berubah.
- `vercel.json` menggunakan clean URLs untuk melayani halaman HTML masing-masing dan `404.html` untuk alamat yang tidak tersedia. Hindari rewrite semua alamat ke `index.html`, karena metadata tiap halaman sudah dibuat saat build.

Untuk mengganti domain, set `VITE_SITE_URL` di Vercel atau `.env.local` mengikuti `.env.example`, lalu build ulang. Gunakan domain HTTPS tanpa path tambahan.

Setelah deploy:

1. Periksa beranda, `/about`, setiap `/project/...`, `/robots.txt`, dan `/sitemap.xml` melalui URL produksi.
2. Tambahkan properti URL-prefix `https://ervinkhoirus.vercel.app/` di Google Search Console dan verifikasi kepemilikannya dengan akun kamu.
3. Kirim `https://ervinkhoirus.vercel.app/sitemap.xml` di menu Sitemaps, lalu periksa halaman utama melalui URL Inspection.
4. Uji tautan yang dibagikan untuk memastikan judul, deskripsi, dan gambarnya sesuai. Preview yang sudah pernah dibagikan bisa masih menggunakan cache platform.

Search Console dan hasil indexing perlu diperiksa setelah deployment; perubahan file lokal belum mengubah website produksi.

## Pengembangan

Jalankan `npm run dev` untuk pengembangan dan `npm run build` untuk membuat build produksi.
Build otomatis membuat gambar proyek responsif dan foto hero yang lebih kecil di `public/assets/images/optimized/`. Setelah mengganti gambar sumber di `src/data/projects.js` atau foto `me.webp`, jalankan `npm run optimize:images` untuk memperbarui hasilnya saat pengembangan. Gambar asli tetap digunakan oleh halaman studi kasus dan metadata.

Animasi masuk dikelola di `src/components/ui/FadeIn.jsx`: satu observer bersama memicu animasi native browser sekali per elemen. Animasi dibersihkan setelah selesai, konten tetap terbaca tanpa JavaScript, dan pengaturan reduced motion dihormati. Hover tombol tetap memakai Tailwind di `src/components/ui/Button.jsx`.

Hover kartu memakai `src/hooks/useCardTilt.js` dengan batas kemiringan 4 derajat dan pembaruan maksimal sekali per frame saat kursor bergerak atau halaman di-scroll. Posisi dihitung dari pembungkus kartu agar rotasinya tidak memengaruhi perhitungan. Efek tetap aktif selama kartu berada di bawah kursor dan kembali normal saat kursor keluar. Style kartu tetap memakai Tailwind di `Card.jsx`. Smooth scroll Lenis dikelola di `src/hooks/useSmoothScroll.js` untuk desktop dan smartphone, dengan `syncTouch` untuk gestur serta momentum sentuh. Reduced motion memakai scroll native. Loop bawaan Lenis berhenti setelah scroll selesai; tautan section dan kembali ke atas memakai controller yang sama di `src/utils/scroll.js`.

Setelah build, jalankan `npm run check:seo` untuk memeriksa metadata unik, HTML prarender, structured data, ukuran gambar preview, sitemap, robots.txt, dan file CV.

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
