package com.gride29.authservice.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.authservice.client.UserServiceClient;
import com.gride29.authservice.dto.RegisterDto;
import com.gride29.authservice.dto.UserDto;
import com.gride29.authservice.enums.Role;
import com.gride29.authservice.request.LoginRequest;
import com.gride29.authservice.request.RegisterRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class AuthIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @MockBean
    private UserServiceClient userServiceClient;

    private MockMvc mockMvc;

    private String baseUrl;

    @BeforeEach
    public void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.context).build();
        baseUrl = "/v1/auth";
    }

    @Test
    public void testRegister() throws Exception {
        String uniqueUsername = "newuser" + System.currentTimeMillis();

        RegisterRequest request = new RegisterRequest();
        request.setUsername(uniqueUsername);
        request.setPassword("newpass12345");
        request.setEmail(uniqueUsername + "@example.com");

        RegisterDto registerDto = new RegisterDto();
        registerDto.setUsername(uniqueUsername);
        registerDto.setId("1");

        when(userServiceClient.save(any(RegisterRequest.class))).thenReturn(ResponseEntity.ok(registerDto));

        mockMvc.perform(post(baseUrl + "/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value(uniqueUsername));
    }

    @Test
    public void testLogin() throws Exception {
        String username = "testuser";
        String password = "password";

        LoginRequest request = new LoginRequest();
        request.setUsername(username);
        request.setPassword(password);

        UserDto userDto = new UserDto();
        userDto.setUsername(username);
        userDto.setPassword(passwordEncoder.encode(password));
        userDto.setRole(Role.USER);

        when(userServiceClient.getUserByUsername(eq(username))).thenReturn(ResponseEntity.ok(userDto));

        mockMvc.perform(post(baseUrl + "/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty());
    }

    @Test
    public void testLoginWrongCredentials() throws Exception {
        String username = "testuser";
        String password = "password";

        LoginRequest request = new LoginRequest();
        request.setUsername(username);
        request.setPassword("wrongpassword");

        UserDto userDto = new UserDto();
        userDto.setUsername(username);
        userDto.setPassword(passwordEncoder.encode(password));
        userDto.setRole(Role.USER);

        when(userServiceClient.getUserByUsername(eq(username))).thenReturn(ResponseEntity.ok(userDto));

        mockMvc.perform(post(baseUrl + "/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    public void testLoginUserNotFound() throws Exception {
        String username = "nonexistent";
        String password = "password";

        LoginRequest request = new LoginRequest();
        request.setUsername(username);
        request.setPassword(password);

        when(userServiceClient.getUserByUsername(eq(username))).thenReturn(ResponseEntity.ok(null));

        mockMvc.perform(post(baseUrl + "/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }
}
