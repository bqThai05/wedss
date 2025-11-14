package vn.samsungstore.repository;

import org.springframework.data.domain.Page; // Thêm import
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.Product;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Integer> {

    // Tìm sản phẩm theo tên (không phân biệt hoa thường)
    List<Product> findByNameContainingIgnoreCase(String keyword);

    // Tìm sản phẩm theo ID của category
    List<Product> findByCategoryId(Integer categoryId);
    Page<Product> findByCategoryId(Integer categoryId, Pageable pageable);

    Page<Product> findByNameContainingIgnoreCase(String keyword, Pageable pageable);


}