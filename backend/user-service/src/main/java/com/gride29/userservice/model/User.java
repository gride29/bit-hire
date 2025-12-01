package com.gride29.userservice.model;

import com.gride29.userservice.enums.Active;
import com.gride29.userservice.enums.Role;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.*;

@Entity(name = "users")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class User extends BaseEntity {
    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(unique = true, nullable = false, updatable = false)
    private String email;

    @Enumerated(EnumType.STRING)
    private Role role;

    @Enumerated(EnumType.STRING)
    private Active active;

    @Embedded
    private UserDetails userDetails;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "nip", column = @Column(name = "company_nip")),
            @AttributeOverride(name = "companyName", column = @Column(name = "company_name")),
            @AttributeOverride(name = "description", column = @Column(name = "company_description")),
            @AttributeOverride(name = "location", column = @Column(name = "company_location"))
    })
    private CompanyDetails companyDetails;

    @ElementCollection
    @CollectionTable(name = "user_favorites", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "job_id")
    private List<String> favorites;

    @ElementCollection
    @CollectionTable(name = "user_submissions", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "submission_id")
    private List<String> submissions = new ArrayList<>();
}
