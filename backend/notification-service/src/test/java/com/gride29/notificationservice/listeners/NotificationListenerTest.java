package com.gride29.notificationservice.listeners;

import com.gride29.notificationservice.email.exc.EmailException;
import com.gride29.notificationservice.request.SendSubmissionNotificationRequest;
import com.gride29.notificationservice.service.NotificationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import static org.mockito.Mockito.*;

public class NotificationListenerTest {

    @Mock
    private NotificationService notificationService;

    @InjectMocks
    private NotificationListener notificationListener;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testConsume_Success() throws EmailException {
        SendSubmissionNotificationRequest request = SendSubmissionNotificationRequest.builder()
                .submissionId("sub1")
                .jobId("job1")
                .userId("user1")
                .message("Test Message")
                .recruiterEmail("recruiter@example.com")
                .build();

        doNothing().when(notificationService).saveSubmissionNotification(request);
        doNothing().when(notificationService).sendSubmissionNotificationEmail(request);

        notificationListener.consume(request);

        verify(notificationService).saveSubmissionNotification(request);
        verify(notificationService).sendSubmissionNotificationEmail(request);
    }

    @Test
    public void testConsume_EmailException() throws EmailException {
        SendSubmissionNotificationRequest request = SendSubmissionNotificationRequest.builder()
                .submissionId("sub1")
                .jobId("job1")
                .userId("user1")
                .message("Test Message")
                .recruiterEmail("recruiter@example.com")
                .build();

        doNothing().when(notificationService).saveSubmissionNotification(request);
        doThrow(new EmailException("Email failed")).when(notificationService).sendSubmissionNotificationEmail(request);

        notificationListener.consume(request);

        verify(notificationService).saveSubmissionNotification(request);
        verify(notificationService).sendSubmissionNotificationEmail(request);
    }
}
