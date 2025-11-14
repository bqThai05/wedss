import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const SERVER_URL = 'http://localhost:8080'; // API backend

  return (
    <div className="card border border-gray-200 rounded-3xl bg-white shadow-sm hover:shadow-md transition-all duration-300 group">
      <Link to={`/products/${product.id}`} className="block text-center">
        {/* Ảnh sản phẩm */}
        <figure className="relative aspect-square overflow-hidden rounded-2xl">
          <img
            src={
              product.imageUrl
                ? `${SERVER_URL}/api/files/uploads/${product.imageUrl}`
                : 'https://placehold.co/400x400'
            }
            alt={product.name}
             className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 rounded-2xl"
          />
        </figure>
        <div className="card-body p-5 text-center">
          <h2 className="card-title text-base font-bold text-gray-900 justify-center h-12 mx-auto">
            {product.name}
          </h2>
          <p className="text-md font-semibold text-gray-800 mt-2">
            {product.price
              ? new Intl.NumberFormat('vi-VN').format(product.price) + 'đ'
              : 'Xem giá'}
          </p>

          <div className="card-actions mt-4 w-full justify-center gap-3">
            <button className="btn btn-sm rounded-full bg-black text-white border border-black hover:bg-gray-900 px-6 py-2">
              Mua ngay
            </button>

          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
