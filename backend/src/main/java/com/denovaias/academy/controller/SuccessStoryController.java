package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.SuccessStoryRequest;
import com.denovaias.academy.entity.SuccessStory;
import com.denovaias.academy.repository.SuccessStoryRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/success-stories")
public class SuccessStoryController {

    private final SuccessStoryRepository storyRepository;

    public SuccessStoryController(SuccessStoryRepository storyRepository) {
        this.storyRepository = storyRepository;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.SuccessStoryResponse> stories = storyRepository
            .findAllByOrderByCreatedAtDesc()
            .stream()
            .map(DtoMapper::toStoryResponse)
            .toList();
        return Map.of("stories", stories);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody SuccessStoryRequest req) {
        SuccessStory story = new SuccessStory();
        story.setStudentName(req.studentName().trim());
        story.setRank(req.rank().trim());
        story.setDescription(req.description().trim());
        if (req.year() != null && !req.year().isBlank()) story.setYear(req.year().trim());
        if (req.optionalSubject() != null && !req.optionalSubject().isBlank()) {
            story.setOptionalSubject(req.optionalSubject().trim());
        }
        story.setImageUrl(
            req.imageUrl() != null && !req.imageUrl().isBlank()
                ? req.imageUrl().trim()
                : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
        );

        SuccessStory saved = storyRepository.save(story);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("story", DtoMapper.toStoryResponse(saved)));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id, @RequestBody SuccessStoryRequest req) {
        SuccessStory story = storyRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found"));

        if (req.studentName() != null && !req.studentName().isBlank()) story.setStudentName(req.studentName().trim());
        if (req.rank() != null && !req.rank().isBlank()) story.setRank(req.rank().trim());
        if (req.description() != null && !req.description().isBlank()) story.setDescription(req.description().trim());
        if (req.year() != null) story.setYear(req.year().trim());
        if (req.optionalSubject() != null) story.setOptionalSubject(req.optionalSubject().trim());
        if (req.imageUrl() != null && !req.imageUrl().isBlank()) story.setImageUrl(req.imageUrl().trim());

        SuccessStory updated = storyRepository.save(story);
        return Map.of("story", DtoMapper.toStoryResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable String id) {
        if (!storyRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found");
        }
        storyRepository.deleteById(id);
        return Map.of("message", "Success story deleted");
    }
}
