package com.eyerov.equipmenttracker.services;

import com.eyerov.equipmenttracker.dtos.EquipmentEventDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentTypeEventDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentTypeRequestDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentTypeResponseDTO;
import com.eyerov.equipmenttracker.entity.EquipmentType;
import com.eyerov.equipmenttracker.exceptions.ResourceConflictException;
import com.eyerov.equipmenttracker.exceptions.ResourceNotFoundException;
import com.eyerov.equipmenttracker.repository.EquipmentRepository;
import com.eyerov.equipmenttracker.repository.EquipmentTypeRepository;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipmentTypeService {

    private final EquipmentTypeRepository equipmentTypeRepository;
    private final EquipmentRepository equipmentRepository;
    private final SimpMessagingTemplate simpMessagingTemplate ;

    public EquipmentTypeService(EquipmentTypeRepository equipmentTypeRepository,
                                EquipmentRepository equipmentRepository ,
                                SimpMessagingTemplate simpMessagingTemplate

                                ) {
        this.equipmentTypeRepository = equipmentTypeRepository;
        this.equipmentRepository = equipmentRepository;
        this.simpMessagingTemplate = simpMessagingTemplate;
    }

    public EquipmentTypeResponseDTO createEquipmentType(EquipmentTypeRequestDTO dto){
        EquipmentType equipmentType = new EquipmentType();
        equipmentType.setTypeName(dto.getTypeName());
        equipmentType.setDescription(dto.getDescription());

        EquipmentType savEquipmentType1 = equipmentTypeRepository.save(equipmentType);

        EquipmentTypeResponseDTO response =  mapToResponce(savEquipmentType1);

        broadcastEquipmentEvent("CREATE" , response, savEquipmentType1.getId());
        return response;
    }

    public List<EquipmentTypeResponseDTO> getAllType(){

        List<EquipmentType> equipmentTypes = equipmentTypeRepository.findAll();

        return equipmentTypes.stream()
                .map(this::mapToResponce).toList();
    }

    public EquipmentTypeResponseDTO updateEquipmentType(EquipmentTypeRequestDTO dto , Long id){

        EquipmentType equipmentType = equipmentTypeRepository.findById(id).orElseThrow(
                ()->new ResourceNotFoundException("EquipmentType Not Found")
        );

        equipmentType.setTypeName(dto.getTypeName());

        EquipmentType upEquipmentType = equipmentTypeRepository.save(equipmentType);

        EquipmentTypeResponseDTO response =  mapToResponce(upEquipmentType);

        broadcastEquipmentEvent("UPDATE" , response , upEquipmentType.getId());

        return  response ;

    }

    public void deleteEquipment(Long id){

        EquipmentType equipmentType = equipmentTypeRepository.findById(id).orElseThrow(
                ()->new RuntimeException("EquipmentType Not Found"));

        if(equipmentRepository.existsByEquipmentType_Id(id)){
            throw new ResourceConflictException(
                    "Cannot delete equipment type because it is currently in use."
            );
        }

        equipmentTypeRepository.delete(equipmentType);

        broadcastEquipmentEvent("DELETE" , null , equipmentType.getId());
    }

    private void broadcastEquipmentEvent(
            String eventType,
            EquipmentTypeResponseDTO equipment,
            Long equipmentId) {

        EquipmentTypeEventDTO event = new EquipmentTypeEventDTO(
                eventType,
                equipment,
                equipmentId
        );

        simpMessagingTemplate.convertAndSend(
                "/topic/equipment-type-updates",
                event
        );
    }


    public EquipmentTypeResponseDTO mapToResponce(EquipmentType type){
        return new EquipmentTypeResponseDTO(
                type.getId(),
                type.getTypeName()
        );

    }
}
