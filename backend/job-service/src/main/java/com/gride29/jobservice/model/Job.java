package com.gride29.jobservice.model;

import lombok.*;

import javax.persistence.*;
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
    private String salary;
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
}
