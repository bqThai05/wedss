// src/admin/pages/OrderManagementPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const OrderManagementPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const API_URL = 'http://localhost:8080/api/orders';
    const getToken = () => localStorage.getItem('jwtToken');

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const token = getToken();
            const response = await axios.get(`${API_URL}/all`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data);
        } catch (err) {
            setError('Không thể tải danh sách đơn hàng. Bạn có quyền Admin không?');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const handleStatusChange = async (orderId, newStatus) => {
        const promise = axios.put(
            `${API_URL}/${orderId}/status`, 
            JSON.stringify(newStatus),
            { 
                headers: { 
                    'Authorization': `Bearer ${getToken()}`,
                    'Content-Type': 'application/json' 
                }
            }
        );
        
        toast.promise(promise, {
            loading: `Đang cập nhật đơn hàng #${orderId}...`,
            success: () => {
                fetchOrders();
                return `Cập nhật thành công!`;
            },
            error: 'Cập nhật thất bại. Vui lòng thử lại.'
        });
    };

    const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
    const formatDate = (dateString) => new Date(dateString).toLocaleString('vi-VN');

    const getStatusBadge = (status) => {
        switch (status) {
            case 'PENDING': return 'badge-warning';
            case 'PROCESSING': return 'badge-info';
            case 'SHIPPED': return 'badge-primary';
            case 'COMPLETED': return 'badge-success';
            case 'CANCELLED': return 'badge-error';
            default: return 'badge-ghost';
        }
    }

    if (loading) return <div className="flex justify-center items-center h-full"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <div className="w-full h-full p-6 bg-gray-50 min-h-screen text-gray-900">
            {error && (
                <div className="alert alert-error mb-4 bg-red-50 text-red-700 border-none px-4 py-2 rounded-lg">
                    <span>{error}</span>
                </div>
            )}

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Quản lý Đơn hàng</h1>
            </div>

            <div className="overflow-x-auto bg-white rounded-lg">
                <table className="table w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-3 py-2">ID Đơn hàng</th>
                            <th className="px-3 py-2">Ngày đặt</th>
                            <th className="px-3 py-2">Tổng tiền</th>
                            <th className="px-3 py-2">Trạng thái</th>
                            <th className="px-3 py-2 text-center">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id} className="hover:bg-gray-50 transition">
                                <th className="px-3 py-2 font-bold">#{order.id}</th>
                                <td className="px-3 py-2">{formatDate(order.orderDate)}</td>
                                <td className="px-3 py-2 font-semibold text-accent">{formatCurrency(order.totalAmount)}</td>
                                <td className="px-3 py-2">
                                    <span className={`badge ${getStatusBadge(order.status)}`}>{order.status}</span>
                                </td>
                                <td className="px-3 py-2 text-center">
                                    <div className="dropdown dropdown-left">
                                        <button 
                                            tabIndex={0} 
                                            className="text-black font-semibold hover:text-gray-600 transition-colors duration-200"
                                        >
                                            Cập nhật
                                        </button>
                                        <ul 
                                            tabIndex={0} 
                                            className="dropdown-content menu p-2 shadow bg-white rounded-lg w-44 z-10"
                                        >
                                            <li>
                                                <a 
                                                    className="text-blue-600 hover:text-blue-400 transition-colors duration-200"
                                                    onClick={() => handleStatusChange(order.id, 'PROCESSING')}
                                                >
                                                    Đang xử lý
                                                </a>
                                            </li>
                                            <li>
                                                <a 
                                                    className="text-purple-600 hover:text-purple-400 transition-colors duration-200"
                                                    onClick={() => handleStatusChange(order.id, 'SHIPPED')}
                                                >
                                                    Đã giao hàng
                                                </a>
                                            </li>
                                            <li>
                                                <a 
                                                    className="text-green-600 hover:text-green-400 transition-colors duration-200"
                                                    onClick={() => handleStatusChange(order.id, 'COMPLETED')}
                                                >
                                                    Hoàn thành
                                                </a>
                                            </li>
                                            <div className="divider my-1"></div>
                                            <li>
                                                <a 
                                                    className="text-red-600 hover:text-red-400 transition-colors duration-200"
                                                    onClick={() => handleStatusChange(order.id, 'CANCELLED')}
                                                >
                                                    Hủy đơn
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-4 text-gray-500">Chưa có đơn hàng nào.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderManagementPage;
