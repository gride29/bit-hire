package com.gride29.jobservice.model;

import lombok.*;

import jakarta.persistence.*;
import java.util.List;

@Entity(name = "tasks")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Task extends BaseEntity {
    private String description;

    private String category;

    private String difficulty;

    private String codeScaffold;

    private String functionName;

    @ElementCollection
    @CollectionTable(name = "task_test_cases", joinColumns = @JoinColumn(name = "task_id"))
    @AttributeOverrides({
            @AttributeOverride(name = "input", column = @Column(name = "input")),
            @AttributeOverride(name = "expectedOutput", column = @Column(name = "expected_output"))
    })
    private List<TestCase> testCases;

    private String author;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "submission_task",
            joinColumns = @JoinColumn(name = "task_id"),
            inverseJoinColumns = @JoinColumn(name = "submission_id")
    )
    private List<Submission> submissions;

    private String language;

    private String inputType;
    private String outputType;
}
