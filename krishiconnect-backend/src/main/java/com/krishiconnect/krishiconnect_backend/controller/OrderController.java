
package com.krishiconnect.krishiconnect_backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.krishiconnect.krishiconnect_backend.dto.CreateOrderRequest;
import com.krishiconnect.krishiconnect_backend.dto.OrderResponse;
import com.krishiconnect.krishiconnect_backend.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Create new order
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody CreateOrderRequest request) {

        return ResponseEntity.ok(
                orderService.createOrder(request));
    }

    // Admin: Get all orders
    @GetMapping("/admin/all")
    public ResponseEntity<List<OrderResponse>> getAllOrdersForAdmin() {

        return ResponseEntity.ok(
                orderService.getAllOrdersForAdmin());
    }

    // Get all orders of a farmer
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<OrderResponse>> getFarmerOrders(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                orderService.getFarmerOrders(farmerId));
    }

    // Get all orders of a customer by email
    @GetMapping("/customer/{email}")
    public ResponseEntity<List<OrderResponse>> getCustomerOrders(
            @PathVariable String email) {

        return ResponseEntity.ok(
                orderService.getCustomerOrders(email));
    }

    // Get orders by status
    @GetMapping("/farmer/{farmerId}/status/{status}")
    public ResponseEntity<List<OrderResponse>> getOrdersByStatus(
            @PathVariable Long farmerId,
            @PathVariable String status) {

        return ResponseEntity.ok(
                orderService.getOrdersByStatus(farmerId, status));
    }

    // Update order status
    @PutMapping("/{orderId}/farmer/{farmerId}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long orderId,
            @PathVariable Long farmerId,
            @RequestParam String status) {

        return ResponseEntity.ok(
                orderService.updateOrderStatus(
                        orderId, farmerId, status));
    }
}
