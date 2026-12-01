import { useEffect } from 'react';
import { formatPrice } from '../utils/helpers';
import Rating from './Rating';

export default function QuickViewModal({ product, inWishlist, onClose, onAddToCart, onToggleWishlist }) {
  // Tutup dengan tombol Escape
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="quick-view-modal active" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose} aria-label="Tutup">
          <i className="fas fa-times"></i>
        </button>
        <div className="modal-body">
          <div className="modal-product">
            <div className="modal-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="modal-info">
              <h2>{product.name}</h2>
              <Rating value={product.rating} />
              <div className="modal-price">Rp {formatPrice(product.price)}</div>
              <p className="modal-description">{product.description}</p>
              <div className="modal-actions">
                <button className="btn btn-primary" onClick={() => onAddToCart(product)}>
                  <i className="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
                <button
                  className={`btn-icon btn-wishlist ${inWishlist ? 'active' : ''}`}
                  onClick={() => onToggleWishlist(product)}
                  aria-label="Wishlist"
                >
                  <i className="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
