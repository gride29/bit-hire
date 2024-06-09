package com.gride29.userservice.request;

import lombok.*;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@ToString
public class SubmissionKafkaRequest {
    private String submissionId;
    private String userId;
    private String jobId;
}