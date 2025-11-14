// src/pages/ProfilePage.jsx

import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
    const { token, isLoggedIn, logout } = useAuth();
    const [userData, setUserData] = useState({
        username: '', fullName: '', email: '', phoneNumber: '', address: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isLoggedIn) {
            const fetchUserData = async () => {
                try {
                    const response = await axios.get('http://localhost:8080/api/users/me', {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    setUserData(response.data);
                } catch (error) {
                    console.error("Không thể tải thông tin người dùng:", error);
                    toast.error("Phiên đăng nhập hết hạn, vui lòng đăng nhập lại.");
                    logout();
                } finally {
                    setLoading(false);
                }
            };
            fetchUserData();
        } else {
            setLoading(false);
        }
    }, [isLoggedIn, token, logout]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const promise = axios.put('http://localhost:8080/api/users/me', userData, {
            headers: { Authorization: `Bearer ${token}` }
        });

        toast.promise(promise, {
            loading: 'Đang cập nhật...',
            success: 'Cập nhật thông tin thành công!',
            error: 'Cập nhật thất bại. Vui lòng thử lại.'
        });
    };

    if (!isLoggedIn && !loading) {
        return <Navigate to="/login" replace />;
    }

    if (loading) {
        return <div className="flex justify-center items-center h-screen">
            <span className="loading loading-spinner loading-lg"></span>
        </div>;
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <main className="container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Thông tin tài khoản</h1>

                    {/* Card chính */}
                    <div className="bg-white rounded-3xl shadow-xl p-10 space-y-8">
                        {/* Username */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                            <label className="text-gray-600 font-semibold">Tên đăng nhập</label>
                            <input
                                type="text"
                                value={userData.username || ''}
                                className="sm:col-span-2 input input-bordered w-full bg-gray-100 cursor-not-allowed rounded-xl border-gray-300"
                                readOnly
                                disabled
                            />
                        </div>

                        {/* Full Name */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                            <label className="text-gray-600 font-semibold">Họ và tên</label>
                            <input
                                type="text"
                                name="fullName"
                                value={userData.fullName || ''}
                                onChange={handleInputChange}
                                className="sm:col-span-2 input input-bordered w-full rounded-xl border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                            <label className="text-gray-600 font-semibold">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={userData.email || ''}
                                onChange={handleInputChange}
                                className="sm:col-span-2 input input-bordered w-full rounded-xl border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                                required
                            />
                        </div>

                        {/* Phone */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                            <label className="text-gray-600 font-semibold">Số điện thoại</label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                value={userData.phoneNumber || ''}
                                onChange={handleInputChange}
                                className="sm:col-span-2 input input-bordered w-full rounded-xl border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                                required
                            />
                        </div>

                        {/* Address */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                            <label className="text-gray-600 font-semibold pt-2">Địa chỉ</label>
                            <textarea
                                name="address"
                                value={userData.address || ''}
                                onChange={handleInputChange}
                                rows="3"
                                className="sm:col-span-2 textarea textarea-bordered w-full rounded-xl border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                            />
                        </div>

                        {/* Nút lưu */}
                        <div className="pt-6 text-center">
                            <button
                                type="submit"
                                onClick={handleSubmit}
                                className="btn bg-black text-white hover:bg-gray-600 rounded-full px-12 py-3 text-lg font-semibold shadow-md transition"
                            >
                                Lưu thay đổi
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProfilePage;
