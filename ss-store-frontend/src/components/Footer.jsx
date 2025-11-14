// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

// Component con cho mỗi cột, không cần thay đổi
const FooterSection = ({ title, links }) => (
    <div>
        <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{title}</h2>
        <ul className="space-y-3 text-sm">
            {links.map((link, index) => (
                <li key={index}>
                    <Link to={link.href} className="text-gray-400 hover:text-white transition-colors">
                        {link.text}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

const Footer = () => {
    // === QUAN TRỌNG: Sửa các ID dưới đây cho khớp với CSDL của em ===
    const CATEGORY_IDS = {
        DI_DONG: 1,
        LAPTOP_MAN_HINH: 2,
        THIET_BI_DEO: 3,
        PHU_KIEN: 4
    };

    return (
        <footer className="bg-neutral-900 text-gray-400">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Phần menu chính của footer */}
                <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    
                    <FooterSection title="Sản phẩm & Dịch vụ" links={[
                        { text: "Di động", href: `/categories/${CATEGORY_IDS.DI_DONG}`},
                        { text: "Laptop & Màn hình", href: `/categories/${CATEGORY_IDS.LAPTOP_MAN_HINH}`},
                        { text: "Thiết bị đeo", href: `/categories/${CATEGORY_IDS.THIET_BI_DEO}`},
                        { text: "Phụ kiện", href: `/categories/${CATEGORY_IDS.PHU_KIEN}`},
                        { text: "Trang chủ", href: "/"}
                    ]}/>

                     <FooterSection title="Cửa hàng" links={[
                        { text: "Tất cả sản phẩm", href: "/products"},
                        { text: "Tìm kiếm", href: "/search"}, // Giả sử có trang tìm kiếm
                        { text: "Hướng dẫn mua hàng", href: "#"},
                    ]}/>

                      <FooterSection title="Hỗ trợ" links={[
                        { text: "Liên hệ", href: "#"},
                        { text: "Trung tâm bảo hành", href: "#"},
                        { text: "Câu hỏi thường gặp", href: "#"},
                    ]}/>

                     <FooterSection title="Tài khoản & Cộng đồng" links={[
                        { text: "Đăng nhập", href: "/login"},
                        { text: "Tài khoản của tôi", href: "/profile"},
                        { text: "Lịch sử đơn hàng", href: "/orders"},
                    ]}/>

                    <FooterSection title="Về chúng tôi" links={[
                        { text: "Thông tin công ty", href: "#"},
                        { text: "Tin tức", href: "#"},
                        { text: "Tuyển dụng", href: "#"},
                    ]}/>
                </div>

                {/* Phần Copyright và Mạng xã hội */}
                <div className="py-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Samsung Clone. Project for educational purposes.</p>
                    <div className="flex gap-4 mt-4 sm:mt-0">
                       <a href="#" className="hover:text-white" aria-label="Facebook">Facebook</a>
                       <a href="#" className="hover:text-white" aria-label="Instagram">Instagram</a>
                       <a href="#" className="hover:text-white" aria-label="Youtube">Youtube</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;