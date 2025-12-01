package com.gride29.jobservice.model;

import lombok.*;

import jakarta.persistence.*;
import java.util.Collections;
import java.util.List;

@Entity(name = "jobs")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Job extends BaseEntity {
    private String companyName;
    private String companyLogo;
    private String position;
    private String workMode;
    private String location;
    private String jobType;
    private String workingHours;
    private Integer salaryMin;
    private Integer salaryMax;
    private String responsibilities;
    private String requirements;
    private String aboutProject;

    @ElementCollection
    private List<String> specializations = Collections.emptyList();

    @ElementCollection
    private List<String> technologies = Collections.emptyList();

    @ElementCollection
    private List<String> benefits = Collections.emptyList();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @Column(name = "user_id", nullable = false)
    private String userId;

    @Transient
    public String getFormattedSalary() {
        if (salaryMin == null || salaryMax == null) {
            return "Salary not specified";
        }
        return String.format("%d - %d PLN", salaryMin, salaryMax);
    }
}
