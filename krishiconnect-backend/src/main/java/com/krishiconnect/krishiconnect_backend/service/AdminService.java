
package com.krishiconnect.krishiconnect_backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final PasswordEncoder passwordEncoder;

    @Value("${krishiconnect.admin.email}")
    private String adminEmail;

    @Value("${krishiconnect.admin.password}")
    private String adminPassword;

    public AdminService(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    public boolean loginAdmin(String email, String password) {

        if (email == null || password == null
                || adminEmail == null || adminPassword == null) {
            return false;
        }

        boolean emailMatches = email.trim()
                .equalsIgnoreCase(adminEmail.trim());

        boolean passwordMatches = passwordEncoder.matches(
                password,
                adminPassword
        );

        return emailMatches && passwordMatches;
    }
}
