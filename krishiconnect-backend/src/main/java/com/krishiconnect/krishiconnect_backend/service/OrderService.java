
package com.krishiconnect.krishiconnect_backend.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishiconnect.krishiconnect_backend.dto.CreateOrderRequest;
import com.krishiconnect.krishiconnect_backend.dto.OrderResponse;
import com.krishiconnect.krishiconnect_backend.entity.Farmer;
import com.krishiconnect.krishiconnect_backend.entity.Order;
import com.krishiconnect.krishiconnect_backend.entity.Product;
import com.krishiconnect.krishiconnect_backend.repository.FarmerRepository;
import com.krishiconnect.krishiconnect_backend.repository.OrderRepository;
import com.krishiconnect.krishiconnect_backend.repository.ProductRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final FarmerRepository farmerRepository;
    private final ProductRepository productRepository;

    public OrderService(
            OrderRepository orderRepository,
            FarmerRepository farmerRepository,
            ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.farmerRepository = farmerRepository;
        this.productRepository = productRepository;
    }

    // Create new order
    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {

        Farmer farmer = farmerRepository.findById(request.getFarmerId())
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (!product.getFarmer().getId().equals(farmer.getId())) {
            throw new RuntimeException("Product does not belong to this farmer");
        }

        if (request.getQuantity() > product.getQuantity()) {
            throw new RuntimeException("Insufficient product quantity");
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

        product.setQuantity(product.getQuantity() - request.getQuantity());
        productRepository.save(product);

        Order savedOrder = orderRepository.save(order);

        return convertToResponse(savedOrder);
    }

    // Admin: Get all orders from database
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrdersForAdmin() {

        return orderRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all orders of a farmer
    public List<OrderResponse> getFarmerOrders(Long farmerId) {

        return orderRepository.findByFarmerId(farmerId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all orders of a customer by email
    public List<OrderResponse> getCustomerOrders(String email) {

        return orderRepository.findByCustomerEmailIgnoreCase(email)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get orders by status
    public List<OrderResponse> getOrdersByStatus(
            Long farmerId, String status) {

        return orderRepository.findByFarmerIdAndStatus(
                farmerId, status.toUpperCase())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update order status
    @Transactional
    public OrderResponse updateOrderStatus(
            Long orderId, Long farmerId, String status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getFarmer().getId().equals(farmerId)) {
            throw new RuntimeException("You are not authorized");
        }

        String newStatus = status.toUpperCase();

        if (!List.of("ACCEPTED", "REJECTED", "DELIVERED").contains(newStatus)) {
            throw new RuntimeException("Invalid order status");
        }

        order.setStatus(newStatus);

        return convertToResponse(orderRepository.save(order));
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
