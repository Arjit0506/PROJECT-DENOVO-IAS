package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.GalleryRequest;
import com.denovaias.academy.entity.GalleryItem;
import com.denovaias.academy.repository.GalleryRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {

    private final GalleryRepository galleryRepository;

    public GalleryController(GalleryRepository galleryRepository) {
        this.galleryRepository = galleryRepository;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.GalleryResponse> items = galleryRepository
            .findAllByOrderByCreatedAtDesc()
            .stream()
            .map(DtoMapper::toGalleryResponse)
            .toList();
        return Map.of("items", items);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody GalleryRequest req) {
        GalleryItem item = new GalleryItem();
        item.setImageUrl(req.imageUrl().trim());
        item.setCategory(req.category().trim());
        if (req.title() != null && !req.title().isBlank()) item.setTitle(req.title().trim());
        if (req.caption() != null) item.setCaption(req.caption().trim());

        GalleryItem saved = galleryRepository.save(item);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("item", DtoMapper.toGalleryResponse(saved)));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id, @RequestBody GalleryRequest req) {
        GalleryItem item = galleryRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Gallery item not found"));

        if (req.imageUrl() != null && !req.imageUrl().isBlank()) item.setImageUrl(req.imageUrl().trim());
        if (req.category() != null && !req.category().isBlank()) item.setCategory(req.category().trim());
        if (req.title() != null) item.setTitle(req.title().trim());
        if (req.caption() != null) item.setCaption(req.caption().trim());

        GalleryItem updated = galleryRepository.save(item);
        return Map.of("item", DtoMapper.toGalleryResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable String id) {
        if (!galleryRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Gallery item not found");
        }
        galleryRepository.deleteById(id);
        return Map.of("message", "Gallery item deleted");
    }
}
