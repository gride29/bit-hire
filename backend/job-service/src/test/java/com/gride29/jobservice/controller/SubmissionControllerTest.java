package com.gride29.jobservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.dto.SubmissionDto;
import com.gride29.jobservice.request.submission.SubmissionCreateRequest;
import com.gride29.jobservice.request.submission.SubmissionUpdateResultRequest;
import com.gride29.jobservice.service.SubmissionService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class SubmissionControllerTest {

    @Mock
    private SubmissionService submissionService;

    @InjectMocks
    private SubmissionController submissionController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(submissionController).build();
    }

    @Test
    public void testCreateSubmission() throws Exception {
        SubmissionCreateRequest request = new SubmissionCreateRequest();
        request.setJobId("job1");
        request.setUserId("user1");
        
        SubmissionDto submissionDto = new SubmissionDto();
        submissionDto.setId("sub1");

        when(submissionService.createSubmission(any(SubmissionCreateRequest.class), any())).thenReturn(submissionDto);

        MockMultipartFile file = new MockMultipartFile("file", "test.pdf", MediaType.APPLICATION_PDF_VALUE, "content".getBytes());
        MockMultipartFile metadata = new MockMultipartFile("request", "request", MediaType.APPLICATION_JSON_VALUE, objectMapper.writeValueAsBytes(request));

        mockMvc.perform(multipart("/v1/job-service/submission/create")
                        .file(file)
                        .file(metadata)) 
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value("sub1"));
    }

    @Test
    public void testGetAllSubmissions() throws Exception {
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");
        when(submissionService.getAllSubmissions()).thenReturn(List.of(dto));

        mockMvc.perform(get("/v1/job-service/submission/getAll"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].id").value("1"));
    }

    @Test
    public void testGetSubmissionById() throws Exception {
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");
        when(submissionService.getSubmissionById("1")).thenReturn(dto);

        mockMvc.perform(get("/v1/job-service/submission/getSubmissionById/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }
    
    @Test
    public void testGetSubmissionByIdOrNull() throws Exception {
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");
        when(submissionService.getSubmissionByIdOrNull("1")).thenReturn(dto);

        mockMvc.perform(get("/v1/job-service/submission/getSubmissionByIdOrNull/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testGetSubmissionsByCompanyId() throws Exception {
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");
        when(submissionService.getSubmissionsByCompanyId("company1")).thenReturn(List.of(dto));

        mockMvc.perform(get("/v1/job-service/submission/getSubmissionsByCompanyId/company1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testUpdateSubmission() throws Exception {
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");
        when(submissionService.updateSubmission(any(SubmissionDto.class))).thenReturn(dto);

        mockMvc.perform(put("/v1/job-service/submission/update")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testUpdateSubmissionStatus() throws Exception {
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");
        when(submissionService.updateSubmissionStatus("1", "APPROVED")).thenReturn(dto);

        mockMvc.perform(put("/v1/job-service/submission/updateStatus/1")
                        .param("status", "APPROVED"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testDeleteSubmissionById() throws Exception {
        mockMvc.perform(delete("/v1/job-service/submission/deleteSubmissionById/1"))
                .andExpect(status().isOk());
        verify(submissionService).deleteSubmissionById("1");
    }

    @Test
    public void testUpdateSubmissionWithResult() throws Exception {
        SubmissionUpdateResultRequest request = new SubmissionUpdateResultRequest();
        request.setId("1");
        
        SubmissionDto dto = new SubmissionDto();
        dto.setId("1");

        when(submissionService.updateSubmissionWithResult(any(SubmissionUpdateResultRequest.class))).thenReturn(dto);

        mockMvc.perform(post("/v1/job-service/submission/updateResult")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }
}
