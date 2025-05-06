package com.gride29.jobservice.service;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.TaskDto;
import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.model.Task;
import com.gride29.jobservice.model.TestCase;
import com.gride29.jobservice.repository.SubmissionRepository;
import com.gride29.jobservice.repository.TaskRepository;
import com.gride29.jobservice.request.task.TaskCategoryUpdateRequest;
import com.gride29.jobservice.request.task.TaskCreateRequest;
import com.gride29.jobservice.request.task.TaskUpdateRequest;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository taskRepository;
    private final SubmissionRepository submissionRepository;
    private final ModelMapper modelMapper;
    private final UserServiceClient userServiceClient;

    public boolean isCompanyUser(String username) {
        ResponseEntity<Boolean> response = userServiceClient.isCompanyUser(username);
        return response.getBody() != null && response.getBody();
    }

    public boolean isTaskAuthor(String taskId, String username) {
        if (!isCompanyUser(username)) {
            return false;
        }
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));
        return task.getAuthor().equals(username);
    }

    public TaskDto createTask(TaskCreateRequest request) {
        Task task = modelMapper.map(request, Task.class);
        task = taskRepository.save(task);
        return modelMapper.map(task, TaskDto.class);
    }

    public List<TaskDto> getAllTasks() {
        return taskRepository.findAll().stream()
                .map(task -> modelMapper.map(task, TaskDto.class))
                .collect(Collectors.toList());
    }

    public TaskDto getTaskById(String id) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        return modelMapper.map(task, TaskDto.class);
    }

    public TaskDto updateTask(TaskUpdateRequest taskUpdateRequest) {
        Task task = taskRepository.findById(taskUpdateRequest.getId())
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setDescription(taskUpdateRequest.getDescription());
        task.setCategory(taskUpdateRequest.getCategory());
        task.setDifficulty(taskUpdateRequest.getDifficulty());
        task.setCodeScaffold(taskUpdateRequest.getCodeScaffold());
        task.setFunctionName(taskUpdateRequest.getFunctionName());
        task.setLanguage(taskUpdateRequest.getLanguage());
        task.setInputType(taskUpdateRequest.getInputType());
        task.setOutputType(taskUpdateRequest.getOutputType());

        List<TestCase> testCases = taskUpdateRequest.getTestCases().stream()
                .map(testCaseRequest -> modelMapper.map(testCaseRequest, TestCase.class))
                .collect(Collectors.toList());
        task.setTestCases(testCases);

        task = taskRepository.save(task);
        return modelMapper.map(task, TaskDto.class);
    }

    public void deleteTaskById(String id) {
        taskRepository.deleteById(id);
    }

    public void addSubmissionToTask(String taskId, String submissionId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        Optional<Task> existingTasks = taskRepository.findBySubmissions(submission);
        if (existingTasks.isPresent()) {
            throw new IllegalStateException("Submission is already assigned to another Task");
        }

        task.getSubmissions().add(submission);
        taskRepository.save(task);
    }

    public void removeSubmissionFromTask(String taskId, String submissionId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        if (!task.getSubmissions().contains(submission)) {
            throw new IllegalStateException("Task is not assigned to this Submission");
        }

        task.getSubmissions().remove(submission);
        taskRepository.save(task);
    }

    public TaskDto getTaskBySubmissionId(String submissionId) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
        Task task = taskRepository.findBySubmissions(submission)
                .orElseThrow(() -> new RuntimeException("Task not found for this submission"));
        return modelMapper.map(task, TaskDto.class);
    }

    public TaskDto updateTaskCategory(TaskCategoryUpdateRequest request) {
        Task task = taskRepository.findById(request.getId())
                .orElseThrow(() -> new RuntimeException("Task not found"));
        task.setCategory(request.getCategory());
        task = taskRepository.save(task);
        return modelMapper.map(task, TaskDto.class);
    }

    public TaskDto updateTaskCodeScaffoldAndDifficulty(TaskUpdateRequest taskUpdateRequest) {
        Task task = taskRepository.findById(taskUpdateRequest.getId())
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setCodeScaffold(taskUpdateRequest.getCodeScaffold());
        task.setDifficulty(taskUpdateRequest.getDifficulty());

        task = taskRepository.save(task);
        return modelMapper.map(task, TaskDto.class);
    }

    public TaskDto updateTaskFunctionName(TaskUpdateRequest taskUpdateRequest) {
        Task task = taskRepository.findById(taskUpdateRequest.getId())
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setFunctionName(taskUpdateRequest.getFunctionName());

        task = taskRepository.save(task);
        return modelMapper.map(task, TaskDto.class);
    }
}
