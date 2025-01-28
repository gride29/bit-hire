package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, String> {
    // Search by position or company name
    Page<Job> findByPositionContainingIgnoreCaseOrCompanyNameContainingIgnoreCase(
            String position, 
            String companyName, 
            Pageable pageable
    );

        // Filter by location
    Page<Job> findByLocationIgnoreCase(String location, Pageable pageable);

    // Filter by category name
    Page<Job> findByCategoryNameIgnoreCase(String categoryName, Pageable pageable);

    // Filter by work mode
    Page<Job> findByWorkModeIgnoreCase(String workMode, Pageable pageable);

    // Filter by job type
    Page<Job> findByJobTypeIgnoreCase(String jobType, Pageable pageable);

    // Filter by technologies
    Page<Job> findByTechnologiesContainingIgnoreCase(String technology, Pageable pageable);

    // Basic queries without custom SQL
    List<Job> getJobsByCategoryId(String id);
    List<Job> getJobsByUserId(String id);
    List<Job> findByUserId(String jobOwnerId);
    Page<Job> findByCategoryId(String id, Pageable pageable);
    Page<Job> findByUserId(String id, Pageable pageable);

    // Simple queries for unique values
    @Query("SELECT DISTINCT j.location FROM jobs j")
    List<String> findAllUniqueLocations();

    @Query("SELECT DISTINCT t FROM jobs j JOIN j.technologies t")
    List<String> findAllUniqueTechnologies();

    @Query("SELECT DISTINCT c.name FROM jobs j JOIN j.category c")
    List<String> findAllUniqueCategories();

    @Query(value = "SELECT j.* FROM jobs j WHERE " +
            "(:minSalary IS NULL OR CAST(REGEXP_REPLACE(SPLIT_PART(j.salary, '-', 1), '[^0-9]', '', 'g') AS INTEGER) >= :minSalary) AND " +
            "(:maxSalary IS NULL OR CAST(REGEXP_REPLACE(SPLIT_PART(j.salary, '-', 2), '[^0-9]', '', 'g') AS INTEGER) <= :maxSalary)",
            nativeQuery = true)
    Page<Job> findBySalaryRange(@Param("minSalary") Integer minSalary,
                                @Param("maxSalary") Integer maxSalary,
                                Pageable pageable);

    @Query("SELECT j FROM jobs j " +
           "WHERE LOWER(j.position) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(j.companyName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(j.location) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(j.workMode) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(j.jobType) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(j.category.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR EXISTS (SELECT t FROM j.technologies t WHERE LOWER(t) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    Page<Job> searchAcrossAllFields(@Param("searchTerm") String searchTerm, Pageable pageable);
}
