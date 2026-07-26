import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className='hero'>
      <div className='hero-background'></div>
      <div className='container hero-container'>
        <div className='hero-content animate-fade-in'>
          <span className='hero-badge'>Pusat Bendera Terbaik</span>
          <h1 className='hero-title'>
            Wujudkan Semangat Nasionalisme dengan{' '}
            <span className='text-highlight'>Bendera Berkualitas</span>
          </h1>
          <p className='hero-description'>
            Benderaku menyediakan berbagai macam bendera mulai dari Abutai,
            Umbul-umbul, hingga Bendera Kipas dengan bahan premium dan warna
            yang tidak mudah pudar.
          </p>
          <div className='hero-cta'>
            <a href='#produk' className='btn btn-primary btn-large'>
              Lihat Koleksi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
