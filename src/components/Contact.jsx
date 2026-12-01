import { useState } from 'react';

const info = [
  { icon: 'fa-map-marker-alt', title: 'Alamat', lines: ['Jl. Sudirman No. 123, Jakarta Pusat 10220'] },
  { icon: 'fa-phone', title: 'Telepon', lines: ['+62 812-3456-7890'] },
  { icon: 'fa-envelope', title: 'Email', lines: ['info@shoeshub.com'] },
  { icon: 'fa-clock', title: 'Jam Operasional', lines: ['Senin - Sabtu: 09:00 - 21:00', 'Minggu: 10:00 - 18:00'] },
];

const emptyForm = { name: '', email: '', message: '' };

export default function Contact({ notify }) {
  const [form, setForm] = useState(emptyForm);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Simulasi kirim pesan (belum ada backend)
    notify('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    setForm(emptyForm);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Hubungi Kami</h2>
        <div className="contact-content">
          <div className="contact-info">
            {info.map((item) => (
              <div key={item.title} className="info-item">
                <i className={`fas ${item.icon}`}></i>
                <div>
                  <h4>{item.title}</h4>
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="contact-form">
            <h3>Kirim Pesan</h3>
            <form onSubmit={submit}>
              <input type="text" placeholder="Nama Lengkap" required value={form.name} onChange={update('name')} />
              <input type="email" placeholder="Email" required value={form.email} onChange={update('email')} />
              <textarea placeholder="Pesan Anda" rows="5" required value={form.message} onChange={update('message')} />
              <button type="submit" className="btn btn-primary">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
