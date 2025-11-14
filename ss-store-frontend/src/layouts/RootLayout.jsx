import React from 'react';
import { Outlet } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';

const RootLayout = () => {
    return (
        <AuthProvider>
            <Outlet /> {/* <Outlet /> là nơi các trang con (App, LoginPage...) sẽ được render */}
        </AuthProvider>
    );
};

export default RootLayout;