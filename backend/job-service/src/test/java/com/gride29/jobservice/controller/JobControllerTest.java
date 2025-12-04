package com.gride29.jobservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.dto.JobDto;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobFilterRequest;
import com.gride29.jobservice.request.job.JobOwnerUpdateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import com.gride29.jobservice.service.JobService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class JobControllerTest {

    @Mock
    private JobService jobService;

    @Mock
    private ModelMapper modelMapper;

    @InjectMocks
    private JobController jobController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(jobController).build();
    }

    @Test
    public void testCreateJob() throws Exception {
        JobCreateRequest request = new JobCreateRequest();
        request.setCompanyName("Company ABC");
        request.setCompanyLogo("logo.png");
        request.setPosition("Software Engineer");
        request.setWorkMode("Remote");
        request.setLocation("NY");
        request.setJobType("Full-time");
        request.setWorkingHours("40");
        request.setSalaryMin(1000);
        request.setSalaryMax(2000);
        request.setResponsibilities("Dev");
        request.setRequirements("Java");
        request.setAboutProject("Project");
        request.setCategoryId("1");
        request.setUserId("1");

        Job job = new Job();
        JobDto jobDto = new JobDto();
        jobDto.setCompanyName("Company ABC");

        when(jobService.createJob(any(JobCreateRequest.class))).thenReturn(job);
        when(modelMapper.map(any(Job.class), eq(JobDto.class))).thenReturn(jobDto);

        mockMvc.perform(post("/v1/job-service/job/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.companyName").value("Company ABC"));
    }

    @Test
    public void testGetAllJobs() {
        Page<JobDto> page = new PageImpl<>(List.of(new JobDto()));

        when(jobService.getAll(anyInt(), anyInt(), any(), any())).thenReturn(page);

        var response = jobController.getAllJobs(0, 10, null, null);
        
        assert response.getStatusCode().is2xxSuccessful();
        assert response.getBody() != null;
        assert response.getBody().getContent().size() == 1;
    }

    @Test
    public void testGetJobById() throws Exception {
        JobDto jobDto = new JobDto();
        jobDto.setId("1");
        when(jobService.getJobDtoById("1")).thenReturn(jobDto);

        mockMvc.perform(get("/v1/job-service/job/getJobById/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testGetJobsByCategoryId() throws Exception {
        Job job = new Job();
        JobDto jobDto = new JobDto();
        when(jobService.getJobsByCategoryId("1")).thenReturn(List.of(job));
        when(modelMapper.map(job, JobDto.class)).thenReturn(jobDto);

        mockMvc.perform(get("/v1/job-service/job/getJobsByCategoryId/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testGetJobsByUserId() throws Exception {
        Job job = new Job();
        JobDto jobDto = new JobDto();
        when(jobService.getJobsByUserId("1")).thenReturn(List.of(job));
        when(modelMapper.map(job, JobDto.class)).thenReturn(jobDto);

        mockMvc.perform(get("/v1/job-service/job/getJobsByUserId/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testUpdateJob() throws Exception {
        JobUpdateRequest request = new JobUpdateRequest();
        request.setId("1");
        
        Job job = new Job();
        JobDto jobDto = new JobDto();
        jobDto.setId("1");

        when(jobService.updateJob(any(JobUpdateRequest.class))).thenReturn(job);
        when(modelMapper.map(job, JobDto.class)).thenReturn(jobDto);

        mockMvc.perform(put("/v1/job-service/job/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testUpdateJobOwner() throws Exception {
        JobOwnerUpdateRequest request = new JobOwnerUpdateRequest();
        request.setId("1");
        request.setUserId("2");
        
        Job job = new Job();
        JobDto jobDto = new JobDto();
        jobDto.setId("1");

        when(jobService.updateJobOwner(any(JobOwnerUpdateRequest.class))).thenReturn(job);
        when(modelMapper.map(job, JobDto.class)).thenReturn(jobDto);

        mockMvc.perform(put("/v1/job-service/job/update/job-owner")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testDeleteJobById() throws Exception {
        mockMvc.perform(delete("/v1/job-service/job/deleteJobById/1"))
                .andExpect(status().isOk());
    }

    @Test
    public void testGetFilters() throws Exception {
        when(jobService.getAllFilters()).thenReturn(Map.of("category", List.of("Tech")));

        mockMvc.perform(get("/v1/job-service/job/filters"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.category[0]").value("Tech"));
    }

    @Test
    public void testGenerateSalaryReport() throws Exception {
        when(jobService.generateSalaryReport("Tech", "Java", "NY"))
                .thenReturn(Map.of("medianSalary", 100000));

        mockMvc.perform(get("/v1/job-service/job/generate-report")
                        .param("category", "Tech")
                        .param("technology", "Java")
                        .param("location", "NY"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.medianSalary").value(100000));
    }

    @Test
    public void testFilterJobs() {
        JobFilterRequest request = new JobFilterRequest();
        Page<JobDto> page = new PageImpl<>(List.of(new JobDto()));

        when(jobService.getFilteredJobs(any(JobFilterRequest.class))).thenReturn(page);

        var response = jobController.filterJobs(request);

        assert response.getStatusCode().is2xxSuccessful();
        assert response.getBody() != null;
        assert response.getBody().getContent().size() == 1;
    }

    @Test
    public void testGetAllWithoutPagination() throws Exception {
        when(jobService.getAllWithoutPagination()).thenReturn(List.of(new JobDto()));

        mockMvc.perform(get("/v1/job-service/job/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }
}
