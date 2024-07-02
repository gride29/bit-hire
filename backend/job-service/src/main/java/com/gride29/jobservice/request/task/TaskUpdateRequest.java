package com.gride29.jobservice.request.task;

import lombok.Data;

import java.util.List;

@Data
public class TaskUpdateRequest {
    private String id;
    private String description;
    private String category;
    private List<TestCaseRequest> testCases;
}