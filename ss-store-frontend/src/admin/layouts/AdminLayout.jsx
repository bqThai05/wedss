import React from 'react';
import { Link, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const AdminLayout = () => {
    const navigate = useNavigate();
    
    // Kiểm tra token trực tiếp từ localStorage
    const token = localStorage.getItem('jwtToken');

    // Nếu không có token, chuyển hướng về trang đăng nhập
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    let userRole = '';
    try {
        const decodedToken = jwtDecode(token);
        userRole = decodedToken.role;
    } catch (error) {
        console.error("Invalid token:", error);
        // Nếu token không hợp lệ, xóa nó và chuyển hướng
        localStorage.removeItem('jwtToken');
        return <Navigate to="/login" replace />;
    }
    
    // Nếu không phải là ADMIN, chuyển hướng về trang chủ
    if (userRole !== 'ADMIN') {
        return <Navigate to="/" replace />;
    }

    const handleLogout = () => {
        localStorage.removeItem('jwtToken');
        navigate('/');
        // Tải lại trang để đảm bảo tất cả state được reset
        window.location.reload(); 
    };

    return (
        <div className="drawer lg:drawer-open" data-theme="light">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col items-start p-8">
                {/* Nội dung trang sẽ được hiển thị ở đây */}
                <Outlet />
                <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden fixed top-4 left-4 z-50">
                    Mở Menu
                </label>
            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-60 min-h-full bg-base-200 text-base-content">
                    {/* Sidebar content here */}
                    <li className="menu-title">Admin Dashboard</li>
                    <li><Link to="/admin/dashboard">Tổng quan</Link></li>
                    <li><Link to="/admin/products">Quản lý Sản phẩm</Link></li>
                    <li><Link to="/admin/categories">Quản lý Danh mục</Link></li>
                    <li><Link to="/admin/orders">Quản lý Đơn hàng</Link></li>
                    <li><Link to="/admin/users">Quản lý Người dùng</Link></li>
                    <div className="divider"></div>
                    <li><Link to="/">Về trang người dùng</Link></li>
                    <li><a onClick={handleLogout}>Đăng xuất</a></li>
                </ul>
            </div>
        </div>
    );
};

export default AdminLayout;