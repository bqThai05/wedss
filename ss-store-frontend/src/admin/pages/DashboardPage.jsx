import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon }) => (
    <div className="stats shadow-md bg-white rounded-lg p-4">
        <div className="stat">
            <div className="stat-figure text-black">{icon}</div>
            <div className="stat-title text-gray-700">{title}</div>
            <div className="stat-value text-2xl text-gray-900">{value}</div>
        </div>
    </div>
);

const DashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const API_URL = 'http://localhost:8080/api/admin';
    const getToken = () => localStorage.getItem('jwtToken');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const config = { headers: { Authorization: `Bearer ${getToken()}` } };
                const [statsRes, ordersRes] = await Promise.all([
                    axios.get(`${API_URL}/stats`, config),
                    axios.get(`${API_URL}/recent-orders`, config)
                ]);
                setStats(statsRes.data);
                setRecentOrders(ordersRes.data);
            } catch (error) {
                console.error("Không thể tải dữ liệu dashboard:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount) + ' đ';

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="w-full p-6 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Tổng quan</h1>

            {/* Phần Thẻ thống kê */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <StatCard 
                    title="Tổng doanh thu" 
                    value={stats ? formatCurrency(stats.totalRevenue) : '0 đ'} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                />
                <StatCard 
                    title="Tổng đơn hàng" 
                    value={stats ? stats.totalOrders : 0} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>}
                />
                <StatCard 
                    title="Tổng khách hàng" 
                    value={stats ? stats.totalCustomers : 0} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 006-6v-1a6 6 0 00-9-5.197M15 21a6 6 0 006-6v-1a6 6 0 00-9-5.197"></path></svg>}
                />
            </div>
            
            {/* Phần Đơn hàng gần đây */}
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Đơn hàng mới</h2>
            <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white shadow-sm">
                <table className="table w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-3 py-2 text-left">ID Đơn hàng</th>
                            <th className="px-3 py-2 text-left">Ngày đặt</th>
                            <th className="px-3 py-2 text-left">Tổng tiền</th>
                            <th className="px-3 py-2 text-left">Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentOrders.map(order => (
                            <tr key={order.id} className="hover:bg-gray-50 transition">
                                <th className='px-3 py-2 font-semibold text-blue-600'>
                                    <Link to="/admin/orders">#{order.id}</Link>
                                </th>
                                <td className="px-3 py-2">{new Date(order.orderDate).toLocaleDateString('vi-VN')}</td>
                                <td className="px-3 py-2">{formatCurrency(order.totalAmount)}</td>
                                <td className="px-3 py-2">
                                    <span className="badge badge-outline badge-warning">{order.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardPage;
