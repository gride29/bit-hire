package com.gride29.jobservice.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobOwnerUpdateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.repository.CategoryRepository;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.core.KafkaTemplate;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class JobIntegrationTest {

    @MockBean
    private KafkaTemplate<String, Object> kafkaTemplate;

    @MockBean
    private UserServiceClient userServiceClient;

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private CategoryRepository categoryRepository;

    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String baseUrl;
    private String jobId;

    @BeforeEach
    public void setUp() throws Exception {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        baseUrl = "/v1/job-service/job";

        setupTestData();
    }

    @AfterEach
    @WithMockUser(roles = "ADMIN")
    public void tearDown() throws Exception {
        MvcResult result = mockMvc.perform(delete(baseUrl + "/deleteJobById/" + jobId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andReturn();

        int status = result.getResponse().getStatus();
        String responseBody = result.getResponse().getContentAsString();

        if (status != 200) {
            System.err.println("Failed to delete job. Status: " + status + " Response: " + responseBody);
        } else {
            System.out.println("Job deleted successfully. Response: " + responseBody);
        }
    }

    @WithMockUser(roles = "ADMIN")
    private void setupTestData() throws Exception {
        Category category = new Category();
        category.setName("Backend");
        category.setDescription("Category for backend development");
        category = categoryRepository.save(category);

        JobCreateRequest request = new JobCreateRequest();
        request.setCompanyName("Meta");
        request.setCompanyLogo("https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png");
        request.setPosition("Backend Developer");
        request.setWorkMode("Hybrydowy");
        request.setLocation("Warszawa");
        request.setJobType("Pełny etat");
        request.setWorkingHours("40 godzin tygodniowo");
        request.setSalaryMin(15000);
        request.setSalaryMax(20000);
        request.setResponsibilities("Rozwój i utrzymanie aplikacji backendowych.");
        request.setRequirements("Doświadczenie w pracy z Node.js i MongoDB.");
        request.setAboutProject("Praca nad wewnętrznymi systemami firmy.");
        request.setSpecializations(List.of("Backend Development"));
        request.setTechnologies(List.of("Node.js", "MongoDB", "Express.js"));
        request.setBenefits(List.of("Elastyczne godziny pracy, Praca zdalna"));
        request.setCategoryId(category.getId());
        request.setUserId("cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a");

        String responseString = mockMvc.perform(post(baseUrl + "/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString();

        JsonNode responseJson = objectMapper.readTree(responseString);
        jobId = responseJson.get("id").asText();
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testCreateJob() throws Exception {
        JobCreateRequest request = new JobCreateRequest();
        request.setCompanyName("Meta");
        request.setCompanyLogo("https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png");
        request.setPosition("Backend Developer");
        request.setWorkMode("Zdalny");
        request.setLocation("Warszawa");
        request.setJobType("Pełny etat");
        request.setWorkingHours("40 godzin tygodniowo");
        request.setSalaryMin(15000);
        request.setSalaryMax(20000);
        request.setResponsibilities("Rozwój i utrzymanie aplikacji backendowych.");
        request.setRequirements("Doświadczenie w pracy z Java i Spring Boot.");
        request.setAboutProject("Praca nad skalowalnymi systemami.");
        request.setSpecializations(List.of("Backend Development"));
        request.setTechnologies(List.of("Java", "Spring Boot", "MySQL"));
        request.setBenefits(List.of("Elastyczne godziny pracy, Praca zdalna"));
        // Retrieve valid category ID from existing data or setup new one
        String categoryId = categoryRepository.findAll().get(0).getId();
        request.setCategoryId(categoryId);
        request.setUserId("cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a");

        mockMvc.perform(post(baseUrl + "/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.companyName").value("Meta"))
                .andExpect(jsonPath("$.position").value("Backend Developer"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetAllJobs() throws Exception {
        mockMvc.perform(get(baseUrl + "/getAll")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetJobById() throws Exception {
        mockMvc.perform(get(baseUrl + "/getJobById/{id}", jobId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(jobId));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testUpdateJob() throws Exception {
        JobUpdateRequest request = new JobUpdateRequest();
        request.setId(jobId);
        request.setCompanyName("Updated Company");
        request.setPosition("Senior Backend Developer");
        request.setLocation("San Francisco");

        mockMvc.perform(put(baseUrl + "/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.companyName").value("Updated Company"))
                .andExpect(jsonPath("$.position").value("Senior Backend Developer"))
                .andExpect(jsonPath("$.location").value("San Francisco"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testUpdateJobOwner() throws Exception {
        JobOwnerUpdateRequest request = new JobOwnerUpdateRequest();
        request.setId(jobId);
        request.setUserId("cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a");

        UserDto mockUser = new UserDto();
        mockUser.setId("cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a");
        mockUser.setUsername("testuser");
        
        when(userServiceClient.getUserById(anyString())).thenReturn(ResponseEntity.ok(mockUser));

        mockMvc.perform(put(baseUrl + "/update/job-owner")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userId").value("cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testDeleteJobById() throws Exception {
        mockMvc.perform(delete(baseUrl + "/deleteJobById/{id}", jobId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetJobsByCategoryId() throws Exception {
        String categoryId = categoryRepository.findAll().get(0).getId();
        mockMvc.perform(get(baseUrl + "/getJobsByCategoryId/{id}", categoryId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetJobsByUserId() throws Exception {
        mockMvc.perform(get(baseUrl + "/getJobsByUserId/{id}", "cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetFilters() throws Exception {
        mockMvc.perform(get(baseUrl + "/filters")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.locations").isNotEmpty())
                .andExpect(MockMvcResultMatchers.jsonPath("$.technologies").isNotEmpty())
                .andExpect(MockMvcResultMatchers.jsonPath("$.categories").isNotEmpty());
    }
}
