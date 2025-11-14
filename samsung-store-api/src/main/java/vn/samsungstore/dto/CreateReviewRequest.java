// src/main/java/vn/samsungstore/dto/CreateReviewRequest.java
package vn.samsungstore.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateReviewRequest {
    @NotNull
    @Min(1)
    @Max(5)
    private Byte rating;

    @NotBlank
    private String comment;
}