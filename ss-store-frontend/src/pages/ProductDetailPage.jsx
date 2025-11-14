import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StarRating from '../components/StarRating';
import ReviewForm from '../components/ReviewForm';
import { useCart } from '../hooks/useCart.js';
import { useAuth } from '../hooks/useAuth.js';

const colorMap = {
    'Xám Titan': '#8A8D8F',
    'Tím Titan': '#A3A2B6',
    'Đen Titan': '#3D3D3D',
    'Vàng Titan': '#E5DBC8',

   
    'Xanh Icy': '#A8C5D6',
    'Xanh lam': '#345A98',
    'Kem Ivory': '#F0EAD6',

  
    'Xám Platinum': '#C0C0C0',

  
    'Trắng Tinh Tế': '#F5F5F5',
    'Xanh Bạc Hà': '#A2D2C1',

   
    'Đen': '#222222',
    'Bạc': '#D3D3D3',
    'Tím Bora': '#B5A2C8',
    'Đen Graphite': '#414247',
    'Trắng': '#FFFFFF',

    
    'Tím Violet': '#8B81C3', 
    'Xanh Lá': '#99D19C',   
    
   
    'Xám Bạc': '#BDBDBD',     
    'Hồng Vàng': '#F2D3C4',  
    
   
    'Xám Tự Tin': '#7F7F7F',   
    'Xanh Mint': '#C5E1A5',    
};

const ProductDetailPage = () => {
    const { productId } = useParams();
    const { addToCart } = useCart();
    const { isLoggedIn, token } = useAuth();
    const SERVER_URL = 'http://localhost:8080';

    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quantity, setQuantity] = useState(1);

    const fetchProductAndReviews = useCallback(async () => {
        setLoading(true);
        try {
            const [productRes, reviewsRes] = await Promise.all([
                axios.get(`${SERVER_URL}/api/products/${productId}`),
                axios.get(`${SERVER_URL}/api/products/${productId}/reviews`)
            ]);
            const productData = productRes.data;
            setProduct(productData);
            setReviews(reviewsRes.data);
            if (productData?.variants?.length > 0) {
                setSelectedVariant(productData.variants[0]);
            }
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
            setProduct(null);
        } finally {
            setLoading(false);
        }
    }, [productId]);

    useEffect(() => {
        fetchProductAndReviews();
    }, [fetchProductAndReviews]);
    
    const handleOptionSelect = (type, value) => {
        if (!product?.variants) return;
        const currentSelection = {
            color: type === 'color' ? value : selectedVariant.color,
            storage: type === 'storage' ? value : selectedVariant.storageGb,
        };
        let newVariant = product.variants.find(
            v => v.color === currentSelection.color && v.storageGb === currentSelection.storage
        ) || (type === 'color'
            ? product.variants.find(v => v.color === value)
            : product.variants.find(v => v.storageGb === value));
        if (newVariant) setSelectedVariant(newVariant);
    };

    const handleAddToCart = () => {
        if (!selectedVariant) return;
        const itemToAdd = {
            id: selectedVariant.id,
            name: `${product.name} (${selectedVariant.color}, ${selectedVariant.storageGb}GB)`,
            price: selectedVariant.price,
            imageUrl: product.imageUrl,
            sku: selectedVariant.sku,
        };
        addToCart(itemToAdd, quantity);
    };
    
    const handleReviewSubmit = async (reviewData) => {
        const promise = axios.post(
            `${SERVER_URL}/api/products/${productId}/reviews`,
            reviewData,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.promise(promise, {
            loading: 'Đang gửi đánh giá...',
            success: (res) => {
                setReviews(prevReviews => [res.data, ...prevReviews]); 
                return 'Cảm ơn bạn đã đánh giá!';
            },
            error: 'Gửi đánh giá thất bại.'
        });
    };

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

    if (loading)
        return <div className="flex justify-center items-center h-screen">
            <span className="loading loading-spinner loading-lg"></span>
        </div>;

    if (!product)
        return (
            <div>
                <Navbar />
                <div className="text-center py-40">
                    <h1 className="text-2xl font-bold">404 | Không tìm thấy sản phẩm</h1>
                </div>
                <Footer />
            </div>
        );

    const uniqueColors = product.variants
        ? [...new Set(product.variants.map(v => v.color).filter(Boolean))]
        : [];
    const uniqueStorages = product.variants
        ? [...new Set(product.variants.map(v => v.storageGb).filter(Boolean).sort((a, b) => a - b))]
        : [];

    return (
        <div className="bg-white">
            <Navbar />
            <main className="container mx-auto px-4 py-8 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                    
                    {/* Ảnh sản phẩm */}
                    <div className="lg:sticky lg:top-24 h-fit">
                        <div className="w-full aspect-square flex items-center justify-center overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300 ring-1 ring-transparent hover:ring-gray-200">
                            <img
                                src={product.imageUrl ? `${SERVER_URL}/api/files/uploads/${product.imageUrl}` : "https://placehold.co/600x600"}
                                alt={product.name}
                                className="w-full h-full object-cover rounded-3xl transition-transform duration-500 hover:scale-105"
                            />
                        </div>
                    </div>

                    {/* Thông tin sản phẩm */}
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold text-black">{product.name}</h1>
                        <p className="text-gray-500 mt-2">
                            {selectedVariant ? `Mã SP: ${selectedVariant.sku}` : `Mã Model: ${product.modelCode}`}
                        </p>
                        <div className="my-6">
                            <span className="text-4xl font-bold text-gray-900">
                                {formatCurrency(selectedVariant ? selectedVariant.price : product.price)}
                            </span>
                        </div>
                        <div className="divider"></div>
                        
                        {/* Màu sắc */}
                        {uniqueColors.length > 0 && (
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold mb-3">
                                    Màu sắc:{" "}
                                    <span className="font-normal text-gray-700">{selectedVariant?.color}</span>
                                </h3>
                                <div className="flex flex-wrap items-center gap-4">
                                    {uniqueColors.map(color => (
                                        <div
                                            key={color}
                                            className="flex flex-col items-center gap-2 cursor-pointer"
                                            onClick={() => handleOptionSelect('color', color)}
                                        >
                                            <div
                                                className={`w-10 h-10 rounded-full transition-all duration-200 ring-offset-2 ring-offset-white 
                                                    ${selectedVariant?.color === color ? 'ring-2 ring-black shadow-md' : 'ring-1 ring-gray-300'} 
                                                    ${(colorMap[color] === '#FFFFFF' || colorMap[color] === '#F5F5F5') && selectedVariant?.color !== color ? 'border border-gray-300' : ''}`}
                                                style={{ backgroundColor: colorMap[color] || '#cccccc' }}
                                            />
                                            <span
                                                className={`text-xs font-medium transition-colors 
                                                    ${selectedVariant?.color === color ? 'text-black' : 'text-gray-500'}`}
                                            >
                                                {color}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Dung lượng */}
                        {uniqueStorages.length > 0 && (
                            <div className="mt-8">
                                <h3 className="text-lg font-semibold mb-3">Dung lượng:</h3>
                                <div className="flex flex-wrap gap-3">
                                    {uniqueStorages.map(storage => (
                                        <button
                                            key={storage}
                                            className={`btn rounded-full min-w-[80px] transition-all duration-300 
                                                ${selectedVariant?.storageGb === storage
                                                    ? 'bg-black text-white border-black'
                                                    : 'bg-white text-black border-gray-300 hover:border-black hover:bg-gray-100'}`}
                                            onClick={() => handleOptionSelect('storage', storage)}
                                        >
                                            {storage}GB
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Số lượng */}
                        <div className="mt-8">
                            <h3 className="text-lg font-semibold mb-3">Số lượng:</h3>
                            <div className="join border border-gray-300 rounded-full bg-gray-50 w-fit">
                                <button
                                    className="btn btn-ghost join-item rounded-l-full text-lg px-5"
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                >
                                    -
                                </button>
                                <div className="join-item px-6 flex items-center font-semibold text-lg">
                                    {quantity}
                                </div>
                                <button
                                    className="btn btn-ghost join-item rounded-r-full text-lg px-5"
                                    onClick={() => setQuantity(q => q + 1)}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Nút hành động */}
                        <div className="grid grid-cols-2 gap-4 mt-10">
                            <button
                                className={`btn w-full rounded-full text-lg transition-colors duration-300
                                    ${selectedVariant ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                                onClick={handleAddToCart}
                                disabled={!selectedVariant}
                            >
                                Thêm vào giỏ
                            </button>
                            <button
                                className={`btn w-full rounded-full text-lg transition-colors duration-300
                                    ${selectedVariant ? 'bg-white text-black border border-black hover:bg-black hover:text-white' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                                disabled={!selectedVariant}
                            >
                                Mua ngay
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mô tả sản phẩm */}
                <div className="mt-16 pt-8 border-t">
                    <h2 className="text-2xl font-bold mb-4">Mô tả sản phẩm</h2>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {product.description || "Chưa có mô tả cho sản phẩm này."}
                    </p>
                </div>

                {/* Đánh giá */}
                <div className="mt-16 pt-8 border-t">
                    <h2 className="text-2xl font-bold mb-8">Đánh giá sản phẩm</h2>
                    {reviews.length > 0 ? (
                        <div className="space-y-8">
                            {reviews.map(review => (
                                <div key={review.id} className="flex gap-4">
                                    <div className="avatar placeholder flex-shrink-0">
                                        <div className="bg-neutral-focus text-neutral-content rounded-full w-12 h-12">
                                            <span>{review.authorName?.charAt(0).toUpperCase() || '?'}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-black">{review.authorName}</div>
                                        <StarRating rating={review.rating} />
                                        <p className="mt-2 text-gray-800">{review.comment}</p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">
                            Chưa có đánh giá nào cho sản phẩm này. Hãy là người đầu tiên đánh giá!
                        </p>
                    )}
                    {isLoggedIn && <ReviewForm onSubmit={handleReviewSubmit} />}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProductDetailPage;
