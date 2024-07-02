package com.gride29.jobservice.request.task;

import lombok.Data;

@Data
public class TaskCategoryUpdateRequest {
    private String id;
    private String category;
}