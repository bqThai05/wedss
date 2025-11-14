package vn.samsungstore.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class OrderItemResponseDto {
    private String productName;
    private int quantity;
    private BigDecimal priceAtPurchase;
    private String imageUrl;
}