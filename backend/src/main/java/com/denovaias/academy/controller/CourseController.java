package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.CourseRequest;
import com.denovaias.academy.entity.Course;
import com.denovaias.academy.repository.CourseRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseRepository courseRepository;

    public CourseController(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.CourseResponse> courses = courseRepository
            .findAllByOrderByFeaturedDescCreatedAtAsc()
            .stream()
            .map(DtoMapper::toCourseResponse)
            .toList();
        return Map.of("courses", courses);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody CourseRequest req) {
        Course course = new Course();
        course.setTitle(req.title().trim());
        course.setDescription(req.description().trim());
        course.setDuration(req.duration().trim());
        if (req.category() != null && !req.category().isBlank()) course.setCategory(req.category().trim());
        if (req.mode() != null && !req.mode().isBlank()) course.setMode(req.mode().trim());
        if (req.fee() != null && !req.fee().isBlank()) course.setFee(req.fee().trim());
        if (req.highlights() != null) course.setHighlights(req.highlights());
        if (req.featured() != null) course.setFeatured(req.featured());

        Course saved = courseRepository.save(course);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("course", DtoMapper.toCourseResponse(saved)));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id, @RequestBody CourseRequest req) {
        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));

        if (req.title() != null && !req.title().isBlank()) course.setTitle(req.title().trim());
        if (req.description() != null && !req.description().isBlank()) course.setDescription(req.description().trim());
        if (req.duration() != null && !req.duration().isBlank()) course.setDuration(req.duration().trim());
        if (req.category() != null) course.setCategory(req.category().trim());
        if (req.mode() != null) course.setMode(req.mode().trim());
        if (req.fee() != null) course.setFee(req.fee().trim());
        if (req.highlights() != null) course.setHighlights(req.highlights());
        if (req.featured() != null) course.setFeatured(req.featured());

        Course updated = courseRepository.save(course);
        return Map.of("course", DtoMapper.toCourseResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable String id) {
        if (!courseRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found");
        }
        courseRepository.deleteById(id);
        return Map.of("message", "Course deleted successfully");
    }
}
