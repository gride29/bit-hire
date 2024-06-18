package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, String> {
    List<Job> getJobsByCategoryId(String id);

    List<Job> getJobsByUserId(String id);

    @Query("SELECT DISTINCT j.location FROM jobs j")
    List<String> findAllUniqueLocations();

    @Query("SELECT DISTINCT t FROM jobs j JOIN j.technologies t")
    List<String> findAllUniqueTechnologies();

    @Query("SELECT DISTINCT c.name FROM jobs j JOIN j.category c")
    List<String> findAllUniqueCategories();

    List<Job> findByUserId(String jobOwnerId);
}
