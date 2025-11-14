package vn.samsungstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.Review;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Integer> {

    // Tìm tất cả các đánh giá cho một sản phẩm cụ thể.
    List<Review> findByProductId(Integer productId);

}