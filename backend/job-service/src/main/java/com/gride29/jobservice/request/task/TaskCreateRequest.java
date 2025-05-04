package com.gride29.jobservice.request.task;

import lombok.Data;
import java.util.List;

@Data
public class TaskCreateRequest {
    private String description;
    private String category;
    private String difficulty;
    private String codeScaffold;
    private String functionName;
    private List<TestCaseRequest> testCases;
    private String author;
    private String language;
    private String inputType;
    private String outputType;
}