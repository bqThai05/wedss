// src/main/java/vn/samsungstore/controller/CategoryController.java

package vn.samsungstore.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.samsungstore.dto.CategoryDto;
import vn.samsungstore.dto.CreateCategoryRequest;
import vn.samsungstore.dto.ProductPageDto;
import vn.samsungstore.service.CategoryService;
import vn.samsungstore.service.ProductService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryService categoryService;
    private final ProductService productService;

    public CategoryController(CategoryService categoryService, ProductService productService) {
        this.categoryService = categoryService;
        this.productService = productService;
    }

    /**
     * API tạo một danh mục mới (chỉ Admin).
     */
    @PostMapping
    public ResponseEntity<CategoryDto> createCategory(@RequestBody CreateCategoryRequest request) {
        CategoryDto createdCategory = categoryService.createCategory(request);
        return ResponseEntity.status(201).body(createdCategory);
    }

    @GetMapping
    public ResponseEntity<List<CategoryDto>> getCategories(@RequestParam(value = "level", required = false) String level) {
        List<CategoryDto> categories;
        if ("root".equals(level)) {
            categories = categoryService.getRootCategories();
        } else {
            categories = categoryService.getAllCategories();
        }
        return ResponseEntity.ok(categories);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoryDto> getCategoryById(@PathVariable Integer id) {
        CategoryDto category = categoryService.getCategoryById(id);
        return ResponseEntity.ok(category);
    }

    /**
     * API cập nhật một danh mục (chỉ Admin).
     */
    @PutMapping("/{id}")
    public ResponseEntity<CategoryDto> updateCategory(@PathVariable Integer id, @RequestBody CreateCategoryRequest request) {
        CategoryDto updatedCategory = categoryService.updateCategory(id, request);
        return ResponseEntity.ok(updatedCategory);
    }

    /**
     * API xóa một danh mục (chỉ Admin).
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Integer id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * API lấy danh sách sản phẩm thuộc về một danh mục, có hỗ trợ phân trang và sắp xếp.
     * Ví dụ: /api/categories/1/products?page=0&size=10&sort=price,asc
     */
    @GetMapping("/{id}/products")
    public ResponseEntity<ProductPageDto> getProductsByCategoryId(
            @PathVariable Integer id,
            @PageableDefault(size = 8, sort = "name") Pageable pageable) {
        ProductPageDto productPage = productService.getProductsByCategoryId(id, pageable);
        return ResponseEntity.ok(productPage);
    }
}