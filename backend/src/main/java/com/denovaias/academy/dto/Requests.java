package com.denovaias.academy.dto;

import com.denovaias.academy.entity.QueryStatus;
import com.denovaias.academy.entity.Role;
import jakarta.validation.constraints.*;

import java.util.List;

public final class Requests {

    private Requests() {}

    public record LoginRequest(
        @NotBlank(message = "Email is required") @Email(message = "Valid email is required") String email,
        @NotBlank(message = "Password is required") String password
    ) {}

    public record RegisterRequest(
        @NotBlank(message = "Full name is required") @Size(min = 2, max = 100) String name,
        @NotBlank(message = "Email is required") @Email(message = "Valid email is required") String email,
        @NotBlank(message = "Password is required") @Size(min = 8, max = 100, message = "Password must be at least 8 characters") String password,
        @Size(max = 30) String phone,
        @Size(max = 10) String targetYear
    ) {}

    public record StudentCreateRequest(
        @NotBlank @Size(min = 2, max = 100) String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 8, max = 100) String password,
        Role role,
        String phone,
        String targetYear,
        String bio,
        List<String> enrolledCourses
    ) {}

    public record StudentUpdateRequest(
        @Size(min = 2, max = 100) String name,
        @Email String email,
        String password,
        Role role,
        String phone,
        String targetYear,
        String bio,
        List<String> enrolledCourses
    ) {}

    public record StudentProfileRequest(
        @NotBlank @Size(min = 2, max = 100) String name,
        String phone,
        String targetYear,
        @Size(max = 500) String bio,
        String password
    ) {}

    public record CourseRequest(
        @NotBlank @Size(min = 3, max = 150) String title,
        @NotBlank @Size(min = 10, max = 2000) String description,
        @NotBlank @Size(min = 2, max = 80) String duration,
        String category,
        String mode,
        String fee,
        List<String> highlights,
        Boolean featured
    ) {}

    public record StudyMaterialRequest(
        @NotBlank @Size(min = 3, max = 200) String title,
        @NotBlank String pdfUrl,
        @NotBlank String courseId,
        String subject,
        @Size(max = 600) String description
    ) {}

    public record TestimonialRequest(
        @NotBlank @Size(min = 2, max = 120) String studentName,
        @NotBlank @Size(min = 10, max = 1200) String message,
        String rank,
        String course,
        @Min(1) @Max(5) Integer rating
    ) {}

    public record GalleryRequest(
        @NotBlank String imageUrl,
        @NotBlank String category,
        String title,
        @Size(max = 300) String caption
    ) {}

    public record SuccessStoryRequest(
        @NotBlank @Size(min = 2, max = 120) String studentName,
        @NotBlank @Size(min = 2, max = 60) String rank,
        @NotBlank @Size(min = 10, max = 1500) String description,
        String year,
        String optionalSubject,
        String imageUrl
    ) {}

    public record ContactQueryRequest(
        @NotBlank @Size(min = 2, max = 120) String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 7, max = 30) String phone,
        @NotBlank @Size(min = 10, max = 2000) String message
    ) {}

    public record ContactStatusRequest(
        @NotNull QueryStatus status
    ) {}
}
