package vn.samsungstore.dto;
import lombok.Data;
import java.math.BigDecimal;
@Data
public class ProductVariantDto {
    private Integer id;
    private String sku;
    private String color;
    private Integer storageGb;
    private BigDecimal price;
}