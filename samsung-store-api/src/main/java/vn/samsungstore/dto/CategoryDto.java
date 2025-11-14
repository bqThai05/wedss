package vn.samsungstore.dto;

import lombok.Data;

@Data
public class CategoryDto {
    private Integer id;
    private String name;
    private Integer parentId;
}