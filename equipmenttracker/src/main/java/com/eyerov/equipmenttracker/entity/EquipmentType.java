package com.eyerov.equipmenttracker.entity;

import jakarta.persistence.*;
@Entity
@Table(name = "equipment_type")

public class EquipmentType {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id ;

    @Column(nullable = false , unique = true)
    private String typeName ;

    private String description;

    public EquipmentType() {
    }

    public EquipmentType(Long id, String typeName, String description) {
        this.id = id;
        this.typeName = typeName;
        this.description = description;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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
