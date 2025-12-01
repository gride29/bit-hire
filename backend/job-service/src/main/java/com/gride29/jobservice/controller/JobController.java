package com.gride29.jobservice.controller;

import com.gride29.jobservice.dto.JobDto;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobOwnerUpdateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import com.gride29.jobservice.request.job.JobFilterRequest;
import com.gride29.jobservice.service.JobService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/v1/job-service/job")
@RequiredArgsConstructor
public class JobController {
    private final JobService jobService;
    private final ModelMapper modelMapper;

    @PostMapping("/create")
    @PreAuthorize("hasRole('ADMIN') or @jobService.isCompanyUser(authentication.name)")
    ResponseEntity<JobDto> createJob(@Valid @RequestBody JobCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(modelMapper.map(jobService.createJob(request), JobDto.class));
    }

    @GetMapping("/getAll")
    public ResponseEntity<Page<JobDto>> getAllJobs(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String sortBy,
        @RequestParam(required = false) String sortDir
    ) {
        return ResponseEntity.ok(jobService.getAll(page, size, sortBy, sortDir));
    }

    @GetMapping("/getJobById/{id}")
    public ResponseEntity<JobDto> getJobById(@PathVariable String id) {
        return ResponseEntity.ok(jobService.getJobDtoById(id));
    }

    @GetMapping("/getJobsByCategoryId/{id}")
    ResponseEntity<List<JobDto>> getJobsByCategoryId(@PathVariable String id) {
        return ResponseEntity.ok(jobService.getJobsByCategoryId(id).stream()
                .map(job -> modelMapper.map(job, JobDto.class)).toList());
    }

    @GetMapping("/getJobsByUserId/{id}")
    ResponseEntity<List<JobDto>> getJobsByUserId(@PathVariable String id) {
        return ResponseEntity.ok(jobService.getJobsByUserId(id).stream()
                .map(job -> modelMapper.map(job, JobDto.class)).toList());
    }

    @PutMapping("/update")
    @PreAuthorize("hasRole('ADMIN') or @jobService.isJobOwner(#request.id, authentication.name)")
    ResponseEntity<JobDto> updateJob(@Valid @RequestBody JobUpdateRequest request) {
        return ResponseEntity.ok(modelMapper.map(jobService.updateJob(request), JobDto.class));
    }

    @PutMapping("/update/job-owner")
    @PreAuthorize("hasRole('ADMIN') or @jobService.isJobOwner(#request.id, authentication.name)")
    ResponseEntity<JobDto> updateJobOwner(@Valid @RequestBody JobOwnerUpdateRequest request) {
        return ResponseEntity.ok(modelMapper.map(jobService.updateJobOwner(request), JobDto.class));
    }

    @DeleteMapping("/deleteJobById/{id}")
    @PreAuthorize("hasRole('ADMIN') or @jobService.isJobOwner(#id, authentication.name)")
    ResponseEntity<Void> deleteJobById(@PathVariable String id) {
        jobService.deleteJobById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/filters")
    public Map<String, List<String>> getFilters() {
        return jobService.getAllFilters();
    }

    @GetMapping("/generate-report")
    public ResponseEntity<Map<String, Object>> generateSalaryReport(
            @RequestParam String category,
            @RequestParam String technology,
            @RequestParam String location) {

        Map<String, Object> report = jobService.generateSalaryReport(category, technology, location);

        if (report.containsKey("message")) {
            return ResponseEntity.status(404).body(report);
        } else {
            return ResponseEntity.ok(report);
        }
    }

    @PostMapping("/filter")
    public ResponseEntity<Page<JobDto>> filterJobs(@RequestBody JobFilterRequest request) {
        return ResponseEntity.ok(jobService.getFilteredJobs(request));
    }

    @GetMapping("/all")
    public ResponseEntity<List<JobDto>> getAllWithoutPagination() {
        return ResponseEntity.ok(jobService.getAllWithoutPagination());
    }
}
