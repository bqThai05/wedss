package vn.samsungstore.dto;

import lombok.Data;

@Data
public class CreateCategoryRequest {
    private String name;
    private Integer parentId;
}