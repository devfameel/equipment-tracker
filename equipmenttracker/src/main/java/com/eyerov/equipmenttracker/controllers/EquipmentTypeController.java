package com.eyerov.equipmenttracker.controllers;

import com.eyerov.equipmenttracker.dtos.EquipmentTypeRequestDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentTypeResponseDTO;
import com.eyerov.equipmenttracker.services.EquipmentTypeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment-types")
public class EquipmentTypeController {

    private final EquipmentTypeService equipmentTypeService;

    public EquipmentTypeController(
            EquipmentTypeService equipmentTypeService) {

        this.equipmentTypeService = equipmentTypeService;
    }

    // Create Equipment Type
    @PostMapping
    public ResponseEntity<EquipmentTypeResponseDTO> createEquipmentType(
            @Valid @RequestBody EquipmentTypeRequestDTO dto) {

        EquipmentTypeResponseDTO response =
                equipmentTypeService.createEquipmentType(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get All Equipment Types
    @GetMapping
    public ResponseEntity<List<EquipmentTypeResponseDTO>> getAllTypes() {

        List<EquipmentTypeResponseDTO> response =
                equipmentTypeService.getAllType();

        return ResponseEntity.ok(response);
    }

    // Update Equipment Type
    @PutMapping("/{id}")
    public ResponseEntity<EquipmentTypeResponseDTO> updateEquipmentType(
            @Valid @RequestBody EquipmentTypeRequestDTO dto ,
            @PathVariable Long id
           ) {

        EquipmentTypeResponseDTO response =
                equipmentTypeService.updateEquipmentType(dto , id);

        return ResponseEntity.ok(response);
    }

    // Delete Equipment Type
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipmentType(
            @PathVariable Long id) {

        equipmentTypeService.deleteEquipment(id);

        return ResponseEntity.noContent().build();
    }
}
