import React from 'react';

const Modal = ({ product, onClose }) => {
  return (
    <div className='modal-overlay animate-fade-in' onClick={onClose}>
      <div className='modal-content' onClick={e => e.stopPropagation()}>
        <button className='modal-close' onClick={onClose}>
          &times;
        </button>
        <div className='modal-body'>
          <div className='modal-image'>
            <div className='modal-placeholder-img'>
              <img src={product.src} alt={product.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
