package com.gride29.jobservice.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class JobDto {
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
    private String formattedSalary;
    private String responsibilities;
    private String requirements;
    private String aboutProject;
    private List<String> specializations;
    private List<String> technologies;
    private List<String> benefits;
    private String categoryName;
    private String userId;
}
