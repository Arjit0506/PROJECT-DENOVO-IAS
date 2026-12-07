package com.denovaias.academy.repository;

import com.denovaias.academy.entity.ContactQuery;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactQueryRepository extends JpaRepository<ContactQuery, String> {
    List<ContactQuery> findAllByOrderByCreatedAtDesc();
    List<ContactQuery> findTop8ByOrderByCreatedAtDesc();
}
