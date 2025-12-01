package com.gride29.jobservice.model;

import com.gride29.jobservice.enums.SubmissionStatus;
import lombok.*;

import jakarta.persistence.*;
import java.util.Collections;
import java.util.List;

@Entity(name = "submissions")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Submission extends BaseEntity {
    private String name;
    private String surname;
    private String email;
    private String phoneNumber;
    private String country;
    private String region;
    private String city;
    private String recruitmentSource;
    private String cvFileId;
    private String userId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id")
    private Job job;

    private SubmissionStatus status;

    @Column(columnDefinition = "TEXT")
    private String userCode;

    private Integer testCasesPassed;
    private Integer totalTestCases;
    private Integer timeUsed;
}