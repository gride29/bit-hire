package com.gride29.notificationservice.model;

import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.GenericGenerator;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity(name = "submission_notifications")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class SubmissionNotification {
    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    private String id;

    private String submissionId;
    private String jobId;
    private String userId;
    private String message;

    @CreationTimestamp
    private LocalDateTime creationTimestamp;
}
