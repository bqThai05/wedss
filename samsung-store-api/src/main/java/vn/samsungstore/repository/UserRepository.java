package vn.samsungstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.User;
import java.util.Optional;
import org.springframework.data.jpa.repository.Query; // Thêm import

public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByEmail(String email);
    // Thêm phương thức tìm theo username cho Spring Security
    Optional<User> findByUsername(String username);
    // Thêm phương thức kiểm tra username tồn tại
    boolean existsByUsername(String username);
    @Query("SELECT count(u) FROM User u WHERE u.role = 'USER'")
    long countByUserRole();
}