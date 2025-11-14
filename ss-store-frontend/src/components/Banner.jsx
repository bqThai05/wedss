// src/components/Banner.jsx

import React, { useState, useRef, useEffect } from 'react';

// Chỉ cần một mảng chứa đường dẫn đến 2 ảnh của em
const bannerImages = [
    '/images/banner-s25.jpg',   // <-- Thay bằng tên file ảnh S25 của em
    '/images/baner2.jpg',       // <-- Thay bằng tên file ảnh Z Fold của em
];

const Banner = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const timeoutRef = useRef(null);

    // useEffect để xử lý việc tự động chuyển slide
    useEffect(() => {
        // Xóa timeout cũ (nếu có) để tránh bị chồng chéo
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        // Tạo một timeout mới để chuyển sang slide tiếp theo
        timeoutRef.current = setTimeout(
            () => {
                // Tăng index lên 1, nếu đến cuối mảng thì quay về 0
                setActiveIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
            },
            4000 // Tự động chuyển sau mỗi 4 giây
        );

        // Hàm dọn dẹp: sẽ được gọi khi component unmount
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [activeIndex]); // Chạy lại mỗi khi activeIndex thay đổi

    return (
        // Sử dụng aspect-ratio để banner giữ tỷ lệ khung hình đẹp mắt
        <div className="relative w-full aspect-video md:aspect-[16/7] overflow-hidden bg-black">
            
            {/* Vòng lặp để render tất cả các ảnh */}
            {bannerImages.map((imageSrc, index) => (
                <img
                    key={index}
                    src={imageSrc}
                    alt={`Banner ${index + 1}`}
                    // Hiệu ứng mờ dần (fade) khi chuyển ảnh
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                        index === activeIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            ))}

             {/* Các chấm điều hướng nhỏ ở dưới (tùy chọn, có thể xóa nếu không muốn) */}
             <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {bannerImages.map((_, index) => (
                    <div 
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            index === activeIndex ? 'bg-white' : 'bg-white/40'
                        }`}
                    />
                ))}
            </div>

        </div>
    );
};

export default Banner;