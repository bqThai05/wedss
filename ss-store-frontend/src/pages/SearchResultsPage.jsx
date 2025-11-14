// src/pages/SearchResultsPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import Pagination from '../components/Pagination';

const SearchResultsPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || ''; // Lấy từ khóa `q` từ URL

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalItems, setTotalItems] = useState(0);
    const [sort, setSort] = useState('name,asc');

    const fetchSearchResults = useCallback(async () => {
        if (!query) {
            setLoading(false);
            return;
        }
        setLoading(true);
        try {
            const apiUrl = `http://localhost:8080/api/products/search?keyword=${query}&page=${currentPage}&size=8&sort=${sort}`;
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            setProducts(data.products);
            setTotalPages(data.totalPages);
            setTotalItems(data.totalItems);

        } catch (error) {
            console.error("Lỗi khi tìm kiếm sản phẩm:", error);
        } finally {
            setLoading(false);
        }
    }, [query, currentPage, sort]);

    useEffect(() => {
        fetchSearchResults();
    }, [fetchSearchResults]);

    // Reset trang khi đổi từ khóa hoặc cách sắp xếp
    useEffect(() => {
        setCurrentPage(0);
    }, [query, sort]);

    const handleSortChange = (e) => {
        setSort(e.target.value);
    };

    return (
        <div data-theme="light">
            <Navbar />
            <main className="container mx-auto p-4 md:p-8 min-h-[70vh]">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">
                        Kết quả tìm kiếm cho: <span className="text-blue-600">"{query}"</span>
                    </h1>
                     <p className="text-gray-500 mt-2">{totalItems} sản phẩm được tìm thấy</p>
                </div>
                
                {loading ? (
                     <div className="flex justify-center items-center py-20">
                        <span className="loading loading-spinner loading-lg"></span>
                    </div>
                ) : products.length > 0 ? (
                    <>
                         <div className="flex justify-end mb-6">
                            <select className="select select-bordered" value={sort} onChange={handleSortChange}>
                                <option value="name,asc">Sắp xếp theo: Tên A-Z</option>
                                <option value="price,asc">Giá tăng dần</option>
                                <option value="price,desc">Giá giảm dần</option>
                            </select>
                        </div>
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
                ) : (
                    <p className="text-center text-gray-500 py-20">Không tìm thấy sản phẩm nào phù hợp với từ khóa của bạn.</p>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default SearchResultsPage;