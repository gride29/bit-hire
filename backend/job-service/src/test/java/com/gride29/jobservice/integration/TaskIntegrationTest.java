package com.gride29.jobservice.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.request.task.TaskCreateRequest;
import com.gride29.jobservice.request.task.TaskUpdateRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.util.Collections;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class TaskIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserServiceClient userServiceClient;

    private MockMvc mockMvc;
    private String baseUrl = "/v1/job-service/task";
    private String taskId;

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        when(userServiceClient.isCompanyUser(anyString())).thenReturn(ResponseEntity.ok(true));
    }

    @Test
    @WithMockUser(username = "company-user", roles = "COMPANY_USER")
    public void testCreateTask() throws Exception {
        TaskCreateRequest request = new TaskCreateRequest();
        request.setDescription("Implement a function that adds two numbers.");
        request.setCategory("Math");
        request.setDifficulty("Easy");
        request.setCodeScaffold("function sum(a, b) { return 0; }");
        request.setFunctionName("sum");
        request.setLanguage("javascript");
        request.setAuthor("company-user");

        MvcResult result = mockMvc.perform(post(baseUrl + "/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.description").value("Implement a function that adds two numbers."))
                .andReturn();

        JsonNode responseJson = objectMapper.readTree(result.getResponse().getContentAsString());
        taskId = responseJson.get("id").asText();
    }

    @Test
    @WithMockUser(username = "company-user", roles = "COMPANY_USER")
    public void testGetTaskById() throws Exception {
        testCreateTask();
        mockMvc.perform(get(baseUrl + "/getTaskById/" + taskId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(taskId));
    }

    @Test
    @WithMockUser(username = "company-user", roles = "COMPANY_USER")
    public void testUpdateTask() throws Exception {
        testCreateTask();
        TaskUpdateRequest updateRequest = new TaskUpdateRequest();
        updateRequest.setId(taskId);
        updateRequest.setDescription("Updated description");
        updateRequest.setCategory("Math");
        updateRequest.setDifficulty("Medium");
        updateRequest.setCodeScaffold("function sum(a, b) { return a+b; }");
        updateRequest.setFunctionName("sum");
        updateRequest.setLanguage("javascript");
        updateRequest.setTestCases(Collections.emptyList());

        mockMvc.perform(put(baseUrl + "/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.description").value("Updated description"));
    }

    @Test
    @WithMockUser(username = "company-user", roles = "COMPANY_USER")
    public void testDeleteTaskById() throws Exception {
        testCreateTask();
        mockMvc.perform(delete(baseUrl + "/deleteTaskById/" + taskId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }
}
