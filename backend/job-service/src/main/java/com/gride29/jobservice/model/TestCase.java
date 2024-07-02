package com.gride29.jobservice.model;

import lombok.*;

import javax.persistence.Embeddable;

@Embeddable
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class TestCase {
    private String input;
    private String expectedOutput;
}

