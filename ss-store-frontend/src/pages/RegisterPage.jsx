import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../hooks/useAuth.js';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        fullName: '',
        email: '',
        address: '',
        phoneNumber: ''
    });
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(errorMessage || 'Đăng ký không thành công. Vui lòng thử lại.');
            }

            const token = await response.text();
            login(token);
            navigate('/');

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div data-theme="light">
            <Navbar />

            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
                <div className="w-full max-w-lg bg-white shadow-xl rounded-3xl p-8">
                    <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
                        Tạo tài khoản mới
                    </h1>
                    <p className="text-center text-gray-500 mb-8 text-sm">
                        Tham gia cộng đồng để nhận ưu đãi & cập nhật công nghệ mới nhất 
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Họ tên + username */}
                        <div className="flex gap-4">
                            <div className="w-1/2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Họ và tên
                                </label>
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Họ và tên"
                                    className="input input-bordered w-full rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="w-1/2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tên đăng nhập
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Tên đăng nhập"
                                    className="input input-bordered w-full rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                className="input input-bordered w-full rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500"
                                required
                                onChange={handleChange}
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500"
                                required
                                onChange={handleChange}
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                placeholder="Số điện thoại"
                                className="input input-bordered w-full rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500"
                                required
                                onChange={handleChange}
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Địa chỉ"
                                className="input input-bordered w-full rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500"
                                required
                                onChange={handleChange}
                            />
                        </div>

                        {/* Error */}
                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn w-full rounded-full bg-black text-white hover:bg-gray-900 text-base font-semibold mt-4"
                        >
                            Đăng ký
                        </button>

                        <p className="text-center text-sm mt-6 text-gray-600">
                            Đã có tài khoản?{' '}
                            <Link
                                to="/login"
                                className="text-blue-600 font-medium hover:underline"
                            >
                                Đăng nhập
                            </Link>
                        </p>
                    </form>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default RegisterPage;
