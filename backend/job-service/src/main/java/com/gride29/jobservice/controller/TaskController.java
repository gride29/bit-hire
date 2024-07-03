package com.gride29.jobservice.controller;

import com.gride29.jobservice.dto.TaskDto;
import com.gride29.jobservice.request.task.TaskCategoryUpdateRequest;
import com.gride29.jobservice.request.task.TaskCreateRequest;
import com.gride29.jobservice.request.task.TaskUpdateRequest;
import com.gride29.jobservice.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/v1/job-service/task")
@RequiredArgsConstructor
public class TaskController {
    private final TaskService taskService;
    private final ModelMapper modelMapper;

    @PostMapping("/create")
    public ResponseEntity<TaskDto> createTask(@RequestBody TaskCreateRequest request) {
        TaskDto taskDto = taskService.createTask(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(taskDto);
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<TaskDto>> getAllTasks() {
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    @GetMapping("/getTaskById/{id}")
    public ResponseEntity<TaskDto> getTaskById(@PathVariable String id) {
        return ResponseEntity.ok(taskService.getTaskById(id));
    }

    @PutMapping("/update")
    public ResponseEntity<TaskDto> updateTask(@RequestBody TaskUpdateRequest taskUpdateRequest) {
        return ResponseEntity.ok(taskService.updateTask(taskUpdateRequest));
    }

    @DeleteMapping("/deleteTaskById/{id}")
    public ResponseEntity<Void> deleteTaskById(@PathVariable String id) {
        taskService.deleteTaskById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{taskId}/addSubmission/{submissionId}")
    public ResponseEntity<Map<String, String>> addSubmissionToTask(@PathVariable String taskId, @PathVariable String submissionId) {
        taskService.addSubmissionToTask(taskId, submissionId);
        Map<String, String> response = new HashMap<>();
        response.put("taskId", taskId);
        response.put("submissionId", submissionId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{taskId}/removeSubmission/{submissionId}")
    public ResponseEntity<Map<String, String>> removeSubmissionFromTask(@PathVariable String taskId, @PathVariable String submissionId) {
        taskService.removeSubmissionFromTask(taskId, submissionId);
        Map<String, String> response = new HashMap<>();
        response.put("taskId", taskId);
        response.put("submissionId", submissionId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/submission/{submissionId}")
    public ResponseEntity<TaskDto> getTaskBySubmissionId(@PathVariable String submissionId) {
        TaskDto taskDto = taskService.getTaskBySubmissionId(submissionId);
        return ResponseEntity.ok(taskDto);
    }

    @PutMapping("/updateCategory")
    public ResponseEntity<TaskDto> updateTaskCategory(@RequestBody TaskCategoryUpdateRequest request) {
        TaskDto taskDto = taskService.updateTaskCategory(request);
        return ResponseEntity.ok(taskDto);
    }

    @PutMapping("/updateCodeScaffoldAndDifficulty")
    public ResponseEntity<TaskDto> updateTaskCodeScaffoldAndDifficulty(@RequestBody TaskUpdateRequest request) {
        TaskDto taskDto = taskService.updateTaskCodeScaffoldAndDifficulty(request);
        return ResponseEntity.ok(taskDto);
    }

    @PutMapping("/updateFunctionName")
    public ResponseEntity<TaskDto> updateTaskFunctionName(@RequestBody TaskUpdateRequest request) {
        TaskDto taskDto = taskService.updateTaskFunctionName(request);
        return ResponseEntity.ok(taskDto);
    }
}
