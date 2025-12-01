package com.gride29.jobservice.request.submission;

import lombok.Data;

import jakarta.validation.constraints.NotBlank;

@Data
public class SubmissionUpdateResultRequest {
    @NotBlank(message = "Submission ID is required")
    private String id;
    private String userCode;
    private Integer testCasesPassed;
    private Integer totalTestCases;
    private Integer timeUsed;
}