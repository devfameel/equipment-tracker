
package com.eyerov.equipmenttracker.dtos;

public class EquipmentTypeEventDTO {

    private String eventType;
    private EquipmentTypeResponseDTO equipment;
    private Long equipmentId;

    public EquipmentTypeEventDTO() {
    }

    public EquipmentTypeEventDTO(
            String eventType,
            EquipmentTypeResponseDTO equipment,
            Long equipmentId) {

        this.eventType = eventType;
        this.equipment = equipment;
        this.equipmentId = equipmentId;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public EquipmentTypeResponseDTO getEquipment() {
        return equipment;
    }

    public void setEquipment(EquipmentTypeResponseDTO equipment) {
        this.equipment = equipment;
    }

    public Long getEquipmentId() {
        return equipmentId;
    }

    public void setEquipmentId(Long equipmentId) {
        this.equipmentId = equipmentId;
    }
}
