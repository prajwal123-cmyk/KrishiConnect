
package com.krishiconnect.krishiconnect_backend.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishiconnect.krishiconnect_backend.dto.CreateOrderRequest;
import com.krishiconnect.krishiconnect_backend.dto.OrderResponse;
import com.krishiconnect.krishiconnect_backend.entity.Farmer;
import com.krishiconnect.krishiconnect_backend.entity.Order;
import com.krishiconnect.krishiconnect_backend.entity.Product;
import com.krishiconnect.krishiconnect_backend.event.OrderStatusChangedEvent;
import com.krishiconnect.krishiconnect_backend.repository.FarmerRepository;
import com.krishiconnect.krishiconnect_backend.repository.OrderRepository;
import com.krishiconnect.krishiconnect_backend.repository.ProductRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final FarmerRepository farmerRepository;
    private final ProductRepository productRepository;
    private final ApplicationEventPublisher eventPublisher;

    public OrderService(
            OrderRepository orderRepository,
            FarmerRepository farmerRepository,
            ProductRepository productRepository,
            ApplicationEventPublisher eventPublisher) {

        this.orderRepository = orderRepository;
        this.farmerRepository = farmerRepository;
        this.productRepository = productRepository;
        this.eventPublisher = eventPublisher;
    }

    // Create new order with automatic stock deduction
    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {

        if (request.getQuantity() == null || request.getQuantity() <= 0) {
            throw new RuntimeException(
                    "Order quantity must be greater than zero");
        }

        Farmer farmer = farmerRepository.findById(request.getFarmerId())
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        Product product = productRepository.findByIdForUpdate(
                request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getFarmer() == null ||
                !product.getFarmer().getId().equals(farmer.getId())) {
            throw new RuntimeException(
                    "Product does not belong to this farmer");
        }

        Integer availableStock = product.getQuantity();

        if (availableStock == null ||
                request.getQuantity() > availableStock) {
            throw new RuntimeException(
                    "Insufficient stock! Available quantity: " +
                    (availableStock == null ? 0 : availableStock));
        }

        BigDecimal total = product.getPrice().multiply(
                BigDecimal.valueOf(request.getQuantity()));

        Order order = new Order();

        order.setCustomerName(request.getCustomerName());
        order.setCustomerEmail(request.getCustomerEmail());
        order.setCustomerMobile(request.getCustomerMobile());
        order.setDeliveryAddress(request.getDeliveryAddress());
        order.setQuantity(request.getQuantity());
        order.setUnitPrice(product.getPrice());
        order.setTotalAmount(total);
        order.setStatus("PENDING");
        order.setFarmer(farmer);
        order.setProduct(product);

        // Automatically reduce stock
        product.setQuantity(availableStock - request.getQuantity());
        productRepository.save(product);

        // Save order
        Order savedOrder = orderRepository.save(order);

        OrderResponse response = convertToResponse(savedOrder);

        // Existing admin notification
        eventPublisher.publishEvent(response);

        return response;
    }

    // Admin: Get all orders
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrdersForAdmin() {

        return orderRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all orders of a farmer
    @Transactional(readOnly = true)
    public List<OrderResponse> getFarmerOrders(Long farmerId) {

        return orderRepository.findByFarmerId(farmerId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all orders of a customer
    @Transactional(readOnly = true)
    public List<OrderResponse> getCustomerOrders(String email) {

        return orderRepository.findByCustomerEmailIgnoreCase(email)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get orders by status
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByStatus(
            Long farmerId, String status) {

        return orderRepository.findByFarmerIdAndStatus(
                farmerId, status.toUpperCase())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update order status and restore stock when rejected
    @Transactional
    public OrderResponse updateOrderStatus(
            Long orderId, Long farmerId, String status) {

        Order order = orderRepository.findByIdForUpdate(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getFarmer().getId().equals(farmerId)) {
            throw new RuntimeException("You are not authorized");
        }

        if (status == null || status.isBlank()) {
            throw new RuntimeException("Order status is required");
        }

        String newStatus = status.trim().toUpperCase();
        String currentStatus = order.getStatus().toUpperCase();

        if (!List.of("ACCEPTED", "REJECTED", "DELIVERED")
                .contains(newStatus)) {
            throw new RuntimeException("Invalid order status");
        }

        // Same status: no duplicate email or stock restoration
        if (currentStatus.equals(newStatus)) {
            return convertToResponse(order);
        }

        // Rejected and delivered orders are terminal
        if ("REJECTED".equals(currentStatus) ||
                "DELIVERED".equals(currentStatus)) {
            throw new RuntimeException(
                    "This order status cannot be changed");
        }

        // Restore stock exactly once when rejected
        if ("REJECTED".equals(newStatus) &&
                !order.isStockRestored()) {

            Product product = productRepository.findByIdForUpdate(
                    order.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException(
                            "Product not found"));

            int currentStock = product.getQuantity() == null
                    ? 0 : product.getQuantity();

            product.setQuantity(currentStock + order.getQuantity());

            productRepository.save(product);

            order.setStockRestored(true);
        }

        order.setStatus(newStatus);

        Order updatedOrder = orderRepository.save(order);

        OrderResponse response = convertToResponse(updatedOrder);

        // Send customer email only for ACCEPTED or REJECTED
        // Email listener runs after successful transaction commit
        if ("ACCEPTED".equals(newStatus) ||
                "REJECTED".equals(newStatus)) {

            eventPublisher.publishEvent(
                    new OrderStatusChangedEvent(response));
        }

        return response;
    }

    // Convert Order entity into response DTO
    private OrderResponse convertToResponse(Order order) {

        OrderResponse response = new OrderResponse();

        response.setOrderId(order.getId());
        response.setCustomerName(order.getCustomerName());
        response.setCustomerEmail(order.getCustomerEmail());
        response.setCustomerMobile(order.getCustomerMobile());
        response.setDeliveryAddress(order.getDeliveryAddress());

        response.setProductId(order.getProduct().getId());
        response.setProductName(order.getProduct().getProductName());
        response.setCategory(order.getProduct().getCategory());

        response.setFarmerName(order.getFarmer().getFullName());

        response.setQuantity(order.getQuantity());
        response.setUnit(order.getProduct().getUnit());

        response.setUnitPrice(order.getUnitPrice());
        response.setTotalAmount(order.getTotalAmount());

        response.setStatus(order.getStatus());
        response.setOrderDate(order.getOrderDate());

        return response;
    }
}
