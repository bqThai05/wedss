// src/main/java/vn/samsungstore/service/impl/UserServiceImpl.java
package vn.samsungstore.service.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import vn.samsungstore.dto.UpdateUserRequest;
import vn.samsungstore.dto.UserDto;
import vn.samsungstore.entity.User;
import vn.samsungstore.exception.ResourceNotFoundException;
import vn.samsungstore.repository.UserRepository;
import vn.samsungstore.service.UserService;
import java.util.List; // Thêm import
import java.util.stream.Collectors;
import org.springframework.security.core.Authentication; // Thêm import
import org.springframework.security.access.AccessDeniedException;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    private User getCurrentAuthenticatedUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));
    }
    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToUserDto)
                .collect(Collectors.toList());
    }

    @Override
    public UserDto getUserById(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        return mapToUserDto(user);
    }

    @Override
    public UserDto updateUserByAdmin(Integer userId, UserDto userDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        user.setFullName(userDto.getFullName());
        user.setEmail(userDto.getEmail());
        user.setPhoneNumber(userDto.getPhoneNumber());
        user.setAddress(userDto.getAddress());
        user.setRole(userDto.getRole()); // Admin có thể đổi Role

        User updatedUser = userRepository.save(user);
        return mapToUserDto(updatedUser);
    }

    @Override
    public UserDto getCurrentUserInfo() {
        User user = getCurrentAuthenticatedUser();
        return mapToUserDto(user);
    }

    @Override
    public UserDto updateCurrentUserInfo(UpdateUserRequest request) {
        User user = getCurrentAuthenticatedUser();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setAddress(request.getAddress());

        User updatedUser = userRepository.save(user);
        return mapToUserDto(updatedUser);
    }
    @Override
    public void deleteUser(Integer userId) {
        // Lấy thông tin người dùng đang thực hiện hành động xóa
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        // Tìm người dùng sẽ bị xóa
        User userToDelete = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        // *** LOGIC QUAN TRỌNG: Kiểm tra xem người dùng có đang tự xóa mình không ***
        if (userToDelete.getUsername().equals(currentUsername)) {
            throw new AccessDeniedException("You cannot delete your own account.");
        }

        // Nếu không phải tự xóa, thì tiến hành xóa
        userRepository.deleteById(userId);
    }

    private UserDto mapToUserDto(User user) {
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setFullName(user.getFullName());
        dto.setEmail(user.getEmail());
        dto.setPhoneNumber(user.getPhoneNumber());
        dto.setAddress(user.getAddress());
        dto.setRole(user.getRole());
        return dto;
    }
}