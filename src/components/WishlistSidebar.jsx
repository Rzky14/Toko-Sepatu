import { formatPrice } from '../utils/helpers';

export default function WishlistSidebar({ open, items, onClose, onRemove, onAddToCart }) {
  return (
    <aside className={`cart-sidebar ${open ? 'active' : ''}`}>
      <div className="cart-header">
        <h3>Wishlist Saya</h3>
        <button className="close-cart" onClick={onClose} aria-label="Tutup">
          <i className="fas fa-times"></i>
        </button>
      </div>

      <div className="cart-items">
        {items.length === 0 ? (
          <p className="empty-cart">Wishlist Anda masih kosong</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">Rp {formatPrice(item.price)}</div>
                <button className="btn btn-primary wishlist-add" onClick={() => onAddToCart(item)}>
                  <i className="fas fa-cart-plus"></i> Ke Keranjang
                </button>
              </div>
              <button className="remove-item" onClick={() => onRemove(item)} aria-label="Hapus dari wishlist">
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
