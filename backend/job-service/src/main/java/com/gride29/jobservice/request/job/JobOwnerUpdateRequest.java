package com.gride29.jobservice.request.job;

import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

@Data
public class JobOwnerUpdateRequest {
    @NotBlank(message = "Job id is required")
    private String id;
    @NotBlank(message = "User id is required")
    private String userId;
}
