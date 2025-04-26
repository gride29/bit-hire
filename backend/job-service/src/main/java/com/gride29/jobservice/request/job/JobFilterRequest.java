package com.gride29.jobservice.request.job;

import lombok.Data;
import java.util.List;

@Data
public class JobFilterRequest {
    private String searchTerm;
    private List<String> locations;
    private List<String> categories;
    private List<String> technologies;
    private List<String> workModes;
    private List<String> jobTypes;
    private List<String> specializations;
    private Integer salaryMin;
    private Integer salaryMax;
    private Integer page;
    private Integer size;
    private String sortBy = "creationTimestamp"; 
    private String sortDir = "desc"; 
} 