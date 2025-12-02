package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, String> {
    Page<Job> findByPositionContainingIgnoreCaseOrCompanyNameContainingIgnoreCase(
            String position, 
            String companyName, 
            Pageable pageable
    );

    Page<Job> findByLocationIgnoreCase(String location, Pageable pageable);

    Page<Job> findByCategoryNameIgnoreCase(String categoryName, Pageable pageable);

    Page<Job> findByWorkModeIgnoreCase(String workMode, Pageable pageable);

    Page<Job> findByJobTypeIgnoreCase(String jobType, Pageable pageable);

    Page<Job> findByTechnologiesContainingIgnoreCase(String technology, Pageable pageable);

    List<Job> getJobsByCategoryId(String id);
    List<Job> getJobsByUserId(String id);
    List<Job> findByUserId(String jobOwnerId);
    Page<Job> findByCategoryId(String id, Pageable pageable);
    Page<Job> findByUserId(String id, Pageable pageable);

    @Query("SELECT DISTINCT j.location FROM jobs j")
    List<String> findAllUniqueLocations();

    @Query("SELECT DISTINCT t FROM jobs j JOIN j.technologies t")
    List<String> findAllUniqueTechnologies();

    @Query("SELECT DISTINCT c.name FROM jobs j JOIN j.category c")
    List<String> findAllUniqueCategories();

    @Query("SELECT j FROM jobs j " +
           "WHERE ( (:categories) IS NULL OR j.category.name IN (:categories) ) " +
           "AND ( (:locations) IS NULL OR j.location IN (:locations) ) " +
           "AND ( (:technologies) IS NULL OR EXISTS (SELECT 1 FROM j.technologies t WHERE t IN (:technologies)) ) " +
           "AND ( (:workModes) IS NULL OR j.workMode IN (:workModes) ) " +
           "AND ( (:jobTypes) IS NULL OR j.jobType IN (:jobTypes) ) " +
           "AND ( (:specializations) IS NULL OR EXISTS (SELECT s FROM j.specializations s WHERE s IN (:specializations)) ) " +
           "AND ( (:salaryMin) IS NULL OR j.salaryMax >= :salaryMin ) " +
           "AND ( (:salaryMax) IS NULL OR j.salaryMin <= :salaryMax ) " +
           "AND ( " +
           "     LOWER(j.position) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.companyName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.requirements) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.responsibilities) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.aboutProject) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.location) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.workMode) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.jobType) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     LOWER(j.category.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "     EXISTS (SELECT t3 FROM j.technologies t3 WHERE LOWER(t3) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) OR " +
           "     EXISTS (SELECT s FROM j.specializations s WHERE LOWER(s) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) OR " +
           "     (:searchTerm) IS NULL )")
    Page<Job> findWithFilters(
        @Param("categories") List<String> categories,
        @Param("locations") List<String> locations,
        @Param("technologies") List<String> technologies,
        @Param("workModes") List<String> workModes,
        @Param("jobTypes") List<String> jobTypes,
        @Param("specializations") List<String> specializations,
        @Param("salaryMin") Integer salaryMin,
        @Param("salaryMax") Integer salaryMax,
        @Param("searchTerm") String searchTerm,
        Pageable pageable
    );
    @Query("SELECT j.salaryMin, j.salaryMax FROM jobs j " +
           "WHERE LOWER(j.category.name) = LOWER(:category) " +
           "AND LOWER(j.location) = LOWER(:location) " +
           "AND EXISTS (SELECT t FROM j.technologies t WHERE LOWER(t) = LOWER(:technology))")
    List<Object[]> findSalariesForReport(@Param("category") String category, 
                                         @Param("technology") String technology, 
                                         @Param("location") String location);
}
