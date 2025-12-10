package com.gride29.notificationservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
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
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class NotificationControllerTest {

    @Mock
    private NotificationService notificationService;

    @InjectMocks
    private NotificationController notificationController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(notificationController).build();
    }

    @Test
    public void testGetAllByUserId() throws Exception {
        Notification notification = new Notification();
        notification.setUserId("user1");
        notification.setMessage("Test Message");
        
        when(notificationService.getAllByUserId("user1")).thenReturn(List.of(notification));

        mockMvc.perform(get("/v1/notification/getAllByUserId/user1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].userId").value("user1"))
                .andExpect(jsonPath("$[0].message").value("Test Message"));
    }

    @Test
    public void testSendEmail() throws Exception {
        EmailRequest emailRequest = new EmailRequest();
        emailRequest.setSubject("Test Subject");
        emailRequest.setRecipient("test@example.com");

        MailgunResponse mailgunResponse = new MailgunResponse();
        mailgunResponse.setMessage("Queued. Thank you.");
        mailgunResponse.setId("<test-id>");

        when(notificationService.sendEmail(any(EmailRequest.class))).thenReturn(mailgunResponse);

        mockMvc.perform(post("/v1/notification/sendEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(emailRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Queued. Thank you."))
                .andExpect(jsonPath("$.id").value("<test-id>"));
    }

    @Test
    public void testSendEmail_Exception() throws Exception {
        EmailRequest emailRequest = new EmailRequest();
        
        when(notificationService.sendEmail(any(EmailRequest.class))).thenThrow(new EmailException("Email error"));

        mockMvc.perform(post("/v1/notification/sendEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(emailRequest)))
                .andExpect(status().isInternalServerError());
    }

    @Test
    public void testSendTaskAssignmentEmail() throws Exception {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .candidateName("Candidate")
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateEmail("candidate@example.com")
                .build();

        doNothing().when(notificationService).sendTaskAssignmentNotificationEmail(any(SendTaskAssignmentNotificationRequest.class));

        mockMvc.perform(post("/v1/notification/sendTaskAssignmentEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());

        verify(notificationService).sendTaskAssignmentNotificationEmail(any(SendTaskAssignmentNotificationRequest.class));
    }

    @Test
    public void testSendTaskAssignmentEmail_Exception() throws Exception {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .candidateName("Candidate")
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateEmail("candidate@example.com")
                .build();

        doThrow(new EmailException("Email error")).when(notificationService).sendTaskAssignmentNotificationEmail(any(SendTaskAssignmentNotificationRequest.class));

        mockMvc.perform(post("/v1/notification/sendTaskAssignmentEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isInternalServerError());
    }
}
