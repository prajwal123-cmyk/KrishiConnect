
package com.krishiconnect.krishiconnect_backend.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.krishiconnect.krishiconnect_backend.entity.Farmer;
import com.krishiconnect.krishiconnect_backend.repository.FarmerRepository;

@Service
public class FarmerService {

    private final FarmerRepository farmerRepository;

    private final PasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public FarmerService(FarmerRepository farmerRepository) {
        this.farmerRepository = farmerRepository;
    }

    // Farmer Registration
    public Farmer registerFarmer(Farmer farmer) {

        if (farmerRepository.findByEmail(farmer.getEmail()) != null) {
            throw new RuntimeException("Email already registered");
        }

        farmer.setPassword(
                passwordEncoder.encode(farmer.getPassword())
        );

        return farmerRepository.save(farmer);
    }

    // Farmer Login
    public Farmer loginFarmer(String email, String password) {

        Farmer farmer = farmerRepository.findByEmail(email);

        if (farmer == null) {
            throw new RuntimeException("Invalid email or password");
        }

        if (!passwordEncoder.matches(password, farmer.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return farmer;
    }

    // Get Farmer Profile
    public Farmer getFarmerProfile(Long farmerId) {

        return farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                        new RuntimeException("Farmer not found"));
    }

    // Update Farmer Profile
    public Farmer updateFarmerProfile(Long farmerId, Farmer updatedFarmer) {

        Farmer existingFarmer = getFarmerProfile(farmerId);

        existingFarmer.setFullName(updatedFarmer.getFullName());
        existingFarmer.setMobileNumber(updatedFarmer.getMobileNumber());
        existingFarmer.setAddress(updatedFarmer.getAddress());
        existingFarmer.setVillage(updatedFarmer.getVillage());
        existingFarmer.setDistrict(updatedFarmer.getDistrict());
        existingFarmer.setState(updatedFarmer.getState());

        return farmerRepository.save(existingFarmer);
    }

    // ADMIN: Update Farmer Details
    public Farmer updateFarmerByAdmin(Long farmerId, Farmer updatedFarmer) {

        Farmer existingFarmer = getFarmerProfile(farmerId);

        if (updatedFarmer.getFullName() == null
                || updatedFarmer.getFullName().isBlank()) {
            throw new RuntimeException("Farmer name is required");
        }

        if (updatedFarmer.getEmail() == null
                || updatedFarmer.getEmail().isBlank()) {
            throw new RuntimeException("Farmer email is required");
        }

        if (updatedFarmer.getMobileNumber() == null
                || updatedFarmer.getMobileNumber().isBlank()) {
            throw new RuntimeException("Mobile number is required");
        }

        String newEmail = updatedFarmer.getEmail().trim();

        Farmer emailOwner = farmerRepository.findByEmail(newEmail);

        if (emailOwner != null
                && !emailOwner.getId().equals(farmerId)) {
            throw new RuntimeException("Email already registered with another farmer");
        }

        existingFarmer.setFullName(updatedFarmer.getFullName().trim());
        existingFarmer.setEmail(newEmail);
        existingFarmer.setMobileNumber(updatedFarmer.getMobileNumber().trim());
        existingFarmer.setAddress(updatedFarmer.getAddress());
        existingFarmer.setVillage(updatedFarmer.getVillage());
        existingFarmer.setDistrict(updatedFarmer.getDistrict());
        existingFarmer.setState(updatedFarmer.getState());

        // Password is intentionally not changed by this method.

        return farmerRepository.save(existingFarmer);
    }
}
