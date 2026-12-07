package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.ContactQueryRequest;
import com.denovaias.academy.dto.Requests.ContactStatusRequest;
import com.denovaias.academy.entity.ContactQuery;
import com.denovaias.academy.repository.ContactQueryRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactQueryController {

    private final ContactQueryRepository contactRepository;

    public ContactQueryController(ContactQueryRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.ContactQueryResponse> queries = contactRepository
            .findAllByOrderByCreatedAtDesc()
            .stream()
            .map(DtoMapper::toQueryResponse)
            .toList();
        return Map.of("queries", queries);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submit(@Valid @RequestBody ContactQueryRequest req) {
        ContactQuery q = new ContactQuery();
        q.setName(req.name().trim());
        q.setEmail(req.email().trim().toLowerCase());
        q.setPhone(req.phone().trim());
        q.setMessage(req.message().trim());

        ContactQuery saved = contactRepository.save(q);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "message", "Thank you for contacting De Nova IAS Academy. Our counseling team will respond shortly.",
            "query", DtoMapper.toQueryResponse(saved)
        ));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> updateStatus(
        @PathVariable String id,
        @Valid @RequestBody ContactStatusRequest req
    ) {
        ContactQuery q = contactRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Query not found"));
        q.setStatus(req.status());
        ContactQuery updated = contactRepository.save(q);
        return Map.of("query", DtoMapper.toQueryResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable String id) {
        if (!contactRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Query not found");
        }
        contactRepository.deleteById(id);
        return Map.of("message", "Contact query deleted");
    }
}
