package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.StudentProfileRequest;
import com.denovaias.academy.entity.Course;
import com.denovaias.academy.entity.Role;
import com.denovaias.academy.entity.User;
import com.denovaias.academy.repository.*;
import com.denovaias.academy.service.SeedService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PortalController {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final StudyMaterialRepository materialRepository;
    private final ContactQueryRepository contactRepository;
    private final GalleryRepository galleryRepository;
    private final TestimonialRepository testimonialRepository;
    private final SuccessStoryRepository storyRepository;
    private final PasswordEncoder passwordEncoder;
    private final SeedService seedService;

    public PortalController(
        UserRepository userRepository,
        CourseRepository courseRepository,
        StudyMaterialRepository materialRepository,
        ContactQueryRepository contactRepository,
        GalleryRepository galleryRepository,
        TestimonialRepository testimonialRepository,
        SuccessStoryRepository storyRepository,
        PasswordEncoder passwordEncoder,
        SeedService seedService
    ) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.materialRepository = materialRepository;
        this.contactRepository = contactRepository;
        this.galleryRepository = galleryRepository;
        this.testimonialRepository = testimonialRepository;
        this.storyRepository = storyRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedService = seedService;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "backend", "Spring Boot 3");
    }

    @GetMapping("/student/profile")
    public Map<String, Object> getProfile(@AuthenticationPrincipal User currentUser) {
        if (currentUser == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        User user = userRepository.findById(currentUser.getId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        return Map.of("user", DtoMapper.toUserResponse(user));
    }

    @PatchMapping("/student/profile")
    public Map<String, Object> updateProfile(
        @AuthenticationPrincipal User currentUser,
        @Valid @RequestBody StudentProfileRequest req
    ) {
        if (currentUser == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        User user = userRepository.findById(currentUser.getId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        user.setName(req.name().trim());
        user.setPhone(req.phone() != null ? req.phone().trim() : "");
        user.setTargetYear(
            req.targetYear() != null && !req.targetYear().isBlank()
                ? req.targetYear().trim()
                : "2027"
        );
        user.setBio(req.bio() != null ? req.bio().trim() : "");
        if (req.password() != null && req.password().length() >= 8) {
            user.setPassword(passwordEncoder.encode(req.password()));
        }

        User updated = userRepository.save(user);
        return Map.of(
            "message", "Profile updated successfully",
            "user", DtoMapper.toUserResponse(updated)
        );
    }

    @GetMapping("/student/dashboard")
    public Map<String, Object> studentDashboard(@AuthenticationPrincipal User currentUser) {
        if (currentUser == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }
        User user = userRepository.findById(currentUser.getId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        List<Course> enrolled = new ArrayList<>(user.getEnrolledCourses());
        if (enrolled.isEmpty()) {
            enrolled = courseRepository.findAllByOrderByFeaturedDescCreatedAtAsc()
                .stream()
                .limit(2)
                .toList();
        }

        return Map.of(
            "user", DtoMapper.toUserResponse(user),
            "courses", enrolled.stream().map(DtoMapper::toCourseResponse).toList(),
            "materialsCount", materialRepository.count()
        );
    }

    @GetMapping("/admin/overview")
    public Map<String, Object> adminOverview() {
        List<DtoMapper.ContactQueryResponse> recentQueries = contactRepository
            .findTop8ByOrderByCreatedAtDesc()
            .stream()
            .map(DtoMapper::toQueryResponse)
            .toList();

        return Map.of(
            "totalStudents", userRepository.countByRole(Role.STUDENT),
            "totalCourses", courseRepository.count(),
            "totalMaterials", materialRepository.count(),
            "totalQueries", contactRepository.count(),
            "totalGallery", galleryRepository.count(),
            "totalTestimonials", testimonialRepository.count(),
            "totalStories", storyRepository.count(),
            "recentQueries", recentQueries
        );
    }

    @PostMapping("/seed")
    public Map<String, Object> seed(@AuthenticationPrincipal User currentUser) {
        if (userRepository.count() > 0 && (currentUser == null || currentUser.getRole() != Role.ADMIN)) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Database already initialized. Admin authentication required."
            );
        }
        Map<String, Long> summary = seedService.seedDatabase();
        return Map.of(
            "message", "MySQL database seeded successfully via Spring Boot",
            "summary", summary
        );
    }
}
