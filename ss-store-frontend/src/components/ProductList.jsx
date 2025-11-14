// src/components/ProductList.jsx

import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ title, subtitle, apiUrl }) => { // Nhận props từ bên ngoài
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(apiUrl); // Sử dụng apiUrl được truyền vào
        const data = await response.json();
        setProducts(data.products || []); 
      } catch (error) {
        console.error("Lỗi khi gọi API sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [apiUrl]); // Chạy lại mỗi khi apiUrl thay đổi

  if (loading) {
    return (
      <div className="text-center py-20">
        <span className="loading loading-dots loading-lg"></span>
      </div>
    );
  }

  return (
    <div className='py-16'>
      <div className="text-center mb-12">
        <h2 className='text-4xl font-bold text-black'>{title}</h2>
        {subtitle && <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">{subtitle}</p>}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;