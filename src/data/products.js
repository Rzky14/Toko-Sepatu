const img = (id, w = 400, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop`;

export const products = [
  {
    id: 1,
    name: 'Nike Air Max 2025',
    price: 1299000,
    oldPrice: 1599000,
    rating: 4.5,
    category: 'sneakers',
    badge: { text: 'Best Seller', type: '' },
    image: img('1542291026-7eec264c27ff'),
    description: 'Sneakers premium dengan teknologi Air Max terbaru untuk kenyamanan maksimal.',
  },
  {
    id: 2,
    name: 'Adidas Ultraboost 22',
    price: 1499000,
    rating: 5.0,
    category: 'sport',
    badge: { text: 'New', type: 'new' },
    image: img('1549298916-b41d501d3772'),
    description: 'Sepatu running dengan teknologi Boost untuk responsivitas maksimal.',
  },
  {
    id: 3,
    name: 'Puma RS-X Future',
    price: 999000,
    oldPrice: 1299000,
    rating: 4.0,
    category: 'sneakers',
    image: img('1460353581641-37baddab0fa2'),
    description: 'Desain futuristik dengan kenyamanan luar biasa.',
  },
  {
    id: 4,
    name: 'New Balance 574 Core',
    price: 899000,
    oldPrice: 1299000,
    rating: 4.7,
    category: 'sneakers',
    badge: { text: '-30%', type: 'discount' },
    image: img('1595950653106-6c9ebd614d3a'),
    description: 'Klasik dan timeless dengan kualitas premium.',
  },
  {
    id: 5,
    name: 'Reebok Classic Leather',
    price: 799000,
    rating: 4.2,
    category: 'sneakers',
    image: img('1551107696-a4b0c5a0d9a2'),
    description: 'Sepatu kasual dengan desain ikonik.',
  },
  {
    id: 6,
    name: 'Timberland Premium Boots',
    price: 2199000,
    rating: 4.9,
    category: 'boots',
    badge: { text: 'Best Seller', type: '' },
    image: img('1608256246200-53e635b5b65f'),
    description: 'Boots premium untuk petualangan Anda.',
  },
  {
    id: 7,
    name: 'Clarks Oxford Formal',
    price: 1199000,
    oldPrice: 1599000,
    rating: 4.6,
    category: 'formal',
    badge: { text: '-25%', type: 'discount' },
    image: img('1614252369475-531eba835eb1'),
    description: 'Sepatu formal elegan untuk acara profesional.',
  },
  {
    id: 8,
    name: 'Vans Old Skool Classic',
    price: 699000,
    rating: 4.8,
    category: 'sneakers',
    badge: { text: 'New', type: 'new' },
    image: img('1606107557195-0e29a4b5b4aa'),
    description: 'Sepatu skateboard klasik dengan gaya timeless.',
  },
];

export const categories = [
  { id: 'sneakers', name: 'Sneakers', note: 'Lebih dari 200+ model', image: img('1595950653106-6c9ebd614d3a', 400, 300) },
  { id: 'boots', name: 'Boots', note: 'Koleksi eksklusif', image: img('1608256246200-53e635b5b65f', 400, 300) },
  { id: 'formal', name: 'Formal', note: 'Elegan & profesional', image: img('1614252369475-531eba835eb1', 400, 300) },
  { id: 'sport', name: 'Sport', note: 'Performa maksimal', image: img('1551107696-a4b0c5a0d9a2', 400, 300) },
];

export const slides = [
  {
    title: 'Koleksi Sneakers Terbaru 2025',
    subtitle: 'Dapatkan sepatu impian Anda dengan harga terbaik',
    button: 'Belanja Sekarang',
    target: 'products',
    image: img('1542291026-7eec264c27ff', 600, 600),
    alt: 'Sneakers Nike',
  },
  {
    title: 'Diskon Hingga 50%',
    subtitle: 'Promo spesial untuk semua koleksi pilihan',
    button: 'Lihat Promo',
    target: 'discount',
    image: img('1549298916-b41d501d3772', 600, 600),
    alt: 'Sepatu Olahraga',
  },
  {
    title: 'Kualitas Premium Terjamin',
    subtitle: '100% Original dengan garansi resmi',
    button: 'Jelajahi Koleksi',
    target: 'products',
    image: img('1460353581641-37baddab0fa2', 600, 600),
    alt: 'Sepatu Running',
  },
];

export const aboutImage = img('1556906781-9a412961c28c', 600, 400);
