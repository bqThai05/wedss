// src/main/java/vn/samsungstore/service/ReviewService.java
package vn.samsungstore.service;

import vn.samsungstore.dto.CreateReviewRequest;
import vn.samsungstore.dto.ReviewDto;

import java.util.List;

public interface ReviewService {
    List<ReviewDto> getReviewsByProductId(Integer productId);
    ReviewDto createReview(Integer productId, CreateReviewRequest request);
}