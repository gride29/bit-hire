package com.gride29.notificationservice.controller;

import com.gride29.notificationservice.email.exc.EmailException;
import com.gride29.notificationservice.email.model.MailgunResponse;
import com.gride29.notificationservice.email.request.EmailRequest;
import com.gride29.notificationservice.model.Notification;
import com.gride29.notificationservice.request.SendTaskAssignmentNotificationRequest;
import com.gride29.notificationservice.service.NotificationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class NotificationControllerTest {

    @Mock
    private NotificationService notificationService;

    @InjectMocks
    private NotificationController notificationController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetAllByUserId() {
        Notification notification = new Notification();
        when(notificationService.getAllByUserId("user1")).thenReturn(List.of(notification));

        ResponseEntity<List<Notification>> response = notificationController.getAllByUserId("user1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, response.getBody().size());
        assertEquals(notification, response.getBody().get(0));
    }

    @Test
    public void testSendEmail() throws EmailException {
        EmailRequest emailRequest = new EmailRequest();
        MailgunResponse mailgunResponse = new MailgunResponse();
        when(notificationService.sendEmail(any(EmailRequest.class))).thenReturn(mailgunResponse);

        ResponseEntity<MailgunResponse> response = notificationController.sendEmail(emailRequest);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(mailgunResponse, response.getBody());
    }

    @Test
    public void testSendEmail_Exception() throws EmailException {
        EmailRequest emailRequest = new EmailRequest();
        when(notificationService.sendEmail(any(EmailRequest.class))).thenThrow(new EmailException("Email error"));

        ResponseEntity<MailgunResponse> response = notificationController.sendEmail(emailRequest);

        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertEquals(null, response.getBody());
    }

    @Test
    public void testSendTaskAssignmentEmail() throws EmailException {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .candidateName("Candidate")
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateEmail("candidate@example.com")
                .build();

        doNothing().when(notificationService).sendTaskAssignmentNotificationEmail(any(SendTaskAssignmentNotificationRequest.class));

        ResponseEntity<Void> response = notificationController.sendTaskAssignmentEmail(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(notificationService).sendTaskAssignmentNotificationEmail(any(SendTaskAssignmentNotificationRequest.class));
    }

    @Test
    public void testSendTaskAssignmentEmail_Exception() throws EmailException {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .candidateName("Candidate")
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateEmail("candidate@example.com")
                .build();

        doThrow(new EmailException("Email error")).when(notificationService).sendTaskAssignmentNotificationEmail(any(SendTaskAssignmentNotificationRequest.class));

        ResponseEntity<Void> response = notificationController.sendTaskAssignmentEmail(request);

        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
    }
}
