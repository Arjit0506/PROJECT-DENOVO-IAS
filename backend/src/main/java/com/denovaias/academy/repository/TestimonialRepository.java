package com.denovaias.academy.repository;

import com.denovaias.academy.entity.Testimonial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestimonialRepository extends JpaRepository<Testimonial, String> {
    List<Testimonial> findAllByOrderByCreatedAtDesc();
}
