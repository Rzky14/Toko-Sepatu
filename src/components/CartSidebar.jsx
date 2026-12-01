import { formatPrice } from '../utils/helpers';

export default function CartSidebar({ open, items, onClose, onRemove, onChangeQuantity, onCheckout }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className={`cart-sidebar ${open ? 'active' : ''}`}>
      <div className="cart-header">
        <h3>Keranjang Belanja</h3>
        <button className="close-cart" onClick={onClose} aria-label="Tutup">
          <i className="fas fa-times"></i>
        </button>
      </div>

      <div className="cart-items">
        {items.length === 0 ? (
          <p className="empty-cart">Keranjang Anda kosong</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">Rp {formatPrice(item.price)}</div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => onChangeQuantity(item.id, -1)} aria-label="Kurangi">−</button>
                  <span>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => onChangeQuantity(item.id, 1)} aria-label="Tambah">+</button>
                </div>
              </div>
              <button className="remove-item" onClick={() => onRemove(item.id)} aria-label="Hapus">
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))
        )}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span>Total:</span>
          <span>Rp {formatPrice(total)}</span>
        </div>
        <button className="btn btn-primary btn-checkout" onClick={onCheckout}>
          Checkout
        </button>
      </div>
    </aside>
  );
}
