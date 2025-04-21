package com.gride29.jobservice.controller;

import com.gride29.jobservice.dto.SubmissionDto;
import com.gride29.jobservice.request.submission.SubmissionCreateRequest;
import com.gride29.jobservice.request.submission.SubmissionUpdateResultRequest;
import com.gride29.jobservice.service.SubmissionService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/v1/job-service/submission")
@RequiredArgsConstructor
public class SubmissionController {
    private final SubmissionService submissionService;
    private final ModelMapper modelMapper;

    @PostMapping("/create")
    public ResponseEntity<SubmissionDto> createSubmission(
            @RequestPart SubmissionCreateRequest request,
            @RequestPart(required = false) MultipartFile file) {
        SubmissionDto submissionDto = submissionService.createSubmission(request, file);
        return ResponseEntity.status(HttpStatus.CREATED).body(submissionDto);
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<SubmissionDto>> getAllSubmissions() {
        return ResponseEntity.ok(submissionService.getAllSubmissions());
    }

    @GetMapping("/getSubmissionById/{id}")
    public ResponseEntity<SubmissionDto> getSubmissionById(@PathVariable String id) {
        return ResponseEntity.ok(submissionService.getSubmissionById(id));
    }

    @GetMapping("/getSubmissionByIdOrNull/{id}")
    public ResponseEntity<SubmissionDto> getSubmissionByIdOrNull(@PathVariable String id) {
        return ResponseEntity.ok(submissionService.getSubmissionByIdOrNull(id));
    }

    @GetMapping("/getSubmissionsByCompanyId/{id}")
    public ResponseEntity<List<SubmissionDto>> getSubmissionsByCompanyId(@PathVariable String id) {
        return ResponseEntity.ok(submissionService.getSubmissionsByCompanyId(id));
    }

    @PutMapping("/update")
    public ResponseEntity<SubmissionDto> updateSubmission(@RequestBody SubmissionDto submissionDto) {
        return ResponseEntity.ok(submissionService.updateSubmission(submissionDto));
    }

    @PutMapping("/updateStatus/{id}")
    public ResponseEntity<SubmissionDto> updateSubmissionStatus(@PathVariable String id, @RequestParam String status) {
        return ResponseEntity.ok(submissionService.updateSubmissionStatus(id, status));
    }

    @DeleteMapping("/deleteSubmissionById/{id}")
    public ResponseEntity<Void> deleteSubmissionById(@PathVariable String id) {
        submissionService.deleteSubmissionById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/updateResult")
    public ResponseEntity<SubmissionDto>  updateSubmissionWithResult(@RequestBody SubmissionUpdateResultRequest request) {
        return ResponseEntity.ok(submissionService.updateSubmissionWithResult(request));
    }
}