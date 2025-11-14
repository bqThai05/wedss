package vn.samsungstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.Category;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Integer> {

    // Thêm phương thức mới để tìm các danh mục không có cha (danh mục gốc)
    List<Category> findByParentIdIsNull();

}