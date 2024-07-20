package com.gride29.authservice.service;

import com.gride29.authservice.client.UserServiceClient;
import com.gride29.authservice.dto.UserDto;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

public class CustomUserDetailsServiceTest {

    @Mock
    private UserServiceClient userServiceClient;

    @InjectMocks
    private CustomUserDetailsService customUserDetailsService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testLoadUserByUsername() {
        UserDto userDto = new UserDto();
        userDto.setUsername("testuser");
        when(userServiceClient.getUserByUsername(anyString())).thenReturn(ResponseEntity.ok(userDto));

        CustomUserDetails userDetails = (CustomUserDetails) customUserDetailsService.loadUserByUsername("testuser");

        assertNotNull(userDetails);
    }

    @Test
    public void testLoadUserByUsernameNotFound() {
        when(userServiceClient.getUserByUsername(anyString())).thenReturn(ResponseEntity.ok(null));

        assertThrows(UsernameNotFoundException.class, () -> customUserDetailsService.loadUserByUsername("unknownuser"));
    }
}
