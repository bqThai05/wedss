import React, { useState, useEffect } from 'react';
import { CartContext } from './CartContext.js'; 
import toast from 'react-hot-toast';

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const storedCart = localStorage.getItem('cart');
        try { return storedCart ? JSON.parse(storedCart) : []; } catch { return []; }
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                );
            }
            return [...prevItems, { ...product, quantity }];
        });
        toast.success(`Đã thêm "${product.name}" vào giỏ hàng!`);
    };

    // === HÀM MỚI: CẬP NHẬT SỐ LƯỢNG ===
    const updateQuantity = (variantId, newQuantity) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === variantId ? { ...item, quantity: newQuantity } : item
            ).filter(item => item.quantity > 0) // Tự động xóa nếu số lượng <= 0
        );
    };

    // === HÀM MỚI: XÓA SẢN PHẨM ===
    const removeFromCart = (variantId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== variantId));
    };

    // === HÀM MỚI: XÓA SẠCH GIỎ HÀNG ===
    const clearCart = () => {
        setCartItems([]);
    };

    // Tính tổng số lượng & tổng tiền
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Các giá trị cung cấp cho toàn bộ app
    const value = {
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};