package com.denovaias.academy.repository;

import com.denovaias.academy.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, String> {
    List<Course> findAllByOrderByFeaturedDescCreatedAtAsc();
}
