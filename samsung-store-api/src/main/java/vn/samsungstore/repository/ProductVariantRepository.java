package vn.samsungstore.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import vn.samsungstore.entity.ProductVariant;

public interface ProductVariantRepository extends JpaRepository<ProductVariant, Integer> {
}