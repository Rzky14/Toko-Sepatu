// Menampilkan bintang dari angka rating, dibulatkan ke 0,5 terdekat
export default function Rating({ value }) {
  const rounded = Math.round(value * 2) / 2;
  const stars = [1, 2, 3, 4, 5].map((n) => {
    if (rounded >= n) return 'fas fa-star';
    if (rounded >= n - 0.5) return 'fas fa-star-half-alt';
    return 'far fa-star';
  });

  return (
    <div className="product-rating">
      {stars.map((cls, i) => (
        <i key={i} className={cls}></i>
      ))}
      <span>({value.toFixed(1)})</span>
    </div>
  );
}
