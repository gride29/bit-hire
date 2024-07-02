package com.gride29.jobservice.request.task;

import lombok.Data;

@Data
public class TestCaseRequest {
    private String input;
    private String expectedOutput;
}
