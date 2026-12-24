package com.eyerov.equipmenttracker.dtos;

import com.eyerov.equipmenttracker.entity.AppUser;

public class AuthResponseDTO {

    private Long id;
    private String fullName;
    private String email;

    public AuthResponseDTO(AppUser user) {
        this.id = user.getId();
        this.fullName = user.getFullName();
        this.email = user.getEmail();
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
}