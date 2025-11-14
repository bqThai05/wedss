// src/main/java/vn/samsungstore/dto/CreateOrUpdateVariantRequest.java
package vn.samsungstore.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class CreateOrUpdateVariantRequest {
    private String sku;
    private String color;
    private Integer storageGb;
    private BigDecimal price;
    private Integer stockQuantity;
}