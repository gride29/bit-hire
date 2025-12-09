package com.gride29.authservice.controller;

import com.gride29.authservice.dto.RegisterDto;
import com.gride29.authservice.dto.TokenDto;
import com.gride29.authservice.request.LoginRequest;
import com.gride29.authservice.request.RegisterRequest;
import com.gride29.authservice.service.AuthService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;

import com.gride29.authservice.exc.WrongCredentialsException;
import org.junit.jupiter.api.Assertions;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import java.util.Objects;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class AuthControllerTest {

    @Mock
    private AuthService authService;

    @InjectMocks
    private AuthController authController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testLogin() {
        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("password");

        TokenDto tokenDto = TokenDto.builder().token("dummy-token").build();
        when(authService.login(any(LoginRequest.class))).thenReturn(tokenDto);

        ResponseEntity<TokenDto> response = authController.login(loginRequest);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("dummy-token", Objects.requireNonNull(response.getBody()).getToken());
    }

    @Test
    public void testRegister() {
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername("newuser");
        registerRequest.setPassword("password");

        RegisterDto registerDto = new RegisterDto();
        registerDto.setId(String.valueOf(1L));
        registerDto.setUsername("newuser");
        when(authService.register(any(RegisterRequest.class))).thenReturn(registerDto);

        ResponseEntity<RegisterDto> response = authController.register(registerRequest);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("newuser", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testLoginFailure() {
        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("wrongpassword");

        when(authService.login(any(LoginRequest.class))).thenThrow(new WrongCredentialsException("Wrong credentials"));

        assertThrows(WrongCredentialsException.class, () -> authController.login(loginRequest));
    }

    @Test
    public void testRegisterFailure() {
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername("newuser");
        registerRequest.setPassword("password");

        when(authService.register(any(RegisterRequest.class))).thenThrow(new RuntimeException("Service unavailable"));

        assertThrows(RuntimeException.class, () -> authController.register(registerRequest));
    }
}
