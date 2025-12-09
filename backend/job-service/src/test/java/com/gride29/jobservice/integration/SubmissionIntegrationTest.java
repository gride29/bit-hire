package com.gride29.jobservice.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.client.FileStorageClient;
import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.SubmissionDto;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.repository.CategoryRepository;
import com.gride29.jobservice.repository.JobRepository;
import com.gride29.jobservice.request.submission.SubmissionCreateRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import org.springframework.web.multipart.MultipartFile;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class SubmissionIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserServiceClient userServiceClient;

    @MockBean
    private FileStorageClient fileStorageClient;

    @MockBean
    private KafkaTemplate<String, Object> kafkaTemplate;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private JobRepository jobRepository;

    private MockMvc mockMvc;
    private String baseUrl = "/v1/job-service/submission";
    private String jobId;
    private String submissionId;
    private String companyUserId = "company-user-id";

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        setupTestData();
    }

    private void setupTestData() {
        UserDto companyUser = new UserDto();
        companyUser.setId(companyUserId);
        companyUser.setCompanyName("Test Company");
        companyUser.setEmail("recruiter@test.com");
        companyUser.setUsername("recruiter");
        when(userServiceClient.getUserById(companyUserId)).thenReturn(ResponseEntity.ok(companyUser));
        
        when(fileStorageClient.uploadPdfToFileSystem(any(MultipartFile.class))).thenReturn(ResponseEntity.ok("file-id"));

        Category category = new Category();
        category.setName("Backend");
        category = categoryRepository.save(category);

        Job job = new Job();
        job.setUserId(companyUserId);
        job.setPosition("Developer");
        job.setCategory(category);
        job = jobRepository.save(job);
        jobId = job.getId();
    }

    @Test
    @WithMockUser(roles = "USER")
    public void testCreateSubmission() throws Exception {
        SubmissionCreateRequest request = new SubmissionCreateRequest();
        request.setName("John");
        request.setSurname("Doe");
        request.setEmail("john.doe@example.com");
        request.setPhoneNumber("123456789");
        request.setCountry("Poland");
        request.setRegion("Mazowieckie");
        request.setCity("Warsaw");
        request.setRecruitmentSource("LinkedIn");
        request.setUserId("candidate-user-id");
        request.setJobId(jobId);

        MockMultipartFile file = new MockMultipartFile("file", "cv.pdf", MediaType.APPLICATION_PDF_VALUE, "content".getBytes());
        MockMultipartFile requestPart = new MockMultipartFile("request", "", MediaType.APPLICATION_JSON_VALUE, objectMapper.writeValueAsBytes(request));

        MvcResult result = mockMvc.perform(multipart(baseUrl + "/create")
                        .file(file)
                        .file(requestPart))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("John"))
                .andReturn();

        JsonNode responseJson = objectMapper.readTree(result.getResponse().getContentAsString());
        submissionId = responseJson.get("id").asText();
    }

    @Test
    @WithMockUser(roles = "USER")
    public void testGetSubmissionById() throws Exception {
        testCreateSubmission();
        mockMvc.perform(get(baseUrl + "/getSubmissionById/" + submissionId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(submissionId));
    }

    @Test
    @WithMockUser(roles = "USER")
    public void testUpdateSubmissionStatus() throws Exception {
        testCreateSubmission();
        mockMvc.perform(put(baseUrl + "/updateStatus/" + submissionId)
                        .param("status", "REJECTED")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("REJECTED"));
    }

    @Test
    @WithMockUser(roles = "USER")
    public void testDeleteSubmissionById() throws Exception {
        testCreateSubmission();
        mockMvc.perform(delete(baseUrl + "/deleteSubmissionById/" + submissionId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }
}
