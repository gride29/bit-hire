package com.gride29.jobservice.request.submission;

import lombok.Builder;
import lombok.Data;
import lombok.Getter;

@Getter
@Builder
public class SubmissionKafkaRequest {
    private String submissionId;
    private String userId;
    private String jobId;
}
