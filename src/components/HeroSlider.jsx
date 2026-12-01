import { useEffect, useState } from 'react';
import { slides } from '../data/products';
import { scrollToSection } from '../utils/helpers';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (index) => setCurrent((index + slides.length) % slides.length);

  // Ganti slide otomatis tiap 5 detik, berhenti saat kursor di atas slider
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [paused, current]);

  return (
    <section className="hero" id="home">
      <div className="hero-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {slides.map((slide, i) => (
          <div key={slide.title} className={`slide ${i === current ? 'active' : ''}`}>
            <div className="container">
              <div className="hero-content">
                <h2 className="hero-title">{slide.title}</h2>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <button className="btn btn-primary" onClick={() => scrollToSection(slide.target)}>
                  {slide.button}
                </button>
              </div>
              <div className="hero-image">
                <img src={slide.image} alt={slide.alt} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="slider-btn prev" onClick={() => go(current - 1)} aria-label="Sebelumnya">
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="slider-btn next" onClick={() => go(current + 1)} aria-label="Berikutnya">
        <i className="fas fa-chevron-right"></i>
      </button>

      <div className="slider-dots">
        {slides.map((slide, i) => (
          <div key={slide.title} className={`dot ${i === current ? 'active' : ''}`} onClick={() => go(i)} />
        ))}
      </div>
    </section>
  );
}
