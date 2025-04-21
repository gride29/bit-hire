package com.gride29.userservice.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.userservice.dto.UserDto;
import com.gride29.userservice.model.UserDetails;
import com.gride29.userservice.request.RegisterRequest;
import com.gride29.userservice.request.UserUpdateRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class UserIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String baseUrl;

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        baseUrl = "/v1/user";
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testRegisterUser() throws Exception {
        String uniqueUsername = "newuser" + System.currentTimeMillis();

        RegisterRequest request = new RegisterRequest();
        request.setUsername(uniqueUsername);
        request.setPassword("newpass12345");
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
        String uniqueUsername = "updateuser" + System.currentTimeMillis();

        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername(uniqueUsername);
        registerRequest.setPassword("updatepass12345");
        registerRequest.setEmail(uniqueUsername + "@example.com");

        String responseString = mockMvc.perform(post(baseUrl + "/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        UserDto registeredUser = objectMapper.readValue(responseString, UserDto.class);

        UserUpdateRequest updateRequest = getUserUpdateRequest(registeredUser);

        mockMvc.perform(put(baseUrl + "/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.userDetails.firstName").value("Sarah"))
                .andExpect(jsonPath("$.userDetails.lastName").value("Williams"))
                .andExpect(jsonPath("$.userDetails.phoneNumber").value("+1-222-333-4444"))
                .andExpect(jsonPath("$.userDetails.country").value("USA"))
                .andExpect(jsonPath("$.userDetails.city").value("Redmond"))
                .andExpect(jsonPath("$.userDetails.address").value("One Microsoft Way"))
                .andExpect(jsonPath("$.userDetails.region").value("Washington"))
                .andExpect(jsonPath("$.userDetails.aboutMe").value("Working at Microsoft as a software developer."))
                .andExpect(jsonPath("$.userDetails.profilePicture").value("test_profile_picture"));
    }

    private static UserUpdateRequest getUserUpdateRequest(UserDto registeredUser) {
        UserUpdateRequest updateRequest = new UserUpdateRequest();
        updateRequest.setId(registeredUser.getId());

        UserDetails userDetails = new UserDetails();
        userDetails.setFirstName("Sarah");
        userDetails.setLastName("Williams");
        userDetails.setPhoneNumber("+1-222-333-4444");
        userDetails.setCountry("USA");
        userDetails.setCity("Redmond");
        userDetails.setAddress("One Microsoft Way");
        userDetails.setRegion("Washington");
        userDetails.setAboutMe("Working at Microsoft as a software developer.");
        userDetails.setProfilePicture("test_profile_picture");

        updateRequest.setUserDetails(userDetails);
        return updateRequest;
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testDeleteUser() throws Exception {
        String uniqueUsername = "deleteuser" + System.currentTimeMillis();

        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername(uniqueUsername);
        registerRequest.setPassword("deletepass12345");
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
}
