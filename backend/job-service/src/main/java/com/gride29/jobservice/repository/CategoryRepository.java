package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, String> {
    Optional<Category> findByName(String name);
}
