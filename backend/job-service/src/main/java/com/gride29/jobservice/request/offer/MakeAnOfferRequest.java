package com.gride29.jobservice.request.offer;

import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;

@Data
public class MakeAnOfferRequest {
    @NotBlank(message = "Company user ID is required")
    private String companyUserId;
    
    @NotBlank(message = "Candidate user ID is required")
    private String candidateUserId;
    
    @NotBlank(message = "Submission ID is required")
    private String submissionId;
    
    @NotNull(message = "Salary is required")
    @Min(value = 0, message = "Salary must be positive")
    private int salary;
    
    @NotBlank(message = "Position is required")
    private String position;
    
    @NotBlank(message = "Description is required")
    private String description;
}
