// src/components/ReviewForm.jsx
import React, { useState } from 'react';

const ReviewForm = ({ onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ rating: Number(rating), comment });
        setRating(0);
        setComment('');
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-gray-50 rounded-lg mt-8">
            <h3 className="font-bold text-lg">Viết đánh giá của bạn</h3>
            <div className="my-4">
                <label className="label-text font-semibold">Chất lượng sản phẩm:</label>
                <div className="rating rating-lg mt-2">
                    {[1, 2, 3, 4, 5].map(star => (
                        <input key={star} type="radio" name="rating-2" value={star}
                            className="mask mask-star-2 bg-orange-400"
                            onChange={(e) => setRating(e.target.value)}
                        />
                    ))}
                </div>
            </div>
            <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Hãy chia sẻ cảm nhận của bạn về sản phẩm..."
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
            ></textarea>
            <button type="submit" className="btn btn-primary mt-4 rounded-full">Gửi đánh giá</button>
        </form>
    );
};
export default ReviewForm;