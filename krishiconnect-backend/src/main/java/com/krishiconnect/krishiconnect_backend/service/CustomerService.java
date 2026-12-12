
package com.krishiconnect.krishiconnect_backend.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.krishiconnect.krishiconnect_backend.dto.CustomerResponse;
import com.krishiconnect.krishiconnect_backend.dto.LoginRequest;
import com.krishiconnect.krishiconnect_backend.dto.RegisterRequest;
import com.krishiconnect.krishiconnect_backend.entity.Customer;
import com.krishiconnect.krishiconnect_backend.repository.CustomerRepository;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomerService(
            CustomerRepository customerRepository,
            PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public CustomerResponse registerCustomer(RegisterRequest request) {

        if (customerRepository.existsByEmailIgnoreCase(request.getEmail())) {
            throw new RuntimeException("Email is already registered");
        }

        Customer customer = new Customer();

        customer.setFullName(request.getFullName());
        customer.setEmail(request.getEmail().trim().toLowerCase());
        customer.setMobileNumber(request.getMobileNumber());
        customer.setPassword(passwordEncoder.encode(request.getPassword()));
        customer.setAddress(request.getAddress());
        customer.setCity(request.getCity());
        customer.setState(request.getState());
        customer.setPincode(request.getPincode());

        Customer savedCustomer = customerRepository.save(customer);

        return convertToResponse(savedCustomer, "Registration successful");
    }

    public CustomerResponse loginCustomer(LoginRequest request) {

        Customer customer = customerRepository
                .findByEmailIgnoreCase(request.getEmail().trim())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), customer.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return convertToResponse(customer, "Login successful");
    }

    private CustomerResponse convertToResponse(Customer customer, String message) {

        return new CustomerResponse(
                customer.getId(),
                customer.getFullName(),
                customer.getEmail(),
                customer.getMobileNumber(),
                customer.getAddress(),
                customer.getCity(),
                customer.getState(),
                customer.getPincode(),
                message
        );
    }
}
