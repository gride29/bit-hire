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
    private String companyUserId;  // ID firmy składającej ofertę
    private String candidateUserId; // ID kandydata
    private int salary;            // Proponowane wynagrodzenie
    private String position;       // Stanowisko
    private String description;    // Opis oferty/warunków

    @Enumerated(EnumType.STRING)
    private OfferStatus status;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "submission_id")
    private Submission submission; // Powiązanie z aplikacją kandydata
}
