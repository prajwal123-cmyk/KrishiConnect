
package com.krishiconnect.krishiconnect_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krishiconnect.krishiconnect_backend.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByCategory(String category);

    List<Product> findByProductNameContainingIgnoreCase(String productName);

    // Get products by Farmer ID
    List<Product> findByFarmer_Id(Long farmerId);

}
