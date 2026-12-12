
package com.krishiconnect.krishiconnect_backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.krishiconnect.krishiconnect_backend.config.JwtUtil;
import com.krishiconnect.krishiconnect_backend.dto.FarmerAdminResponse;
import com.krishiconnect.krishiconnect_backend.entity.Farmer;
import com.krishiconnect.krishiconnect_backend.service.AdminService;
import com.krishiconnect.krishiconnect_backend.service.FarmerService;

import com.krishiconnect.krishiconnect_backend.repository.FarmerRepository;
import com.krishiconnect.krishiconnect_backend.repository.CustomerRepository;
import com.krishiconnect.krishiconnect_backend.repository.ProductRepository;
import com.krishiconnect.krishiconnect_backend.repository.OrderRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final AdminService adminService;
    private final JwtUtil jwtUtil;
    private final FarmerService farmerService;

    private final FarmerRepository farmerRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    public AdminController(
            AdminService adminService,
            JwtUtil jwtUtil,
            FarmerService farmerService,
            FarmerRepository farmerRepository,
            CustomerRepository customerRepository,
            ProductRepository productRepository,
            OrderRepository orderRepository) {

        this.adminService = adminService;
        this.jwtUtil = jwtUtil;
        this.farmerService = farmerService;
        this.farmerRepository = farmerRepository;
        this.customerRepository = customerRepository;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
    }

    // ADMIN LOGIN API
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginAdmin(
            @RequestBody Map<String, String> loginData) {

        String email = loginData.get("email");
        String password = loginData.get("password");

        boolean isValid = adminService.loginAdmin(email, password);

        if (!isValid) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid admin email or password"));
        }

        String token = jwtUtil.generateToken(email, "ADMIN");

        return ResponseEntity.ok(Map.of(
                "message", "Admin login successful!",
                "email", email,
                "token", token
        ));
    }

    // ADMIN DASHBOARD STATISTICS API
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Long>> getDashboardStats() {

        return ResponseEntity.ok(Map.of(
                "totalFarmers", farmerRepository.count(),
                "totalCustomers", customerRepository.count(),
                "totalProducts", productRepository.count(),
                "totalOrders", orderRepository.count()
        ));
    }

    // ADMIN: GET ALL FARMERS
    @GetMapping("/farmers")
    public ResponseEntity<List<FarmerAdminResponse>> getAllFarmers() {

        List<FarmerAdminResponse> farmers = farmerRepository.findAll()
                .stream()
                .map(FarmerAdminResponse::new)
                .toList();

        return ResponseEntity.ok(farmers);
    }

    // ADMIN: UPDATE FARMER
    @PutMapping("/farmers/{farmerId}")
    public ResponseEntity<FarmerAdminResponse> updateFarmer(
            @PathVariable Long farmerId,
            @RequestBody Farmer updatedFarmer) {

        Farmer farmer = farmerService.updateFarmerByAdmin(
                farmerId, updatedFarmer
        );

        return ResponseEntity.ok(new FarmerAdminResponse(farmer));
    }
}
