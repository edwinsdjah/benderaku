import React from 'react';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  // Nomor WA pengguna
  const phoneNumber = '62895325665859';
  const message = encodeURIComponent(
    'Halo Benderaku, saya ingin memesan bendera.'
  );
  const waLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={waLink}
      target='_blank'
      rel='noopener noreferrer'
      className='floating-wa'
    >
      <div className='wa-icon-container'>
        <MessageCircle size={28} color='#fff' />
      </div>
      <span className='wa-text'>Pesan Sekarang</span>
    </a>
  );
};

export default FloatingWhatsApp;
