// src/main/java/vn/samsungstore/service/impl/ProductServiceImpl.java

package vn.samsungstore.service.impl;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import vn.samsungstore.dto.CreateOrUpdateVariantRequest;
import vn.samsungstore.dto.CreateProductRequest;
import vn.samsungstore.dto.ProductDto;
import vn.samsungstore.dto.ProductPageDto; // Import DTO mới
import vn.samsungstore.dto.ProductVariantDto;
import vn.samsungstore.entity.Category;
import vn.samsungstore.entity.Product;
import vn.samsungstore.entity.ProductVariant;
import vn.samsungstore.exception.ResourceNotFoundException;
import vn.samsungstore.mapper.ProductMapper;
import vn.samsungstore.mapper.ProductVariantMapper;
import vn.samsungstore.repository.CategoryRepository;
import vn.samsungstore.repository.ProductRepository;
import vn.samsungstore.repository.ProductVariantRepository;
import vn.samsungstore.service.ProductService;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductVariantRepository productVariantRepository;

    public ProductServiceImpl(ProductRepository productRepository,
                              CategoryRepository categoryRepository,
                              ProductVariantRepository productVariantRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.productVariantRepository = productVariantRepository;
    }

    @Override
    public ProductDto createProduct(CreateProductRequest request) {
        Product product = ProductMapper.toProduct(request);
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.getCategoryId()));
        product.setCategory(category);
        Product savedProduct = productRepository.save(product);
        return ProductMapper.toProductDto(savedProduct);
    }

    // Phương thức cũ getAllProducts() không còn dùng nữa, thay bằng phương thức có Pageable

    @Override
    public ProductDto getProductById(Integer id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return ProductMapper.toProductDto(product);
    }

    @Override
    public ProductDto updateProduct(Integer id, CreateProductRequest request) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        existingProduct.setName(request.getName());
        existingProduct.setModelCode(request.getModelCode());
        existingProduct.setDescription(request.getDescription());
        existingProduct.setImageUrl(request.getImageUrl());
        existingProduct.setPrice(request.getPrice());

        if (request.getCategoryId() != null && !request.getCategoryId().equals(existingProduct.getCategory().getId())) {
            Category newCategory = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.getCategoryId()));
            existingProduct.setCategory(newCategory);
        }

        Product updatedProduct = productRepository.save(existingProduct);
        return ProductMapper.toProductDto(updatedProduct);
    }

    @Override
    public void deleteProduct(Integer id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    @Override
    public ProductPageDto searchProducts(String keyword, Pageable pageable) {
        Page<Product> productPage = productRepository.findByNameContainingIgnoreCase(keyword, pageable);
        // Tái sử dụng hàm helper chúng ta đã viết
        return mapToProductPageDto(productPage);
    }

    /**
     * Lấy tất cả sản phẩm có phân trang và sắp xếp.
     */
    @Override
    public ProductPageDto getAllProducts(Pageable pageable) {
        Page<Product> productPage = productRepository.findAll(pageable);
        return mapToProductPageDto(productPage);
    }

    @Override
    public ProductPageDto getProductsByCategoryId(Integer categoryId, Pageable pageable) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new ResourceNotFoundException("Category not found with id: " + categoryId);
        }
        Page<Product> productPage = productRepository.findByCategoryId(categoryId, pageable);
        return mapToProductPageDto(productPage);
    }

    /**
     * Hàm helper private để chuyển đổi một đối tượng Page<Product> thành ProductPageDto.
     * Giúp tái sử dụng code cho cả hai phương thức trên.
     */
    private ProductPageDto mapToProductPageDto(Page<Product> productPage) {
        List<ProductDto> productDtos = productPage.getContent().stream()
                .map(ProductMapper::toProductDto)
                .collect(Collectors.toList());

        ProductPageDto pageDto = new ProductPageDto();
        pageDto.setProducts(productDtos);
        pageDto.setCurrentPage(productPage.getNumber()); // Trang hiện tại (bắt đầu từ 0)
        pageDto.setTotalPages(productPage.getTotalPages()); // Tổng số trang
        pageDto.setTotalItems(productPage.getTotalElements()); // Tổng số sản phẩm

        return pageDto;
    }

    @Override
    public ProductVariantDto addVariantToProduct(Integer productId, CreateOrUpdateVariantRequest request) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + productId));

        ProductVariant variant = new ProductVariant();
        variant.setProduct(product);
        variant.setSku(request.getSku());
        variant.setColor(request.getColor());
        variant.setStorageGb(request.getStorageGb());
        variant.setPrice(request.getPrice());
        variant.setStockQuantity(request.getStockQuantity());

        ProductVariant savedVariant = productVariantRepository.save(variant);
        return ProductVariantMapper.toDto(savedVariant);
    }

    @Override
    public ProductVariantDto updateVariant(Integer variantId, CreateOrUpdateVariantRequest request) {
        ProductVariant existingVariant = productVariantRepository.findById(variantId)
                .orElseThrow(() -> new ResourceNotFoundException("Product Variant not found with id: " + variantId));

        existingVariant.setSku(request.getSku());
        existingVariant.setColor(request.getColor());
        existingVariant.setStorageGb(request.getStorageGb());
        existingVariant.setPrice(request.getPrice());
        existingVariant.setStockQuantity(request.getStockQuantity());

        ProductVariant updatedVariant = productVariantRepository.save(existingVariant);
        return ProductVariantMapper.toDto(updatedVariant);
    }

    @Override
    public void deleteVariant(Integer variantId) {
        if (!productVariantRepository.existsById(variantId)) {
            throw new ResourceNotFoundException("Product Variant not found with id: " + variantId);
        }
        productVariantRepository.deleteById(variantId);
    }
}