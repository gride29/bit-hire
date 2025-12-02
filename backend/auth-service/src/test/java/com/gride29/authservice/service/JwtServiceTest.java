package com.gride29.authservice.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

public class JwtServiceTest {

    @Mock
    private CustomUserDetailsService customUserDetailsService;

    @InjectMocks
    private JwtService jwtService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        org.springframework.test.util.ReflectionTestUtils.setField(jwtService, "secret", "5367566B59703373367639792F423F4528482B4D6251655468576D5A71347437");
    }

    @Test
    public void testGenerateToken() {
        UserDetails userDetails = new User("testuser", "password", Collections.emptyList());
        when(customUserDetailsService.loadUserByUsername("testuser")).thenReturn(userDetails);

        String token = jwtService.generateToken("testuser");

        assertNotNull(token);
    }
}
