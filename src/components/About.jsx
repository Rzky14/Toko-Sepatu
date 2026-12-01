import { aboutImage } from '../data/products';

const features = [
  { icon: 'fa-shield-alt', label: '100% Original' },
  { icon: 'fa-truck', label: 'Gratis Ongkir' },
  { icon: 'fa-undo', label: 'Return 30 Hari' },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">Tentang Kami</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Toko Sepatu Terpercaya Sejak 2015</h3>
            <p>
              ShoesHub adalah destinasi belanja sepatu online terpercaya yang menyediakan berbagai koleksi sepatu
              berkualitas dari brand ternama dunia. Kami berkomitmen untuk memberikan pengalaman belanja terbaik
              dengan produk original dan harga kompetitif.
            </p>
            <p>
              Dengan lebih dari 10.000+ pelanggan puas, kami terus berinovasi untuk memberikan layanan terbaik dan
              produk berkualitas tinggi.
            </p>
            <div className="about-features">
              {features.map((f) => (
                <div key={f.label} className="feature-item">
                  <i className={`fas ${f.icon}`}></i>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image">
            <img src={aboutImage} alt="Tentang Kami" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
