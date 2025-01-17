package com.gride29.jobservice.request.job;

import lombok.Data;
import java.util.List;

@Data
public class JobFilterRequest {
    private String searchTerm;
    private String location;
    private String categoryName;
    private List<String> technologies;
    private String salaryMin;
    private String salaryMax;
    private String employmentType;
    private String experienceLevel;
    private String workType;
    private Integer page;
    private Integer size;
    
    // Add sorting fields
    private String sortBy = "creationTimestamp"; // default value
    private String sortDir = "desc"; // default value
} 