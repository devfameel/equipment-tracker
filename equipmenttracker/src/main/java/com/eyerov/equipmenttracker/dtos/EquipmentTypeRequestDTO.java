package com.eyerov.equipmenttracker.dtos;

import jakarta.validation.constraints.NotBlank;

public class EquipmentTypeRequestDTO {

    @NotBlank(message = "Equipment type name is required")
    private String typeName ;

    private String  description ;

    public EquipmentTypeRequestDTO(String typeName, String description) {
        this.typeName = typeName;
        this.description = description;
    }

    public EquipmentTypeRequestDTO() {
    }

    public String getTypeName() {
        return typeName;
    }

    public void setTypeName(String typeName) {
        this.typeName = typeName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
