package com.gride29.notificationservice.service;

import com.gride29.notificationservice.email.MailgunEmailSender;
import com.gride29.notificationservice.email.exc.EmailException;
import com.gride29.notificationservice.email.model.Email;
import com.gride29.notificationservice.email.model.MailgunResponse;
import com.gride29.notificationservice.email.proc.EmailBuilder;
import com.gride29.notificationservice.email.request.EmailRequest;
import com.gride29.notificationservice.model.Notification;
import com.gride29.notificationservice.model.SubmissionNotification;
import com.gride29.notificationservice.repository.NotificationRepository;
import com.gride29.notificationservice.repository.SubmissionNotificationRepository;
import com.gride29.notificationservice.request.SendNotificationRequest;
import com.gride29.notificationservice.request.SendSubmissionNotificationRequest;
import com.gride29.notificationservice.request.SendTaskAssignmentNotificationRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class NotificationServiceTest {

    @Mock
    private NotificationRepository notificationRepository;

    @Mock
    private SubmissionNotificationRepository submissionNotificationRepository;

    @Mock
    private EmailBuilder emailBuilder;

    @Mock
    private MailgunEmailSender emailSender;

    @InjectMocks
    private NotificationService notificationService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.initMocks(this);
    }

    @Test
    public void testSendTaskAssignmentNotificationEmail() throws EmailException {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .candidateName("Candidate")
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateEmail("candidate@example.com")
                .build();

        EmailBuilder.Builder builderMock = mock(EmailBuilder.Builder.class);
        when(emailBuilder.builder()).thenReturn(builderMock);
        when(builderMock.subject(anyString())).thenReturn(builderMock);
        when(builderMock.body(anyString())).thenReturn(builderMock);
        when(builderMock.addRecipient(anyString())).thenReturn(builderMock);
        when(builderMock.sender(anyString(), anyString())).thenReturn(builderMock);
        when(builderMock.build()).thenReturn(new Email());

        notificationService.sendTaskAssignmentNotificationEmail(request);

        verify(emailSender).sendEmail(any(Email.class));
    }

    @Test
    public void testSave() {
        SendNotificationRequest request = SendNotificationRequest.builder()
                .userId("user1")
                .offerId("offer1")
                .message("Test message")
                .build();

        notificationService.save(request);

        ArgumentCaptor<Notification> captor = ArgumentCaptor.forClass(Notification.class);
        verify(notificationRepository).save(captor.capture());

        Notification savedNotification = captor.getValue();
        assertEquals("user1", savedNotification.getUserId());
        assertEquals("offer1", savedNotification.getOfferId());
        assertEquals("Test message", savedNotification.getMessage());
    }

    @Test
    public void testSaveSubmissionNotification() {
        SendSubmissionNotificationRequest request = SendSubmissionNotificationRequest.builder()
                .submissionId("submission1")
                .jobId("job1")
                .userId("user1")
                .message("Test submission message")
                .recruiterEmail("recruiter@example.com")
                .recruiterName("Recruiter Name")
                .jobName("Job Name")
                .candidateName("Candidate Name")
                .candidateEmail("candidate@example.com")
                .candidatePhone("123456789")
                .build();

        notificationService.saveSubmissionNotification(request);

        ArgumentCaptor<SubmissionNotification> captor = ArgumentCaptor.forClass(SubmissionNotification.class);
        verify(submissionNotificationRepository).save(captor.capture());

        SubmissionNotification savedNotification = captor.getValue();
        assertEquals("submission1", savedNotification.getSubmissionId());
        assertEquals("job1", savedNotification.getJobId());
        assertEquals("user1", savedNotification.getUserId());
        assertEquals("Test submission message", savedNotification.getMessage());
    }

    @Test
    public void testSendEmail() throws EmailException {
        EmailRequest emailRequest = new EmailRequest();
        emailRequest.setSubject("Test Subject");
        emailRequest.setBody("Test Body");
        emailRequest.setRecipient("test@example.com");
        emailRequest.setSenderName("Sender Name");
        emailRequest.setSenderEmailAddress("sender@example.com");

        EmailBuilder.Builder builderMock = mock(EmailBuilder.Builder.class);
        when(emailBuilder.builder()).thenReturn(builderMock);
        when(builderMock.subject(anyString())).thenReturn(builderMock);
        when(builderMock.body(anyString())).thenReturn(builderMock);
        when(builderMock.addRecipient(anyString())).thenReturn(builderMock);
        when(builderMock.sender(anyString(), anyString())).thenReturn(builderMock);
        when(builderMock.build()).thenReturn(new Email());

        MailgunResponse response = new MailgunResponse();
        when(emailSender.sendEmail(any(Email.class))).thenReturn(response);

        MailgunResponse actualResponse = notificationService.sendEmail(emailRequest);

        assertEquals(response, actualResponse);
        verify(emailSender).sendEmail(any(Email.class));
    }

    @Test
    public void testSendEmailThrowsException() throws EmailException {
        EmailRequest emailRequest = new EmailRequest();
        emailRequest.setSubject("Test Subject");
        emailRequest.setBody("Test Body");
        emailRequest.setRecipient("test@example.com");
        emailRequest.setSenderName("Sender Name");
        emailRequest.setSenderEmailAddress("sender@example.com");

        EmailBuilder.Builder builderMock = mock(EmailBuilder.Builder.class);
        when(emailBuilder.builder()).thenReturn(builderMock);
        when(builderMock.subject(anyString())).thenReturn(builderMock);
        when(builderMock.body(anyString())).thenReturn(builderMock);
        when(builderMock.addRecipient(anyString())).thenReturn(builderMock);
        when(builderMock.sender(anyString(), anyString())).thenReturn(builderMock);
        when(builderMock.build()).thenThrow(new EmailException("Email build error"));

        assertThrows(EmailException.class, () -> notificationService.sendEmail(emailRequest));
    }

    @Test
    public void testSendSubmissionNotificationEmail() throws EmailException {
        SendSubmissionNotificationRequest request = SendSubmissionNotificationRequest.builder()
                .recruiterName("Recruiter")
                .jobName("Job Title")
                .candidateName("Candidate")
                .candidateEmail("candidate@example.com")
                .candidatePhone("123456789")
                .submissionId("submission1")
                .recruiterEmail("recruiter@example.com")
                .build();

        EmailBuilder.Builder builderMock = mock(EmailBuilder.Builder.class);
        when(emailBuilder.builder()).thenReturn(builderMock);
        when(builderMock.subject(anyString())).thenReturn(builderMock);
        when(builderMock.body(anyString())).thenReturn(builderMock);
        when(builderMock.addRecipient(anyString())).thenReturn(builderMock);
        when(builderMock.sender(anyString(), anyString())).thenReturn(builderMock);
        when(builderMock.build()).thenReturn(new Email());

        notificationService.sendSubmissionNotificationEmail(request);

        verify(emailSender).sendEmail(any(Email.class));
    }

    @Test
    public void testGetAllByUserId() {
        Notification notification = new Notification();
        when(notificationRepository.findAllByUserIdOrderByCreationTimestampDesc("user1"))
                .thenReturn(List.of(notification));

        List<Notification> notifications = notificationService.getAllByUserId("user1");

        assertEquals(1, notifications.size());
        assertEquals(notification, notifications.get(0));
    }
}
