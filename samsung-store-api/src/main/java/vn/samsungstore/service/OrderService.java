package vn.samsungstore.service;

import vn.samsungstore.dto.CreateOrderRequest;
import vn.samsungstore.dto.OrderResponseDto; // Thêm import
import java.util.List; // Thêm import

public interface OrderService {
    Integer createOrder(CreateOrderRequest request);
    // Thêm phương thức này
    List<OrderResponseDto> getMyOrders();
    List<OrderResponseDto> getAllOrders();
    OrderResponseDto updateOrderStatus(Integer orderId, String status);
}