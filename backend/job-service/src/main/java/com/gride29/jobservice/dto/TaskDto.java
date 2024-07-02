package com.gride29.jobservice.dto;

import lombok.Data;

import java.util.List;

@Data
public class TaskDto {
    private String id;
    private String description;
    private String category;
    private List<TestCaseDto> testCases;
}
