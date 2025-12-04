package com.gride29.jobservice.service;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.TaskDto;
import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.model.Task;
import com.gride29.jobservice.repository.SubmissionRepository;
import com.gride29.jobservice.repository.TaskRepository;
import com.gride29.jobservice.request.task.TaskCreateRequest;
import com.gride29.jobservice.request.task.TaskUpdateRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

public class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @Mock
    private SubmissionRepository submissionRepository;

    @Mock
    private ModelMapper modelMapper;

    @Mock
    private UserServiceClient userServiceClient;

    @InjectMocks
    private TaskService taskService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateTask() {
        TaskCreateRequest request = new TaskCreateRequest();
        request.setDescription("Task Description");
        
        Task task = new Task();
        task.setDescription("Task Description");
        
        TaskDto taskDto = new TaskDto();
        taskDto.setDescription("Task Description");

        when(modelMapper.map(request, Task.class)).thenReturn(task);
        when(taskRepository.save(task)).thenReturn(task);
        when(modelMapper.map(task, TaskDto.class)).thenReturn(taskDto);

        TaskDto result = taskService.createTask(request);

        assertNotNull(result);
        assertEquals("Task Description", result.getDescription());
        verify(taskRepository, times(1)).save(task);
    }

    @Test
    public void testGetTaskById() {
        Task task = new Task();
        TaskDto taskDto = new TaskDto();

        when(taskRepository.findById("1")).thenReturn(Optional.of(task));
        when(modelMapper.map(task, TaskDto.class)).thenReturn(taskDto);

        TaskDto result = taskService.getTaskById("1");

        assertNotNull(result);
    }

    @Test
    public void testGetAllTasks() {
        Task task = new Task();
        when(taskRepository.findAll()).thenReturn(List.of(task));
        when(modelMapper.map(task, TaskDto.class)).thenReturn(new TaskDto());

        List<TaskDto> result = taskService.getAllTasks();

        assertEquals(1, result.size());
    }

    @Test
    public void testUpdateTask() {
        TaskUpdateRequest request = new TaskUpdateRequest();
        request.setId("1");
        request.setDescription("Updated Description");
        request.setTestCases(new ArrayList<>());

        Task task = new Task();
        task.setDescription("Old Description");

        when(taskRepository.findById("1")).thenReturn(Optional.of(task));
        when(taskRepository.save(task)).thenReturn(task);
        when(modelMapper.map(task, TaskDto.class)).thenReturn(new TaskDto());

        TaskDto result = taskService.updateTask(request);

        assertNotNull(result);
        verify(taskRepository, times(1)).save(task);
    }

    @Test
    public void testDeleteTaskById() {
        taskService.deleteTaskById("1");
        verify(taskRepository, times(1)).deleteById("1");
    }

    @Test
    public void testAddSubmissionToTask() {
        Task task = new Task();
        task.setSubmissions(new ArrayList<>());
        
        Submission submission = new Submission();

        when(taskRepository.findById("1")).thenReturn(Optional.of(task));
        when(submissionRepository.findById("sub1")).thenReturn(Optional.of(submission));
        when(taskRepository.findBySubmissions(submission)).thenReturn(Optional.empty());

        taskService.addSubmissionToTask("1", "sub1");

        assertTrue(task.getSubmissions().contains(submission));
        verify(taskRepository, times(1)).save(task);
    }

    @Test
    public void testIsTaskAuthor() {
        Task task = new Task();
        task.setAuthor("user1");

        when(userServiceClient.isCompanyUser("user1")).thenReturn(ResponseEntity.ok(true));
        when(taskRepository.findById("1")).thenReturn(Optional.of(task));

        boolean result = taskService.isTaskAuthor("1", "user1");

        assertTrue(result);
    }
}

