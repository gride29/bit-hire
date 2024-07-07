package com.gride29.notificationservice.service;

import com.gride29.notificationservice.model.Notification;
import com.gride29.notificationservice.model.SubmissionNotification;
import com.gride29.notificationservice.repository.NotificationRepository;
import com.gride29.notificationservice.repository.SubmissionNotificationRepository;
import com.gride29.notificationservice.request.SendNotificationRequest;
import com.gride29.notificationservice.request.SendSubmissionNotificationRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository notificationRepository;
    private final SubmissionNotificationRepository submissionNotificationRepository;

    public void save(SendNotificationRequest request) {
        var notification = Notification.builder()
                .id(UUID.randomUUID().toString())
                .userId(request.getUserId())
                .offerId(request.getOfferId())
                .message(request.getMessage())
                .build();
        notificationRepository.save(notification);
    }

    public void saveSubmissionNotification(SendSubmissionNotificationRequest request) {
        SubmissionNotification notification = SubmissionNotification.builder()
                .submissionId(request.getSubmissionId())
                .jobId(request.getJobId())
                .userId(request.getUserId())
                .message(request.getMessage())
                .build();
        submissionNotificationRepository.save(notification);
    }

    public List<Notification> getAllByUserId(String id) {
        return notificationRepository.findAllByUserIdOrderByCreationTimestampDesc(id);
    }
}
