package com.gride29.jobservice.dto;

import lombok.Data;

import java.util.List;

@Data
public class TaskDto {
    private String id;
    private String description;
    private String category;
    private String difficulty;
    private String codeScaffold;
    private String functionName;
    private List<TestCaseDto> testCases;
    private String author;
    private String language;
    private String inputType;
    private String outputType;
}
