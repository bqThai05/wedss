// src/admin/pages/UserManagementPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth'; 

const UserManagementPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const { user: loggedInUser } = useAuth(); 

    const API_URL = 'http://localhost:8080/api/admin/users';
    const getToken = () => localStorage.getItem('jwtToken');

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            setUsers(response.data);
        } catch (error) {
            console.error('Không thể tải danh sách người dùng:', error);
            toast.error('Không thể tải dữ liệu.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleOpenModal = (user) => {
        setCurrentUser({ ...user });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentUser(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentUser(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const promise = axios.put(`${API_URL}/${currentUser.id}`, currentUser, {
            headers: { Authorization: `Bearer ${getToken()}` }
        });

        toast.promise(promise, {
            loading: "Đang cập nhật...",
            success: () => {
                handleCloseModal();
                fetchUsers();
                return "Cập nhật thành công!";
            },
            error: "Cập nhật thất bại."
        });
    };
    
    const handleDelete = (userIdToDelete) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này không?')) {
            const promise = axios.delete(`${API_URL}/${userIdToDelete}`, {
                headers: { Authorization: `Bearer ${getToken()}` }
            });

            toast.promise(promise, {
                loading: 'Đang xóa...',
                success: () => {
                    fetchUsers();
                    return 'Xóa thành công!';
                },
                error: (err) => {
                    if (err.response && err.response.status === 403) {
                       return 'Bạn không thể tự xóa tài khoản của mình.';
                    }
                    return 'Xóa thất bại.';
                }
            });
        }
    };

    if (loading) return <div className="flex justify-center items-center h-full"><span className="loading loading-spinner loading-lg"></span></div>;

    return (
        <div className="w-full h-full p-4 bg-base-100">
            <h1 className="text-3xl font-bold mb-6">Quản lý Người dùng</h1>
            <div className="overflow-x-auto">
                <table className="table w-full table-zebra">
                    <thead>
                        <tr>
                            <th>ID</th> 
                            <th>Họ và tên</th> 
                            <th>Email</th> 
                            <th>Vai trò</th>
                            <th className="text-right">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => {
                            const isCurrentUser = user.username === loggedInUser?.sub;
                            return (
                                <tr key={user.id} className="hover">
                                    <th>{user.id}</th> 
                                    <td>{user.fullName}</td> 
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`badge ${user.role === 'ADMIN' ? 'badge-primary' : 'badge-ghost'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="text-right flex justify-end gap-2">
                                        <button 
                                            className="btn btn-sm btn-info rounded-full" 
                                            onClick={() => handleOpenModal(user)}
                                        >
                                            Sửa
                                        </button>
                                        <button 
                                            className="btn btn-sm btn-error rounded-full" 
                                            onClick={() => handleDelete(user.id)} 
                                            disabled={isCurrentUser}
                                        >
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Modal Sửa User */}
            {isModalOpen && currentUser && (
                <dialog className="modal modal-open">
                    <div className="modal-box w-11/12 max-w-lg">
                        <h3 className="font-bold text-lg mb-4">Chỉnh sửa người dùng: {currentUser.username}</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input type="text" name="fullName" value={currentUser.fullName} onChange={handleInputChange} placeholder="Họ và tên" className="input input-bordered w-full" required />
                            <input type="email" name="email" value={currentUser.email} onChange={handleInputChange} placeholder="Email" className="input input-bordered w-full" required />
                            <input type="tel" name="phoneNumber" value={currentUser.phoneNumber} onChange={handleInputChange} placeholder="Số điện thoại" className="input input-bordered w-full" />
                            <textarea name="address" value={currentUser.address} onChange={handleInputChange} placeholder="Địa chỉ" className="textarea textarea-bordered w-full"></textarea>
                            
                            <label className="label-text font-semibold">Vai trò:</label>
                            <select name="role" value={currentUser.role} onChange={handleInputChange} className="select select-bordered w-full">
                                <option value="USER">USER</option>
                                <option value="ADMIN">ADMIN</option>
                            </select>

                            <div className="modal-action">
                                <button type="button" className="btn btn-outline rounded-full" onClick={handleCloseModal}>Hủy</button>
                                <button type="submit" className="btn btn-primary rounded-full">Lưu</button>
                            </div>
                        </form>
                    </div>
                </dialog>
            )}
        </div>
    );
};

export default UserManagementPage;
