// src/main/java/vn/samsungstore/dto/UserDto.java
package vn.samsungstore.dto;

import lombok.Data;

@Data
public class UserDto {
    private Integer id;
    private String username;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String address;
    private String role;
}