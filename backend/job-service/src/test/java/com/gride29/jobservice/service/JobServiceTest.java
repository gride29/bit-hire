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
import org.springframework.test.util.ReflectionTestUtils;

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
        request.setSalaryMin(1000);
        request.setSalaryMax(2000);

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
        ReflectionTestUtils.setField(job, "id", "job1");
        job.setCompanyName("Company ABC");
        job.setUserId("user1");
        jobs.add(job);

        JobDto jobDto = new JobDto();
        jobDto.setId("job1");
        jobDto.setCompanyName("Company ABC");
        jobDto.setUserId("user1");

        UserDto userDto = new UserDto();
        userDto.setId("user1");
        userDto.setUsername("testuser");
        userDto.setEmail("test@example.com");
        userDto.setCompanyName("Company ABC");

        when(jobRepository.findAll()).thenReturn(jobs);
        when(modelMapper.map(any(Job.class), eq(JobDto.class))).thenReturn(jobDto);
        when(userServiceClient.getUsersByIds(anyList())).thenReturn(ResponseEntity.ok(List.of(userDto)));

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
        List<Object[]> salaryData = new ArrayList<>();
        salaryData.add(new Object[]{80000, 100000});
        salaryData.add(new Object[]{90000, 110000});

        when(jobRepository.findSalariesForReport("Engineering", "Java", "New York"))
                .thenReturn(salaryData);

        Map<String, Object> report = jobService.generateSalaryReport("Engineering", "Java", "New York");

        String range = (String) report.get("salaryRange");
        String median = (String) report.get("medianSalary");
        
        assertNotNull(range);
        assertNotNull(median);
        
        assertTrue(range.contains("80000") && range.contains("110000"));
        assertTrue(median.contains("95000"));
    }
}
