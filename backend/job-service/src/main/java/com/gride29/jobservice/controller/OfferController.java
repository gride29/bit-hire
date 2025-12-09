package com.gride29.jobservice.controller;

import com.gride29.jobservice.dto.OfferDto;
import com.gride29.jobservice.enums.OfferStatus;
import com.gride29.jobservice.request.offer.MakeAnOfferRequest;
import com.gride29.jobservice.service.OfferService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import java.security.Principal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/v1/job-service/offer")
@RequiredArgsConstructor
public class OfferController {
    private final OfferService offerService;
    private final ModelMapper modelMapper;

    @PostMapping("/make")
    @PreAuthorize("hasRole('ADMIN') or @jobService.isCompanyUser(authentication.name)")
    public ResponseEntity<OfferDto> makeOffer(
            @Valid @RequestBody MakeAnOfferRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(modelMapper.map(offerService.makeAnOffer(request), OfferDto.class));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OfferDto> getOfferById(@PathVariable String id) {
        return ResponseEntity.ok(modelMapper.map(offerService.getOfferById(id), OfferDto.class));
    }

    @GetMapping("/company/{companyUserId}")
    public ResponseEntity<List<OfferDto>> getOffersByCompanyId(@PathVariable String companyUserId) {
        return ResponseEntity.ok(offerService.getOffersByCompanyId(companyUserId).stream()
                .map(offer -> modelMapper.map(offer, OfferDto.class)).toList());
    }

    @GetMapping("/candidate/{candidateUserId}")
    public ResponseEntity<List<OfferDto>> getOffersByCandidateId(@PathVariable String candidateUserId) {
        return ResponseEntity.ok(offerService.getOffersByCandidateId(candidateUserId).stream()
                .map(offer -> modelMapper.map(offer, OfferDto.class)).toList());
    }

    @PutMapping("/{offerId}/status")
    public ResponseEntity<OfferDto> updateOfferStatus(
            @PathVariable String offerId,
            @RequestParam OfferStatus status,
            Principal principal) {
        return ResponseEntity.ok(modelMapper.map(
                offerService.updateOfferStatus(offerId, status, principal.getName()),
                OfferDto.class));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or @jobService.isCompanyUser(authentication.name)")
    public ResponseEntity<Void> deleteOffer(
            @PathVariable String id,
            Principal principal) {
        offerService.deleteOfferById(id, principal.getName());
        return ResponseEntity.ok().build();
    }
}
