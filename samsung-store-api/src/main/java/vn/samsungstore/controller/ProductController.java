// src/main/java/vn/samsungstore/controller/ProductController.java

package vn.samsungstore.controller;

import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.samsungstore.dto.CreateOrUpdateVariantRequest;
import vn.samsungstore.dto.CreateProductRequest;
import vn.samsungstore.dto.ProductDto;
import vn.samsungstore.dto.ProductPageDto;
import vn.samsungstore.dto.ProductVariantDto;
import vn.samsungstore.service.ProductService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/products") // Gom tất cả các API liên quan đến product vào đây
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public ResponseEntity<ProductPageDto> getAllProducts(
            @PageableDefault(size = 8, sort = "createdAt") Pageable pageable) {
        ProductPageDto productPage = productService.getAllProducts(pageable);
        return ResponseEntity.ok(productPage);
    }

    @GetMapping("/search")
    public ResponseEntity<ProductPageDto> searchProducts(
            @RequestParam String keyword,
            @PageableDefault(size = 8, sort = "name") Pageable pageable) { // <-- Thêm Pageable
        ProductPageDto productPage = productService.searchProducts(keyword, pageable);
        return ResponseEntity.ok(productPage);
    }


    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Integer id) {
        ProductDto product = productService.getProductById(id);
        return ResponseEntity.ok(product);
    }

    @PostMapping
    public ResponseEntity<ProductDto> createProduct(@Valid @RequestBody CreateProductRequest request) {
        ProductDto createdProduct = productService.createProduct(request);
        return ResponseEntity.status(201).body(createdProduct);
    }


    @PutMapping("/{id}")
    public ResponseEntity<ProductDto> updateProduct(@PathVariable Integer id, @Valid @RequestBody CreateProductRequest request) {
        ProductDto updatedProduct = productService.updateProduct(id, request);
        return ResponseEntity.ok(updatedProduct);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Integer id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }


    @PostMapping("/{productId}/variants")
    public ResponseEntity<ProductVariantDto> addVariant(
            @PathVariable Integer productId,
            @RequestBody CreateOrUpdateVariantRequest request) {
        ProductVariantDto newVariant = productService.addVariantToProduct(productId, request);
        return ResponseEntity.status(201).body(newVariant);
    }

    @PutMapping("/variants/{variantId}")
    public ResponseEntity<ProductVariantDto> updateVariant(
            @PathVariable Integer variantId,
            @RequestBody CreateOrUpdateVariantRequest request) {
        ProductVariantDto updatedVariant = productService.updateVariant(variantId, request);
        return ResponseEntity.ok(updatedVariant);
    }

    @DeleteMapping("/variants/{variantId}")
    public ResponseEntity<Void> deleteVariant(@PathVariable Integer variantId) {
        productService.deleteVariant(variantId);
        return ResponseEntity.noContent().build();
    }
}