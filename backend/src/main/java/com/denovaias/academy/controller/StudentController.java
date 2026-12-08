package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.StudentCreateRequest;
import com.denovaias.academy.dto.Requests.StudentUpdateRequest;
import com.denovaias.academy.entity.Course;
import com.denovaias.academy.entity.Role;
import com.denovaias.academy.entity.User;
import com.denovaias.academy.repository.CourseRepository;
import com.denovaias.academy.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentController(
        UserRepository userRepository,
        CourseRepository courseRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    public Map<String, Object> list() {
        List<DtoMapper.UserResponse> students = userRepository
            .findByRoleOrderByCreatedAtDesc(Role.STUDENT)
            .stream()
            .map(DtoMapper::toUserResponse)
            .toList();
        return Map.of("students", students);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody StudentCreateRequest req) {
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        }

        User user = new User();
        user.setName(req.name().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(req.password()));
        user.setRole(req.role() != null ? req.role() : Role.STUDENT);
        user.setPhone(req.phone() != null ? req.phone().trim() : "");
        user.setTargetYear(req.targetYear() != null ? req.targetYear().trim() : "2027");
        user.setBio(req.bio() != null ? req.bio().trim() : "");

        if (req.enrolledCourses() != null && !req.enrolledCourses().isEmpty()) {
            List<Course> courses = courseRepository.findAllById(req.enrolledCourses());
            user.setEnrolledCourses(new LinkedHashSet<>(courses));
        }

        User saved = userRepository.save(user);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("student", DtoMapper.toUserResponse(saved)));
    }

    @PatchMapping("/{id}")
    public Map<String, Object> update(@PathVariable String id, @RequestBody StudentUpdateRequest req) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (req.name() != null && !req.name().isBlank()) user.setName(req.name().trim());
        if (req.email() != null && !req.email().isBlank()) user.setEmail(req.email().trim().toLowerCase());
        if (req.role() != null) user.setRole(req.role());
        if (req.phone() != null) user.setPhone(req.phone().trim());
        if (req.targetYear() != null) user.setTargetYear(req.targetYear().trim());
        if (req.bio() != null) user.setBio(req.bio().trim());
        if (req.password() != null && req.password().length() >= 8) {
            user.setPassword(passwordEncoder.encode(req.password()));
        }
        if (req.enrolledCourses() != null) {
            List<Course> courses = courseRepository.findAllById(req.enrolledCourses());
            user.setEnrolledCourses(new LinkedHashSet<>(courses));
        }

        User updated = userRepository.save(user);
        return Map.of("student", DtoMapper.toUserResponse(updated));
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(
        @PathVariable String id,
        @AuthenticationPrincipal User currentUser
    ) {
        if (currentUser != null && currentUser.getId().equals(id)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "You cannot delete your own active administrator account."
            );
        }
        if (!userRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }
        userRepository.deleteById(id);
        return Map.of("message", "User deleted successfully");
    }
}
