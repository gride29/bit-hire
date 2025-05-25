package com.gride29.jobservice.service;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.JobDto;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.repository.JobRepository;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobOwnerUpdateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import com.gride29.jobservice.repository.CategoryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class JobServiceTest {

    @Mock
    private JobRepository jobRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private UserServiceClient userServiceClient;

    @Mock
    private ModelMapper modelMapper;

    @InjectMocks
    private JobService jobService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateJob() {
        JobCreateRequest request = new JobCreateRequest();
        request.setCompanyName("Company ABC");
        request.setCategoryId("categoryId");
        request.setUserId("userId");

        Category category = new Category();
        Job job = Job.builder().companyName("Company ABC").build();

        when(categoryRepository.findById("categoryId")).thenReturn(Optional.of(category));
        when(jobRepository.save(any(Job.class))).thenReturn(job);

        Job createdJob = jobService.createJob(request);

        assertEquals("Company ABC", createdJob.getCompanyName());
        verify(jobRepository, times(1)).save(any(Job.class));
    }

    @Test
    public void testGetAll() {
        List<Job> jobs = new ArrayList<>();
        Job job = new Job();
        job.setCompanyName("Company ABC");
        jobs.add(job);

        JobDto jobDto = new JobDto();
        jobDto.setCompanyName("Company ABC");

        when(jobRepository.findAll()).thenReturn(jobs);
        when(modelMapper.map(any(Job.class), eq(JobDto.class))).thenReturn(jobDto);

        List<JobDto> result = jobService.getAllWithoutPagination();

        assertEquals(1, result.size());
        assertEquals("Company ABC", result.get(0).getCompanyName());
    }

    @Test
    public void testGetJobDtoById() {
        Job job = new Job();
        job.setCompanyName("Company ABC");

        JobDto jobDto = new JobDto();
        jobDto.setCompanyName("Company ABC");

        when(jobRepository.findById("1")).thenReturn(Optional.of(job));
        when(modelMapper.map(any(Job.class), eq(JobDto.class))).thenReturn(jobDto);

        JobDto result = jobService.getJobDtoById("1");

        assertEquals("Company ABC", result.getCompanyName());
    }

    @Test
    public void testGetJobsByUserId() {
        List<Job> jobs = new ArrayList<>();
        Job job = new Job();
        job.setCompanyName("Company ABC");
        jobs.add(job);

        when(jobRepository.getJobsByUserId("1")).thenReturn(jobs);

        List<Job> result = jobService.getJobsByUserId("1");

        assertEquals(1, result.size());
        assertEquals("Company ABC", result.get(0).getCompanyName());
    }

    @Test
    public void testGetAllFilters() {
        List<String> locations = List.of("New York", "San Francisco");
        List<String> technologies = List.of("Java", "Python");
        List<String> categories = List.of("Engineering", "Marketing");

        when(jobRepository.findAllUniqueLocations()).thenReturn(locations);
        when(jobRepository.findAllUniqueTechnologies()).thenReturn(technologies);
        when(jobRepository.findAllUniqueCategories()).thenReturn(categories);

        Map<String, List<String>> filters = jobService.getAllFilters();

        assertEquals(2, filters.get("locations").size());
        assertEquals(2, filters.get("technologies").size());
        assertEquals(2, filters.get("categories").size());
    }

    @Test
    public void testUpdateJob() {
        JobUpdateRequest request = new JobUpdateRequest();
        request.setId("1");
        request.setCompanyName("Updated Company");

        Job job = new Job();
        job.setCompanyName("Old Company");

        when(jobRepository.findById("1")).thenReturn(Optional.of(job));

        Job updatedJob = new Job();
        updatedJob.setCompanyName("Updated Company");

        when(jobRepository.save(any(Job.class))).thenReturn(updatedJob);

        Job resultJob = jobService.updateJob(request);

        assertEquals("Updated Company", resultJob.getCompanyName());
        verify(jobRepository, times(1)).save(job);
    }

    @Test
    public void testUpdateJobOwner() {
        JobOwnerUpdateRequest request = new JobOwnerUpdateRequest();
        request.setId("1");
        request.setUserId("userId");

        Job job = new Job();
        job.setUserId("oldUserId");

        UserDto userDto = new UserDto();
        userDto.setId("userId");

        when(jobRepository.findById("1")).thenReturn(Optional.of(job));
        when(userServiceClient.getUserById("userId")).thenReturn(ResponseEntity.ok(userDto));
        when(jobRepository.save(any(Job.class))).thenReturn(job);

        Job updatedJob = jobService.updateJobOwner(request);

        assertEquals("userId", updatedJob.getUserId());
        verify(jobRepository, times(1)).save(job);
    }

    @Test
    public void testDeleteJobById() {
        jobService.deleteJobById("1");

        verify(jobRepository, times(1)).deleteById("1");
    }

    @Test
    public void testGenerateSalaryReport() {
        Category category = new Category();
        category.setName("Engineering");

        Job job1 = new Job();
        job1.setCategory(category);
        job1.setTechnologies(List.of("Java"));
        job1.setLocation("New York");
        job1.setSalaryMin(80000);
        job1.setSalaryMax(100000);

        Job job2 = new Job();
        job2.setCategory(category);
        job2.setTechnologies(List.of("Java"));
        job2.setLocation("New York");
        job2.setSalaryMin(90000);
        job1.setSalaryMax(110000);

        List<Job> jobs = List.of(job1, job2);

        when(jobRepository.findAll()).thenReturn(jobs);

        Map<String, Object> report = jobService.generateSalaryReport("Engineering", "Java", "New York");

        assertEquals("90000,00 PLN - 100000,00 PLN", report.get("salaryRange"));
        assertEquals("95000,00 PLN", report.get("medianSalary"));
    }
}
