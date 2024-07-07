package com.gride29.notificationservice.request;

import lombok.*;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@ToString
public class SendSubmissionNotificationRequest {
    private String submissionId;
    private String jobId;
    private String userId;
    private String message;
}
