import React, { useState, useEffect } from 'react';
import './TestimonialSlider.css';

import testi1 from '../assets/testi1.webp';
import testi2 from '../assets/testi2.webp';
import testi3 from '../assets/testi3.webp';

const testimonials = [
  {
    id: 1,
    name: 'Agus',
    role: 'Pembeli Online',
    text: 'Sesuai pesanan dan pengemasan rapi. Proses cepat. Barangnya bagus bahannya, warnanya cerah mantap pokoknya.',
    image: testi1,
  },
  {
    id: 2,
    name: 'IwanFloss',
    role: 'Pembeli Online',
    text: 'Mantapp barang bagus bahan oke, pengiriman cepat & admin ramah. Worth it banget buat harga segini.',
    image: testi2,
  },
  {
    id: 3,
    name: 'trio.aries',
    role: 'Pembeli Online',
    text: 'Selalu langganan beli atribut bendera di sini. Jahitan rapi, warna tajam tidak mudah luntur, dikirim tepat waktu.',
    image: testi3,
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = index => {
    setCurrentIndex(index);
  };

  return (
    <section className='testimonials-section'>
      <div className='container'>
        <h2
          className='section-title text-center'
          style={{ marginBottom: '3rem' }}
        >
          Apa Kata Pelanggan Kami?
        </h2>

        <div className='testimonial-slider'>
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`testimonial-slide ${index === currentIndex ? 'active' : ''}`}
            >
              <div className='testimonial-card'>
                <p className='testimonial-text'>"{testimonial.text}"</p>

                {testimonial.image && (
                  <div className='testimonial-image-container'>
                    <img
                      src={testimonial.image}
                      alt={`Testimoni dari ${testimonial.name}`}
                      className='testimonial-review-img'
                    />
                  </div>
                )}

                <div className='testimonial-author'>
                  <div>
                    <h4 className='author-name'>{testimonial.name}</h4>
                    <span className='author-role'>
                      ⭐⭐⭐⭐⭐ {testimonial.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className='slider-dots'>
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
