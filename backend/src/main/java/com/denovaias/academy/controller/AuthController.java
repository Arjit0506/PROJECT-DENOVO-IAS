package com.denovaias.academy.controller;

import com.denovaias.academy.dto.DtoMapper;
import com.denovaias.academy.dto.Requests.LoginRequest;
import com.denovaias.academy.dto.Requests.RegisterRequest;
import com.denovaias.academy.entity.Course;
import com.denovaias.academy.entity.Role;
import com.denovaias.academy.entity.User;
import com.denovaias.academy.repository.CourseRepository;
import com.denovaias.academy.repository.UserRepository;
import com.denovaias.academy.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
        UserRepository userRepository,
        CourseRepository courseRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@Valid @RequestBody LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email().trim())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        String token = jwtService.generateToken(user);
        return ResponseEntity.ok(Map.of(
            "accessToken", token,
            "user", DtoMapper.toUserResponse(user)
        ));
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@Valid @RequestBody RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        }

        List<Course> defaultCourses = courseRepository.findAllByOrderByFeaturedDescCreatedAtAsc()
            .stream()
            .limit(1)
            .toList();

        User user = new User();
        user.setName(request.name().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(Role.STUDENT);
        user.setPhone(request.phone() != null ? request.phone().trim() : "");
        user.setTargetYear(
            request.targetYear() != null && !request.targetYear().isBlank()
                ? request.targetYear().trim()
                : "2027"
        );
        user.setEnrolledCourses(new LinkedHashSet<>(defaultCourses));

        User saved = userRepository.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "message", "Registration successful. Please sign in.",
            "user", DtoMapper.toUserResponse(saved)
        ));
    }
}
