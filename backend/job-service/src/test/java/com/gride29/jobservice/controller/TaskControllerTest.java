package com.gride29.jobservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.dto.TaskDto;
import com.gride29.jobservice.request.task.TaskCategoryUpdateRequest;
import com.gride29.jobservice.request.task.TaskCreateRequest;
import com.gride29.jobservice.request.task.TaskUpdateRequest;
import com.gride29.jobservice.service.TaskService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class TaskControllerTest {

    @Mock
    private TaskService taskService;

    @Mock
    private ModelMapper modelMapper;

    private TaskController taskController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        taskController = new TaskController(taskService, modelMapper);
        mockMvc = MockMvcBuilders.standaloneSetup(taskController).build();
    }

    @Test
    public void testCreateTask() throws Exception {
        TaskCreateRequest request = new TaskCreateRequest();
        request.setDescription("New Task");
        
        TaskDto taskDto = new TaskDto();
        taskDto.setDescription("New Task");

        when(taskService.createTask(any(TaskCreateRequest.class))).thenReturn(taskDto);

        mockMvc.perform(post("/v1/job-service/task/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.description").value("New Task"));
    }

    @Test
    public void testGetAllTasks() throws Exception {
        TaskDto taskDto = new TaskDto();
        taskDto.setDescription("Task 1");

        when(taskService.getAllTasks()).thenReturn(List.of(taskDto));

        mockMvc.perform(get("/v1/job-service/task/getAll"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].description").value("Task 1"));
    }

    @Test
    public void testGetTaskById() throws Exception {
        TaskDto taskDto = new TaskDto();
        taskDto.setId("1");
        taskDto.setDescription("Task 1");

        when(taskService.getTaskById("1")).thenReturn(taskDto);

        mockMvc.perform(get("/v1/job-service/task/getTaskById/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.description").value("Task 1"));
    }

    @Test
    public void testUpdateTask() throws Exception {
        TaskUpdateRequest request = new TaskUpdateRequest();
        request.setId("1");
        request.setDescription("Updated Task");

        TaskDto taskDto = new TaskDto();
        taskDto.setId("1");
        taskDto.setDescription("Updated Task");

        when(taskService.updateTask(any(TaskUpdateRequest.class))).thenReturn(taskDto);

        mockMvc.perform(put("/v1/job-service/task/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.description").value("Updated Task"));
    }

    @Test
    public void testDeleteTaskById() throws Exception {
        mockMvc.perform(delete("/v1/job-service/task/deleteTaskById/1"))
                .andExpect(status().isOk());

        verify(taskService, times(1)).deleteTaskById("1");
    }

    @Test
    public void testAddSubmissionToTask() throws Exception {
        mockMvc.perform(get("/v1/job-service/task/1/addSubmission/submission1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.taskId").value("1"))
                .andExpect(jsonPath("$.submissionId").value("submission1"));

        verify(taskService, times(1)).addSubmissionToTask("1", "submission1");
    }

    @Test
    public void testRemoveSubmissionFromTask() throws Exception {
        mockMvc.perform(delete("/v1/job-service/task/1/removeSubmission/submission1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.taskId").value("1"))
                .andExpect(jsonPath("$.submissionId").value("submission1"));

        verify(taskService, times(1)).removeSubmissionFromTask("1", "submission1");
    }

    @Test
    public void testGetTaskBySubmissionId() throws Exception {
        TaskDto taskDto = new TaskDto();
        taskDto.setDescription("Task 1");

        when(taskService.getTaskBySubmissionId("submission1")).thenReturn(taskDto);

        mockMvc.perform(get("/v1/job-service/task/submission/submission1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.description").value("Task 1"));
    }

    @Test
    public void testUpdateTaskCategory() throws Exception {
        TaskCategoryUpdateRequest request = new TaskCategoryUpdateRequest();
        request.setId("1");
        request.setCategory("Backend");

        TaskDto taskDto = new TaskDto();
        taskDto.setId("1");
        
        when(taskService.updateTaskCategory(any(TaskCategoryUpdateRequest.class))).thenReturn(taskDto);

        mockMvc.perform(put("/v1/job-service/task/updateCategory")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    public void testUpdateTaskCodeScaffoldAndDifficulty() throws Exception {
        TaskUpdateRequest request = new TaskUpdateRequest();
        request.setId("1");
        
        TaskDto taskDto = new TaskDto();
        taskDto.setId("1");

        when(taskService.updateTaskCodeScaffoldAndDifficulty(any(TaskUpdateRequest.class))).thenReturn(taskDto);

        mockMvc.perform(put("/v1/job-service/task/updateCodeScaffoldAndDifficulty")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    public void testUpdateTaskFunctionName() throws Exception {
        TaskUpdateRequest request = new TaskUpdateRequest();
        request.setId("1");

        TaskDto taskDto = new TaskDto();
        taskDto.setId("1");

        when(taskService.updateTaskFunctionName(any(TaskUpdateRequest.class))).thenReturn(taskDto);

        mockMvc.perform(put("/v1/job-service/task/updateFunctionName")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }
}

