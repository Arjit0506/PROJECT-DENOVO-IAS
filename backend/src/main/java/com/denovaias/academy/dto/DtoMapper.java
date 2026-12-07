package com.denovaias.academy.dto;

import com.denovaias.academy.entity.*;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public final class DtoMapper {

    private DtoMapper() {}

    public record UserResponse(
        @JsonProperty("_id") String id,
        String name,
        String email,
        Role role,
        String phone,
        String targetYear,
        String bio,
        List<String> enrolledCourses,
        String createdAt,
        String updatedAt
    ) {}

    public record CourseResponse(
        @JsonProperty("_id") String id,
        String title,
        String description,
        String duration,
        String category,
        String mode,
        String fee,
        List<String> highlights,
        boolean featured,
        String createdAt
    ) {}

    public record StudyMaterialResponse(
        @JsonProperty("_id") String id,
        String title,
        String pdfUrl,
        String courseId,
        String courseTitle,
        String subject,
        String description,
        String createdAt
    ) {}

    public record TestimonialResponse(
        @JsonProperty("_id") String id,
        String studentName,
        String message,
        String rank,
        String course,
        int rating,
        String createdAt
    ) {}

    public record GalleryResponse(
        @JsonProperty("_id") String id,
        String imageUrl,
        String category,
        String title,
        String caption,
        String createdAt
    ) {}

    public record SuccessStoryResponse(
        @JsonProperty("_id") String id,
        String studentName,
        String rank,
        String description,
        String year,
        String optionalSubject,
        String imageUrl,
        String createdAt
    ) {}

    public record ContactQueryResponse(
        @JsonProperty("_id") String id,
        String name,
        String email,
        String phone,
        String message,
        QueryStatus status,
        String createdAt
    ) {}

    public static UserResponse toUserResponse(User u) {
        return new UserResponse(
            u.getId(),
            u.getName(),
            u.getEmail(),
            u.getRole(),
            u.getPhone(),
            u.getTargetYear(),
            u.getBio(),
            u.getEnrolledCourses().stream().map(Course::getId).toList(),
            u.getCreatedAt() != null ? u.getCreatedAt().toString() : null,
            u.getUpdatedAt() != null ? u.getUpdatedAt().toString() : null
        );
    }

    public static CourseResponse toCourseResponse(Course c) {
        return new CourseResponse(
            c.getId(),
            c.getTitle(),
            c.getDescription(),
            c.getDuration(),
            c.getCategory(),
            c.getMode(),
            c.getFee(),
            c.getHighlights(),
            c.isFeatured(),
            c.getCreatedAt() != null ? c.getCreatedAt().toString() : null
        );
    }

    public static StudyMaterialResponse toMaterialResponse(StudyMaterial m) {
        return new StudyMaterialResponse(
            m.getId(),
            m.getTitle(),
            m.getPdfUrl(),
            m.getCourse() != null ? m.getCourse().getId() : "",
            m.getCourse() != null ? m.getCourse().getTitle() : "General Program",
            m.getSubject(),
            m.getDescription(),
            m.getCreatedAt() != null ? m.getCreatedAt().toString() : null
        );
    }

    public static TestimonialResponse toTestimonialResponse(Testimonial t) {
        return new TestimonialResponse(
            t.getId(),
            t.getStudentName(),
            t.getMessage(),
            t.getRank(),
            t.getCourse(),
            t.getRating(),
            t.getCreatedAt() != null ? t.getCreatedAt().toString() : null
        );
    }

    public static GalleryResponse toGalleryResponse(GalleryItem g) {
        return new GalleryResponse(
            g.getId(),
            g.getImageUrl(),
            g.getCategory(),
            g.getTitle(),
            g.getCaption(),
            g.getCreatedAt() != null ? g.getCreatedAt().toString() : null
        );
    }

    public static SuccessStoryResponse toStoryResponse(SuccessStory s) {
        return new SuccessStoryResponse(
            s.getId(),
            s.getStudentName(),
            s.getRank(),
            s.getDescription(),
            s.getYear(),
            s.getOptionalSubject(),
            s.getImageUrl(),
            s.getCreatedAt() != null ? s.getCreatedAt().toString() : null
        );
    }

    public static ContactQueryResponse toQueryResponse(ContactQuery q) {
        return new ContactQueryResponse(
            q.getId(),
            q.getName(),
            q.getEmail(),
            q.getPhone(),
            q.getMessage(),
            q.getStatus(),
            q.getCreatedAt() != null ? q.getCreatedAt().toString() : null
        );
    }
}
