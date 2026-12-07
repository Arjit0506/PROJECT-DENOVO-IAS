package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.TestimonialRequest;
import com.denovaias.academy.entity.Testimonial;
import com.denovaias.academy.repository.TestimonialRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/testimonials")
public class TestimonialController {

    private final TestimonialRepository testimonialRepository;

    public TestimonialController(TestimonialRepository testimonialRepository) {
        this.testimonialRepository = testimonialRepository;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.TestimonialResponse> list = testimonialRepository
            .findAllByOrderByCreatedAtDesc()
            .stream()
            .map(DtoMapper::toTestimonialResponse)
            .toList();
        return Map.of("testimonials", list);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody TestimonialRequest req) {
        Testimonial t = new Testimonial();
        t.setStudentName(req.studentName().trim());
        t.setMessage(req.message().trim());
        if (req.rank() != null && !req.rank().isBlank()) t.setRank(req.rank().trim());
        if (req.course() != null && !req.course().isBlank()) t.setCourse(req.course().trim());
        if (req.rating() != null) t.setRating(req.rating());

        Testimonial saved = testimonialRepository.save(t);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("testimonial", DtoMapper.toTestimonialResponse(saved)));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id, @RequestBody TestimonialRequest req) {
        Testimonial t = testimonialRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Testimonial not found"));

        if (req.studentName() != null && !req.studentName().isBlank()) t.setStudentName(req.studentName().trim());
        if (req.message() != null && !req.message().isBlank()) t.setMessage(req.message().trim());
        if (req.rank() != null) t.setRank(req.rank().trim());
        if (req.course() != null) t.setCourse(req.course().trim());
        if (req.rating() != null) t.setRating(req.rating());

        Testimonial updated = testimonialRepository.save(t);
        return Map.of("testimonial", DtoMapper.toTestimonialResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable String id) {
        if (!testimonialRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Testimonial not found");
        }
        testimonialRepository.deleteById(id);
        return Map.of("message", "Testimonial deleted");
    }
}
