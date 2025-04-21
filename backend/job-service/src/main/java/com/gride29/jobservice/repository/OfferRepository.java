package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Offer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OfferRepository extends JpaRepository<Offer, String> {
    List<Offer> findByCompanyUserId(String companyUserId);
    List<Offer> findByCandidateUserId(String candidateUserId);
    List<Offer> findBySubmissionId(String submissionId);
}
