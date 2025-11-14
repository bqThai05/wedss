import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../hooks/useAuth.js';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(errorMessage || 'Tên đăng nhập hoặc mật khẩu không đúng!');
            }

            const data = await response.json(); // Nhận {token, role, username}
            login(data.token);

            if (data.role === 'ADMIN') {
                navigate('/admin/dashboard');
            } else {
                navigate('/');
            }

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div data-theme="light">
            <Navbar />

            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
                <div className="w-full max-w-md bg-white shadow-xl rounded-3xl p-8">
                    <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
                        Đăng nhập tài khoản
                    </h1>
                    <p className="text-center text-gray-500 mb-8 text-sm">
                        Truy cập để khám phá hàng ngàn sản phẩm công nghệ đỉnh cao
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tên đăng nhập
                            </label>
                            <input
                                type="text"
                                placeholder="Nhập tên đăng nhập..."
                                className="input input-bordered w-full rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Mật khẩu
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {error && (
                            <p className="text-red-500 text-sm text-center">{error}</p>
                        )}

                        <button
                            type="submit"
                            className="btn w-full rounded-full bg-black text-white hover:bg-gray-900 text-base font-semibold mt-4"
                        >
                            Đăng nhập
                        </button>

                        <p className="text-center text-sm mt-6 text-gray-600">
                            Chưa có tài khoản?{' '}
                            <Link
                                to="/register"
                                className="text-blue-600 font-medium hover:underline"
                            >
                                Đăng ký ngay
                            </Link>
                        </p>
                    </form>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default LoginPage;
