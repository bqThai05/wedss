// src/main/java/vn/samsungstore/controller/ReviewController.java
package vn.samsungstore.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.samsungstore.dto.CreateReviewRequest;
import vn.samsungstore.dto.ReviewDto;
import vn.samsungstore.service.ReviewService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/products/{productId}/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ResponseEntity<List<ReviewDto>> getProductReviews(@PathVariable Integer productId) {
        return ResponseEntity.ok(reviewService.getReviewsByProductId(productId));
    }

    @PostMapping
    public ResponseEntity<ReviewDto> addProductReview(
            @PathVariable Integer productId,
            @Valid @RequestBody CreateReviewRequest request) {
        ReviewDto newReview = reviewService.createReview(productId, request);
        return new ResponseEntity<>(newReview, HttpStatus.CREATED);
    }
}