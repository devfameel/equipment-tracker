package com.eyerov.equipmenttracker.dtos;

import com.eyerov.equipmenttracker.entity.EquipmentType;
import com.eyerov.equipmenttracker.enums.EquipmentStatus;

public class EquipmentResponseDTO {

    private Long id;
    private String name;
    private EquipmentType typeName;
    private EquipmentStatus status;

    public EquipmentResponseDTO() {
    }

    public EquipmentResponseDTO(Long id, String name, EquipmentType typeName, EquipmentStatus status) {
        this.id = id;
        this.name = name;
        this.typeName = typeName;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public EquipmentType getTypeName() {
        return typeName;
    }

    public void setTypeName(EquipmentType typeName) {
        this.typeName = typeName;
    }

    public EquipmentStatus getStatus() {
        return status;
    }

    public void setStatus(EquipmentStatus status) {
        this.status = status;
    }
}
