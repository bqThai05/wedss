package vn.samsungstore.mapper;
import vn.samsungstore.dto.ProductVariantDto;
import vn.samsungstore.entity.ProductVariant;
public class ProductVariantMapper {
    public static ProductVariantDto toDto(ProductVariant variant) {
        if (variant == null) return null;
        ProductVariantDto dto = new ProductVariantDto();
        dto.setId(variant.getId());
        dto.setSku(variant.getSku());
        dto.setColor(variant.getColor());
        dto.setStorageGb(variant.getStorageGb());
        dto.setPrice(variant.getPrice());
        return dto;
    }
}