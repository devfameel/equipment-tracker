package com.eyerov.equipmenttracker.repository;

import com.eyerov.equipmenttracker.entity.Equipment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.cdi.JpaRepositoryExtension;
import org.springframework.stereotype.Repository;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment , Long> {
    Page<Equipment> findByEquipmentType_Id(Long typeId, Pageable pageable);
    boolean existsByEquipmentType_Id(Long typeId);
}
