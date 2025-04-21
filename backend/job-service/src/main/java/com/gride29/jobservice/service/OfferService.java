package com.gride29.jobservice.service;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.dto.SubmissionDto;
import com.gride29.jobservice.enums.OfferStatus;
import com.gride29.jobservice.exc.NotFoundException;
import com.gride29.jobservice.model.Offer;
import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.repository.OfferRepository;
import com.gride29.jobservice.request.notification.SendNotificationRequest;
import com.gride29.jobservice.request.offer.MakeAnOfferRequest;
import lombok.RequiredArgsConstructor;
import org.apache.kafka.clients.admin.NewTopic;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OfferService {
    private final OfferRepository offerRepository;
    private final SubmissionService submissionService;
    private final UserServiceClient userServiceClient;
    private final KafkaTemplate<String, SendNotificationRequest> kafkaTemplate;
    @Qualifier("notificationTopic")
    private final NewTopic notificationTopic;
    private final ModelMapper modelMapper;

    public Offer makeAnOffer(MakeAnOfferRequest request) {
        // Sprawdź czy użytkownik składający ofertę istnieje
        UserDto companyUser = getUserById(request.getCompanyUserId());
        if (companyUser == null) {
            throw new NotFoundException("Company user not found");
        }

        // Sprawdź czy kandydat istnieje
        UserDto candidate = getUserById(request.getCandidateUserId());
        if (candidate == null) {
            throw new NotFoundException("Candidate not found");
        }

        // Pobierz submission
        SubmissionDto submission = submissionService.getSubmissionById(request.getSubmissionId());
        if (submission == null) {
            throw new NotFoundException("Submission not found");
        }

        // Sprawdź czy submission należy do kandydata
        if (!submission.getUserId().equals(request.getCandidateUserId())) {
            throw new IllegalArgumentException("Submission does not belong to the specified candidate");
        }

        Offer toSave = Offer.builder()
                .companyUserId(request.getCompanyUserId())
                .candidateUserId(request.getCandidateUserId())
                .salary(request.getSalary())
                .position(request.getPosition())
                .description(request.getDescription())
                .status(OfferStatus.PENDING)
                .submission(modelMapper.map(submission, Submission.class))
                .build();

        offerRepository.save(toSave);

        // Wyślij powiadomienie do kandydata
        SendNotificationRequest notification = SendNotificationRequest.builder()
                .message("You have received a job offer from " + companyUser.getCompanyName())
                .userId(candidate.getId())
                .offerId(toSave.getId())
                .build();

        kafkaTemplate.send(notificationTopic.name(), notification);
        return toSave;
    }

    public Offer getOfferById(String id) {
        return findOfferById(id);
    }

    public List<Offer> getOffersByCompanyId(String companyUserId) {
        return offerRepository.findByCompanyUserId(companyUserId);
    }

    public List<Offer> getOffersByCandidateId(String candidateUserId) {
        return offerRepository.findByCandidateUserId(candidateUserId);
    }

    public Offer updateOfferStatus(String offerId, OfferStatus newStatus, String userId) {
        Offer offer = findOfferById(offerId);
        
        // Sprawdź uprawnienia do aktualizacji
        if (!canUpdateOfferStatus(offer, userId, newStatus)) {
            throw new IllegalArgumentException("User not authorized to update offer status");
        }

        offer.setStatus(newStatus);
        return offerRepository.save(offer);
    }

    private boolean canUpdateOfferStatus(Offer offer, String userId, OfferStatus newStatus) {
        // Firma może wycofać ofertę
        if (offer.getCompanyUserId().equals(userId) && 
            newStatus == OfferStatus.WITHDRAWN) {
            return true;
        }
        
        // Kandydat może zaakceptować lub odrzucić ofertę
        if (offer.getCandidateUserId().equals(userId) && 
            (newStatus == OfferStatus.ACCEPTED || newStatus == OfferStatus.REJECTED)) {
            return true;
        }
        
        return false;
    }

    public void deleteOfferById(String id, String userId) {
        Offer offer = findOfferById(id);
        
        // Tylko firma, która złożyła ofertę może ją usunąć
        if (!offer.getCompanyUserId().equals(userId)) {
            throw new IllegalArgumentException("Only the company that made the offer can delete it");
        }
        
        offerRepository.deleteById(id);
    }

    protected Offer findOfferById(String id) {
        return offerRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Offer not found"));
    }

    private UserDto getUserById(String id) {
        return Optional.ofNullable(userServiceClient.getUserById(id).getBody())
                .orElseThrow(() -> new NotFoundException("User not found"));
    }
}
