package com.gride29.notificationservice.repository;

import com.gride29.notificationservice.model.Notification;
import com.gride29.notificationservice.model.SubmissionNotification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubmissionNotificationRepository extends JpaRepository<SubmissionNotification, String> {
}
