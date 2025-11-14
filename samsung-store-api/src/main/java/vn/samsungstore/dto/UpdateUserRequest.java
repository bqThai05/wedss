// src/main/java/vn/samsungstore/dto/UpdateUserRequest.java
package vn.samsungstore.dto;

import lombok.Data;

@Data
public class UpdateUserRequest {
    private String fullName;
    private String email;
    private String phoneNumber;
    private String address;
}