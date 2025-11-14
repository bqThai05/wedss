// src/components/Pagination.jsx
import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const pages = [...Array(totalPages).keys()];

    return (
        <div className="mt-8 flex justify-center gap-4">
            {pages.map(page => (
                <button
                    key={page}
                    className={`cursor-pointer ${
                        currentPage === page ? 'font-bold text-blue-600' : 'text-gray-600 hover:text-blue-600'
                    }`}
                    onClick={() => onPageChange(page)}
                >
                    {page + 1}
                </button>
            ))}
        </div>
    );
};

export default Pagination;
