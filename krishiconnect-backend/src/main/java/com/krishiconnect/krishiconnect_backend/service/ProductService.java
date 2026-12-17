
package com.krishiconnect.krishiconnect_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishiconnect.krishiconnect_backend.entity.Farmer;
import com.krishiconnect.krishiconnect_backend.entity.Product;
import com.krishiconnect.krishiconnect_backend.repository.FarmerRepository;
import com.krishiconnect.krishiconnect_backend.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final FarmerRepository farmerRepository;

    public ProductService(
            ProductRepository productRepository,
            FarmerRepository farmerRepository) {

        this.productRepository = productRepository;
        this.farmerRepository = farmerRepository;
    }

    // Find logged-in farmer using JWT email
    private Farmer findFarmerByEmail(String email) {

        Farmer farmer = farmerRepository.findByEmail(email);

        if (farmer == null) {
            throw new RuntimeException("Farmer not found");
        }

        return farmer;
    }

    // Add Product
    public Product addProduct(Product product, String farmerEmail) {

        Farmer farmer = findFarmerByEmail(farmerEmail);

        product.setFarmer(farmer);

        return productRepository.save(product);
    }

    // Get All Products - Public Marketplace
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get Products of Logged-in Farmer
    public List<Product> getProductsByFarmerEmail(String farmerEmail) {

        Farmer farmer = findFarmerByEmail(farmerEmail);

        return productRepository.findByFarmer_Id(farmer.getId());
    }

    // Search Products by Category
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }

    // Search Products by Name
    public List<Product> searchProducts(String productName) {
        return productRepository
                .findByProductNameContainingIgnoreCase(productName);
    }

    // Update Product
    public Product updateProduct(
            Long productId,
            String farmerEmail,
            Product updatedProduct) {

        Farmer farmer = findFarmerByEmail(farmerEmail);

        Product existingProduct = productRepository.findById(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (existingProduct.getFarmer() == null ||
                !existingProduct.getFarmer().getId().equals(farmer.getId())) {

            throw new RuntimeException(
                    "You are not authorized to update this product");
        }

        existingProduct.setProductName(updatedProduct.getProductName());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setQuantity(updatedProduct.getQuantity());
        existingProduct.setUnit(updatedProduct.getUnit());

        return productRepository.save(existingProduct);
    }

    // Manually update product stock
    @Transactional
    public Product updateStock(
            Long productId,
            String farmerEmail,
            Integer newQuantity) {

        if (newQuantity == null || newQuantity < 0) {
            throw new RuntimeException(
                    "Stock quantity cannot be negative");
        }

        Farmer farmer = findFarmerByEmail(farmerEmail);

        Product product = productRepository.findByIdForUpdate(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (product.getFarmer() == null ||
                !product.getFarmer().getId().equals(farmer.getId())) {

            throw new RuntimeException(
                    "You are not authorized to update this product stock");
        }

        product.setQuantity(newQuantity);

        return productRepository.save(product);
    }

    // Delete Product
    public void deleteProduct(Long productId, String farmerEmail) {

        Farmer farmer = findFarmerByEmail(farmerEmail);

        Product existingProduct = productRepository.findById(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (existingProduct.getFarmer() == null ||
                !existingProduct.getFarmer().getId().equals(farmer.getId())) {

            throw new RuntimeException(
                    "You are not authorized to delete this product");
        }

        productRepository.delete(existingProduct);
    }
}
