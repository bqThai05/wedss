// src/main/java/vn/samsungstore/dto/ProductPageDto.java
package vn.samsungstore.dto;

import lombok.Data;
import java.util.List;

@Data
public class ProductPageDto {
    private List<ProductDto> products;
    private int currentPage;
    private int totalPages;
    private long totalItems;
}