package com.gride29.jobservice.service;

import com.gride29.jobservice.client.FileStorageClient;
import com.gride29.jobservice.exc.NotFoundException;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.repository.JobRepository;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobService {
    private final JobRepository jobRepository;
    private final ModelMapper modelMapper;

    public Job createJob(JobCreateRequest request) {
        return jobRepository.save(Job.builder()
                .companyName(request.getCompanyName())
                .companyLogo(request.getCompanyLogo())
                .position(request.getPosition())
                .workMode(request.getWorkMode())
                .location(request.getLocation())
                .jobType(request.getJobType())
                .workingHours(request.getWorkingHours())
                .salary(request.getSalary())
                .responsibilities(request.getResponsibilities())
                .requirements(request.getRequirements())
                .aboutProject(request.getAboutProject())
                .specializations(Optional.ofNullable(request.getSpecializations()).orElse(new ArrayList<>()))
                .technologies(Optional.ofNullable(request.getTechnologies()).orElse(new ArrayList<>()))
                .benefits(Optional.ofNullable(request.getBenefits()).orElse(new ArrayList<>()))
                .build());
    }

    public List<Job> getAll() {
        return jobRepository.findAll();
    }

    public Job getJobById(String id) {
        return findJobById(id);
    }

    public Job updateJob(JobUpdateRequest request) {
        Job toUpdate = findJobById(request.getId());
        modelMapper.map(request, toUpdate);
        return jobRepository.save(toUpdate);
    }

    public void deleteJobById(String id) {
        jobRepository.deleteById(id);
    }

//    public List<Job> getJobsByCategoryId(String id) {
//        return jobRepository.getJobsByCategoryId(id);
//    }
//
//    public List<Job> getJobsThatFitYourNeeds(String needs) {
//        String[] keys = needs.replaceAll("\"", "").split(" ");
//        HashMap<String, Integer> map = new HashMap<>();
//        Arrays.stream(keys).forEach(key -> jobRepository.getJobsByKeysContainsIgnoreCase(key)
//                .forEach(job -> {
//                    if (map.containsKey(job.getId())) {
//                        int count = map.get(job.getId());
//                        map.put(job.getId(), count + 1);
//                    } else map.put(job.getId(), 1);
//                }));
//        return map.entrySet().stream()
//                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
//                .map(entry -> findJobById(entry.getKey()))
//                .collect(Collectors.toList());
//    }

    protected Job findJobById(String id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Job not found"));
    }
}
