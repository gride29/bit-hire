package com.gride29.jobservice.request.job;

import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

@Data
public class JobUpdateRequest {
    @NotBlank(message = "Job id is required")
    private String id;
    private String companyName;
    private String companyLogo;
    private String position;
    private String workMode;
    private String location;
    private String jobType;
    private String workingHours;
    private Integer salaryMin;
    private Integer salaryMax;
    private String responsibilities;
    private String requirements;
    private String aboutProject;
    private List<String> specializations;
    private List<String> technologies;
    private List<String> benefits;
    private String userId;
    private String categoryName;
}
