package com.gride29.jobservice.request.submission;

import lombok.Data;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Data
public class SubmissionUpdateRequest {
    @NotBlank(message = "Submission ID is required")
    private String id;

    private String name;
    private String surname;
    @Email(message = "Email should be valid")
    private String email;
    @Pattern(regexp = "\\d{9}", message = "Phone number should be 9 digits")
    private String phoneNumber;
    private String country;
    private String region;
    private String city;
    private String recruitmentSource;
    private String userId;
    private String jobId;
    private String cvFileId;
}
