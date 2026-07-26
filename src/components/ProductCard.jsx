import React from 'react';

const ProductCard = ({ product, onClick }) => {
  return (
    <div className='product-card' onClick={onClick}>
      <div className='product-card-image'>
        <div className='product-placeholder-img'>
          <img src={product.src} alt={product.name} />
        </div>
      </div>
      <div className='product-card-content'>
        <h3 className='product-card-title'>{product.name}</h3>
        <p className='product-card-desc'>{product.description}</p>
        <button className='btn-link'>Lihat Spesifikasi &rarr;</button>
      </div>
    </div>
  );
};

export default ProductCard;
