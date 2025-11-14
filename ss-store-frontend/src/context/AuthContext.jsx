// src/context/AuthContext.jsx

import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from './AuthContext.js'; 

// Bước 2: Dòng "export const AuthContext = createContext(null);" đã được xóa khỏi đây

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('jwtToken'));
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedToken = localStorage.getItem('jwtToken');
        if (storedToken) {
            try {
                const decodedUser = jwtDecode(storedToken);
                if (decodedUser.exp * 1000 > Date.now()) {
                    setToken(storedToken);
                    setUser(decodedUser);
                } else {
                    localStorage.removeItem('jwtToken');
                    setToken(null);
                    setUser(null);
                }
            } catch (error) {
                console.error("Invalid token:", error);
                localStorage.removeItem('jwtToken');
                setToken(null);
                setUser(null);
            }
        }
    }, []);

    const login = (newToken) => {
        try {
            const decodedUser = jwtDecode(newToken);
            localStorage.setItem('jwtToken', newToken);
            setToken(newToken);
            setUser(decodedUser);
        } catch (error) {
            console.error("Failed to decode token on login:", error);
        }
    };

    const logout = () => {
        localStorage.removeItem('jwtToken');
        setToken(null);
        setUser(null);
    };
    
    const value = {
        token,
        user,
        isLoggedIn: !!token,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};