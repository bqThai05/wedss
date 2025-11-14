package vn.samsungstore.mapper;

import vn.samsungstore.dto.CreateProductRequest;
import vn.samsungstore.dto.ProductDto;
import vn.samsungstore.dto.ProductVariantDto;
import vn.samsungstore.entity.Product;

import java.util.stream.Collectors;
import java.util.Collections;

public class ProductMapper {

    /**
     * Chuyển đổi từ Product Entity sang ProductDto.
     * Hàm này sẽ bao gồm cả việc chuyển đổi danh sách các ProductVariant con.
     * @param product Product Entity từ CSDL.
     * @return ProductDto để trả về cho client.
     */
    public static ProductDto toProductDto(Product product) {
        if (product == null) {
            return null;
        }
        ProductDto dto = new ProductDto();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setModelCode(product.getModelCode());
        dto.setDescription(product.getDescription());
        dto.setPrice(product.getPrice());
        dto.setImageUrl(product.getImageUrl());
        dto.setCreatedAt(product.getCreatedAt());

        // Ánh xạ thông tin category
        if (product.getCategory() != null) {
            dto.setCategoryId(product.getCategory().getId());
            dto.setCategoryName(product.getCategory().getName());
        }

        // === PHẦN CẬP NHẬT MỚI ===
        // Ánh xạ danh sách các biến thể (variants)
        if (product.getVariants() != null && !product.getVariants().isEmpty()) {
            dto.setVariants(product.getVariants().stream()
                    .map(ProductVariantMapper::toDto) // Gọi mapper của ProductVariant
                    .collect(Collectors.toList()));
        } else {
            dto.setVariants(Collections.emptyList()); // Trả về danh sách rỗng nếu không có variant
        }

        return dto;
    }

    /**
     * Chuyển đổi từ CreateProductRequest DTO sang Product Entity.
     * Dùng để tạo hoặc cập nhật sản phẩm.
     * @param request DTO chứa thông tin sản phẩm từ client.
     * @return Product Entity sẵn sàng để lưu vào CSDL.
     */
    public static Product toProduct(CreateProductRequest request) {
        if (request == null) {
            return null;
        }
        Product product = new Product();
        product.setName(request.getName());
        product.setModelCode(request.getModelCode());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setImageUrl(request.getImageUrl());

        // Lưu ý: categoryId sẽ được xử lý ở tầng Service

        return product;
    }
}