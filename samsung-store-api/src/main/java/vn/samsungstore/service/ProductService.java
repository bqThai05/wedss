// src/main/java/vn/samsungstore/service/ProductService.java

package vn.samsungstore.service;

import org.springframework.data.domain.Pageable;
import vn.samsungstore.dto.*;

import java.util.List;

public interface ProductService {

    // CRUD
    ProductDto createProduct(CreateProductRequest request);
    ProductDto getProductById(Integer id);
    ProductDto updateProduct(Integer id, CreateProductRequest request);
    void deleteProduct(Integer id);

    // Chức năng tìm kiếm
    ProductPageDto searchProducts(String keyword, Pageable pageable);

    // Chức năng lấy sản phẩm có phân trang
    ProductPageDto getAllProducts(Pageable pageable);
    ProductPageDto getProductsByCategoryId(Integer categoryId, Pageable pageable); // <--- SỬA LẠI DÒNG NÀY

    // Chức năng quản lý phiên bản
    ProductVariantDto addVariantToProduct(Integer productId, CreateOrUpdateVariantRequest request);
    ProductVariantDto updateVariant(Integer variantId, CreateOrUpdateVariantRequest request);
    void deleteVariant(Integer variantId);
}