import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const CategoryManagementPage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({
        name: '',
        parentId: null,
    });
    const [isEditing, setIsEditing] = useState(false);

    const API_URL = 'http://localhost:8080/api';
    const getToken = () => localStorage.getItem('jwtToken');

    const fetchCategories = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const token = getToken();
            const response = await axios.get(`${API_URL}/categories`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCategories(response.data);
        } catch (err) {
            setError('Không thể tải danh sách danh mục.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const handleOpenModalForCreate = () => {
        setIsEditing(false);
        setCurrentCategory({ name: '', parentId: null });
        setIsModalOpen(true);
    };

    const handleOpenModalForEdit = (category) => {
        setIsEditing(true);
        setCurrentCategory({ id: category.id, name: category.name, parentId: category.parentId });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        const val = name === 'parentId' && value === '' ? null : value;
        setCurrentCategory(prev => ({ ...prev, [name]: val }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = getToken();
        if (!token) return;

        const config = { headers: { Authorization: `Bearer ${token}` } };
        const categoryData = {
             name: currentCategory.name,
             parentId: currentCategory.parentId ? Number(currentCategory.parentId) : null,
        }

        try {
            if (isEditing) {
                await axios.put(`${API_URL}/categories/${currentCategory.id}`, categoryData, config);
            } else {
                await axios.post(`${API_URL}/categories`, categoryData, config);
            }
            handleCloseModal();
            fetchCategories();
        } catch (err) {
            setError('Thao tác thất bại. Vui lòng thử lại.');
            console.error(err);
        }
    };

    const handleDelete = async (categoryId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa danh mục này? (Các danh mục con sẽ bị ảnh hưởng)')) {
            try {
                const token = getToken();
                await axios.delete(`${API_URL}/categories/${categoryId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchCategories();
            } catch (err) {
                setError('Xóa thất bại. Danh mục này có thể đang chứa sản phẩm.');
                console.error(err);
            }
        }
    };

    if (loading) return <div className="flex justify-center items-center h-full"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <div className="w-full h-full p-6 bg-gray-50 min-h-screen text-gray-900">
            {error && (
                <div className="alert alert-error mb-4 bg-red-50 text-red-700 border-none px-4 py-2 rounded-lg">
                    <span>{error}</span>
                </div>
            )}

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Quản lý Danh mục</h1>
                <button 
                    className="text-black hover:text-gray-600 transition-colors duration-200 font-semibold"
                    onClick={handleOpenModalForCreate}
                >
                    + Thêm Danh mục
                </button>
            </div>

            <div className="overflow-x-auto bg-white rounded-lg">
                <table className="table w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-3 py-2">ID</th>
                            <th className="px-3 py-2">Tên danh mục</th>
                            <th className="px-3 py-2">Danh mục cha (ID)</th>
                            <th className="px-3 py-2 text-right">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(cat => (
                            <tr key={cat.id} className="hover:bg-gray-50 transition">
                                <th className="px-3 py-2">{cat.id}</th>
                                <td className="px-3 py-2">{cat.name}</td>
                                <td className="px-3 py-2">{cat.parentId || 'N/A'}</td>
                                <td className="flex gap-4 justify-end px-3 py-2">
                                    <button 
                                        className="text-blue-600 hover:text-blue-400 transition-colors duration-200 font-semibold"
                                        onClick={() => handleOpenModalForEdit(cat)}
                                    >
                                        Sửa
                                    </button>
                                    <button 
                                        className="text-red-600 hover:text-red-400 transition-colors duration-200 font-semibold"
                                        onClick={() => handleDelete(cat.id)}
                                    >
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-4 text-gray-500">Chưa có danh mục nào.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <dialog className="modal modal-open">
                    <div className="modal-box w-11/12 max-w-lg bg-white rounded-lg p-6">
                        <form method="dialog">
                            <button 
                                className="text-gray-600 hover:text-black absolute right-2 top-2 font-bold"
                                onClick={handleCloseModal}
                            >
                                ✕
                            </button>
                        </form>
                        <h3 className="font-bold text-lg mb-4">{isEditing ? 'Chỉnh sửa Danh mục' : 'Thêm Danh mục mới'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                name="name"
                                value={currentCategory.name}
                                onChange={handleInputChange}
                                placeholder="Tên danh mục"
                                className="input input-bordered w-full rounded-md border-gray-300 focus:border-black focus:ring-1 focus:ring-black"
                                required
                            />
                            <select
                                name="parentId"
                                value={currentCategory.parentId || ''}
                                onChange={handleInputChange}
                                className="select select-bordered w-full rounded-md border-gray-300 focus:border-black focus:ring-1 focus:ring-black"
                            >
                                <option value="">-- Không có danh mục cha --</option>
                                {categories.filter(cat => cat.id !== currentCategory.id).map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            <div className="modal-action flex justify-end gap-4">
                                <button 
                                    type="button" 
                                    className="text-gray-600 hover:text-gray-900 font-semibold transition-colors duration-200"
                                    onClick={handleCloseModal}
                                >
                                    Hủy
                                </button>
                                <button 
                                    type="submit" 
                                    className="text-black hover:text-gray-600 font-semibold transition-colors duration-200"
                                >
                                    Lưu
                                </button>
                            </div>
                        </form>
                    </div>
                </dialog>
            )}
        </div>
    );
};

export default CategoryManagementPage;
