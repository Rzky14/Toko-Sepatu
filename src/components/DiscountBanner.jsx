import { scrollToSection } from '../utils/helpers';

export default function DiscountBanner() {
  return (
    <section className="discount-section" id="discount">
      <div className="container">
        <div className="discount-banner">
          <div className="discount-content">
            <h2>Promo Spesial Akhir Tahun!</h2>
            <p>Dapatkan diskon hingga 50% untuk semua koleksi pilihan</p>
            <button className="btn btn-white" onClick={() => scrollToSection('products')}>
              Belanja Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
