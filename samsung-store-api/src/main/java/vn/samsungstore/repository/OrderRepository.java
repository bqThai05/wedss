package vn.samsungstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.Order;
import java.util.List;
import org.springframework.data.jpa.repository.Query; // Thêm import
import java.math.BigDecimal;

public interface OrderRepository extends JpaRepository<Order, Integer> {
    // Thêm phương thức này
    List<Order> findByUserIdOrderByOrderDateDesc(Integer userId);
    @Query("SELECT SUM(o.totalAmount) FROM Order o")
    BigDecimal findTotalRevenue();

    // Lấy 5 đơn hàng gần nhất
    List<Order> findTop5ByOrderByOrderDateDesc();
}