package com.gride29.jobservice.request.job;

import lombok.Data;

import javax.validation.constraints.NotBlank;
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

    @NotBlank(message = "Salary is required")
    private String salary;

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
