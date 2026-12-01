import { useEffect, useMemo, useRef, useState } from 'react';
import { products } from '../data/products';
import { formatPrice } from '../utils/helpers';

export default function SearchBar({ open, onClose, onSelect }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else setQuery('');
  }, [open]);

  const q = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      q
        ? products.filter((p) => p.name.toLowerCase().includes(q) || p.category.includes(q))
        : [],
    [q]
  );

  return (
    <div className={`search-bar ${open ? 'active' : ''}`}>
      <div className="container">
        <div className="search-wrapper">
          <input
            ref={inputRef}
            type="text"
            placeholder="Cari sepatu..."
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && results[0]) onSelect(results[0].id);
            }}
          />
          <button className="search-btn" aria-label="Cari" onClick={() => results[0] && onSelect(results[0].id)}>
            <i className="fas fa-search"></i>
          </button>
          <button className="close-search" aria-label="Tutup" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className={`search-results ${q ? 'active' : ''}`}>
          {results.length > 0 ? (
            results.map((p) => (
              <div key={p.id} className="search-result-item" onClick={() => onSelect(p.id)}>
                <div className="search-result-image">
                  <img src={p.image} alt={p.name} />
                </div>
                <div className="search-result-info">
                  <h4>{p.name}</h4>
                  <div className="search-result-price">Rp {formatPrice(p.price)}</div>
                </div>
              </div>
            ))
          ) : (
            <p className="search-empty">Produk tidak ditemukan</p>
          )}
        </div>
      </div>
    </div>
  );
}
