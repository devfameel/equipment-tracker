package com.eyerov.equipmenttracker.services;
import com.eyerov.equipmenttracker.dtos.EquipmentEventDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentRequestDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentResponseDTO;
import com.eyerov.equipmenttracker.entity.Equipment;
import com.eyerov.equipmenttracker.entity.EquipmentType;
import com.eyerov.equipmenttracker.exceptions.ResourceNotFoundException;
import com.eyerov.equipmenttracker.repository.EquipmentRepository;
import com.eyerov.equipmenttracker.repository.EquipmentTypeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.core.support.RepositoryMethodInvocationListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final EquipmentTypeRepository equipmentTypeRepository;
    private final SimpMessagingTemplate simpMessagingTemplate ;

    public EquipmentService(EquipmentRepository equipmentRepository ,
                            EquipmentTypeRepository equipmentTypeRepository,
                            SimpMessagingTemplate simpMessagingTemplate)
    {
        this.equipmentRepository = equipmentRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
        this.simpMessagingTemplate =  simpMessagingTemplate ;

    }

    public EquipmentResponseDTO createEquipment(EquipmentRequestDTO dto){

        Long typeId = dto.getTypeId();

        var type = equipmentTypeRepository.findById(typeId)
                .orElseThrow(()->new ResourceNotFoundException("Equipment type not found"));

        Equipment equipment = new Equipment();
        equipment.setEquipmentName(dto.getName());
        equipment.setEquipmentType(type);
        equipment.setStatus(dto.getStatus());

        Equipment savedEquipment = equipmentRepository.save(equipment);

        EquipmentResponseDTO response =  mapToResponceDto(savedEquipment);

        broadcastEquipmentEvent("CREATE" , response , savedEquipment.getId());
        return response ;
    }

    public Page<EquipmentResponseDTO> getAllEquipment(int pageSize , int pageNo){

        Pageable page = PageRequest.of(pageNo, pageSize);
        return equipmentRepository.findAll(page).map(
                c -> new EquipmentResponseDTO(
                        c.getId(),
                        c.getEquipmentName(),
                        c.getEquipmentType(),
                        c.getStatus()
                )
        );

    }

    public EquipmentResponseDTO getEquipmentById(Long id){

        Equipment equipment = equipmentRepository.findById(id).orElseThrow(
                ()->new ResourceNotFoundException("equipment not found ")
        );
        return mapToResponceDto(equipment);
    }

    public EquipmentResponseDTO updateEquipment(EquipmentRequestDTO  dto, Long id){

        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("equipment not found"));

        EquipmentType type = equipmentTypeRepository.findById(dto.getTypeId()).
                orElseThrow(()-> new ResourceNotFoundException("Equipment type not found"));

        equipment.setEquipmentName(dto.getName());
        equipment.setEquipmentType(type);
        equipment.setStatus(dto.getStatus());

        Equipment updatedEquipment = equipmentRepository.save(equipment);
        EquipmentResponseDTO response =  mapToResponceDto(updatedEquipment);

        broadcastEquipmentEvent("UPDATE" , response , updatedEquipment.getId());
        return  response ;
    }

    public void deleteEquipment(Long id){

        var equipment = equipmentRepository.findById(id).orElseThrow(
                () -> new ResourceNotFoundException("equipment not found")
        );

        equipmentRepository.delete(equipment);
        broadcastEquipmentEvent("DELETE", null, id);
    }



    public Page<EquipmentResponseDTO> getEquipmentByType(
            Long typeId, int pageNo, int pageSize) {

        if (!equipmentTypeRepository.existsById(typeId)) {
            throw new ResourceNotFoundException("Equipment type not found");
        }

        Pageable pageable = PageRequest.of(pageNo, pageSize);

        return equipmentRepository
                .findByEquipmentType_Id(typeId, pageable)
                .map(equipment -> new EquipmentResponseDTO(
                        equipment.getId(),
                        equipment.getEquipmentName(),
                        equipment.getEquipmentType(),
                        equipment.getStatus()
                ));
    }

    private void broadcastEquipmentEvent(
            String eventType,
            EquipmentResponseDTO equipment,
            Long equipmentId) {

        EquipmentEventDTO event = new EquipmentEventDTO(
                eventType,
                equipment,
                equipmentId
        );

        simpMessagingTemplate.convertAndSend(
                "/topic/equipment-updates",
                event
        );
    }


    public EquipmentResponseDTO mapToResponceDto(Equipment equipment){

        return new EquipmentResponseDTO(
                equipment.getId(),
                equipment.getEquipmentName(),
                equipment.getEquipmentType(),
                equipment.getStatus()
        );
    }


}
