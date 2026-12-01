import { useEffect, useRef } from 'react';
import { formatPrice } from '../utils/helpers';
import Rating from './Rating';

export default function ProductCard({ product, highlightNonce, inWishlist, onAddToCart, onToggleWishlist, onQuickView }) {
  const cardRef = useRef(null);

  // Saat produk dipilih dari pencarian: gulir ke kartu lalu beri efek "pulse".
  // Class dilepas dulu supaya animasinya bisa diulang berkali-kali.
  useEffect(() => {
    if (!highlightNonce || !cardRef.current) return;
    const card = cardRef.current;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('highlight');
    void card.offsetWidth;
    card.classList.add('highlight');
  }, [highlightNonce]);

  const { name, price, oldPrice, rating, badge, image } = product;

  return (
    <div className="product-card" ref={cardRef}>
      {badge && <div className={`product-badge ${badge.type}`}>{badge.text}</div>}
      <div className="product-image">
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <Rating value={rating} />
        <p className="product-price">
          <span className="price-new">Rp {formatPrice(price)}</span>
          {oldPrice && <span className="price-old">Rp {formatPrice(oldPrice)}</span>}
        </p>
        <div className="product-actions">
          <button className="btn btn-add-cart" onClick={() => onAddToCart(product)}>
            <i className="fas fa-cart-plus"></i> Tambah ke Keranjang
          </button>
          <button
            className={`btn-icon btn-wishlist ${inWishlist ? 'active' : ''}`}
            onClick={() => onToggleWishlist(product)}
            title={inWishlist ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
          >
            <i className="far fa-heart"></i>
          </button>
          <button className="btn-icon btn-quick-view" onClick={() => onQuickView(product)} title="Quick View">
            <i className="fas fa-eye"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
