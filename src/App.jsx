import React from 'react';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import TestimonialSlider from './components/TestimonialSlider';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <>
      <main>
        <Hero />
        <ProductSection />
        <TestimonialSlider />
      </main>

      <FloatingWhatsApp />

      <footer
        style={{
          backgroundColor: '#1A1A1A',
          color: '#FFF',
          padding: '2rem 0',
          textAlign: 'center',
        }}
      >
        <p>
          © {new Date().getFullYear()} Benderaku. Semua Hak Cipta Dilindungi.
        </p>
      </footer>
    </>
  );
}

export default App;
