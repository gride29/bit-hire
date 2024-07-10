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
    private String recruiterEmail;
    private String recruiterName;
    private String jobName;
    private String candidateName;
    private String candidateEmail;
    private String candidatePhone;
}