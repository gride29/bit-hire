package com.gride29.jobservice.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.enums.OfferStatus;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.repository.CategoryRepository;
import com.gride29.jobservice.repository.JobRepository;
import com.gride29.jobservice.repository.SubmissionRepository;
import com.gride29.jobservice.request.offer.MakeAnOfferRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class OfferIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserServiceClient userServiceClient;

    @MockBean
    private KafkaTemplate<String, Object> kafkaTemplate;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    private MockMvc mockMvc;
    private String baseUrl = "/v1/job-service/offer";
    private String submissionId;
    private String offerId;
    private String companyUserId = "company-user-id";
    private String candidateUserId = "candidate-user-id";

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context)
                .apply(springSecurity())
                .build();
        setupTestData();
    }

    private void setupTestData() {
        UserDto companyUser = new UserDto();
        companyUser.setId(companyUserId);
        companyUser.setCompanyName("Test Company");
        when(userServiceClient.getUserById(companyUserId)).thenReturn(ResponseEntity.ok(companyUser));
        when(userServiceClient.isCompanyUser(companyUserId)).thenReturn(ResponseEntity.ok(true));

        UserDto candidateUser = new UserDto();
        candidateUser.setId(candidateUserId);
        candidateUser.setUsername("Candidate");
        when(userServiceClient.getUserById(candidateUserId)).thenReturn(ResponseEntity.ok(candidateUser));

        Category category = new Category();
        category.setName("Backend");
        category = categoryRepository.save(category);

        Job job = new Job();
        job.setUserId(companyUserId);
        job.setPosition("Developer");
        job.setCategory(category);
        job = jobRepository.save(job);

        Submission submission = new Submission();
        submission.setJob(job);
        submission.setUserId(candidateUserId);
        submission.setName("John");
        submission.setSurname("Doe");
        submission.setEmail("john.doe@example.com");
        submission.setPhoneNumber("123456789");
        submission = submissionRepository.save(submission);
        submissionId = submission.getId();
    }

    @Test
    @WithMockUser(username = "company-user-id", roles = "COMPANY_USER")
    public void testMakeOffer() throws Exception {
        MakeAnOfferRequest request = new MakeAnOfferRequest();
        request.setCompanyUserId(companyUserId);
        request.setCandidateUserId(candidateUserId);
        request.setSubmissionId(submissionId);
        request.setSalary(10000);
        request.setPosition("Developer");
        request.setDescription("Great Job");

        MvcResult result = mockMvc.perform(post(baseUrl + "/make")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.salary").value(10000))
                .andReturn();

        JsonNode responseJson = objectMapper.readTree(result.getResponse().getContentAsString());
        offerId = responseJson.get("id").asText();
    }

    @Test
    @WithMockUser(username = "company-user-id", roles = "COMPANY_USER")
    public void testGetOfferById() throws Exception {
        MakeAnOfferRequest request = new MakeAnOfferRequest();
        request.setCompanyUserId(companyUserId);
        request.setCandidateUserId(candidateUserId);
        request.setSubmissionId(submissionId);
        request.setSalary(10000);
        request.setPosition("Developer");
        request.setDescription("Great Job");

        MvcResult result = mockMvc.perform(post(baseUrl + "/make")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode responseJson = objectMapper.readTree(result.getResponse().getContentAsString());
        offerId = responseJson.get("id").asText();

        mockMvc.perform(get(baseUrl + "/" + offerId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(offerId));
    }

    @Test
    @WithMockUser(username = "company-user-id", roles = "COMPANY_USER")
    public void testUpdateOfferStatus() throws Exception {
        MakeAnOfferRequest request = new MakeAnOfferRequest();
        request.setCompanyUserId(companyUserId);
        request.setCandidateUserId(candidateUserId);
        request.setSubmissionId(submissionId);
        request.setSalary(10000);
        request.setPosition("Developer");
        request.setDescription("Great Job");

        MvcResult result = mockMvc.perform(post(baseUrl + "/make")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode responseJson = objectMapper.readTree(result.getResponse().getContentAsString());
        offerId = responseJson.get("id").asText();

        mockMvc.perform(put(baseUrl + "/" + offerId + "/status")
                        .param("status", "ACCEPTED")
                        .with(org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user(candidateUserId).roles("USER")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACCEPTED"));
    }

    @Test
    @WithMockUser(username = "company-user-id", roles = "COMPANY_USER")
    public void testDeleteOffer() throws Exception {
        MakeAnOfferRequest request = new MakeAnOfferRequest();
        request.setCompanyUserId(companyUserId);
        request.setCandidateUserId(candidateUserId);
        request.setSubmissionId(submissionId);
        request.setSalary(10000);
        request.setPosition("Developer");
        request.setDescription("Great Job");

        MvcResult result = mockMvc.perform(post(baseUrl + "/make")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode responseJson = objectMapper.readTree(result.getResponse().getContentAsString());
        offerId = responseJson.get("id").asText();

        mockMvc.perform(delete(baseUrl + "/" + offerId))
                .andExpect(status().isOk());
    }
}
