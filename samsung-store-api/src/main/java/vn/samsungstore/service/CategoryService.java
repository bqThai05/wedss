package vn.samsungstore.service;

import vn.samsungstore.dto.CategoryDto;
import vn.samsungstore.dto.CreateCategoryRequest;

import java.util.List;

public interface CategoryService {

    // Create
    CategoryDto createCategory(CreateCategoryRequest request);

    // Read
    List<CategoryDto> getAllCategories();
    CategoryDto getCategoryById(Integer id);
    List<CategoryDto> getRootCategories(); // Thêm phương thức mới

    // Update
    CategoryDto updateCategory(Integer id, CreateCategoryRequest request);

    // Delete
    void deleteCategory(Integer id);
}