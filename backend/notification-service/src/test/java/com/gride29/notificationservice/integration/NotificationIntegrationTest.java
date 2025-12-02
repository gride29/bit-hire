package com.gride29.notificationservice.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.notificationservice.email.MailgunEmailSender;
import com.gride29.notificationservice.email.model.MailgunResponse;
import com.gride29.notificationservice.email.request.EmailRequest;
import com.gride29.notificationservice.listeners.NotificationListener;
import com.gride29.notificationservice.request.SendTaskAssignmentNotificationRequest;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class NotificationIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private MailgunEmailSender mailgunEmailSender;

    @MockBean
    private NotificationListener notificationListener; // Mock to prevent Kafka connection attempts

    private String baseUrl;

    @BeforeEach
    public void setUp() throws Exception {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        baseUrl = "/v1/notification";

        // Mock email sender behavior
        MailgunResponse mockResponse = new MailgunResponse();
        mockResponse.setMessage("Queued. Thank you.");
        when(mailgunEmailSender.sendEmail(any())).thenReturn(mockResponse);

        setupTestData();
    }

    private void setupTestData() throws Exception {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateName("Candidate")
                .candidateEmail("candidate@example.com")
                .build();

        mockMvc.perform(post(baseUrl + "/sendTaskAssignmentEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();
    }

    @Test
    public void testSendEmail() throws Exception {
        EmailRequest emailRequest = new EmailRequest();
        emailRequest.setSubject("Test Subject");
        emailRequest.setBody("Test Body");
        emailRequest.setRecipient("test@example.com");
        emailRequest.setSenderName("Test Sender");
        emailRequest.setSenderEmailAddress("sender@example.com");

        mockMvc.perform(post(baseUrl + "/sendEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(emailRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Queued. Thank you."));
    }

    @Test
    public void testSendTaskAssignmentEmail() throws Exception {
        SendTaskAssignmentNotificationRequest request = SendTaskAssignmentNotificationRequest.builder()
                .candidateName("Candidate")
                .jobName("Job Title")
                .submissionId("submission1")
                .candidateEmail("candidate@example.com")
                .build();

        mockMvc.perform(post(baseUrl + "/sendTaskAssignmentEmail")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    public void testGetAllByUserId() throws Exception {
        mockMvc.perform(get(baseUrl + "/getAllByUserId/{userId}", "eafd530a-ce48-4c85-bcc4-ea66c1911eea")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").exists()); // Just check if array exists, might be empty if no notifications saved
    }
}
