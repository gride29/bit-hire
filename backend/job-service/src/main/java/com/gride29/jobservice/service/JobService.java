package com.gride29.jobservice.service;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.JobDto;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.exc.NotFoundException;
import com.gride29.jobservice.model.Category;
import com.gride29.jobservice.model.Job;
import com.gride29.jobservice.repository.JobRepository;
import com.gride29.jobservice.request.job.JobCreateRequest;
import com.gride29.jobservice.request.job.JobFilterRequest;
import com.gride29.jobservice.request.job.JobOwnerUpdateRequest;
import com.gride29.jobservice.request.job.JobUpdateRequest;
import com.gride29.jobservice.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.ResponseEntity;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class JobService {
    private final JobRepository jobRepository;
    private final CategoryRepository categoryRepository;
    private final UserServiceClient userServiceClient;
    private final ModelMapper modelMapper;

    public boolean isCompanyUser(String username) {
        ResponseEntity<Boolean> response = userServiceClient.isCompanyUser(username);
        return response.getBody() != null && response.getBody();
    }

    public boolean isJobOwner(String jobId, String username) {
        if (!isCompanyUser(username)) {
            return false;
        }
        Job job = findJobById(jobId);
        ResponseEntity<UserDto> userResponse = userServiceClient.getByUsername(username);
        if (userResponse.getBody() == null) {
            return false;
        }
        String userId = userResponse.getBody().getId();
        return job.getUserId().equals(userId);
    }

    public Job createJob(JobCreateRequest request) {
        if (request.getSalaryMax() < request.getSalaryMin()) {
            throw new IllegalArgumentException("Maximum salary cannot be less than minimum salary");
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new NotFoundException("Category not found"));

        return jobRepository.save(Job.builder()
                .companyName(request.getCompanyName())
                .companyLogo(request.getCompanyLogo())
                .position(request.getPosition())
                .workMode(request.getWorkMode())
                .location(request.getLocation())
                .jobType(request.getJobType())
                .workingHours(request.getWorkingHours())
                .salaryMin(request.getSalaryMin())
                .salaryMax(request.getSalaryMax())
                .responsibilities(request.getResponsibilities())
                .requirements(request.getRequirements())
                .aboutProject(request.getAboutProject())
                .specializations(Optional.ofNullable(request.getSpecializations()).orElse(new ArrayList<>()))
                .technologies(Optional.ofNullable(request.getTechnologies()).orElse(new ArrayList<>()))
                .benefits(Optional.ofNullable(request.getBenefits()).orElse(new ArrayList<>()))
                .category(category)
                .userId(request.getUserId())
                .build());
    }

    public Page<JobDto> getAll(int page, int size, String sortBy, String sortDir) {
        String field = (sortBy != null && !sortBy.isEmpty()) ? sortBy : "creationTimestamp";
        
        Sort.Direction direction = (sortDir != null && sortDir.equalsIgnoreCase("asc")) 
            ? Sort.Direction.ASC 
            : Sort.Direction.DESC;
        
        Sort sort = Sort.by(direction, field);
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Job> jobs = jobRepository.findAll(pageable);
        return mapJobsToDtos(jobs);
    }

    private Page<JobDto> mapJobsToDtos(Page<Job> jobs) {
        if (jobs.isEmpty()) {
            return Page.empty();
        }

        List<String> userIds = jobs.stream()
                .map(Job::getUserId)
                .distinct()
                .toList();

        Map<String, UserDto> userMap = new HashMap<>();
        try {
            List<UserDto> users = userServiceClient.getUsersByIds(userIds).getBody();
            if (users != null) {
                userMap = users.stream()
                        .collect(Collectors.toMap(UserDto::getId, user -> user));
            }
        } catch (Exception e) {
            log.error("Failed to fetch user details for jobs", e);
        }

        Map<String, UserDto> finalUserMap = userMap;
        return jobs.map(job -> {
            JobDto jobDto = modelMapper.map(job, JobDto.class);
            jobDto.setFormattedSalary(job.getFormattedSalary());

            UserDto user = finalUserMap.get(job.getUserId());
            if (user != null) {
                jobDto.setCompanyName(user.getCompanyName());
                jobDto.setCompanyLogo(user.getCompanyLogo());
            }
            return jobDto;
        });
    }

    public Page<JobDto> getAll(int page, int size) {
        return getAll(page, size, null, null);
    }

    public List<JobDto> getAllWithoutPagination() {
        List<Job> jobs = jobRepository.findAll();
        Page<Job> jobPage = new PageImpl<>(jobs);
        return mapJobsToDtos(jobPage).getContent();
    }

    public Job getJobById(String id) {
        return findJobById(id);
    }

    public JobDto getJobDtoById(String id) {
        Job job = findJobById(id);
        return convertToJobDto(job);
    }

    public List<Job> getJobsByUserId(String id) {
        return jobRepository.getJobsByUserId(id);
    }

    public Map<String, List<String>> getAllFilters() {
        List<String> locations = jobRepository.findAllUniqueLocations();
        List<String> technologies = jobRepository.findAllUniqueTechnologies();
        List<String> categories = jobRepository.findAllUniqueCategories();

        Map<String, List<String>> filters = new HashMap<>();
        filters.put("locations", locations);
        filters.put("technologies", technologies);
        filters.put("categories", categories);

        return filters;
    }

    public Job updateJob(JobUpdateRequest request) {
        Job toUpdate = findJobById(request.getId());

        Category category = null;

        if (request.getCategoryName() != null) {
            category = categoryRepository.findByName(request.getCategoryName())
                    .orElseThrow(() -> new NotFoundException("Category not found"));
            toUpdate.setCategory(category);
        }

        modelMapper.map(request, toUpdate);

        return jobRepository.save(toUpdate);
    }

    public Job updateJobOwner(JobOwnerUpdateRequest request) {
        Job job = findJobById(request.getId());

        UserDto user = Optional.ofNullable(userServiceClient.getUserById(request.getUserId()).getBody())
                .orElseThrow(() -> new NotFoundException("User not found"));

        job.setUserId(user.getId());

        return jobRepository.save(job);
    }

    public void deleteJobById(String id) {
        jobRepository.deleteById(id);
    }

    public List<Job> getJobsByCategoryId(String id) {
        return jobRepository.getJobsByCategoryId(id);
    }

    protected Job findJobById(String id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Job not found"));
    }

    private JobDto convertToJobDto(Job job) {
        UserDto user = null;

        try {
            user = userServiceClient.getUserCompany(job.getUserId()).getBody();
        } catch (Exception ignored) {
        }

        JobDto jobDto = modelMapper.map(job, JobDto.class);
        jobDto.setFormattedSalary(job.getFormattedSalary());

        if (user != null) {
            jobDto.setCompanyName(user.getCompanyName());
            jobDto.setCompanyLogo(user.getCompanyLogo());
        }

        return jobDto;
    }

    public Map<String, Object> generateSalaryReport(String category, String technology, String location) {
        List<Job> jobs = jobRepository.findAll().stream()
                .filter(job -> job.getCategory().getName().equalsIgnoreCase(category))
                .filter(job -> job.getTechnologies().contains(technology))
                .filter(job -> job.getLocation().equalsIgnoreCase(location))
                .toList();

        if (jobs.isEmpty()) {
            return Collections.singletonMap("message", "Brak ofert pracy dla podanych preferencji.");
        }

        double minSalary;
        double maxSalary;
        double medianSalary;

        if (jobs.size() == 1) {
            Job job = jobs.get(0);
            minSalary = job.getSalaryMin();
            maxSalary = job.getSalaryMax();
            medianSalary = (minSalary + maxSalary) / 2;
        } else {
            List<Double> averageSalaries = jobs.stream()
                    .map(job -> (job.getSalaryMin() + job.getSalaryMax()) / 2.0)
                    .sorted()
                    .collect(Collectors.toList());

            minSalary = jobs.stream()
                    .mapToInt(Job::getSalaryMin)
                    .min()
                    .orElse(0);
            
            maxSalary = jobs.stream()
                    .mapToInt(Job::getSalaryMax)
                    .max()
                    .orElse(0);

            medianSalary = calculateMedian(averageSalaries);
        }

        Map<String, Object> report = new HashMap<>();
        report.put("category", category);
        report.put("technology", technology);
        report.put("location", location);
        report.put("salaryRange", String.format("%.2f PLN - %.2f PLN", minSalary, maxSalary));
        report.put("medianSalary", String.format("%.2f PLN", medianSalary));

        return report;
    }

    private double calculateMedian(List<Double> salaries) {
        int size = salaries.size();
        if (size % 2 == 0) {
            return (salaries.get(size / 2 - 1) + salaries.get(size / 2)) / 2.0;
        } else {
            return salaries.get(size / 2);
        }
    }

    public Page<JobDto> getFilteredJobs(JobFilterRequest request) {
        if ("technologies".equals(request.getSortBy())) {
            Page<Job> filteredJobs = jobRepository
                .findWithFilters(
                    request.getCategories(),
                    request.getLocations(),
                    request.getTechnologies(),
                    request.getWorkModes(),
                    request.getJobTypes(),
                    request.getSpecializations(),
                    request.getSalaryMin(),
                    request.getSalaryMax(),
                    request.getSearchTerm(),
                    PageRequest.of(0, Integer.MAX_VALUE) 
                );

            List<JobDto> sortedJobs = new ArrayList<>(mapJobsToDtos(filteredJobs).getContent());
            if ("asc".equalsIgnoreCase(request.getSortDir())) {
                sortedJobs.sort((a, b) -> {
                    String techA = String.join(",", a.getTechnologies());
                    String techB = String.join(",", b.getTechnologies());
                    return techA.compareTo(techB);
                });
            } else {
                sortedJobs.sort((a, b) -> {
                    String techA = String.join(",", a.getTechnologies());
                    String techB = String.join(",", b.getTechnologies());
                    return techB.compareTo(techA);
                });
            }

            int start = request.getPage() * request.getSize();
            int end = Math.min(start + request.getSize(), sortedJobs.size());
            
            return new PageImpl<>(
                sortedJobs.subList(start, end),
                PageRequest.of(request.getPage(), request.getSize()),
                sortedJobs.size()
            );
        }

        String field = "creationTimestamp";

        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            field = switch (request.getSortBy()) {
                case "position" -> "position";
                case "companyName" -> "companyName";
                case "workMode" -> "workMode";
                case "location" -> "location";
                case "categoryName" -> "category.name";
                case "salary" -> "salaryMin";
                default -> "creationTimestamp";
            };
        }
        
        Sort.Direction direction = (request.getSortDir() != null && request.getSortDir().equalsIgnoreCase("asc")) 
            ? Sort.Direction.ASC 
            : Sort.Direction.DESC;
        
        Sort sort = Sort.by(direction, field);
        Pageable pageable = PageRequest.of(
            request.getPage() != null ? request.getPage() : 0,
            request.getSize() != null ? request.getSize() : 10,
            sort
        );

        List<String> categories = request.getCategories() != null && !request.getCategories().isEmpty() ? 
            request.getCategories() : null;
        List<String> locations = request.getLocations() != null && !request.getLocations().isEmpty() ? 
            request.getLocations() : null;
        List<String> technologies = request.getTechnologies() != null && !request.getTechnologies().isEmpty() ? 
            request.getTechnologies() : null;
        List<String> workModes = request.getWorkModes() != null && !request.getWorkModes().isEmpty() ? 
            request.getWorkModes() : null;
        List<String> jobTypes = request.getJobTypes() != null && !request.getJobTypes().isEmpty() ? 
            request.getJobTypes() : null;
        List<String> specializations = request.getSpecializations() != null && !request.getSpecializations().isEmpty() ? 
            request.getSpecializations() : null;
        
        Page<Job> jobPage = jobRepository
            .findWithFilters(
                categories,
                locations,
                technologies,
                workModes,
                jobTypes,
                specializations,
                request.getSalaryMin(),
                request.getSalaryMax(),
                request.getSearchTerm(),
                pageable
            );
            
        return mapJobsToDtos(jobPage);
    }

    public List<JobDto> getJobsSortedByTechnologies(String direction) {
        List<Job> jobs = jobRepository.findAll();
        
        List<JobDto> jobDtos = mapJobsToDtos(new PageImpl<>(jobs)).getContent();

        if ("asc".equalsIgnoreCase(direction)) {
            jobDtos.sort((a, b) -> {
                String techA = String.join(",", a.getTechnologies());
                String techB = String.join(",", b.getTechnologies());
                return techA.compareTo(techB);
            });
        } else {
            jobDtos.sort((a, b) -> {
                String techA = String.join(",", a.getTechnologies());
                String techB = String.join(",", b.getTechnologies());
                return techB.compareTo(techA);
            });
        }

        return jobDtos;
    }
}
