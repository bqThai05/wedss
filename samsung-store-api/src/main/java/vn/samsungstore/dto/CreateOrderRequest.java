package vn.samsungstore.dto;

import lombok.Data;
import java.util.List;

@Data
public class CreateOrderRequest {
    // Địa chỉ giao hàng, frontend sẽ gửi lên
    private String shippingAddress;

    // Danh sách các sản phẩm trong giỏ hàng
    private List<OrderItemDto> orderItems;
}