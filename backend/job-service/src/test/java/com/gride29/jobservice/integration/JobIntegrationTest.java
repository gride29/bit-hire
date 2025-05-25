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

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class JobIntegrationTest {

    @Autowired
    private WebApplicationContext context;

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
        JobCreateRequest request = new JobCreateRequest();
        request.setCompanyName("Company ABC");
        request.setCompanyLogo("logo.png");
        request.setPosition("Software Engineer");
        request.setWorkMode("Remote");
        request.setLocation("New York");
        request.setJobType("Full-time");
        request.setWorkingHours("9-5");
        request.setSalaryMin(80000);
        request.setSalaryMax(100000);
        request.setResponsibilities("Develop software");
        request.setRequirements("Java, Spring");
        request.setAboutProject("Exciting project");
        request.setSpecializations(List.of("Backend"));
        request.setTechnologies(List.of("Java", "Spring"));
        request.setBenefits(List.of("Health insurance", "401k"));
        request.setCategoryId("99784346-6734-4834-8bde-63af31f31d40"); // Existing category ID
        request.setUserId("eafd530a-ce48-4c85-bcc4-ea66c1911eea"); // Existing user ID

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
        request.setCompanyName("New Company ABC");
        request.setCompanyLogo("logo.png");
        request.setPosition("Software Engineer");
        request.setWorkMode("Remote");
        request.setLocation("New York");
        request.setJobType("Full-time");
        request.setWorkingHours("9-5");
        request.setSalaryMin(80000);
        request.setSalaryMax(100000);
        request.setResponsibilities("Develop software");
        request.setRequirements("Java, Spring");
        request.setAboutProject("Exciting project");
        request.setSpecializations(List.of("Backend"));
        request.setTechnologies(List.of("Java", "Spring"));
        request.setBenefits(List.of("Health insurance", "401k"));
        request.setCategoryId("99784346-6734-4834-8bde-63af31f31d40");
        request.setUserId("eafd530a-ce48-4c85-bcc4-ea66c1911eea");

        mockMvc.perform(post(baseUrl + "/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.companyName").value("New Company ABC"))
                .andExpect(jsonPath("$.position").value("Software Engineer"));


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
        request.setPosition("Senior Software Engineer");
        request.setLocation("San Francisco");

        mockMvc.perform(put(baseUrl + "/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.companyName").value("Updated Company"))
                .andExpect(jsonPath("$.position").value("Senior Software Engineer"))
                .andExpect(jsonPath("$.location").value("San Francisco"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testUpdateJobOwner() throws Exception {
        JobOwnerUpdateRequest request = new JobOwnerUpdateRequest();
        request.setId(jobId);
        request.setUserId("eafd530a-ce48-4c85-bcc4-ea66c1911eea");

        mockMvc.perform(put(baseUrl + "/update/job-owner")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userId").value("eafd530a-ce48-4c85-bcc4-ea66c1911eea"));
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
        mockMvc.perform(get(baseUrl + "/getJobsByCategoryId/{id}", "99784346-6734-4834-8bde-63af31f31d40")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetJobsByUserId() throws Exception {
        mockMvc.perform(get(baseUrl + "/getJobsByUserId/{id}", "eafd530a-ce48-4c85-bcc4-ea66c1911eea")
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
