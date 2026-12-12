
package com.krishiconnect.krishiconnect_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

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
}
