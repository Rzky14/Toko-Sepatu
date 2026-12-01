import { categories } from '../data/products';

export default function Categories({ selected, onSelect }) {
  return (
    <section className="categories">
      <div className="container">
        <h2 className="section-title">Kategori Populer</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`category-card ${selected === cat.id ? 'selected' : ''}`}
              onClick={() => onSelect(cat.id)}
            >
              <div className="category-image">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
