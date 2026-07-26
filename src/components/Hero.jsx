import React, { useState } from 'react';
import pricelistImg from '../assets/pricelist.jpg';
import './Hero.css';

const Hero = () => {
  const [isPricelistOpen, setIsPricelistOpen] = useState(false);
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
            <button
              className='btn btn-outline btn-large'
              onClick={() => setIsPricelistOpen(true)}
              style={{ marginLeft: '1rem' }}
            >
              Lihat Pricelist
            </button>
          </div>
        </div>
      </div>

      {isPricelistOpen && (
        <div
          className='modal-overlay animate-fade-in'
          onClick={() => setIsPricelistOpen(false)}
        >
          <div
            className='modal-content'
            style={{
              maxWidth: '800px',
              backgroundColor: 'transparent',
              boxShadow: 'none',
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className='modal-close'
              onClick={() => setIsPricelistOpen(false)}
              style={{
                top: '-40px',
                right: '0',
                color: '#fff',
                backgroundColor: 'rgba(255,100,100,0.8)',
              }}
            >
              &times;
            </button>
            <img
              src={pricelistImg}
              alt='Daftar Harga Benderaku'
              style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
