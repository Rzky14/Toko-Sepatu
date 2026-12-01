import { useEffect, useState } from 'react';
import { scrollToSection } from '../utils/helpers';

const links = [
  { id: 'home', label: 'Beranda' },
  { id: 'products', label: 'Produk' },
  { id: 'discount', label: 'Diskon' },
  { id: 'about', label: 'Tentang Kami' },
  { id: 'contact', label: 'Kontak' },
];

export default function Header({ cartCount, wishlistCount, onSearch, onCart, onWishlist, onUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Tandai menu sesuai bagian yang sedang dilihat
  useEffect(() => {
    const onScroll = () => {
      let current = 'home';
      links.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 200) current = id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="navbar">
          <div className="logo">
            <i className="fas fa-shoe-prints"></i>
            <h1>ShoesHub</h1>
          </div>

          <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            <ul>
              {links.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={(e) => handleLink(e, id)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-icons">
            <button className="search-icon" onClick={onSearch} aria-label="Cari">
              <i className="fas fa-search"></i>
            </button>
            <button className="wishlist-icon" onClick={onWishlist} aria-label="Wishlist">
              <i className="fas fa-heart"></i>
              <span className="wishlist-count">{wishlistCount}</span>
            </button>
            <button className="cart-icon" onClick={onCart} aria-label="Keranjang">
              <i className="fas fa-shopping-cart"></i>
              <span className="cart-count">{cartCount}</span>
            </button>
            <button className="user-icon" onClick={onUser} aria-label="Akun">
              <i className="fas fa-user"></i>
            </button>
            <button className="menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
