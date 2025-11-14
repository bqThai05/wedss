// src/components/StarRating.jsx
import React from 'react';

const StarRating = ({ rating }) => {
    return (
        <div className="rating rating-sm">
            {[...Array(5)].map((_, i) => (
                <input key={i} type="radio" className="mask mask-star-2 bg-orange-400" readOnly checked={i < rating} />
            ))}
        </div>
    );
};
export default StarRating;