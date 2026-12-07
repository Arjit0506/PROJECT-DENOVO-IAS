package com.denovaias.academy.repository;

import com.denovaias.academy.entity.SuccessStory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SuccessStoryRepository extends JpaRepository<SuccessStory, String> {
    List<SuccessStory> findAllByOrderByCreatedAtDesc();
}
