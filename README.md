# ShoesHub – Toko Sepatu (React + Vite)

Website e-commerce toko sepatu, versi **React** dari proyek HTML/CSS/JS sebelumnya.

## 🚀 Cara Menjalankan

Butuh [Node.js](https://nodejs.org) versi 18 atau lebih baru.

```bash
npm install      # sekali saja, untuk mengunduh dependensi
npm run dev      # jalankan di http://localhost:5173
```

Build untuk di-upload/deploy:

```bash
npm run build    # hasilnya di folder dist/
npm run preview  # coba hasil build di lokal
```

## 🌟 Fitur

- Hero slider otomatis (5 detik, berhenti saat kursor di atasnya)
- Filter produk per kategori (klik kartu kategori atau tombol filter)
- Keranjang belanja dengan tombol +/− jumlah, tersimpan di localStorage
- Wishlist dengan panel sendiri (klik ikon hati di header)
- Quick view produk (tutup dengan klik di luar atau tombol Esc)
- Pencarian langsung, klik hasil → halaman menggulir dan menyorot produknya
- Form kontak & newsletter dengan validasi (simulasi, tanpa backend)
- Checkout simulasi, notifikasi toast, tombol kembali ke atas
- Responsif untuk desktop, tablet, dan HP

## 📁 Struktur

```
src/
├── App.jsx                # state utama: keranjang, wishlist, panel, filter
├── main.jsx               # titik masuk React
├── index.css              # semua styling
├── data/products.js       # data produk, kategori, slide
├── hooks/useLocalStorage.js
├── utils/helpers.js       # formatPrice, validateEmail, scrollToSection
└── components/
    ├── Header.jsx  SearchBar.jsx  HeroSlider.jsx  Categories.jsx
    ├── ProductList.jsx  ProductCard.jsx  Rating.jsx
    ├── DiscountBanner.jsx  About.jsx  Contact.jsx  Footer.jsx
    ├── CartSidebar.jsx  WishlistSidebar.jsx  QuickViewModal.jsx
    └── ScrollToTop.jsx  Toasts.jsx
```

## ➕ Menambah Produk

Cukup tambahkan satu objek di `src/data/products.js`. Kartu produk, pencarian,
filter, keranjang, dan wishlist akan otomatis ikut.

```js
{
  id: 9,
  name: 'Nama Sepatu',
  price: 999000,
  oldPrice: 1199000,          // opsional, untuk harga coret
  rating: 4.5,
  category: 'sneakers',       // sneakers | boots | formal | sport
  badge: { text: 'New', type: 'new' },  // opsional: '' | 'new' | 'discount'
  image: 'URL_GAMBAR',
  description: 'Deskripsi singkat.',
}
```

## 🌐 Deploy

- **Vercel / Netlify**: import repo, build command `npm run build`, output `dist`.
- **GitHub Pages**: jalankan `npm run build`, lalu upload isi folder `dist/`
  (konfigurasi `base: './'` di `vite.config.js` sudah disiapkan).

## 📝 Catatan

Gambar memakai Unsplash sebagai placeholder. Checkout, form kontak, dan newsletter
masih simulasi; untuk pembayaran sungguhan perlu backend.
