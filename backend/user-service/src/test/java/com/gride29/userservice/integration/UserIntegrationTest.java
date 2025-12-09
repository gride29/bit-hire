package com.gride29.userservice.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.userservice.client.FileStorageClient;
import com.gride29.userservice.client.JobServiceClient;
import com.gride29.userservice.dto.UserDto;
import com.gride29.userservice.listeners.SubmissionListener;
import com.gride29.userservice.model.UserDetails;
import com.gride29.userservice.request.RegisterRequest;
import com.gride29.userservice.request.UserUpdateRequest;
import lombok.extern.slf4j.Slf4j;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {"spring.profiles.active=test"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
@Slf4j
public class UserIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private JobServiceClient jobServiceClient;

    @MockBean
    private FileStorageClient fileStorageClient;

    @MockBean
    private SubmissionListener submissionListener;

    private String baseUrl;
    private String userId;

    @BeforeEach
    public void setUp() throws Exception {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        baseUrl = "/v1/user";
        setupTestData();
    }

    @AfterEach
    @WithMockUser(roles = "ADMIN")
    public void tearDown() throws Exception {
        if (userId != null) {
        MvcResult result = mockMvc.perform(delete(baseUrl + "/deleteUserById/" + userId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andReturn();

        int status = result.getResponse().getStatus();
        String responseBody = result.getResponse().getContentAsString();

            if (status != 200 && status != 404) {
                log.error("Failed to delete user. Status: {} Response: {}", status, responseBody);
            }
        }
    }

    private void setupTestData() throws Exception {
        String uniqueUsername = "testuser" + System.currentTimeMillis();
        RegisterRequest request = new RegisterRequest();
        request.setUsername(uniqueUsername);
        request.setPassword("Password123");
        request.setEmail(uniqueUsername + "@example.com");

        String responseString = mockMvc.perform(post(baseUrl + "/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        JsonNode responseJson = objectMapper.readTree(responseString);
        if (responseJson.has("id")) {
        userId = responseJson.get("id").asText();
        }
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testRegisterUser() throws Exception {
        String uniqueUsername = "newuser" + System.currentTimeMillis();

        RegisterRequest request = new RegisterRequest();
        request.setUsername(uniqueUsername);
        request.setPassword("Password123");
        request.setEmail(uniqueUsername + "@example.com");

        mockMvc.perform(post(baseUrl + "/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value(uniqueUsername));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    public void testGetAllUsers() throws Exception {
        mockMvc.perform(get(baseUrl + "/getAll")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testUpdateUser() throws Exception {
        if (userId == null) {
            setupTestData();
        }

        UserUpdateRequest updateRequest = new UserUpdateRequest();
        updateRequest.setId(userId);

        UserDetails userDetails = new UserDetails();
        userDetails.setFirstName("Sarah");
        userDetails.setLastName("Williams");
        userDetails.setPhoneNumber("+1-222-333-4444");
        userDetails.setCountry("USA");
        userDetails.setCity("Redmond");
        userDetails.setRegion("Washington");
        userDetails.setProfilePicture("test_profile_picture");

        updateRequest.setUserDetails(userDetails);

        mockMvc.perform(put(baseUrl + "/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userDetails.firstName").value("Sarah"))
                .andExpect(jsonPath("$.userDetails.lastName").value("Williams"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testDeleteUser() throws Exception {
        String uniqueUsername = "deleteuser" + System.currentTimeMillis();

        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername(uniqueUsername);
        registerRequest.setPassword("Password123");
        registerRequest.setEmail(uniqueUsername + "@example.com");

        String userJson = mockMvc.perform(post(baseUrl + "/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();

        UserDto registeredUser = objectMapper.readValue(userJson, UserDto.class);

        mockMvc.perform(delete(baseUrl + "/deleteUserById/" + registeredUser.getId())
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetUserById() throws Exception {
        mockMvc.perform(get(baseUrl + "/getUserById/" + userId)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetUserByEmail() throws Exception {
        String uniqueUsername = "getemail" + System.currentTimeMillis();
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername(uniqueUsername);
        registerRequest.setPassword("Password123");
        registerRequest.setEmail(uniqueUsername + "@example.com");

        mockMvc.perform(post(baseUrl + "/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isOk());

        mockMvc.perform(get(baseUrl + "/getUserByEmail/" + uniqueUsername + "@example.com")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value(uniqueUsername));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testGetUserByUsername() throws Exception {
        String uniqueUsername = "getusername" + System.currentTimeMillis();
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername(uniqueUsername);
        registerRequest.setPassword("Password123");
        registerRequest.setEmail(uniqueUsername + "@example.com");

        mockMvc.perform(post(baseUrl + "/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isOk());

        mockMvc.perform(get(baseUrl + "/getUserByUsername/" + uniqueUsername)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value(uniqueUsername));
    }
}
