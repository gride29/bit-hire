package com.gride29.jobservice.service;

import com.gride29.jobservice.client.UserServiceClient;
import com.gride29.jobservice.dto.UserDto;
import com.gride29.jobservice.enums.OfferStatus;
import com.gride29.jobservice.model.Offer;
import com.gride29.jobservice.model.Submission;
import com.gride29.jobservice.repository.OfferRepository;
import com.gride29.jobservice.repository.SubmissionRepository;
import com.gride29.jobservice.request.notification.SendNotificationRequest;
import com.gride29.jobservice.request.offer.MakeAnOfferRequest;
import org.apache.kafka.clients.admin.NewTopic;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.core.KafkaTemplate;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

public class OfferServiceTest {

    @Mock
    private OfferRepository offerRepository;

    @Mock
    private SubmissionRepository submissionRepository;

    @Mock
    private SubmissionService submissionService;

    @Mock
    private UserServiceClient userServiceClient;

    @Mock
    private KafkaTemplate<String, SendNotificationRequest> kafkaTemplate;

    @Mock
    private NewTopic notificationTopic;

    @Mock
    private ModelMapper modelMapper;

    private OfferService offerService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        when(notificationTopic.name()).thenReturn("notification-topic");
        offerService = new OfferService(
                offerRepository,
                submissionRepository,
                submissionService,
                userServiceClient,
                kafkaTemplate,
                notificationTopic,
                modelMapper
        );
    }

    @Test
    public void testMakeAnOffer() {
        MakeAnOfferRequest request = new MakeAnOfferRequest();
        request.setCompanyUserId("company1");
        request.setCandidateUserId("candidate1");
        request.setSubmissionId("sub1");
        request.setSalary(10000);
        request.setPosition("Dev");
        request.setDescription("Job Description");

        UserDto company = new UserDto();
        company.setId("company1");
        company.setCompanyName("Company ABC");

        UserDto candidate = new UserDto();
        candidate.setId("candidate1");

        Submission submission = mock(Submission.class);
        when(submission.getId()).thenReturn("sub1");
        when(submission.getUserId()).thenReturn("candidate1");

        Offer offer = mock(Offer.class);
        when(offer.getId()).thenReturn("offer1");

        when(userServiceClient.getUserById("company1")).thenReturn(ResponseEntity.ok(company));
        when(userServiceClient.getUserById("candidate1")).thenReturn(ResponseEntity.ok(candidate));
        when(submissionRepository.findById("sub1")).thenReturn(Optional.of(submission));
        when(offerRepository.save(any(Offer.class))).thenReturn(offer);

        Offer result = offerService.makeAnOffer(request);

        assertNotNull(result);
        verify(kafkaTemplate, times(1)).send(eq("notification-topic"), any(SendNotificationRequest.class));
        verify(offerRepository, times(1)).save(any(Offer.class));
    }

    @Test
    public void testGetOfferById() {
        Offer offer = new Offer();
        when(offerRepository.findById("1")).thenReturn(Optional.of(offer));

        Offer result = offerService.getOfferById("1");

        assertNotNull(result);
    }

    @Test
    public void testUpdateOfferStatus_Authorized() {
        Offer offer = new Offer();
        offer.setCompanyUserId("company1");
        offer.setCandidateUserId("candidate1");
        offer.setStatus(OfferStatus.PENDING);

        when(offerRepository.findById("1")).thenReturn(Optional.of(offer));
        when(offerRepository.save(offer)).thenReturn(offer);

        Offer result = offerService.updateOfferStatus("1", OfferStatus.WITHDRAWN, "company1");
        assertEquals(OfferStatus.WITHDRAWN, result.getStatus());
    }

    @Test
    public void testUpdateOfferStatus_Unauthorized() {
        Offer offer = new Offer();
        offer.setCompanyUserId("company1");
        offer.setCandidateUserId("candidate1");
        offer.setStatus(OfferStatus.PENDING);

        when(offerRepository.findById("1")).thenReturn(Optional.of(offer));

        assertThrows(IllegalArgumentException.class, () -> 
            offerService.updateOfferStatus("1", OfferStatus.ACCEPTED, "randomUser"));
    }

    @Test
    public void testDeleteOfferById() {
        Offer offer = new Offer();
        offer.setCompanyUserId("company1");

        when(offerRepository.findById("1")).thenReturn(Optional.of(offer));

        offerService.deleteOfferById("1", "company1");

        verify(offerRepository, times(1)).deleteById("1");
    }
}
