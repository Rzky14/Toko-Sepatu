import { useCallback, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { scrollToSection } from './utils/helpers';

import SearchBar from './components/SearchBar';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import Categories from './components/Categories';
import ProductList from './components/ProductList';
import DiscountBanner from './components/DiscountBanner';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import QuickViewModal from './components/QuickViewModal';
import ScrollToTop from './components/ScrollToTop';
import Toasts from './components/Toasts';

export default function App() {
  // Data yang disimpan di browser
  const [cart, setCart] = useLocalStorage('shoppingCart', []);
  const [wishlist, setWishlist] = useLocalStorage('wishlist', []);

  // Panel yang sedang terbuka
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Filter kategori & sorotan produk dari hasil pencarian
  const [category, setCategory] = useState('all');
  const [highlight, setHighlight] = useState({ id: null, nonce: 0 });

  // Notifikasi
  const [toasts, setToasts] = useState([]);
  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, message, type }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3000);
  }, []);

  // ---------- Keranjang ----------
  const addToCart = (product) => {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id);
      if (found) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      const { id, name, price, image } = product;
      return [...items, { id, name, price, image, quantity: 1 }];
    });
    notify(`${product.name} ditambahkan ke keranjang!`);
  };

  const changeQuantity = (id, delta) => {
    setCart((items) =>
      items
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id));

  const checkout = () => {
    if (cart.length === 0) {
      notify('Keranjang masih kosong.', 'warning');
      return;
    }
    setCart([]);
    setCartOpen(false);
    notify('Pesanan berhasil dibuat! (simulasi)');
  };

  // ---------- Wishlist ----------
  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      setWishlist((items) => items.filter((item) => item.id !== product.id));
      notify(`${product.name} dihapus dari wishlist`, 'info');
    } else {
      const { id, name, price, image } = product;
      setWishlist((items) => [...items, { id, name, price, image }]);
      notify(`${product.name} ditambahkan ke wishlist!`);
    }
  };

  // ---------- Navigasi ----------
  const closeAllPanels = () => {
    setCartOpen(false);
    setWishlistOpen(false);
    setQuickViewProduct(null);
  };

  const goToProduct = (id) => {
    setSearchOpen(false);
    setCategory('all');
    setHighlight((h) => ({ id, nonce: h.nonce + 1 }));
  };

  const pickCategory = (id) => {
    setCategory(id);
    scrollToSection('products');
  };

  const overlayActive = cartOpen || wishlistOpen || quickViewProduct !== null;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <SearchBar open={searchOpen} onClose={() => setSearchOpen(false)} onSelect={goToProduct} />

      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onSearch={() => setSearchOpen(true)}
        onCart={() => setCartOpen(true)}
        onWishlist={() => setWishlistOpen(true)}
        onUser={() => notify('Fitur akun segera hadir.', 'info')}
      />

      <main>
        <HeroSlider />
        <Categories selected={category} onSelect={pickCategory} />
        <ProductList
          category={category}
          onCategoryChange={setCategory}
          highlight={highlight}
          isInWishlist={isInWishlist}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          onQuickView={setQuickViewProduct}
        />
        <DiscountBanner />
        <About />
        <Contact notify={notify} />
      </main>

      <Footer />

      <CartSidebar
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onChangeQuantity={changeQuantity}
        onCheckout={checkout}
      />

      <WishlistSidebar
        open={wishlistOpen}
        items={wishlist}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleWishlist}
        onAddToCart={addToCart}
      />

      <div className={`overlay ${overlayActive ? 'active' : ''}`} onClick={closeAllPanels} />

      <QuickViewModal
        product={quickViewProduct}
        inWishlist={quickViewProduct ? isInWishlist(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p) => {
          addToCart(p);
          setQuickViewProduct(null);
        }}
        onToggleWishlist={toggleWishlist}
      />

      <ScrollToTop />
      <Toasts toasts={toasts} />
    </>
  );
}
