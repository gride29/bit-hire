package com.gride29.userservice.service;

import com.gride29.userservice.client.FileStorageClient;
import com.gride29.userservice.client.JobServiceClient;
import com.gride29.userservice.dto.JobDto;
import com.gride29.userservice.dto.SubmissionDto;
import com.gride29.userservice.enums.Active;
import com.gride29.userservice.enums.Role;
import com.gride29.userservice.exc.NotFoundException;
import com.gride29.userservice.model.User;
import com.gride29.userservice.repository.UserRepository;
import com.gride29.userservice.request.RegisterRequest;
import com.gride29.userservice.request.UserUpdateRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private FileStorageClient fileStorageClient;

    @Mock
    private ModelMapper modelMapper;

    @Mock
    private JobServiceClient jobServiceClient;

    @InjectMocks
    private UserService userService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testSaveUser() {
        RegisterRequest request = new RegisterRequest();
        request.setUsername("newuser");
        request.setPassword("password");
        request.setEmail("newuser@example.com");

        User user = User.builder()
                .username("newuser")
                .password("encoded-password")
                .email("newuser@example.com")
                .role(Role.USER)
                .active(Active.ACTIVE)
                .build();

        when(passwordEncoder.encode("password")).thenReturn("encoded-password");
        when(userRepository.save(any(User.class))).thenReturn(user);

        User savedUser = userService.saveUser(request);

        assertEquals("newuser", savedUser.getUsername());
        assertEquals("encoded-password", savedUser.getPassword());
        assertEquals("newuser@example.com", savedUser.getEmail());
        assertEquals(Role.USER, savedUser.getRole());
        assertEquals(Active.ACTIVE, savedUser.getActive());
    }

    @Test
    public void testGetAll() {
        List<User> users = List.of(
                User.builder().username("user1").active(Active.ACTIVE).build(),
                User.builder().username("user2").active(Active.ACTIVE).build()
        );

        when(userRepository.findAllByActive(Active.ACTIVE)).thenReturn(users);

        List<User> result = userService.getAll();

        assertEquals(2, result.size());
        assertEquals("user1", result.get(0).getUsername());
        assertEquals("user2", result.get(1).getUsername());
    }

    @Test
    public void testGetUserById() {
        User user = User.builder().username("user1").build();

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));

        User result = userService.getUserById("1");

        assertEquals("user1", result.getUsername());
    }

    @Test
    public void testGetUserById_NotFound() {
        when(userRepository.findById(anyString())).thenReturn(Optional.empty());

        assertThrows(NotFoundException.class, () -> userService.getUserById("1"));
    }

    @Test
    public void testUpdateUserById() {
        User existingUser = User.builder().username("user1").password("old-password").build();
        UserUpdateRequest request = new UserUpdateRequest();
        request.setId("1");
        request.setUsername("updatedUser");
        request.setPassword("new-password");

        User updatedUserMock = User.builder().username("updatedUser").password("encoded-new-password").build();

        when(userRepository.findById(anyString())).thenReturn(Optional.of(existingUser));
        when(passwordEncoder.encode("new-password")).thenReturn("encoded-new-password");
        when(userRepository.save(any(User.class))).thenReturn(updatedUserMock);

        User updatedUser = userService.updateUserById(request);

        assertEquals("updatedUser", updatedUser.getUsername());
        assertEquals("encoded-new-password", updatedUser.getPassword());

        verify(userRepository, times(1)).save(existingUser);
        verify(modelMapper, times(1)).map(request, existingUser);
    }

    @Test
    public void testDeleteUserById() {
        User user = User.builder().username("user1").active(Active.ACTIVE).build();

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));

        userService.deleteUserById("1");

        assertEquals(Active.INACTIVE, user.getActive());
        verify(userRepository, times(1)).save(user);
    }

    @Test
    public void testAddFavorite() {
        User user = User.builder().username("user1").favorites(new ArrayList<>()).build();
        JobDto jobDto = new JobDto();
        jobDto.setId("job1");

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));
        when(jobServiceClient.getJobById("job1")).thenReturn(ResponseEntity.ok(jobDto));

        userService.addFavorite("1", "job1");

        assertTrue(user.getFavorites().contains("job1"));
        verify(userRepository, times(1)).save(user);
    }

    @Test
    public void testRemoveFavorite() {
        List<String> favorites = new ArrayList<>();
        favorites.add("job1");
        User user = User.builder().username("user1").favorites(favorites).build();

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));

        userService.removeFavorite("1", "job1");

        assertFalse(user.getFavorites().contains("job1"));
        verify(userRepository, times(1)).save(user);
    }

    @Test
    public void testGetSubmissionsByUserId() {
        List<String> submissions = List.of("submission1", "submission2");
        User user = User.builder().username("user1").submissions(submissions).build();
        SubmissionDto submissionDto1 = new SubmissionDto();
        submissionDto1.setId("submission1");
        SubmissionDto submissionDto2 = new SubmissionDto();
        submissionDto2.setId("submission2");

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));
        when(jobServiceClient.getSubmissionByIdOrNull("submission1")).thenReturn(ResponseEntity.ok(submissionDto1));
        when(jobServiceClient.getSubmissionByIdOrNull("submission2")).thenReturn(ResponseEntity.ok(submissionDto2));

        List<SubmissionDto> result = userService.getSubmissionsByUserId("1");

        assertEquals(2, result.size());
        assertEquals("submission1", result.get(0).getId());
        assertEquals("submission2", result.get(1).getId());
    }

    @Test
    public void testAddSubmissionToUser() {
        User user = User.builder().username("user1").submissions(new ArrayList<>()).build();

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));

        userService.addSubmissionToUser("1", "submission1");

        assertTrue(user.getSubmissions().contains("submission1"));
        verify(userRepository, times(1)).save(user);
    }

    @Test
    public void testRemoveSubmissionFromUser() {
        List<String> submissions = new ArrayList<>();
        submissions.add("submission1");
        User user = User.builder().username("user1").submissions(submissions).build();

        when(userRepository.findById(anyString())).thenReturn(Optional.of(user));

        userService.removeSubmissionFromUser("1", "submission1");

        assertFalse(user.getSubmissions().contains("submission1"));
        verify(userRepository, times(1)).save(user);
    }

    @Test
    public void testGetUsersByIds() {
        List<String> ids = List.of("1", "2");
        User user1 = User.builder().username("user1").email("user1@example.com").build();
        ReflectionTestUtils.setField(user1, "id", "1");
        User user2 = User.builder().username("user2").email("user2@example.com").build();
        ReflectionTestUtils.setField(user2, "id", "2");

        when(userRepository.findAllById(ids)).thenReturn(List.of(user1, user2));

        List<com.gride29.userservice.dto.UserCompanyDto> result = userService.getUsersByIds(ids);

        assertEquals(2, result.size());
        assertEquals("user1", result.get(0).getUsername());
        assertEquals("user2", result.get(1).getUsername());
    }
}
