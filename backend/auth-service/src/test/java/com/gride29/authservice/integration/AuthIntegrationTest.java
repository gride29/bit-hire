package com.gride29.authservice.integration;

import com.gride29.authservice.dto.RegisterDto;
import com.gride29.authservice.dto.TokenDto;
import com.gride29.authservice.request.LoginRequest;
import com.gride29.authservice.request.RegisterRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.http.*;
import org.springframework.web.client.RestTemplate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class AuthIntegrationTest {

    @LocalServerPort
    private int port;

    private String baseUrl;

    @Autowired
    private RestTemplate restTemplate;

    @BeforeEach
    public void setUp() {
        baseUrl = "http://localhost:" + port + "/v1/auth";
    }

    @Test
    public void testRegister() {
        String uniqueUsername = "newuser" + System.currentTimeMillis();

        RegisterRequest request = new RegisterRequest();
        request.setUsername(uniqueUsername);
        request.setPassword("newpass12345");
        request.setEmail(uniqueUsername + "@example.com");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<RegisterRequest> entity = new HttpEntity<>(request, headers);

        ResponseEntity<RegisterDto> response = restTemplate.exchange(baseUrl + "/register", HttpMethod.POST, entity, RegisterDto.class);

        assertNotNull(response.getBody());
        assertEquals(uniqueUsername, response.getBody().getUsername());
    }

    @Test
    public void testLogin() {
        LoginRequest request = new LoginRequest();
        request.setUsername("microsoft_account");
        request.setPassword("microsoft12345");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<LoginRequest> entity = new HttpEntity<>(request, headers);

        ResponseEntity<TokenDto> response = restTemplate.exchange(baseUrl + "/login", HttpMethod.POST, entity, TokenDto.class);

        assertNotNull(response.getBody());
        assertNotNull(response.getBody().getToken());
    }
}
