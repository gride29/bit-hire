package com.gride29.userservice.controller;

import com.gride29.userservice.dto.*;
import com.gride29.userservice.model.User;
import com.gride29.userservice.request.RegisterRequest;
import com.gride29.userservice.request.UserUpdateRequest;
import com.gride29.userservice.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class UserControllerTest {

    @Mock
    private UserService userService;

    @Mock
    private ModelMapper modelMapper;

    @InjectMocks
    private UserController userController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testSave() {
        RegisterRequest request = new RegisterRequest();
        request.setUsername("newuser");
        request.setPassword("password");

        User user = new User();
        user.setUsername("newuser");

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("newuser");

        when(userService.saveUser(any(RegisterRequest.class))).thenReturn(user);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<UserDto> response = userController.save(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("newuser", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testGetAll() {
        List<User> users = new ArrayList<>();
        User user = new User();
        user.setUsername("user1");
        users.add(user);

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("user1");

        when(userService.getAll()).thenReturn(users);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<List<UserDto>> response = userController.getAll();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("user1", response.getBody().get(0).getUsername());
    }

    @Test
    public void testGetUserById() {
        User user = new User();
        user.setUsername("user1");

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("user1");

        when(userService.getUserById("1")).thenReturn(user);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<UserDto> response = userController.getUserById("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("user1", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testGetUserCompany() {
        UserCompanyDto userCompanyDto = new UserCompanyDto();
        userCompanyDto.setCompanyName("Test Company");

        when(userService.getUserCompany("1")).thenReturn(userCompanyDto);

        ResponseEntity<UserCompanyDto> response = userController.getUserCompany("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("Test Company", Objects.requireNonNull(response.getBody()).getCompanyName());
    }

    @Test
    public void testGetAllCompanyUsers() {
        List<User> users = new ArrayList<>();
        User user = new User();
        user.setUsername("user1");
        users.add(user);

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("user1");

        when(userService.getAllCompanyUsers()).thenReturn(users);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<List<UserDto>> response = userController.getAllCompanyUsers();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("user1", response.getBody().get(0).getUsername());
    }

    @Test
    public void testGetUserSubmissions() {
        List<SubmissionDto> submissions = new ArrayList<>();
        SubmissionDto submissionDto = new SubmissionDto();
        submissionDto.setId("1");
        submissions.add(submissionDto);

        when(userService.getSubmissionsByUserId("1")).thenReturn(submissions);

        ResponseEntity<List<SubmissionDto>> response = userController.getUserSubmissions("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("1", response.getBody().get(0).getId());
    }

    @Test
    public void testGetUserByEmail() {
        User user = new User();
        user.setUsername("user1");

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("user1");

        when(userService.getUserByEmail("user1@example.com")).thenReturn(user);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<UserDto> response = userController.getUserByEmail("user1@example.com");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("user1", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testGetUserByUsername() {
        User user = new User();
        user.setUsername("user1");

        AuthUserDto authUserDto = new AuthUserDto();
        authUserDto.setUsername("user1");

        when(userService.getUserByUsername("user1")).thenReturn(user);
        when(modelMapper.map(any(User.class), any())).thenReturn(authUserDto);

        ResponseEntity<AuthUserDto> response = userController.getUserByUsername("user1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("user1", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testUpdateUserById() {
        UserUpdateRequest request = new UserUpdateRequest();
        request.setId("1");
        request.setUsername("updatedUser");

        User user = new User();
        user.setUsername("updatedUser");

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("updatedUser");

        when(userService.updateUserById(any(UserUpdateRequest.class))).thenReturn(user);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<UserDto> response = userController.updateUserById(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("updatedUser", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testUpdateCompanyDetails() {
        UserUpdateRequest request = new UserUpdateRequest();
        request.setId("1");
        request.setUsername("updatedCompany");

        User user = new User();
        user.setUsername("updatedCompany");

        UserDto userDto = new UserDto();
        userDto.setId("1");
        userDto.setUsername("updatedCompany");

        when(userService.updateCompanyDetails(any(UserUpdateRequest.class))).thenReturn(user);
        when(modelMapper.map(any(User.class), any())).thenReturn(userDto);

        ResponseEntity<UserDto> response = userController.updateCompanyDetails(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("updatedCompany", Objects.requireNonNull(response.getBody()).getUsername());
    }

    @Test
    public void testDeleteUserById() {
        ResponseEntity<Void> response = userController.deleteUserById("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    public void testIsCompanyUser() {
        when(userService.isCompanyUser("user1")).thenReturn(true);

        ResponseEntity<Boolean> response = userController.isCompanyUser("user1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(true, Objects.requireNonNull(response.getBody()));
    }

    @Test
    public void testGetUsersByIds() {
        List<String> ids = List.of("1", "2");
        List<UserCompanyDto> users = new ArrayList<>();
        UserCompanyDto user1 = new UserCompanyDto();
        user1.setUsername("user1");
        users.add(user1);

        when(userService.getUsersByIds(ids)).thenReturn(users);

        ResponseEntity<List<UserCompanyDto>> response = userController.getUsersByIds(ids);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("user1", response.getBody().get(0).getUsername());
    }

    @Test
    public void testGetFavorites() {
        List<String> favorites = List.of("job1", "job2");

        when(userService.getFavorites("1")).thenReturn(favorites);

        List<String> response = userController.getFavorites("1");

        assertEquals(2, response.size());
        assertEquals("job1", response.get(0));
        assertEquals("job2", response.get(1));
    }

    @Test
    public void testAddFavorite() {
        ResponseEntity<Void> response = userController.addFavorite("1", "job1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    public void testRemoveFavorite() {
        ResponseEntity<Void> response = userController.removeFavorite("1", "job1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    public void testRemoveUserSubmission() {
        ResponseEntity<Void> response = userController.removeUserSubmission("1", "submission1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
    }
}
