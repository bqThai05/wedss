// src/main/java/vn/samsungstore/service/impl/OrderServiceImpl.java

package vn.samsungstore.service.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.samsungstore.dto.CreateOrderRequest;
import vn.samsungstore.dto.OrderItemDto;
import vn.samsungstore.dto.OrderResponseDto;
import vn.samsungstore.entity.Order;
import vn.samsungstore.entity.OrderItem;
import vn.samsungstore.entity.ProductVariant;
import vn.samsungstore.entity.User;
import vn.samsungstore.exception.ResourceNotFoundException;
import vn.samsungstore.mapper.OrderMapper;
import vn.samsungstore.repository.OrderRepository;
import vn.samsungstore.repository.ProductVariantRepository;
import vn.samsungstore.repository.UserRepository;
import vn.samsungstore.service.OrderService;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final ProductVariantRepository productVariantRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public Integer createOrder(CreateOrderRequest request) {
        // 1. Lấy thông tin người dùng đang đăng nhập
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        // 2. Tạo đối tượng Order chính
        Order order = new Order();
        order.setUser(currentUser);
        order.setShippingAddress(request.getShippingAddress());
        order.setStatus("PENDING");

        Set<OrderItem> orderItems = new HashSet<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        // 3. Lặp qua từng sản phẩm trong giỏ hàng từ request
        for (OrderItemDto itemDto : request.getOrderItems()) {

            ProductVariant variant = productVariantRepository.findById(itemDto.getProductVariantId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product Variant not found with id: " + itemDto.getProductVariantId()));

            if (variant.getStockQuantity() < itemDto.getQuantity()) {
                throw new IllegalStateException("Không đủ số lượng tồn kho cho sản phẩm: " + variant.getProduct().getName());
            }
            variant.setStockQuantity(variant.getStockQuantity() - itemDto.getQuantity());
            productVariantRepository.save(variant);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProductVariant(variant);
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setPriceAtPurchase(variant.getPrice());

            orderItems.add(orderItem);

            totalAmount = totalAmount.add(variant.getPrice().multiply(BigDecimal.valueOf(itemDto.getQuantity())));
        }

        order.setOrderItems(orderItems);
        order.setTotalAmount(totalAmount);

        // 5. Lưu Order và các OrderItem liên quan vào CSDL
        Order savedOrder = orderRepository.save(order);

        return savedOrder.getId();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDto> getMyOrders() {
        // Lấy username của người dùng đang đăng nhập
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        // Tìm user trong CSDL
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        // Dùng repository để tìm tất cả đơn hàng của user đó
        List<Order> orders = orderRepository.findByUserIdOrderByOrderDateDesc(currentUser.getId());

        // Dùng mapper để chuyển đổi sang DTO và trả về
        return orders.stream()
                .map(OrderMapper::toDto)
                .collect(Collectors.toList());
    }

    // =================================================================
    // =========== CÁC PHƯƠNG THỨC MỚI CHO ADMIN =======================
    // =================================================================

    /**
     * Lấy tất cả đơn hàng trong hệ thống. Dành cho Admin.
     * @return Danh sách tất cả đơn hàng, sắp xếp theo ngày đặt mới nhất.
     */
    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDto> getAllOrders() {
        // Sắp xếp theo ngày đặt hàng mới nhất lên đầu để dễ theo dõi
        List<Order> orders = orderRepository.findAll(Sort.by(Sort.Direction.DESC, "orderDate"));
        return orders.stream()
                .map(OrderMapper::toDto)
                .collect(Collectors.toList());
    }

    /**
     * Cập nhật trạng thái của một đơn hàng. Dành cho Admin.
     * @param orderId ID của đơn hàng cần cập nhật.
     * @param status Trạng thái mới (ví dụ: "PROCESSING", "SHIPPED", "COMPLETED", "CANCELLED").
     * @return Thông tin đơn hàng sau khi đã cập nhật.
     */
    @Override
    @Transactional
    public OrderResponseDto updateOrderStatus(Integer orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        // Set trạng thái mới cho đơn hàng
        order.setStatus(status);

        // Lưu lại vào database
        Order updatedOrder = orderRepository.save(order);

        // Chuyển đổi sang DTO để trả về
        return OrderMapper.toDto(updatedOrder);
    }
}