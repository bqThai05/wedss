// src/components/Search.jsx

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import _ from 'lodash';

const Search = () => {
    const [keyword, setKeyword] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [recentSearches, setRecentSearches] = useState([]);
    const searchRef = useRef(null);
    const navigate = useNavigate(); // Hook để điều hướng

    const API_URL = 'http://localhost:8080/api/products';

    useEffect(() => {
        const savedSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        setRecentSearches(savedSearches);
    }, []);

    useEffect(() => {  
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const searchProducts = useCallback(async (searchKeyword) => {
        if (!searchKeyword.trim()) {
            setResults([]);
            return;
        }
        setLoading(true);
        try {
            // API tìm kiếm này trả về List<ProductDto>, không phải Pageable
            // Nên response.data là một mảng
            const response = await axios.get(`${API_URL}/search?keyword=${searchKeyword}`);
            setResults(response.data);
        } catch (error) {
            console.error('Lỗi khi tìm kiếm:', error);
            setResults([]); // Set về mảng rỗng nếu có lỗi
        } finally {
            setLoading(false);
        }
    }, []);

    const debouncedSearch = useMemo(() => _.debounce(searchProducts, 400), [searchProducts]);

    const handleChange = (e) => {
        const newKeyword = e.target.value;
        setKeyword(newKeyword);
        debouncedSearch(newKeyword);
    };

    const handleSearch = (searchTerm) => {
        if (!searchTerm.trim()) return;

        // Lưu từ khóa vào lịch sử
        const updatedSearches = [searchTerm, ...recentSearches.filter(s => s.toLowerCase() !== searchTerm.toLowerCase())].slice(0, 5);
        setRecentSearches(updatedSearches);
        localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
        
        setIsOpen(false); 
        
        // Chuyển hướng đến trang /search với query parameter
        navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    };
    
    const handleFormSubmit = (e) => {
        e.preventDefault();
        handleSearch(keyword);
    };

    const handleClearRecent = () => {
        setRecentSearches([]);
        localStorage.removeItem('recentSearches');
    };
    
    const handleQuickSearch = (term) => {
        setKeyword(term);
        debouncedSearch(term);
    }

    const handleOpen = () => {
        setIsOpen(true);
        const savedSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        setRecentSearches(savedSearches);
    };
    
    const popularSearches = ["Galaxy S24", "Galaxy Watch6", "Màn hình Odyssey", "Galaxy Tab S9"];

    return (
        <div ref={searchRef}>
            <button onClick={handleOpen} className="btn btn-ghost btn-circle">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-white z-[100] flex justify-center animate-fade-in-down">
                    <div className="w-full max-w-2xl pt-20 px-4">
                        <form onSubmit={handleFormSubmit} className="relative">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Bạn đang tìm kiếm sản phẩm nào?"
                                className="input input-lg w-full bg-gray-100 rounded-full pl-6 pr-12 text-lg"
                                value={keyword}
                                onChange={handleChange}
                            />
                            <button type="button" onClick={() => setIsOpen(false)} className="btn btn-sm btn-circle btn-ghost absolute top-1/2 right-4 -translate-y-1/2">✕</button>
                        </form>
                        
                        <div className="mt-8 max-h-[60vh] overflow-y-auto">
                            {loading && <div className='text-center py-10'><span className="loading loading-dots loading-md"></span></div>}
                            
                            {!loading && keyword && (
                                <ul className="menu bg-transparent p-0">
                                    {results.length > 0 ? results.map(product => (
                                        <li key={product.id}>
                                            <Link to={`/products/${product.id}`} onClick={() => setIsOpen(false)} className="flex gap-4 p-4 rounded-lg hover:bg-gray-100">
                                                <img src={product.imageUrl ? `/images/${product.imageUrl}` : 'https://placehold.co/80x80'} className='w-16 h-16 object-contain rounded-md bg-gray-200' alt={product.name}/>
                                                <div>
                                                    <span className="font-semibold">{product.name}</span>
                                                    <span className="text-sm text-gray-500">{new Intl.NumberFormat('vi-VN').format(product.price)} đ</span>
                                                </div>
                                            </Link>
                                        </li>
                                    )) : <p className="text-center text-gray-500 py-10">Không tìm thấy sản phẩm nào.</p>}
                                </ul>
                            )}
                            
                            {!keyword && (
                                <div className="space-y-6">
                                    {recentSearches.length > 0 && (
                                        <div>
                                            <div className="flex justify-between items-center mb-2">
                                                <h3 className="font-semibold text-gray-700">Tìm kiếm gần đây</h3>
                                                <button onClick={handleClearRecent} className="text-sm text-blue-600 hover:underline">Xóa lịch sử</button>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {recentSearches.map((term, index) => (
                                                    <button key={index} onClick={() => handleQuickSearch(term)} className="btn btn-sm btn-outline rounded-full">
                                                        {term}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-semibold text-gray-700 mb-2">Tìm kiếm phổ biến</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {popularSearches.map((term, index) => (
                                                 <button key={index} onClick={() => handleQuickSearch(term)} className="btn btn-sm btn-ghost bg-gray-100 rounded-full">
                                                    {term}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Search;