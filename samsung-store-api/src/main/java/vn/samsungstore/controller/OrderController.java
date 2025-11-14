package vn.samsungstore.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.samsungstore.dto.CreateOrderRequest;
import vn.samsungstore.service.OrderService;
import vn.samsungstore.dto.OrderResponseDto;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public ResponseEntity<Integer> createOrder(@RequestBody CreateOrderRequest request) {
        Integer orderId = orderService.createOrder(request);
        return ResponseEntity.status(201).body(orderId);
    }

    @GetMapping
    public ResponseEntity<List<OrderResponseDto>> getMyOrders() {
        List<OrderResponseDto> orders = orderService.getMyOrders();
        return ResponseEntity.ok(orders);
    }
    @GetMapping("/all")
    public ResponseEntity<List<OrderResponseDto>> getAllOrdersForAdmin() {
        List<OrderResponseDto> orders = orderService.getAllOrders();
        return ResponseEntity.ok(orders);
    }

    // Endpoint cho Admin cập nhật trạng thái
    @PutMapping("/{id}/status")
    public ResponseEntity<OrderResponseDto> updateOrderStatus(
            @PathVariable Integer id,
            @RequestBody String newStatus) { // Nhận status dưới dạng một chuỗi đơn giản
        // Loại bỏ dấu ngoặc kép không mong muốn nếu có
        String cleanStatus = newStatus.replaceAll("\"", "");
        OrderResponseDto updatedOrder = orderService.updateOrderStatus(id, cleanStatus);
        return ResponseEntity.ok(updatedOrder);
    }
}