package com.gride29.jobservice.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SubmissionDto {
    private String id;
    private String name;
    private String surname;
    private String email;
    private String phoneNumber;
    private String country;
    private String region;
    private String city;
    private String recruitmentSource;
    private String cvFileId;
    private String userId;
    private String jobId;
    private String jobPosition;
    private String status;
    private String creationTimestamp;
    private String userCode;
    private Integer testCasesPassed;
    private Integer totalTestCases;
    private Integer timeUsed;
}