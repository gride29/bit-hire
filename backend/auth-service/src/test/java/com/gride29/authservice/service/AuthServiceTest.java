package com.gride29.authservice.service;

import com.gride29.authservice.client.UserServiceClient;
import com.gride29.authservice.dto.RegisterDto;
import com.gride29.authservice.dto.TokenDto;
import com.gride29.authservice.exc.WrongCredentialsException;
import com.gride29.authservice.request.LoginRequest;
import com.gride29.authservice.request.RegisterRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import com.gride29.authservice.exc.ValidationException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class AuthServiceTest {

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private UserServiceClient userServiceClient;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testLoginSuccess() {
        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("password");

        Authentication authentication = mock(Authentication.class);
        when(authentication.isAuthenticated()).thenReturn(true);
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(authentication);
        when(jwtService.generateToken("testuser")).thenReturn("dummy-token");

        TokenDto tokenDto = authService.login(loginRequest);

        assertEquals("dummy-token", tokenDto.getToken());
    }

    @Test
    public void testLoginFailure() {
        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("wrongpassword");

        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenThrow(new WrongCredentialsException("Wrong credentials"));

        assertThrows(WrongCredentialsException.class, () -> authService.login(loginRequest));
    }

    @Test
    public void testRegisterFailure() {
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername("newuser");
        registerRequest.setPassword("password");

        when(userServiceClient.save(any(RegisterRequest.class))).thenThrow(new RuntimeException("Service unavailable"));

        assertThrows(RuntimeException.class, () -> authService.register(registerRequest));
    }

    @Test
    public void testRegisterValidationFailure() {
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setUsername("newuser");
        registerRequest.setPassword("password");

        when(userServiceClient.save(any(RegisterRequest.class))).thenReturn(ResponseEntity.badRequest().build());

        assertNull(authService.register(registerRequest));
    }
}
