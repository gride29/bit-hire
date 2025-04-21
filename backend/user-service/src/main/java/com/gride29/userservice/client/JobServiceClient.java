package com.gride29.userservice.client;

import com.gride29.userservice.dto.JobDto;
import com.gride29.userservice.dto.SubmissionDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "job-service", path = "/v1/job-service")
public interface JobServiceClient {
    @GetMapping("/job/getJobById/{id}")
    ResponseEntity<JobDto> getJobById(@PathVariable String id);

    @GetMapping("/submission/getSubmissionById/{id}")
    ResponseEntity<SubmissionDto> getSubmissionById(@PathVariable String id);

    @GetMapping("/submission/getSubmissionByIdOrNull/{id}")
    ResponseEntity<SubmissionDto> getSubmissionByIdOrNull(@PathVariable String id);
}
