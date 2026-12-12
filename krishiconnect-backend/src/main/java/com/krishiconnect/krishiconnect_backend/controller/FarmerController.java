
package com.krishiconnect.krishiconnect_backend.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.krishiconnect.krishiconnect_backend.entity.Farmer;
import com.krishiconnect.krishiconnect_backend.service.FarmerService;
import com.krishiconnect.krishiconnect_backend.config.JwtUtil;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/farmers")
public class FarmerController {

    private final FarmerService farmerService;
    private final JwtUtil jwtUtil;

    public FarmerController(
            FarmerService farmerService,
            JwtUtil jwtUtil) {
        this.farmerService = farmerService;
        this.jwtUtil = jwtUtil;
    }

    // Farmer Registration API
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerFarmer(
            @Valid @RequestBody Farmer farmer) {

        Farmer savedFarmer = farmerService.registerFarmer(farmer);

        Map<String, Object> response = Map.of(
                "message", "Farmer registered successfully!",
                "farmerId", savedFarmer.getId(),
                "fullName", savedFarmer.getFullName(),
                "email", savedFarmer.getEmail()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Farmer Login API with JWT Token
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginFarmer(
            @RequestBody Map<String, String> loginData) {

        String email = loginData.get("email");
        String password = loginData.get("password");

        Farmer farmer = farmerService.loginFarmer(email, password);

        String token = jwtUtil.generateToken(
                farmer.getEmail(),
                "FARMER"
        );

        Map<String, Object> response = Map.of(
                "message", "Farmer login successful!",
                "farmerId", farmer.getId(),
                "fullName", farmer.getFullName(),
                "email", farmer.getEmail(),
                "token", token
        );

        return ResponseEntity.ok(response);
    }

    // Get Farmer Profile API
    @GetMapping("/profile/{farmerId}")
    public ResponseEntity<Farmer> getFarmerProfile(
            @PathVariable Long farmerId) {

        Farmer farmer = farmerService.getFarmerProfile(farmerId);

        return ResponseEntity.ok(farmer);
    }

    // Update Farmer Profile API
    @PutMapping("/profile/update/{farmerId}")
    public ResponseEntity<Map<String, Object>> updateFarmerProfile(
            @PathVariable Long farmerId,
            @RequestBody Farmer updatedFarmer) {

        Farmer farmer = farmerService.updateFarmerProfile(
                farmerId, updatedFarmer);

        Map<String, Object> response = Map.of(
                "message", "Profile updated successfully!",
                "farmerId", farmer.getId(),
                "fullName", farmer.getFullName()
        );

        return ResponseEntity.ok(response);
    }
}
