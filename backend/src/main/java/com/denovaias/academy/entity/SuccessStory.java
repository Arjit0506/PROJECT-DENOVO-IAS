package com.denovaias.academy.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;

@Entity
@Table(name = "success_stories")
public class SuccessStory {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(length = 36)
    private String id;

    @Column(name = "student_name", nullable = false, length = 120)
    private String studentName;

    @Column(name = "student_rank", nullable = false, length = 60)
    private String rank;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "cse_year", length = 10)
    private String year = "2025";

    @Column(name = "optional_subject", length = 100)
    private String optionalSubject = "Public Administration";

    @Column(name = "image_url", columnDefinition = "TEXT")
    private String imageUrl = "";

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getRank() { return rank; }
    public void setRank(String rank) { this.rank = rank; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }

    public String getOptionalSubject() { return optionalSubject; }
    public void setOptionalSubject(String optionalSubject) { this.optionalSubject = optionalSubject; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
