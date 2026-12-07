package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.StudyMaterialRequest;
import com.denovaias.academy.entity.Course;
import com.denovaias.academy.entity.StudyMaterial;
import com.denovaias.academy.repository.CourseRepository;
import com.denovaias.academy.repository.StudyMaterialRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/materials")
public class StudyMaterialController {

    private final StudyMaterialRepository materialRepository;
    private final CourseRepository courseRepository;

    public StudyMaterialController(
        StudyMaterialRepository materialRepository,
        CourseRepository courseRepository
    ) {
        this.materialRepository = materialRepository;
        this.courseRepository = courseRepository;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.StudyMaterialResponse> materials = materialRepository
            .findAllByOrderByCreatedAtDesc()
            .stream()
            .map(DtoMapper::toMaterialResponse)
            .toList();
        return Map.of("materials", materials);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody StudyMaterialRequest req) {
        Course course = courseRepository.findById(req.courseId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Selected course not found"));

        StudyMaterial material = new StudyMaterial();
        material.setTitle(req.title().trim());
        material.setPdfUrl(req.pdfUrl().trim());
        material.setCourse(course);
        if (req.subject() != null && !req.subject().isBlank()) material.setSubject(req.subject().trim());
        if (req.description() != null) material.setDescription(req.description().trim());

        StudyMaterial saved = materialRepository.save(material);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("material", DtoMapper.toMaterialResponse(saved)));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id, @RequestBody StudyMaterialRequest req) {
        StudyMaterial material = materialRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Study material not found"));

        if (req.title() != null && !req.title().isBlank()) material.setTitle(req.title().trim());
        if (req.pdfUrl() != null && !req.pdfUrl().isBlank()) material.setPdfUrl(req.pdfUrl().trim());
        if (req.courseId() != null && !req.courseId().isBlank()) {
            Course course = courseRepository.findById(req.courseId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Selected course not found"));
            material.setCourse(course);
        }
        if (req.subject() != null) material.setSubject(req.subject().trim());
        if (req.description() != null) material.setDescription(req.description().trim());

        StudyMaterial updated = materialRepository.save(material);
        return Map.of("material", DtoMapper.toMaterialResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable String id) {
        if (!materialRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Study material not found");
        }
        materialRepository.deleteById(id);
        return Map.of("message", "Study material deleted");
    }
}
