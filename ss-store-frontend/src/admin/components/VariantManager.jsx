// src/admin/components/VariantManager.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const VariantManager = ({ product, onVariantsChange }) => {
    const [formState, setFormState] = useState('hidden');
    const [currentVariant, setCurrentVariant] = useState(null);

    const API_URL = 'http://localhost:8080/api/products';
    const getToken = () => localStorage.getItem('jwtToken');

    useEffect(() => {
        if (formState === 'create') {
            setCurrentVariant({
                sku: `${product.modelCode}-`,
                color: '',
                storageGb: '',
                price: product.price || '',
                stockQuantity: 1
            });
        } else if (formState === 'hidden') {
            setCurrentVariant(null);
        }
    }, [formState, product.modelCode, product.price]);

    const handleEditClick = (variant) => {
        setCurrentVariant({ ...variant });
        setFormState('edit');
    };

    const handleCancel = () => setFormState('hidden');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentVariant(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { Authorization: `Bearer ${getToken()}` } };
        const variantData = {
            ...currentVariant,
            storageGb: currentVariant.storageGb ? Number(currentVariant.storageGb) : null,
            price: Number(currentVariant.price),
            stockQuantity: Number(currentVariant.stockQuantity)
        };
        const isEditing = formState === 'edit';
        const promise = isEditing
            ? axios.put(`${API_URL}/variants/${currentVariant.id}`, variantData, config)
            : axios.post(`${API_URL}/${product.id}/variants`, variantData, config);

        toast.promise(promise, {
            loading: 'Đang lưu...',
            success: () => {
                onVariantsChange();
                setFormState('hidden');
                return 'Lưu phiên bản thành công!';
            },
            error: 'Thao tác thất bại!'
        });
    };

    const handleDelete = (variantId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa phiên bản này?')) {
            const promise = axios.delete(`${API_URL}/variants/${variantId}`, {
                headers: { Authorization: `Bearer ${getToken()}` }
            });
            toast.promise(promise, {
                loading: 'Đang xóa...',
                success: () => {
                    onVariantsChange();
                    return 'Xóa thành công!';
                },
                error: 'Xóa thất bại!'
            });
        }
    };

    if (!product.id) {
        return <p className="text-sm text-center text-gray-400 mt-4">Lưu sản phẩm chính trước khi thêm phiên bản.</p>
    }

    return (
        <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-xl text-gray-900">Quản lý Phiên bản</h4>
                <button
                    type="button"
                    className="px-4 py-1 text-sm font-medium text-white bg-black rounded hover:bg-gray-800 transition"
                    onClick={() => setFormState('create')}
                >
                    + Thêm Phiên bản
                </button>
            </div>

            {/* FORM THÊM/SỬA */}
            {formState !== 'hidden' && currentVariant && (
                <form onSubmit={handleSubmit} className="p-5 bg-gray-50 border border-gray-200 rounded-lg mb-5 shadow-sm space-y-4 animate-fade-in">
                    <h5 className="font-semibold text-gray-800">{formState === 'create' ? 'Thêm phiên bản mới' : 'Chỉnh sửa phiên bản'}</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input type="text" name="sku" value={currentVariant.sku} onChange={handleInputChange} placeholder="SKU" className="input input-bordered input-sm w-full" required />
                        <input type="text" name="color" value={currentVariant.color} onChange={handleInputChange} placeholder="Màu sắc" className="input input-bordered input-sm w-full" />
                        <input type="number" name="storageGb" value={currentVariant.storageGb} onChange={handleInputChange} placeholder="Dung lượng (GB)" className="input input-bordered input-sm w-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input type="number" name="price" value={currentVariant.price} onChange={handleInputChange} placeholder="Giá tiền" className="input input-bordered input-sm w-full" required />
                        <input type="number" name="stockQuantity" value={currentVariant.stockQuantity} onChange={handleInputChange} placeholder="Tồn kho" className="input input-bordered input-sm w-full" required />
                    </div>
                    <div className="flex gap-3 justify-end">
                        <button type="button" className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition" onClick={handleCancel}>Hủy</button>
                        <button type="submit" className="px-3 py-1 text-sm font-medium text-white bg-black rounded hover:bg-gray-800 transition">Lưu phiên bản</button>
                    </div>
                </form>
            )}

            {/* BẢNG LIỆT KÊ */}
            <div className="overflow-x-auto max-h-80 border border-gray-200 rounded-lg shadow-sm">
                <table className="table-auto w-full text-left text-gray-800">
                    <thead className="bg-gray-100 sticky top-0">
                        <tr>
                            <th className="px-3 py-2 text-sm font-medium">SKU</th>
                            <th className="px-3 py-2 text-sm font-medium">Màu sắc</th>
                            <th className="px-3 py-2 text-sm font-medium">Dung lượng</th>
                            <th className="px-3 py-2 text-sm font-medium">Giá</th>
                            <th className="px-3 py-2 text-sm font-medium">Tồn kho</th>
                            <th className="px-3 py-2 text-sm font-medium"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {product.variants?.map(variant => (
                            <tr key={variant.id} className="hover:bg-gray-50 transition">
                                <td className="px-3 py-2 font-mono text-xs">{variant.sku}</td>
                                <td className="px-3 py-2">{variant.color || '-'}</td>
                                <td className="px-3 py-2">{variant.storageGb ? `${variant.storageGb} GB` : '-'}</td>
                                <td className="px-3 py-2 font-semibold">{new Intl.NumberFormat('vi-VN').format(variant.price)}đ</td>
                                <td className="px-3 py-2">{variant.stockQuantity}</td>
                                <td className="px-3 py-2 text-right">
                                    <div className="flex gap-2 justify-end">
                                        <button className="px-2 py-1 text-xs font-medium text-black border border-gray-300 rounded hover:bg-gray-100" onClick={() => handleEditClick(variant)}>Sửa</button>
                                        <button className="px-2 py-1 text-xs font-medium text-white bg-red-500 rounded hover:bg-red-600" onClick={() => handleDelete(variant.id)}>Xóa</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {(!product.variants || product.variants.length === 0) && (
                            <tr>
                                <td colSpan="6" className="text-center py-6 text-gray-400">Chưa có phiên bản nào.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VariantManager;
