// src/App.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';

function App() {
  const SERVER_URL = 'http://localhost:8080';

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Toaster position="top-center" reverseOrder={false} />
      <header>
        <Navbar />
      </header>
      
      <main className="flex-grow">
        <Banner />
        
        <section className="container mx-auto px-4">
          <ProductList 
            title="Khám phá Sản phẩm Mới nhất"
            subtitle="Cập nhật những công nghệ đột phá và thiết kế hàng đầu từ Samsung."
            // Lấy 8 sản phẩm trang 0, sắp xếp theo ngày tạo mới nhất
            apiUrl={`${SERVER_URL}/api/products?page=0&size=8&sort=createdAt,desc`}
          />
        </section>

        {/* Thêm một nút "Xem tất cả sản phẩm" */}
        <section className="text-center pb-16">
            <Link to="/products" className="btn btn-outline rounded-full px-8">
                Xem tất cả sản phẩm
            </Link>
        </section>

      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;