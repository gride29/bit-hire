package com.gride29.jobservice.request.job;

import lombok.Data;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

@Data
public class JobCreateRequest {
    @NotBlank(message = "Company name is required")
    private String companyName;

    @NotBlank(message = "Company logo is required")
    private String companyLogo;

    @NotBlank(message = "Position is required")
    private String position;

    @NotBlank(message = "Work mode is required")
    private String workMode;

    @NotBlank(message = "Location is required")
    private String location;

    @NotBlank(message = "Job type is required")
    private String jobType;

    @NotBlank(message = "Working hours are required")
    private String workingHours;

    @NotNull(message = "Minimum salary is required")
    @Min(value = 0, message = "Minimum salary must be non-negative")
    private Integer salaryMin;
    
    @NotNull(message = "Maximum salary is required")
    @Min(value = 0, message = "Maximum salary must be non-negative")
    private Integer salaryMax;

    @NotBlank(message = "Responsibilities are required")
    private String responsibilities;

    @NotBlank(message = "Requirements are required")
    private String requirements;

    @NotBlank(message = "About the project is required")
    private String aboutProject;

    private List<String> specializations;
    private List<String> technologies;
    private List<String> benefits;

    @NotBlank(message = "Category id is required")
    private String categoryId;

    @NotBlank(message = "User id is required")
    private String userId;
}
