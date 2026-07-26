import React, { useState } from 'react';
import ProductCard from './ProductCard';
import Modal from './Modal';
import './ProductSection.css';

const products = [
  {
    id: 'garuda',
    name: 'Bendera Abutai Garuda',
    description: 'Sablon cerah, bahan ringan berkibar sempurna.',
    spec: 'Bahan: Kain Abutai (Polyester). Ukuran: 90x60cm, 120x80cm. Keunggulan: Ringan, mudah melambai saat angin kecil, warna standar.',
    src: '/src/assets/abutai_garuda.JPG',
  },
  {
    id: 'bunga',
    name: 'Bendera Abutai Bunga',
    description: 'Sablon cerah, bahan ringan berkibar sempurna.',
    spec: 'Bahan: Kain Abutai (Polyester). Ukuran: 90x60cm, 120x80cm. Keunggulan: Ringan, mudah melambai saat angin kecil, warna standar.',
    src: '/src/assets/abutai_bunga.JPG',
  },
  {
    id: 'karet',
    name: 'Bendera Abutai karet',
    description: 'Sablon cerah, bahan ringan berkibar sempurna.',
    spec: 'Bahan: Kain Abutai (Polyester). Ukuran: 90x60cm, 120x80cm. Keunggulan: Ringan, mudah melambai saat angin kecil, warna standar.',
    src: '/src/assets/abutai_karet.JPG',
  },
  {
    id: 'kipas',
    name: 'Bendera Abutai kipas',
    description: 'Sablon cerah, bahan ringan berkibar sempurna.',
    spec: 'Bahan: Kain Abutai (Polyester). Ukuran: 90x60cm, 120x80cm. Keunggulan: Ringan, mudah melambai saat angin kecil, warna standar.',
    src: '/src/assets/abutai_kipas.JPG',
  },
  {
    id: 'marboro',
    name: 'Bendera Abutai marboro',
    description: 'Sablon cerah, bahan ringan berkibar sempurna.',
    spec: 'Bahan: Kain Abutai (Polyester). Ukuran: 90x60cm, 120x80cm. Keunggulan: Ringan, mudah melambai saat angin kecil, warna standar.',
    src: '/src/assets/abutai_marboro.JPG',
  },
  {
    id: 'rantai',
    name: 'Bendera Abutai rantai',
    description: 'Sablon cerah, bahan ringan berkibar sempurna.',
    spec: 'Bahan: Kain Abutai (Polyester). Ukuran: 90x60cm, 120x80cm. Keunggulan: Ringan, mudah melambai saat angin kecil, warna standar.',
    src: '/src/assets/abutai_rantai.JPG',
  },
  {
    id: 'bandana',
    name: 'Bandana',
    description: 'Topi untuk acara resmi atau peringatan kemerdekaan.',
    spec: 'Bahan: Kain Satin / Abutai. Ukuran: Panjang 3 - 5 meter. Keunggulan: Tegak elegan, jahitan rapi, tersedia berbagai model.',
    src: '/src/assets/bandana.JPG',
  },
  {
    id: 'umbul',
    name: 'Umbul-umbul Belang',
    description:
      'Bentuk memanjang vertikal, cocok untuk acara resmi atau peringatan kemerdekaan.',
    spec: 'Bahan: Kain Satin / Abutai. Ukuran: Panjang 3 - 5 meter. Keunggulan: Tegak elegan, jahitan rapi, tersedia berbagai model.',
    src: '/src/assets/umbul_belang.JPG',
  },
  {
    id: 'umbulkuda',
    name: 'Umbul-umbul Kuda Laut',
    description:
      'Bentuk memanjang vertikal, cocok untuk acara resmi atau peringatan kemerdekaan.',
    spec: 'Bahan: Kain Satin / Abutai. Ukuran: Panjang 3 - 5 meter. Keunggulan: Tegak elegan, jahitan rapi, tersedia berbagai model.',
    src: '/src/assets/umbul_kuda_laut.JPG',
  },
  {
    id: 'umbulwarna',
    name: 'Umbul-umbul Warna',
    description:
      'Bentuk memanjang vertikal, cocok untuk acara resmi atau peringatan kemerdekaan.',
    spec: 'Bahan: Kain Satin / Abutai. Ukuran: Panjang 3 - 5 meter. Keunggulan: Tegak elegan, jahitan rapi, tersedia berbagai model.',
    src: '/src/assets/umbul_warna.JPG',
  },
  {
    id: 'kotak',
    name: 'Bendera Kotak',
    description:
      'Bendera standar lapangan atau kantor dengan ketahanan tinggi.',
    spec: 'Bahan: American Drill / Satin. Ukuran: 150x100cm, 200x120cm. Keunggulan: Awet, tebal, tidak mudah robek, cocok untuk outdoor ekstrim.',
    src: '/src/assets/bendera.JPG',
  },
];

const ProductSection = () => {
  const [activeProduct, setActiveProduct] = useState(null);

  const openModal = product => {
    setActiveProduct(product);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveProduct(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id='produk' className='product-section'>
      <div className='container'>
        <div className='section-header text-center'>
          <h2 className='section-title'>Koleksi Bendera Kami</h2>
          <p className='section-subtitle'>
            Pilih jenis bendera sesuai dengan kebutuhan Anda. Klik pada kartu
            untuk melihat spesifikasi detail.
          </p>
        </div>

        <div className='product-grid'>
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => openModal(product)}
            />
          ))}
        </div>
      </div>

      {activeProduct && <Modal product={activeProduct} onClose={closeModal} />}
    </section>
  );
};

export default ProductSection;
