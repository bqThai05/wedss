// src/main/java/vn/samsungstore/mapper/ReviewMapper.java
package vn.samsungstore.mapper;

import vn.samsungstore.dto.ReviewDto;
import vn.samsungstore.entity.Review;

public class ReviewMapper {
    public static ReviewDto toDto(Review review) {
        if (review == null) return null;
        ReviewDto dto = new ReviewDto();
        dto.setId(review.getId());
        dto.setRating(review.getRating());
        dto.setComment(review.getComment());
        dto.setCreatedAt(review.getCreatedAt());
        if (review.getUser() != null) {
            dto.setAuthorName(review.getUser().getFullName());
        }
        return dto;
    }
}