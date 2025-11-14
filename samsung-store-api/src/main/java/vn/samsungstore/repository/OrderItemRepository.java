package vn.samsungstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Integer> {
}