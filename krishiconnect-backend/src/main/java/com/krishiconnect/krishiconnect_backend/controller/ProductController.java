
package com.krishiconnect.krishiconnect_backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.krishiconnect.krishiconnect_backend.entity.Product;
import com.krishiconnect.krishiconnect_backend.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // Add Product
    @PostMapping("/add/{farmerId}")
    public ResponseEntity<Map<String, Object>> addProduct(
            @PathVariable Long farmerId,
            @Valid @RequestBody Product product,
            Authentication authentication) {

        String farmerEmail = authentication.getName();

        Product savedProduct =
                productService.addProduct(product, farmerEmail);

        Map<String, Object> response = Map.of(
                "message", "Product added successfully!",
                "productId", savedProduct.getId(),
                "productName", savedProduct.getProductName(),
                "price", savedProduct.getPrice(),
                "quantity", savedProduct.getQuantity()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get All Products - Public Marketplace
    @GetMapping("/all")
    public ResponseEntity<List<Product>> getAllProducts() {

        return ResponseEntity.ok(
                productService.getAllProducts()
        );
    }

    // Get Products of Logged-in Farmer
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Product>> getProductsByFarmer(
            @PathVariable Long farmerId,
            Authentication authentication) {

        String farmerEmail = authentication.getName();

        return ResponseEntity.ok(
                productService.getProductsByFarmerEmail(farmerEmail)
        );
    }

    // Search by Category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Product>> getProductsByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                productService.getProductsByCategory(category)
        );
    }

    // Search by Product Name
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProducts(
            @RequestParam String name) {

        return ResponseEntity.ok(
                productService.searchProducts(name)
        );
    }

    // Update Product
    @PutMapping("/update/{productId}/{farmerId}")
    public ResponseEntity<Map<String, Object>> updateProduct(
            @PathVariable Long productId,
            @PathVariable Long farmerId,
            @Valid @RequestBody Product product,
            Authentication authentication) {

        String farmerEmail = authentication.getName();

        Product updatedProduct = productService.updateProduct(
                productId, farmerEmail, product
        );

        Map<String, Object> response = Map.of(
                "message", "Product updated successfully!",
                "productId", updatedProduct.getId(),
                "productName", updatedProduct.getProductName()
        );

        return ResponseEntity.ok(response);
    }

    // Manually Update Product Stock
    @PutMapping("/stock/{productId}")
    public ResponseEntity<Map<String, Object>> updateStock(
            @PathVariable Long productId,
            @RequestBody Map<String, Integer> request,
            Authentication authentication) {

        String farmerEmail = authentication.getName();

        Integer quantity = request.get("quantity");

        Product updatedProduct = productService.updateStock(
                productId,
                farmerEmail,
                quantity
        );

        Map<String, Object> response = Map.of(
                "message", "Product stock updated successfully!",
                "productId", updatedProduct.getId(),
                "productName", updatedProduct.getProductName(),
                "quantity", updatedProduct.getQuantity()
        );

        return ResponseEntity.ok(response);
    }

    // Delete Product
    @DeleteMapping("/delete/{productId}/{farmerId}")
    public ResponseEntity<Map<String, String>> deleteProduct(
            @PathVariable Long productId,
            @PathVariable Long farmerId,
            Authentication authentication) {

        String farmerEmail = authentication.getName();

        productService.deleteProduct(productId, farmerEmail);

        return ResponseEntity.ok(
                Map.of("message", "Product deleted successfully!")
        );
    }
}
