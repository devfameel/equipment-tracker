package com.eyerov.equipmenttracker.dtos;

import com.eyerov.equipmenttracker.entity.EquipmentType;
import com.eyerov.equipmenttracker.enums.EquipmentStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class EquipmentRequestDTO {

    @NotBlank(message = "Equipment name is required")
    private String name ;

    @NotNull(message = "Equipment type  is required")
    private Long  typeId;

    @NotNull(message = "Equipment status is required")
    EquipmentStatus status ;
    public EquipmentRequestDTO() {
    }

    public EquipmentRequestDTO(String name, Long  typeId, EquipmentStatus status) {
        this.name = name;
        this.typeId = typeId;
        this.status = status;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long  getTypeId() {
        return typeId;
    }

    public void setTypeId(Long  typeId) {
        this.typeId = typeId;
    }

    public EquipmentStatus getStatus() {
        return status;
    }

    public void setStatus(EquipmentStatus status) {
        this.status = status;
    }
}
