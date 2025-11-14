// src/pages/CategoryPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sort, setSort] = useState('name,asc'); // mặc định sắp xếp theo tên

  // Fetch dữ liệu
  const fetchProductsByCategory = useCallback(async () => {
    setLoading(true);
    try {
      // lấy tên danh mục
      if (!categoryName) {
        const catRes = await fetch(`http://localhost:8080/api/categories/${categoryId}`);
        const catData = await catRes.json();
        setCategoryName(catData.name || 'Danh mục');
      }

      // lấy sản phẩm theo trang và sắp xếp
      const res = await fetch(
        `http://localhost:8080/api/categories/${categoryId}/products?page=${currentPage}&size=8&sort=${sort}`
      );
      const data = await res.json();
      setProducts(data.products || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error('Lỗi khi tải dữ liệu danh mục:', err);
    } finally {
      setLoading(false);
    }
  }, [categoryId, currentPage, sort, categoryName]);

  useEffect(() => {
    fetchProductsByCategory();
  }, [fetchProductsByCategory]);

  // Reset trang khi đổi danh mục hoặc sắp xếp
  useEffect(() => {
    setCurrentPage(0);
  }, [categoryId, sort]);

  const handleSortChange = (e) => {
    setSort(e.target.value);
  };

  // Khi đang tải dữ liệu lần đầu
  if (loading && products.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-base-200">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div data-theme="light">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8">
        {/* Tiêu đề danh mục */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="text-3xl font-bold text-primary mb-4 sm:mb-0">
            {categoryName}
          </h1>
          <select
            className="select select-bordered select-sm sm:select-md"
            value={sort}
            onChange={handleSortChange}
          >
            <option value="name,asc">Tên A-Z</option>
            <option value="price,asc">Giá tăng dần</option>
            <option value="price,desc">Giá giảm dần</option>
          </select>
        </div>

        {/* Hiển thị loading nhẹ trong lúc đổi trang */}
        {loading && (
          <div className="text-center py-4">
            <span className="loading loading-dots loading-md text-primary"></span>
          </div>
        )}

        {/* Lưới sản phẩm */}
        {!loading && products.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Phân trang */}
            <div className="mt-10">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </>
        ) : (
          !loading && (
            <p className="text-center text-gray-500 py-20">
              Chưa có sản phẩm nào trong danh mục này.
            </p>
          )
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
