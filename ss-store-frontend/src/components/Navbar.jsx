// src/components/Navbar.jsx

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useCart } from '../hooks/useCart.js';
import Search from './Search.jsx';

const Navbar = () => {
    const { isLoggedIn, user, logout } = useAuth(); // Giả sử useAuth trả về cả object user
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchRootCategories = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/categories?level=root');
                if (response.ok) {
                    const data = await response.json();
                    setCategories(data);
                }
            } catch (error) {
                console.error("Lỗi khi tải danh mục:", error);
            }
        };
        fetchRootCategories();
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
        window.location.reload(); // Tải lại để reset state
    };

    return (
        <div className="bg-white/80 backdrop-blur-lg sticky top-0 z-10 border-b border-gray-200">
            <div className="navbar container mx-auto px-4">
                {/* Logo */}
                <div className="navbar-start">
                    <Link to="/" className="text-xl font-bold tracking-wider uppercase text-black">SAMSUNG</Link>
                </div>

                {/* Menu danh mục */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 text-sm font-semibold text-gray-700">
                        {categories.map(cat => (
                            <li key={cat.id}><Link to={`/categories/${cat.id}`}>{cat.name}</Link></li>
                        ))}
                    </ul>
                </div>

                {/* Các icon bên phải */}
                <div className="navbar-end gap-1">
                    <Search />
                    
                    <Link to="/cart" className="btn btn-ghost btn-circle">
                        <div className="indicator">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            {cartCount > 0 && <span className="badge badge-xs badge-primary indicator-item">{cartCount}</span>}
                        </div>
                    </Link>

                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </label>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[50] p-2 shadow bg-base-100 rounded-box w-52 border">
                            {isLoggedIn ? (
                                <>
                                    <li className="menu-title"><span>Xin chào, {user?.sub}</span></li>
                                    {user?.role === 'ADMIN' && <li><Link to="/admin/dashboard">Trang quản trị</Link></li>}
                                    <li><Link to="/orders">Lịch sử đơn hàng</Link></li>
                                    <li><Link to="/profile">Thông tin tài khoản</Link></li>
                                    <div className="divider my-1"></div>
                                    <li><a onClick={handleLogout}>Đăng xuất</a></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/login" className="font-bold">Đăng nhập</Link></li>
                                    <li><Link to="/register">Đăng ký</Link></li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;