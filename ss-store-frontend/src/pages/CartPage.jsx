import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../hooks/useCart.js'; 
import { useAuth } from '../hooks/useAuth.js';   
import axios from 'axios';
import toast from 'react-hot-toast';

const CartPage = () => {
    const SERVER_URL = 'http://localhost:8080';
    const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
    const { isLoggedIn, token } = useAuth();
    const navigate = useNavigate();

    const formatCurrency = (amount) => 
        new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

    const handleCheckout = async () => {
        if (!isLoggedIn) {
            toast.error('Vui lòng đăng nhập để thanh toán!');
            navigate('/login');
            return;
        }
        if (cartItems.length === 0) {
            toast.error('Giỏ hàng của bạn đang trống!');
            return;
        }

        const orderData = {
            shippingAddress: '123 Đường ABC, Quận 1, TP.HCM',
            orderItems: cartItems.map(item => ({
                productVariantId: item.id,
                quantity: item.quantity,
            })),
        };

        const promise = axios.post(`${SERVER_URL}/api/orders`, orderData, {
            headers: { 'Authorization': `Bearer ${token}` },
        });

        toast.promise(promise, {
            loading: 'Đang xử lý đơn hàng...',
            success: (response) => {
                clearCart();
                navigate('/');
                return `Đặt hàng thành công! Mã đơn hàng: ${response.data}`;
            },
            error: (err) => {
                console.error('Lỗi khi đặt hàng:', err);
                return 'Đặt hàng thất bại. Vui lòng thử lại.';
            },
        });
    };

    return (
        <div data-theme="light">
            <Navbar />
            <main className="container mx-auto p-4 md:p-8 min-h-screen">
                <h1 className="text-3xl font-bold mb-8">Giỏ hàng của bạn</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl">Giỏ hàng của bạn đang trống.</p>
                        <Link to="/" className="btn btn-primary mt-8">Tiếp tục mua sắm</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* --- Danh sách sản phẩm --- */}
                        <div className="lg:col-span-2">
                            <div className="overflow-x-auto">
                                <table className="table w-full">
                                    <thead>
                                        <tr>
                                            <th>Sản phẩm</th>
                                            <th>Giá</th>
                                            <th className="text-center">Số lượng</th>
                                            <th className="text-right">Thành tiền</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map(item => (
                                            <tr key={item.id} className="hover:bg-gray-50 transition-all">
                                                <td>
                                                    <div className="flex items-center gap-4">
                                                        {/* Ảnh sản phẩm to, bo góc, không viền */}
                                                        <div className="w-28 h-28 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                                                            <img
                                                                src={item.imageUrl 
                                                                    ? `${SERVER_URL}/api/files/uploads/${item.imageUrl}` 
                                                                    : 'https://placehold.co/150x150'}
                                                                alt={item.name}
                                                                className="object-cover w-full h-full"
                                                            />
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-lg">{item.name}</div>
                                                            <div className="text-sm opacity-60">{item.modelCode || item.sku}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{formatCurrency(item.price)}</td>
                                                <td>
                                                    <div className="flex items-center justify-center gap-2">
                                                        <button 
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                                                            className="btn btn-sm btn-ghost border rounded-full"
                                                        >
                                                            -
                                                        </button>
                                                        <input 
                                                            type="text" 
                                                            value={item.quantity} 
                                                            readOnly 
                                                            className="input input-bordered input-sm w-12 text-center" 
                                                        />
                                                        <button 
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                                                            className="btn btn-sm btn-ghost border rounded-full"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="text-right font-semibold">
                                                    {formatCurrency(item.price * item.quantity)}
                                                </td>
                                                <td className="text-right">
                                                    <button 
                                                        onClick={() => removeFromCart(item.id)} 
                                                        className="btn btn-ghost btn-xs text-red-500 hover:text-red-600"
                                                    >
                                                        Xóa
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* --- Tổng kết đơn hàng --- */}
                        <div className="card bg-base-200 shadow-lg p-6 h-fit">
                            <h2 className="text-xl font-bold mb-4">Tổng kết đơn hàng</h2>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span>Tạm tính</span> 
                                    <span>{formatCurrency(cartTotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Phí vận chuyển</span> 
                                    <span>Miễn phí</span>
                                </div>
                            </div>
                            <div className="divider my-4"></div>
                            <div className="flex justify-between font-bold text-lg">
                                <span>Tổng cộng</span>
                                <span>{formatCurrency(cartTotal)}</span>
                            </div>
                            <div className="mt-6">
                                <button 
                                    className="btn bg-black text-white hover:bg-gray-800 w-full text-lg"
                                    onClick={handleCheckout}
                                >
                                    Tiến hành thanh toán
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default CartPage;
