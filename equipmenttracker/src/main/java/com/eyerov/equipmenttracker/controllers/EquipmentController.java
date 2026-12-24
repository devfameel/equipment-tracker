
package com.eyerov.equipmenttracker.controllers;

import com.eyerov.equipmenttracker.dtos.EquipmentRequestDTO;
import com.eyerov.equipmenttracker.dtos.EquipmentResponseDTO;
import com.eyerov.equipmenttracker.services.EquipmentService;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/equipment")
public class EquipmentController {

    private final EquipmentService equipmentService;

    public EquipmentController(EquipmentService equipmentService) {
        this.equipmentService = equipmentService;
    }

    // Create Equipment
    @PostMapping
    public ResponseEntity<EquipmentResponseDTO> createEquipment(
            @Valid @RequestBody EquipmentRequestDTO dto) {

        EquipmentResponseDTO response =
                equipmentService.createEquipment(dto);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get All Equipment with Pagination
    @GetMapping
    public ResponseEntity<Page<EquipmentResponseDTO>> getAllEquipment(
            @RequestParam(defaultValue = "0") int pageNo,
            @RequestParam(defaultValue = "10") int pageSize) {

        Page<EquipmentResponseDTO> response =
                equipmentService.getAllEquipment(pageSize, pageNo);

        return ResponseEntity.ok(response);
    }

    // Get Equipment By ID
    @GetMapping("/{id}")
    public ResponseEntity<EquipmentResponseDTO> getEquipmentById(
            @PathVariable Long id) {

        EquipmentResponseDTO response =
                equipmentService.getEquipmentById(id);

        return ResponseEntity.ok(response);
    }


    @PutMapping("/{id}")
    public ResponseEntity<EquipmentResponseDTO> updateEquipment(
            @PathVariable Long id,
            @Valid @RequestBody EquipmentRequestDTO dto) {


        EquipmentResponseDTO response =
                equipmentService.updateEquipment(dto, id);

        return ResponseEntity.ok(response);
    }

    // Delete Equipment
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipment(
            @PathVariable Long id) {

        equipmentService.deleteEquipment(id);

        return ResponseEntity.noContent().build();
    }

    // Filter Equipment By Type with Pagination
    @GetMapping("/type/{typeId}")
    public ResponseEntity<Page<EquipmentResponseDTO>> getEquipmentByType(
            @PathVariable Long typeId,
            @RequestParam(defaultValue = "0") int pageNo,
            @RequestParam(defaultValue = "10") int pageSize) {

        Page<EquipmentResponseDTO> response =
                equipmentService.getEquipmentByType(
                        typeId, pageNo, pageSize
                );

        return ResponseEntity.ok(response);
    }
}
