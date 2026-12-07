package com.denovaias.academy.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;

@Entity
@Table(name = "testimonials")
public class Testimonial {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(length = 36)
    private String id;

    @Column(name = "student_name", nullable = false, length = 120)
    private String studentName;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(name = "student_rank", length = 80)
    private String rank = "UPSC Aspirant";

    @Column(length = 120)
    private String course = "UPSC Foundation Program";

    @Column(nullable = false)
    private int rating = 5;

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

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getRank() { return rank; }
    public void setRank(String rank) { this.rank = rank; }

    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
