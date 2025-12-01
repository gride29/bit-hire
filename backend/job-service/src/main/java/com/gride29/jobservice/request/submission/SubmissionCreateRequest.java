package com.gride29.jobservice.request.submission;

import lombok.Data;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Data
public class SubmissionCreateRequest {
    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Surname is required")
    private String surname;

    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "\\d{9}", message = "Phone number should be 9 digits")
    private String phoneNumber;

    @NotBlank(message = "Country is required")
    private String country;

    @NotBlank(message = "Region is required")
    private String region;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "Recruitment source is required")
    private String recruitmentSource;

    @NotBlank(message = "User ID is required")
    private String userId;

    @NotBlank(message = "Job ID is required")
    private String jobId;
}
