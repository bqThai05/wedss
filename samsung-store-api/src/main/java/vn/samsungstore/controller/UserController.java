// src/main/java/vn/samsungstore/controller/UserController.java
package vn.samsungstore.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.samsungstore.dto.UpdateUserRequest;
import vn.samsungstore.dto.UserDto;
import vn.samsungstore.service.UserService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserDto> getMyProfile() {
        return ResponseEntity.ok(userService.getCurrentUserInfo());
    }

    @PutMapping("/me")
    public ResponseEntity<UserDto> updateMyProfile(@RequestBody UpdateUserRequest request) {
        return ResponseEntity.ok(userService.updateCurrentUserInfo(request));
    }
}