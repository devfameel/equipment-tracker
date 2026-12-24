
package com.eyerov.equipmenttracker.dtos;

public class EquipmentEventDTO {

    private String eventType;
    private EquipmentResponseDTO equipment;
    private Long equipmentId;

    public EquipmentEventDTO() {
    }

    public EquipmentEventDTO(
            String eventType,
            EquipmentResponseDTO equipment,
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

    public EquipmentResponseDTO getEquipment() {
        return equipment;
    }

    public void setEquipment(EquipmentResponseDTO equipment) {
        this.equipment = equipment;
    }

    public Long getEquipmentId() {
        return equipmentId;
    }

    public void setEquipmentId(Long equipmentId) {
        this.equipmentId = equipmentId;
    }
}
