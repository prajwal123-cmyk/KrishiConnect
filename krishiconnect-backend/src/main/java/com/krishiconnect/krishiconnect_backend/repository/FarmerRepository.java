
package com.krishiconnect.krishiconnect_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krishiconnect.krishiconnect_backend.entity.Farmer;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {

    Farmer findByEmail(String email);

    Farmer findByMobileNumber(String mobileNumber);
}
