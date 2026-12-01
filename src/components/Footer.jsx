import { useEffect, useState } from 'react';
import { scrollToSection, validateEmail } from '../utils/helpers';

const quickLinks = [
  { id: 'home', label: 'Beranda' },
  { id: 'products', label: 'Produk' },
  { id: 'discount', label: 'Diskon' },
  { id: 'about', label: 'Tentang Kami' },
];

const infoLinks = ['Cara Pemesanan', 'Metode Pembayaran', 'Kebijakan Pengembalian', 'FAQ'];
const socials = ['facebook', 'instagram', 'twitter', 'youtube'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);

  // Pesan newsletter hilang sendiri setelah 5 detik
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 5000);
    return () => clearTimeout(timer);
  }, [message]);

  const subscribe = (e) => {
    e.preventDefault();
    if (!validateEmail(email.trim())) {
      setMessage({ type: 'error', text: 'Harap masukkan alamat email yang valid!' });
      return;
    }
    setMessage({ type: 'success', text: 'Terima kasih! Anda telah berlangganan newsletter kami.' });
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h3>ShoesHub</h3>
            <p>Toko sepatu online terpercaya dengan koleksi terlengkap dan harga terbaik.</p>
            <div className="social-links">
              {socials.map((s) => (
                <a key={s} href="#" aria-label={s} onClick={(e) => e.preventDefault()}>
                  <i className={`fab fa-${s}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Tautan Cepat</h4>
            <ul>
              {quickLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(id);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Informasi</h4>
            <ul>
              {infoLinks.map((label) => (
                <li key={label}>
                  <a href="#" onClick={(e) => e.preventDefault()}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p>Dapatkan info promo dan produk terbaru</p>
            <form className="newsletter-form" onSubmit={subscribe} noValidate>
              <input type="email" placeholder="Email Anda" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit" className="btn btn-primary" aria-label="Berlangganan">
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
            {message && <div className={`newsletter-message ${message.type}`}>{message.text}</div>}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ShoesHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
