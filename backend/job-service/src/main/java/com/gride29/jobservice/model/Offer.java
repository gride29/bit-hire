package com.gride29.jobservice.model;

import com.gride29.jobservice.enums.OfferStatus;
import lombok.*;

import jakarta.persistence.*;

@Entity(name = "offers")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Offer extends BaseEntity {
    private String companyUserId;   
    private String candidateUserId; 
    private int salary;            
    private String position;       
    private String description;    

    @Enumerated(EnumType.STRING)
    private OfferStatus status;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "submission_id")
    private Submission submission; 
}
