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
import lombok.RequiredArgsConstructor;
import org.apache.kafka.clients.admin.NewTopic;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubmissionService {
    private final SubmissionRepository submissionRepository;
    private final JobRepository jobRepository;
    private final FileStorageClient fileStorageClient;
    private final KafkaTemplate<String, SubmissionKafkaRequest> kafkaTemplate;
    private final KafkaTemplate<String, SendSubmissionNotificationRequest> kafkaNotificationTemplate;
    @Qualifier("submissionTopic")
    private final NewTopic submissionTopic;
    @Qualifier("notificationTopic")
    private final NewTopic notificationTopic;
    private final UserServiceClient userServiceClient;
    private final ModelMapper modelMapper;

    public SubmissionDto createSubmission(SubmissionCreateRequest request, MultipartFile file) {
        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new NotFoundException("Job not found"));

        String cvFileId = null;

        if (file != null) {
            cvFileId = fileStorageClient.uploadPdfToFileSystem(file).getBody();
        }

        Submission submission = Submission.builder()
                .name(request.getName())
                .surname(request.getSurname())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .country(request.getCountry())
                .region(request.getRegion())
                .city(request.getCity())
                .cvFileId(cvFileId)
                .recruitmentSource(request.getRecruitmentSource())
                .userId(request.getUserId())
                .job(job)
                .status(SubmissionStatus.SUBMITTED)
                .build();

        Submission savedSubmission = submissionRepository.save(submission);

        UserDto user = Optional.ofNullable(userServiceClient.getUserById(job.getUserId()).getBody())
                .orElseThrow(() -> new NotFoundException("User not found"));

        SubmissionKafkaRequest kafkaMessage = SubmissionKafkaRequest.builder()
                .submissionId(savedSubmission.getId())
                .jobId(job.getId())
                .userId(savedSubmission.getUserId())
                .build();

        SendSubmissionNotificationRequest notification = SendSubmissionNotificationRequest.builder()
                .message("New submission for job " + job.getPosition() + " has been created.")
                .submissionId(savedSubmission.getId())
                .jobId(job.getId())
                .userId(savedSubmission.getUserId())
                .recruiterEmail(user.getEmail())
                .recruiterName(user.getUsername())
                .jobName(job.getPosition())
                .candidateName(savedSubmission.getName() + " " + savedSubmission.getSurname())
                .candidateEmail(savedSubmission.getEmail())
                .candidatePhone(savedSubmission.getPhoneNumber())
                .build();

        kafkaTemplate.send(submissionTopic.name(), kafkaMessage);

        kafkaNotificationTemplate.send(notificationTopic.name(), notification);

        return modelMapper.map(savedSubmission, SubmissionDto.class);
    }

    public List<SubmissionDto> getAllSubmissions() {
        return submissionRepository.findAll().stream()
                .map(submission -> modelMapper.map(submission, SubmissionDto.class))
                .collect(Collectors.toList());
    }

    public List<SubmissionDto> getSubmissionsByCompanyId(String companyId) {
        List<Job> jobs = jobRepository.findByUserId(companyId);
        List<Submission> submissions = submissionRepository.findByJobIn(jobs);
        return submissions.stream()
                .map(submission -> modelMapper.map(submission, SubmissionDto.class))
                .collect(Collectors.toList());
    }

    public SubmissionDto getSubmissionById(String id) {
        Submission submission = submissionRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Submission not found 123"));
        return modelMapper.map(submission, SubmissionDto.class);
    }

    public SubmissionDto getSubmissionByIdOrNull(String id) {
        return submissionRepository.findById(id)                     // Optional<Submission>
                .map(sub -> modelMapper.map(sub, SubmissionDto.class))
                .orElse(null);
    }

    public SubmissionDto updateSubmission(SubmissionDto submissionDto) {
        Submission submission = submissionRepository.findById(submissionDto.getId())
                .orElseThrow(() -> new NotFoundException("Submission not found"));

        modelMapper.map(submissionDto, submission);
        Submission updatedSubmission = submissionRepository.save(submission);
        return modelMapper.map(updatedSubmission, SubmissionDto.class);
    }

    public SubmissionDto updateSubmissionStatus(String id, String status) {
        Submission submission = submissionRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Submission not found"));
        submission.setStatus(SubmissionStatus.valueOf(status));
        Submission updatedSubmission = submissionRepository.save(submission);
        return modelMapper.map(updatedSubmission, SubmissionDto.class);
    }

    public void deleteSubmissionById(String id) {
        submissionRepository.deleteById(id);
    }

    public SubmissionDto updateSubmissionWithResult(SubmissionUpdateResultRequest request) {
        Submission submission = submissionRepository.findById(request.getId()).orElseThrow(() -> new RuntimeException("Submission not found"));
        submission.setUserCode(request.getUserCode());
        submission.setTestCasesPassed(request.getTestCasesPassed());
        submission.setTotalTestCases(request.getTotalTestCases());
        submission.setTimeUsed(request.getTimeUsed());
        Submission updatedSubmission = submissionRepository.save(submission);
        return modelMapper.map(updatedSubmission, SubmissionDto.class);
    }
}