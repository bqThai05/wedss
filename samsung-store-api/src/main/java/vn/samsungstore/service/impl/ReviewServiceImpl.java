// src/main/java/vn/samsungstore/service/impl/ReviewServiceImpl.java
package vn.samsungstore.service.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import vn.samsungstore.dto.CreateReviewRequest;
import vn.samsungstore.dto.ReviewDto;
import vn.samsungstore.entity.Product;
import vn.samsungstore.entity.Review;
import vn.samsungstore.entity.User;
import vn.samsungstore.exception.ResourceNotFoundException;
import vn.samsungstore.mapper.ReviewMapper;
import vn.samsungstore.repository.ProductRepository;
import vn.samsungstore.repository.ReviewRepository;
import vn.samsungstore.repository.UserRepository;
import vn.samsungstore.service.ReviewService;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Override
    public List<ReviewDto> getReviewsByProductId(Integer productId) {
        List<Review> reviews = reviewRepository.findByProductId(productId);
        return reviews.stream().map(ReviewMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public ReviewDto createReview(Integer productId, CreateReviewRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        Review review = new Review();
        review.setProduct(product);
        review.setUser(user);
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        Review savedReview = reviewRepository.save(review);
        return ReviewMapper.toDto(savedReview);
    }
}