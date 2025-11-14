// src/main/java/vn/samsungstore/controller/AdminController.java
package vn.samsungstore.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.samsungstore.dto.DashboardStatsDto;
import vn.samsungstore.dto.OrderResponseDto;
import vn.samsungstore.entity.Order;
import vn.samsungstore.mapper.OrderMapper;
import vn.samsungstore.repository.OrderRepository;
import vn.samsungstore.service.DashboardService;
import vn.samsungstore.dto.UserDto; // Thêm import
import vn.samsungstore.service.UserService;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final DashboardService dashboardService;
    private final OrderRepository orderRepository; // Dùng trực tiếp repo cho đơn giản
    private final UserService userService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDto> getStats() {
        return ResponseEntity.ok(dashboardService.getDashboardStats());
    }

    @GetMapping("/recent-orders")
    public ResponseEntity<List<OrderResponseDto>> getRecentOrders() {
        List<Order> recentOrders = orderRepository.findTop5ByOrderByOrderDateDesc();
        List<OrderResponseDto> dtos = recentOrders.stream()
                .map(OrderMapper::toDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }
    @GetMapping("/users")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<UserDto> getUserById(@PathVariable Integer id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<UserDto> updateUser(@PathVariable Integer id, @RequestBody UserDto userDto) {
        return ResponseEntity.ok(userService.updateUserByAdmin(id, userDto));
    }
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}