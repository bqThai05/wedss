
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from 'react-hot-toast'; 
// Import các trang và layout
import App from './App.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import SearchResultsPage from './pages/SearchResultsPage.jsx';
import CartPage from './pages/CartPage.jsx';
import OrderHistoryPage from './pages/OrderHistoryPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AdminLayout from './admin/layouts/AdminLayout.jsx';
import DashboardPage from './admin/pages/DashboardPage.jsx';
import ProductManagementPage from './admin/pages/ProductManagementPage.jsx';
import CategoryManagementPage from './admin/pages/CategoryManagementPage.jsx';
import UserManagementPage from './admin/pages/UserManagementPage.jsx';
import OrderManagementPage from './admin/pages/OrderManagementPage.jsx';
import AllProductsPage from './pages/AllProductsPage.jsx';

// Import các Provider
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';

import './index.css';

// Định nghĩa routing
const router = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/products/:productId", element: <ProductDetailPage /> },
    { path: "/login", element: <LoginPage /> },
    { path: "/register", element: <RegisterPage /> },
    { path: "/categories/:categoryId", element: <CategoryPage /> },
    { path: "/search", element: <SearchResultsPage /> },
    { path: "/cart", element: <CartPage />},
    { path: "/orders", element: <OrderHistoryPage /> },
    { path: "/profile", element: <ProfilePage /> },
    { path: "/products", element: <AllProductsPage /> },
  
    {
      path: "/admin",
      element: <AdminLayout />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: "dashboard", element: <DashboardPage /> },
        { path: "products", element: <ProductManagementPage /> },
        { path: "categories", element: <CategoryManagementPage /> },
        { path: "orders", element: <OrderManagementPage /> },
        { path: "users", element: <UserManagementPage /> },
      ]
    }
]);

// Render ứng dụng
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <Toaster position="top-center" reverseOrder={false} />
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>,
);