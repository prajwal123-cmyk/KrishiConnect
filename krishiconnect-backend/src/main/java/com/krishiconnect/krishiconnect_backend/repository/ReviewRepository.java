
package com.krishiconnect.krishiconnect_backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krishiconnect.krishiconnect_backend.entity.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByProduct_IdOrderByCreatedAtDesc(Long productId);

    Optional<Review> findByCustomer_IdAndProduct_Id(
            Long customerId,
            Long productId
    );

    boolean existsByCustomer_IdAndProduct_Id(
            Long customerId,
            Long productId
    );

    List<Review> findByCustomer_Id(Long customerId);

    long countByProduct_Id(Long productId);

    List<Review> findByProduct_Id(Long productId);
}
