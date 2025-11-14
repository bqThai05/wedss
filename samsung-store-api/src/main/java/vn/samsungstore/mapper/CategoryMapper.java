package vn.samsungstore.mapper;

import vn.samsungstore.dto.CategoryDto;
import vn.samsungstore.dto.CreateCategoryRequest;
import vn.samsungstore.entity.Category;

public class CategoryMapper {

    public static CategoryDto toCategoryDto(Category category) {
        if (category == null) {
            return null;
        }

        CategoryDto dto = new CategoryDto();
        dto.setId(category.getId());
        dto.setName(category.getName());


        if (category.getParent() != null) {
            dto.setParentId(category.getParent().getId());
        } else {
            dto.setParentId(null);
        }

        return dto;
    }

    public static Category toCategory(CreateCategoryRequest request) {
        if (request == null) {
            return null;
        }
        Category category = new Category();
        category.setName(request.getName());
        return category;
    }
}