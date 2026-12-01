import { categories, products } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductList({
  category,
  onCategoryChange,
  highlight,
  isInWishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) {
  const shown = category === 'all' ? products : products.filter((p) => p.category === category);
  const filters = [{ id: 'all', name: 'Semua' }, ...categories];

  return (
    <section className="products" id="products">
      <div className="container">
        <h2 className="section-title">Produk Unggulan</h2>

        <div className="filter-bar">
          {filters.map((f) => (
            <button
              key={f.id}
              className={`filter-btn ${category === f.id ? 'active' : ''}`}
              onClick={() => onCategoryChange(f.id)}
            >
              {f.name}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="empty-products">Belum ada produk di kategori ini.</p>
        ) : (
          <div className="product-grid">
            {shown.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                highlightNonce={highlight.id === product.id ? highlight.nonce : 0}
                inWishlist={isInWishlist(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
