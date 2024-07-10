package com.gride29.notificationservice.request;

import lombok.*;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@ToString
public class SendTaskAssignmentNotificationRequest {
    private String jobName;
    private String submissionId;
    private String candidateName;
    private String candidateEmail;
}