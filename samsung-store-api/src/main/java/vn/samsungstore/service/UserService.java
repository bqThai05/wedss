// src/main/java/vn/samsungstore/service/UserService.java
package vn.samsungstore.service;

import vn.samsungstore.dto.UpdateUserRequest;
import vn.samsungstore.dto.UserDto;
import java.util.List;

public interface UserService {
    UserDto getCurrentUserInfo();
    UserDto updateCurrentUserInfo(UpdateUserRequest request);
    List<UserDto> getAllUsers();
    UserDto getUserById(Integer userId);
    UserDto updateUserByAdmin(Integer userId, UserDto userDto);
    void deleteUser(Integer userId);
}