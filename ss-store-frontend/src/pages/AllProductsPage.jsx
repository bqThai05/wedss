// src/pages/AllProductsPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';

const AllProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [sort, setSort] = useState('createdAt,desc'); // Mặc định sản phẩm mới nhất

    const fetchAllProducts = useCallback(async () => {
        setLoading(true);
        try {
            const apiUrl = `http://localhost:8080/api/products?page=${currentPage}&size=12&sort=${sort}`;
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            setProducts(data.products);
            setTotalPages(data.totalPages);

        } catch (error) {
            console.error("Lỗi khi tải tất cả sản phẩm:", error);
        } finally {
            setLoading(false);
        }
    }, [currentPage, sort]);

    useEffect(() => {
        fetchAllProducts();
    }, [fetchAllProducts]);
    
    useEffect(() => {
        setCurrentPage(0);
    }, [sort]);

    const handleSortChange = (e) => {
        setSort(e.target.value);
    };

    return (
        <div data-theme="light">
            <Navbar />
            <main className="container mx-auto p-4 md:p-8 min-h-[70vh]">
                <h1 className="text-3xl font-bold mb-4">Tất cả Sản phẩm</h1>
                
                <div className="flex justify-end mb-6">
                    <select className="select select-bordered" value={sort} onChange={handleSortChange}>
                        <option value="createdAt,desc">Mới nhất</option>
                        <option value="name,asc">Sắp xếp theo: Tên A-Z</option>
                        <option value="price,asc">Giá tăng dần</option>
                        <option value="price,desc">Giá giảm dần</option>
                    </select>
                </div>
                
                {loading && products.length === 0 ? (
                    <div className="flex justify-center items-center py-20">
                        <span className="loading loading-spinner loading-lg"></span>
                    </div>
                ) : ( 
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default AllProductsPage;