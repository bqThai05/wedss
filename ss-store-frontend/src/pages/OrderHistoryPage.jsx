import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../hooks/useAuth.js';
import axios from 'axios';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();
    const SERVER_URL = 'http://localhost:8080';

    useEffect(() => {
        const fetchOrders = async () => {
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const response = await axios.get(`${SERVER_URL}/api/orders`, {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                setOrders(response.data);
            } catch (error) {
                console.error('Lỗi khi tải lịch sử đơn hàng:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [token]);

    if (!token && !loading) {
        return <Navigate to="/login" />;
    }

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('vi-VN');

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending': return 'badge-warning';
            case 'completed': return 'badge-success';
            case 'cancelled': return 'badge-error';
            default: return 'badge-ghost';
        }
    };

    return (
        <div data-theme="light">
            <Navbar />
            <main className="container mx-auto p-4 md:p-8 min-h-screen">
                <h1 className="text-3xl font-bold mb-8">Lịch sử đơn hàng</h1>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg"></span>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl mb-4">Bạn chưa có đơn hàng nào.</p>
                        <Link to="/" className="btn btn-primary">Tiếp tục mua sắm</Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map(order => (
                            <div key={order.id} className="card bg-base-100 shadow-md border border-gray-100">
                                <div className="card-body">
                                    {/* --- Header đơn hàng --- */}
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <h2 className="card-title text-lg">Đơn hàng #{order.id}</h2>
                                            <p className="text-sm text-gray-500">
                                                Ngày đặt: {formatDate(order.orderDate)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-lg">
                                                {formatCurrency(order.totalAmount)}
                                            </p>
                                            <div className={`badge ${getStatusColor(order.status)} badge-outline mt-1`}>
                                                {order.status}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="divider my-0"></div>

                                    {/* --- Danh sách sản phẩm --- */}
                                    <div className="divide-y">
                                        {order.orderItems.map((item, index) => (
                                            <div key={index} className="flex items-center gap-4 py-3">
                                                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                                                    <img
                                                        src={
                                                            item.imageUrl
                                                                ? `${SERVER_URL}/api/files/uploads/${item.imageUrl}`
                                                                : 'https://placehold.co/150x150'
                                                        }
                                                        alt={item.productName}
                                                        className="object-cover w-full h-full"
                                                    />
                                                </div>
                                                <div className="flex-grow">
                                                    <p className="font-semibold text-base">{item.productName}</p>
                                                    <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                                                </div>
                                                <p className="text-sm font-medium">
                                                    {formatCurrency(item.priceAtPurchase)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default OrderHistoryPage;
