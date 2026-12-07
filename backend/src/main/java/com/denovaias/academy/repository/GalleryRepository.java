package com.denovaias.academy.repository;

import com.denovaias.academy.entity.GalleryItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GalleryRepository extends JpaRepository<GalleryItem, String> {
    List<GalleryItem> findAllByOrderByCreatedAtDesc();
}
