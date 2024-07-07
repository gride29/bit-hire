package com.gride29.jobservice.request.notification;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class SendSubmissionNotificationRequest {
    private String submissionId;
    private String jobId;
    private String userId;
    private String message;
}
