import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.js'; // Import context từ file .js

// Custom hook để truy cập nhanh vào AuthContext
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};