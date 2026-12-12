
package com.krishiconnect.krishiconnect_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import com.krishiconnect.krishiconnect_backend.config.JwtUtil;
import com.krishiconnect.krishiconnect_backend.dto.CustomerResponse;
import com.krishiconnect.krishiconnect_backend.dto.LoginRequest;
import com.krishiconnect.krishiconnect_backend.dto.RegisterRequest;
import com.krishiconnect.krishiconnect_backend.service.CustomerService;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    private final CustomerService customerService;
    private final JwtUtil jwtUtil;

    public CustomerController(
            CustomerService customerService,
            JwtUtil jwtUtil) {

        this.customerService = customerService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<CustomerResponse> registerCustomer(
            @Valid @RequestBody RegisterRequest request) {

        CustomerResponse response =
                customerService.registerCustomer(request);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<CustomerResponse> loginCustomer(
            @Valid @RequestBody LoginRequest request) {

        CustomerResponse response =
                customerService.loginCustomer(request);

        String token = jwtUtil.generateToken(
                response.getEmail(),
                "CUSTOMER"
        );

        response.setToken(token);

        return ResponseEntity.ok(response);
    }
}
