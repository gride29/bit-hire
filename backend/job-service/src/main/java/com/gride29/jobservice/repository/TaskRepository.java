package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, String> {
    Optional<Task> findBySubmissions(Submission submission);
}
