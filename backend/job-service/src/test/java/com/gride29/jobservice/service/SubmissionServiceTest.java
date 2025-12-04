package com.gride29.jobservice.service;

import com.gride29.jobservice.client.FileStorageClient;
import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.SubmissionDto;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.enums.SubmissionStatus;
import com.gride29.jobservice.exc.NotFoundException;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.repository.JobRepository;
import com.gride29.jobservice.repository.SubmissionRepository;
import com.gride29.jobservice.request.notification.SendSubmissionNotificationRequest;
import com.gride29.jobservice.request.submission.SubmissionCreateRequest;
import com.gride29.jobservice.request.submission.SubmissionKafkaRequest;
import com.gride29.jobservice.request.submission.SubmissionUpdateResultRequest;
import org.apache.kafka.clients.admin.NewTopic;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

public class SubmissionServiceTest {

    @Mock
    private SubmissionRepository submissionRepository;

    @Mock
    private JobRepository jobRepository;

    @Mock
    private FileStorageClient fileStorageClient;

    @Mock
    private KafkaTemplate<String, SubmissionKafkaRequest> kafkaTemplate;

    @Mock
    private KafkaTemplate<String, SendSubmissionNotificationRequest> kafkaNotificationTemplate;

    @Mock
    private NewTopic submissionTopic;

    @Mock
    private NewTopic notificationTopic;

    @Mock
    private UserServiceClient userServiceClient;

    @Mock
    private ModelMapper modelMapper;

    private SubmissionService submissionService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        submissionService = new SubmissionService(
                submissionRepository,
                jobRepository,
                fileStorageClient,
                kafkaTemplate,
                kafkaNotificationTemplate,
                submissionTopic,
                notificationTopic,
                userServiceClient,
                modelMapper
        );

        when(submissionTopic.name()).thenReturn("submission-topic");
        when(notificationTopic.name()).thenReturn("notification-topic");
    }

    @Test
    public void testCreateSubmission() {
        SubmissionCreateRequest request = new SubmissionCreateRequest();
        request.setJobId("job1");
        request.setUserId("user1");
        request.setName("John");
        request.setSurname("Doe");
        request.setEmail("john@example.com");

        Job job = new Job();
        ReflectionTestUtils.setField(job, "id", "job1");
        job.setUserId("recruiter1");
        job.setPosition("Developer");

        UserDto recruiter = new UserDto();
        recruiter.setId("recruiter1");
        recruiter.setUsername("Recruiter");
        recruiter.setEmail("recruiter@example.com");

        Submission submission = new Submission();
        ReflectionTestUtils.setField(submission, "id", "sub1");
        submission.setUserId("user1");
        submission.setName("John");
        submission.setSurname("Doe");
        submission.setEmail("john@example.com");

        SubmissionDto submissionDto = new SubmissionDto();
        submissionDto.setId("sub1");

        when(jobRepository.findById("job1")).thenReturn(Optional.of(job));
        when(userServiceClient.getUserById("recruiter1")).thenReturn(ResponseEntity.ok(recruiter));
        when(submissionRepository.save(any(Submission.class))).thenReturn(submission);
        when(modelMapper.map(any(Submission.class), eq(SubmissionDto.class))).thenReturn(submissionDto);

        SubmissionDto result = submissionService.createSubmission(request, null);

        assertNotNull(result);
        assertEquals("sub1", result.getId());
        verify(kafkaTemplate, times(1)).send(eq("submission-topic"), any(SubmissionKafkaRequest.class));
        verify(kafkaNotificationTemplate, times(1)).send(eq("notification-topic"), any(SendSubmissionNotificationRequest.class));
    }

    @Test
    public void testGetSubmissionById() {
        Submission submission = new Submission();
        SubmissionDto submissionDto = new SubmissionDto();

        when(submissionRepository.findById("1")).thenReturn(Optional.of(submission));
        when(modelMapper.map(submission, SubmissionDto.class)).thenReturn(submissionDto);

        SubmissionDto result = submissionService.getSubmissionById("1");

        assertNotNull(result);
    }

    @Test
    public void testGetSubmissionById_NotFound() {
        when(submissionRepository.findById("1")).thenReturn(Optional.empty());

        assertThrows(NotFoundException.class, () -> submissionService.getSubmissionById("1"));
    }

    @Test
    public void testUpdateSubmissionStatus() {
        Submission submission = new Submission();
        SubmissionDto submissionDto = new SubmissionDto();

        when(submissionRepository.findById("1")).thenReturn(Optional.of(submission));
        when(submissionRepository.save(submission)).thenReturn(submission);
        when(modelMapper.map(submission, SubmissionDto.class)).thenReturn(submissionDto);

        SubmissionDto result = submissionService.updateSubmissionStatus("1", "APPROVED");

        assertNotNull(result);
        assertEquals(SubmissionStatus.APPROVED, submission.getStatus());
    }

    @Test
    public void testGetSubmissionsByCompanyId() {
        Job job = new Job();
        List<Job> jobs = List.of(job);
        Submission submission = new Submission();
        List<Submission> submissions = List.of(submission);
        SubmissionDto submissionDto = new SubmissionDto();

        when(jobRepository.findByUserId("company1")).thenReturn(jobs);
        when(submissionRepository.findByJobIn(jobs)).thenReturn(submissions);
        when(modelMapper.map(submission, SubmissionDto.class)).thenReturn(submissionDto);

        List<SubmissionDto> result = submissionService.getSubmissionsByCompanyId("company1");

        assertEquals(1, result.size());
    }

    @Test
    public void testUpdateSubmissionWithResult() {
        SubmissionUpdateResultRequest request = new SubmissionUpdateResultRequest();
        request.setId("1");
        request.setUserCode("code");
        request.setTestCasesPassed(5);
        request.setTotalTestCases(10);
        request.setTimeUsed(10);

        Submission submission = new Submission();
        SubmissionDto submissionDto = new SubmissionDto();

        when(submissionRepository.findById("1")).thenReturn(Optional.of(submission));
        when(submissionRepository.save(submission)).thenReturn(submission);
        when(modelMapper.map(submission, SubmissionDto.class)).thenReturn(submissionDto);

        SubmissionDto result = submissionService.updateSubmissionWithResult(request);

        assertNotNull(result);
        assertEquals("code", submission.getUserCode());
        assertEquals(5, submission.getTestCasesPassed());
    }
}
