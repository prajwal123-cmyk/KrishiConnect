
package com.krishiconnect.krishiconnect_backend.dto;

import com.krishiconnect.krishiconnect_backend.entity.Farmer;

public class FarmerAdminResponse {

    private Long id;
    private String fullName;
    private String email;
    private String mobileNumber;
    private String address;
    private String village;
    private String district;
    private String state;

    public FarmerAdminResponse(Farmer farmer) {
        this.id = farmer.getId();
        this.fullName = farmer.getFullName();
        this.email = farmer.getEmail();
        this.mobileNumber = farmer.getMobileNumber();
        this.address = farmer.getAddress();
        this.village = farmer.getVillage();
        this.district = farmer.getDistrict();
        this.state = farmer.getState();
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public String getAddress() {
        return address;
    }

    public String getVillage() {
        return village;
    }

    public String getDistrict() {
        return district;
    }

    public String getState() {
        return state;
    }
}

