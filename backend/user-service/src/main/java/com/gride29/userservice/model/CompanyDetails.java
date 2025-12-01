package com.gride29.userservice.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.Embeddable;
import jakarta.persistence.FetchType;
import jakarta.persistence.OneToMany;
import java.util.Collections;
import java.util.List;
import java.util.Set;

@Embeddable
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CompanyDetails {
    private String nip;
    private String companyName;
    private String description;
    private String location;

    @ElementCollection
    private List<String> hardware = Collections.emptyList();

    @ElementCollection
    private List<String> technologies = Collections.emptyList();

    @ElementCollection
    private List<String> projects = Collections.emptyList();

    @ElementCollection
    private List<String> benefits = Collections.emptyList();

    @ElementCollection
    private List<String> photos = Collections.emptyList();
}