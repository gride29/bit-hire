package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Submission;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SubmissionRepository extends JpaRepository<Submission, String> {
}
