// src/main/java/vn/samsungstore/dto/ReviewDto.java
package vn.samsungstore.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ReviewDto {
    private Integer id;
    private byte rating;
    private String comment;
    private LocalDateTime createdAt;
    private String authorName; // Tên người đánh giá
}