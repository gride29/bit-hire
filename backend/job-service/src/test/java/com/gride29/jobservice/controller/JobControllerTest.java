package com.gride29.jobservice.controller;

import com.gride29.jobservice.dto.JobDto;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobOwnerUpdateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import com.gride29.jobservice.service.JobService;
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
import java.util.Map;
import java.util.Objects;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class JobControllerTest {

    @Mock
    private JobService jobService;

    @Mock
    private ModelMapper modelMapper;

    @InjectMocks
    private JobController jobController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateJob() {
        JobCreateRequest request = new JobCreateRequest();
        request.setCompanyName("Company ABC");
        request.setPosition("Software Engineer");

        Job job = new Job();
        job.setCompanyName("Company ABC");
        job.setPosition("Software Engineer");

        JobDto jobDto = new JobDto();
        jobDto.setId("1");
        jobDto.setCompanyName("Company ABC");
        jobDto.setPosition("Software Engineer");

        when(jobService.createJob(any(JobCreateRequest.class))).thenReturn(job);
        when(modelMapper.map(any(Job.class), any())).thenReturn(jobDto);

        ResponseEntity<JobDto> response = jobController.createJob(request);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals("Company ABC", Objects.requireNonNull(response.getBody()).getCompanyName());
        assertEquals("Software Engineer", response.getBody().getPosition());
    }

    @Test
    public void testGetAll() {
        List<JobDto> jobDtos = new ArrayList<>();
        JobDto jobDto = new JobDto();
        jobDto.setId("1");
        jobDto.setCompanyName("Company ABC");
        jobDto.setPosition("Software Engineer");
        jobDtos.add(jobDto);

        when(jobService.getAllWithoutPagination()).thenReturn(jobDtos);

        ResponseEntity<List<JobDto>> response = jobController.getAll();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("Company ABC", response.getBody().get(0).getCompanyName());
        assertEquals("Software Engineer", response.getBody().get(0).getPosition());
    }

    @Test
    public void testGetJobById() {
        JobDto jobDto = new JobDto();
        jobDto.setId("1");
        jobDto.setCompanyName("Company ABC");
        jobDto.setPosition("Software Engineer");

        when(jobService.getJobDtoById("1")).thenReturn(jobDto);

        ResponseEntity<JobDto> response = jobController.getJobById("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("Company ABC", Objects.requireNonNull(response.getBody()).getCompanyName());
        assertEquals("Software Engineer", response.getBody().getPosition());
    }

    @Test
    public void testGetJobsByCategoryId() {
        List<Job> jobs = new ArrayList<>();
        Job job = new Job();
        job.setCompanyName("Company ABC");
        job.setPosition("Software Engineer");
        jobs.add(job);

        JobDto jobDto = new JobDto();
        jobDto.setCompanyName("Company ABC");
        jobDto.setPosition("Software Engineer");

        when(jobService.getJobsByCategoryId("1")).thenReturn(jobs);
        when(modelMapper.map(any(Job.class), any())).thenReturn(jobDto);

        ResponseEntity<List<JobDto>> response = jobController.getJobsByCategoryId("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("Company ABC", response.getBody().get(0).getCompanyName());
        assertEquals("Software Engineer", response.getBody().get(0).getPosition());
    }

    @Test
    public void testGetJobsByUserId() {
        List<Job> jobs = new ArrayList<>();
        Job job = new Job();
        job.setCompanyName("Company ABC");
        job.setPosition("Software Engineer");
        jobs.add(job);

        JobDto jobDto = new JobDto();
        jobDto.setCompanyName("Company ABC");
        jobDto.setPosition("Software Engineer");

        when(jobService.getJobsByUserId("1")).thenReturn(jobs);
        when(modelMapper.map(any(Job.class), any())).thenReturn(jobDto);

        ResponseEntity<List<JobDto>> response = jobController.getJobsByUserId("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, Objects.requireNonNull(response.getBody()).size());
        assertEquals("Company ABC", response.getBody().get(0).getCompanyName());
        assertEquals("Software Engineer", response.getBody().get(0).getPosition());
    }

    @Test
    public void testUpdateJob() {
        JobUpdateRequest request = new JobUpdateRequest();
        request.setId("1");
        request.setCompanyName("Company XYZ");
        request.setPosition("Updated Job");

        Job job = new Job();
        job.setCompanyName("Company XYZ");
        job.setPosition("Updated Job");

        JobDto jobDto = new JobDto();
        jobDto.setId("1");
        jobDto.setCompanyName("Company XYZ");
        jobDto.setPosition("Updated Job");

        when(jobService.updateJob(any(JobUpdateRequest.class))).thenReturn(job);
        when(modelMapper.map(any(Job.class), any())).thenReturn(jobDto);

        ResponseEntity<JobDto> response = jobController.updateJob(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("Company XYZ", Objects.requireNonNull(response.getBody()).getCompanyName());
        assertEquals("Updated Job", response.getBody().getPosition());
    }

    @Test
    public void testUpdateJobOwner() {
        JobOwnerUpdateRequest request = new JobOwnerUpdateRequest();
        request.setId("1");
        request.setUserId("2");

        Job job = new Job();
        job.setUserId("2");

        JobDto jobDto = new JobDto();
        jobDto.setId("1");
        jobDto.setUserId("2");

        when(jobService.updateJobOwner(any(JobOwnerUpdateRequest.class))).thenReturn(job);
        when(modelMapper.map(any(Job.class), any())).thenReturn(jobDto);

        ResponseEntity<JobDto> response = jobController.updateJobOwner(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("2", Objects.requireNonNull(response.getBody()).getUserId());
    }

    @Test
    public void testDeleteJobById() {
        ResponseEntity<Void> response = jobController.deleteJobById("1");

        assertEquals(HttpStatus.OK, response.getStatusCode());
    }

    @Test
    public void testGetFilters() {
        Map<String, List<String>> filters = Map.of(
                "category", List.of("Engineering", "Marketing"),
                "location", List.of("New York", "San Francisco")
        );

        when(jobService.getAllFilters()).thenReturn(filters);

        Map<String, List<String>> response = jobController.getFilters();

        assertEquals(2, response.size());
        assertEquals(List.of("Engineering", "Marketing"), response.get("category"));
        assertEquals(List.of("New York", "San Francisco"), response.get("location"));
    }

    @Test
    public void testGenerateSalaryReport() {
        Map<String, Object> report = Map.of(
                "averageSalary", 120000,
                "medianSalary", 115000
        );

        when(jobService.generateSalaryReport("Engineering", "Java", "New York")).thenReturn(report);

        ResponseEntity<Map<String, Object>> response = jobController.generateSalaryReport("Engineering", "Java", "New York");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(120000, response.getBody().get("averageSalary"));
        assertEquals(115000, response.getBody().get("medianSalary"));
    }
}
