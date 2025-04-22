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
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobService {
    private final JobRepository jobRepository;
    private final CategoryRepository categoryRepository;
    private final UserServiceClient userServiceClient;
    private final ModelMapper modelMapper;

    public Job createJob(JobCreateRequest request) {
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
                .salary(request.getSalary())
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
        // Default sort by creation_timestamp if not specified
        String field = (sortBy != null && !sortBy.isEmpty()) ? sortBy : "creation_timestamp";
        
        // Default to descending order if not specified
        Sort.Direction direction = (sortDir != null && sortDir.equalsIgnoreCase("asc")) 
            ? Sort.Direction.ASC 
            : Sort.Direction.DESC;
        
        Sort sort = Sort.by(direction, field);
        Pageable pageable = PageRequest.of(page, size, sort);
        
        return jobRepository.findAll(pageable).map(this::convertToJobDto);
    }

    // Overloaded method to maintain backward compatibility
    public Page<JobDto> getAll(int page, int size) {
        return getAll(page, size, null, null);
    }

    public List<JobDto> getAllWithoutPagination() {
        return jobRepository.findAll().stream()
                .map(this::convertToJobDto)
                .collect(Collectors.toList());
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

        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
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
            String[] salaries = jobs.get(0).getSalary().replaceAll("[^0-9-]", "").split("-");
            minSalary = Double.parseDouble(salaries[0].trim());
            maxSalary = Double.parseDouble(salaries[1].trim());
            medianSalary = (minSalary + maxSalary) / 2;
        } else {
            List<Double> salaries = jobs.stream()
                    .map(job -> parseSalary(job.getSalary()))
                    .sorted()
                    .collect(Collectors.toList());

            minSalary = salaries.get(0);
            maxSalary = salaries.get(salaries.size() - 1);
            medianSalary = calculateMedian(salaries);
        }

        Map<String, Object> report = new HashMap<>();
        report.put("category", category);
        report.put("technology", technology);
        report.put("location", location);
        report.put("salaryRange", String.format("%.2f PLN - %.2f PLN", minSalary, maxSalary));
        report.put("medianSalary", String.format("%.2f PLN", medianSalary));

        return report;
    }

    private double parseSalary(String salaryRange) {
        String[] salaries = salaryRange.replaceAll("[^0-9-]", "").split("-");
        double minSalary = Double.parseDouble(salaries[0].trim());
        double maxSalary = Double.parseDouble(salaries[1].trim());
        return (minSalary + maxSalary) / 2;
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
        // Map frontend sort fields to actual entity paths
        String field;
        
        // Sprawdzamy czy to wyszukiwanie po wynagrodzeniu
        boolean isSalarySearch = request.getSearchTerm() != null && request.getSearchTerm().contains("PLN");
        
        // Wybieramy odpowiednią nazwę pola w zależności od typu wyszukiwania
        if (isSalarySearch) {
            field = "creation_timestamp";
        } else {
            field = "creationTimestamp";
        }
        
        // Jeśli jest podane pole sortowania, mapujemy je
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            field = switch (request.getSortBy()) {
                case "creationTimestamp", "creation_timestamp" -> isSalarySearch ? "creation_timestamp" : "creationTimestamp";
                case "categoryName" -> "category.name";
                case "technologies" -> "technologies";
                default -> request.getSortBy();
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

        // If there's a salary range filter in search term
        if (isSalarySearch) {
            Integer minSalary = null;
            Integer maxSalary = null;
            
            try {
                String[] parts = request.getSearchTerm().split("-");
                if (parts.length == 2) {
                    String cleanMin = parts[0].replace("PLN", "").replaceAll("[^0-9]", "");
                    String cleanMax = parts[1].replace("PLN", "").replaceAll("[^0-9]", "");
                    
                    minSalary = Integer.parseInt(cleanMin);
                    maxSalary = Integer.parseInt(cleanMax);
                    
                    return jobRepository
                        .findBySalaryRange(minSalary, maxSalary, pageable)
                        .map(job -> modelMapper.map(job, JobDto.class));
                }
            } catch (NumberFormatException e) {
            }
        }

        // If there's a search term, search across all relevant fields
        if (request.getSearchTerm() != null && !request.getSearchTerm().isEmpty()) {
            return jobRepository
                .searchAcrossAllFields(request.getSearchTerm(), pageable)
                .map(job -> modelMapper.map(job, JobDto.class));
        }

        // If there's a location filter
        if (request.getLocation() != null && !request.getLocation().isEmpty()) {
            return jobRepository
                .findByLocationIgnoreCase(request.getLocation(), pageable)
                .map(job -> modelMapper.map(job, JobDto.class));
        }

        // If there's a category filter
        if (request.getCategoryName() != null && !request.getCategoryName().isEmpty()) {
            return jobRepository
                .findByCategoryNameIgnoreCase(request.getCategoryName(), pageable)
                .map(job -> modelMapper.map(job, JobDto.class));
        }

        // If there are technologies to filter by
        if (request.getTechnologies() != null && !request.getTechnologies().isEmpty()) {
            // For simplicity, we'll just use the first technology in the list
            // You might want to implement a more sophisticated filtering mechanism
            return jobRepository
                .findByTechnologiesContainingIgnoreCase(request.getTechnologies().get(0), pageable)
                .map(job -> modelMapper.map(job, JobDto.class));
        }

        // If no filters are applied, return all jobs
        return jobRepository
            .findAll(pageable)
            .map(job -> modelMapper.map(job, JobDto.class));
    }
}
