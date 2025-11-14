package vn.samsungstore.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;


@Data
public class ProductDto {
    private Integer id;
    private String name;
    private String modelCode;
    private String description;
    private LocalDateTime createdAt;
    private Integer categoryId; // Chỉ cần ID của category
    private String categoryName; // Thêm tên category cho dễ hiển thị

    private String imageUrl;
    private BigDecimal price;
    private List<ProductVariantDto> variants;
}