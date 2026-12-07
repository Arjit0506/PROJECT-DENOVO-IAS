package com.denovaias.academy.repository;

import com.denovaias.academy.entity.StudyMaterial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudyMaterialRepository extends JpaRepository<StudyMaterial, String> {
    List<StudyMaterial> findAllByOrderByCreatedAtDesc();
}
