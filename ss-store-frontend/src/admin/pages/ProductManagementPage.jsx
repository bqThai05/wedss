// src/admin/pages/ProductManagementPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import VariantManager from '../components/VariantManager.jsx';
import Pagination from '../../components/Pagination';

const ProductManagementPage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [uploading, setUploading] = useState(false);

    const SERVER_URL = 'http://localhost:8080';
    const API_URL = `${SERVER_URL}/api`;
    const getToken = () => localStorage.getItem('jwtToken');

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(`${API_URL}/products?page=${currentPage}&size=6`);
            setProducts(response.data.products);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            setError('Không thể tải danh sách sản phẩm. Vui lòng tải lại trang.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [currentPage]);

    const fetchCategories = useCallback(async () => {
        try {
            const response = await axios.get(`${API_URL}/categories`);
            setCategories(response.data);
        } catch (err) {
            console.error("Không thể tải danh mục:", err);
        }
    }, []);

    const refreshCurrentProduct = useCallback(async (productId) => {
        try {
            const response = await axios.get(`${API_URL}/products/${productId}`);
            const updatedProduct = response.data;
            setProducts(prev => prev.map(p => p.id === productId ? updatedProduct : p));
            setCurrentProduct(updatedProduct);
        } catch (err) {
            console.error("Lỗi khi làm mới sản phẩm:", err);
            setError("Không thể cập nhật chi tiết sản phẩm.");
        }
    }, []);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);
    useEffect(() => { fetchCategories(); }, [fetchCategories]);

    const handleOpenModalForCreate = () => {
        setIsEditing(false);
        setCurrentProduct({ name: '', modelCode: '', description: '', categoryId: '', imageUrl: null, price: 0, variants: [] });
        setIsModalOpen(true);
    };

    const handleOpenModalForEdit = (product) => {
        setIsEditing(true);
        setCurrentProduct(JSON.parse(JSON.stringify({ ...product, categoryId: product.categoryId || '' })));
        setIsModalOpen(true);
    };
    
    const handleCloseModal = () => setIsModalOpen(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);
        setUploading(true);
        try {
            const response = await axios.post(`${API_URL}/files/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${getToken()}`
                }
            });
            setCurrentProduct(prev => ({ ...prev, imageUrl: response.data.fileName }));
            toast.success('Tải ảnh lên thành công!');
        } catch (error) {
            console.error('Lỗi khi tải ảnh lên:', error);
            toast.error('Tải ảnh lên thất bại.');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = getToken();
        if (!token) return;

        const config = { headers: { Authorization: `Bearer ${token}` } };
        const productData = {
            ...currentProduct,
            categoryId: Number(currentProduct.categoryId),
            price: Number(currentProduct.price),
        };
        
        const promise = isEditing 
            ? axios.put(`${API_URL}/products/${productData.id}`, productData, config)
            : axios.post(`${API_URL}/products`, productData, config);

        toast.promise(promise, {
            loading: 'Đang lưu sản phẩm...',
            success: (response) => {
                if (!isEditing) {
                    setIsEditing(true);
                    setCurrentProduct(response.data);
                }
                fetchProducts();
                return isEditing ? 'Cập nhật thành công!' : 'Tạo sản phẩm thành công!';
            },
            error: (err) => {
                console.error(err);
                return 'Thao tác thất bại. Vui lòng thử lại.';
            }
        });
    };

    const handleDelete = async (productId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
            try {
                await axios.delete(`${API_URL}/products/${productId}`, {
                    headers: { Authorization: `Bearer ${getToken()}` }
                });
                toast.success('Xóa sản phẩm thành công!');
                fetchProducts();
            } catch (err) {
                setError('Xóa thất bại. Vui lòng thử lại.');
                console.error(err);
            }
        }
    };

    const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount) + ' đ';

    if (loading) return <div className="flex justify-center items-center h-full"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <div className="w-full h-full p-6 bg-gray-50 min-h-screen text-gray-900">
            {error && (
                <div className="alert alert-error mb-4 bg-red-50 text-red-700 border-none px-4 py-2 rounded-lg">
                    <span>{error}</span>
                </div>
            )}

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Quản lý Sản phẩm</h1>
                <span className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={handleOpenModalForCreate}>+ Thêm sản phẩm</span>
            </div>

            <div className="overflow-x-auto bg-white rounded-lg">
                <table className="table w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-3 py-2">Ảnh</th>
                            <th className="px-3 py-2">Tên sản phẩm</th>
                            <th className="px-3 py-2">Giá (VNĐ)</th>
                            <th className="px-3 py-2">Danh mục</th>
                            <th className="px-3 py-2 text-center">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} className="hover:bg-gray-50 transition">
                                <td className="px-3 py-2">
                                    <div className="avatar">
                                        <div className="mask mask-squircle w-12 h-12">
                                            <img src={product.imageUrl ? `${SERVER_URL}/api/files/uploads/${product.imageUrl}` : "https://placehold.co/100x100"} alt={product.name} />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 py-2">
                                    <div className="font-bold">{product.name}</div>
                                    <div className="text-sm opacity-50">{product.modelCode}</div>
                                </td>
                                <td className="px-3 py-2 font-semibold">{formatCurrency(product.price)}</td>
                                <td className="px-3 py-2">{product.categoryName}</td>
                                <td className="px-3 py-2 text-center">
                                    <div className="flex gap-4 justify-center">
                                        <span className="cursor-pointer text-green-600 hover:text-green-800" onClick={() => handleOpenModalForEdit(product)}>Sửa</span>
                                        <span className="cursor-pointer text-red-600 hover:text-red-800" onClick={() => handleDelete(product.id)}>Xóa</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-4 text-gray-500">Chưa có sản phẩm nào.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            {isModalOpen && currentProduct && (
                 <dialog className="modal modal-open">
                    <div className="modal-box w-11/12 max-w-4xl bg-white text-gray-900">
                        <form method="dialog">
                           <span className="cursor-pointer absolute right-2 top-2 text-gray-400 hover:text-gray-800" onClick={handleCloseModal}>✕</span>
                        </form>
                        <h3 className="font-bold text-lg mb-4">{isEditing ? 'Chỉnh sửa Sản phẩm' : 'Thêm Sản phẩm mới'}</h3>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input type="text" name="name" value={currentProduct.name} onChange={handleInputChange} placeholder="Tên sản phẩm" className="input input-bordered w-full" required />
                            <input type="text" name="modelCode" value={currentProduct.modelCode} onChange={handleInputChange} placeholder="Mã Model" className="input input-bordered w-full" required />

                            <div className="form-control">
                                <label className="label"><span className="label-text font-semibold">Ảnh sản phẩm</span></label>
                                <div className="flex items-center gap-4">
                                    <div className="avatar">
                                        <div className="w-24 rounded bg-gray-100">
                                            {currentProduct.imageUrl ? (
                                                <img src={`${SERVER_URL}/api/files/uploads/${currentProduct.imageUrl}`} alt="Xem trước"/>
                                            ) : (
                                                <div className="h-24 flex items-center justify-center text-xs text-gray-400 p-2 text-center">Chưa có ảnh</div>
                                            )}
                                        </div>
                                    </div>
                                    <input type="file" onChange={handleImageUpload} accept="image/*" className="file-input w-full max-w-xs" />
                                    {uploading && <span className="loading loading-spinner text-primary"></span>}
                                </div>
                            </div>

                            <textarea name="description" value={currentProduct.description} onChange={handleInputChange} placeholder="Mô tả" className="textarea textarea-bordered w-full"></textarea>
                            <input type="text" name="price" value={currentProduct.price} onChange={(e)=>{
                                const val = e.target.value.replace(/[^\d]/g, ''); 
                                setCurrentProduct(prev => ({ ...prev, price: val ? Number(val) : 0 }));
                            }} placeholder="Giá tham khảo" className="input input-bordered w-full" />
                            <span className="text-sm mt-1 text-gray-500">Giá hiển thị: {formatCurrency(currentProduct.price)}</span>

                            <select name="categoryId" value={currentProduct.categoryId} onChange={handleInputChange} className="select select-bordered w-full" required>
                                <option value="" disabled>-- Chọn một danh mục --</option>
                                {categories.map(cat => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                            </select>

                            <div className="modal-action flex gap-4">
                                <span className="cursor-pointer text-gray-600 hover:text-gray-900" onClick={handleCloseModal}>Đóng</span>
                                <span className="cursor-pointer text-blue-600 hover:text-blue-800" onClick={handleSubmit}>{isEditing ? 'Lưu thay đổi' : 'Lưu & Tiếp tục'}</span>
                            </div>
                        </form>

                        {isEditing && (
                            <>
                                <div className="divider my-6"></div>
                                <VariantManager 
                                    product={currentProduct}
                                    onVariantsChange={() => refreshCurrentProduct(currentProduct.id)}
                                />
                            </>
                        )}
                    </div>
                </dialog>
            )}
        </div>
    );
};

export default ProductManagementPage;
