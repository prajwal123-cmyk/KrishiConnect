
package com.krishiconnect.krishiconnect_backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;

import com.krishiconnect.krishiconnect_backend.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Get all orders of a farmer
    List<Order> findByFarmerId(Long farmerId);

    // Get orders by farmer and status
    List<Order> findByFarmerIdAndStatus(
            Long farmerId,
            String status
    );

    // Get all orders of a customer by email
    List<Order> findByCustomerEmailIgnoreCase(String customerEmail);

    // Lock order row while updating its status
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT o FROM Order o WHERE o.id = :orderId")
    Optional<Order> findByIdForUpdate(@Param("orderId") Long orderId);
}
