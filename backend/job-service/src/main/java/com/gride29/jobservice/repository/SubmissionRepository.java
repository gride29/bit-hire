package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.model.Offer;
import com.gride29.jobservice.model.Submission;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubmissionRepository extends JpaRepository<Submission, String> {
    List<Submission> findByJobIn(List<Job> jobs);
}
