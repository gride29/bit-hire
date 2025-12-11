package com.gride29.jobservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gride29.jobservice.dto.OfferDto;
import com.gride29.jobservice.enums.OfferStatus;
import com.gride29.jobservice.model.Offer;
import com.gride29.jobservice.request.offer.MakeAnOfferRequest;
import com.gride29.jobservice.service.OfferService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class OfferControllerTest {

    @Mock
    private OfferService offerService;

    @Mock
    private ModelMapper modelMapper;

    private OfferController offerController;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        offerController = new OfferController(offerService, modelMapper);
        mockMvc = MockMvcBuilders.standaloneSetup(offerController).build();
    }

    @Test
    public void testMakeOffer() throws Exception {
        MakeAnOfferRequest request = new MakeAnOfferRequest();
        request.setCompanyUserId("1");
        request.setCandidateUserId("2");
        request.setSubmissionId("sub1");
        request.setSalary(50000);
        request.setPosition("Senior Dev");
        request.setDescription("Great Job");

        Offer offer = mock(Offer.class);
        when(offer.getId()).thenReturn("1");
        OfferDto offerDto = new OfferDto();
        offerDto.setId("1");

        when(offerService.makeAnOffer(any(MakeAnOfferRequest.class))).thenReturn(offer);
        when(modelMapper.map(offer, OfferDto.class)).thenReturn(offerDto);

        mockMvc.perform(post("/v1/job-service/offer/make")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testGetOfferById() throws Exception {
        Offer offer = mock(Offer.class);
        when(offer.getId()).thenReturn("1");
        OfferDto offerDto = new OfferDto();
        offerDto.setId("1");

        when(offerService.getOfferById("1")).thenReturn(offer);
        when(modelMapper.map(offer, OfferDto.class)).thenReturn(offerDto);

        mockMvc.perform(get("/v1/job-service/offer/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testGetOffersByCompanyId() throws Exception {
        Offer offer = new Offer();
        OfferDto offerDto = new OfferDto();
        
        when(offerService.getOffersByCompanyId("1")).thenReturn(List.of(offer));
        when(modelMapper.map(offer, OfferDto.class)).thenReturn(offerDto);

        mockMvc.perform(get("/v1/job-service/offer/company/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testGetOffersByCandidateId() throws Exception {
        Offer offer = new Offer();
        OfferDto offerDto = new OfferDto();

        when(offerService.getOffersByCandidateId("1")).thenReturn(List.of(offer));
        when(modelMapper.map(offer, OfferDto.class)).thenReturn(offerDto);

        mockMvc.perform(get("/v1/job-service/offer/candidate/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    public void testUpdateOfferStatus() throws Exception {
        Offer offer = mock(Offer.class);
        when(offer.getId()).thenReturn("1");
        OfferDto offerDto = new OfferDto();
        offerDto.setId("1");

        when(offerService.updateOfferStatus(eq("1"), eq(OfferStatus.ACCEPTED), eq("testUser"))).thenReturn(offer);
        when(modelMapper.map(offer, OfferDto.class)).thenReturn(offerDto);

        mockMvc.perform(put("/v1/job-service/offer/1/status")
                        .param("status", "ACCEPTED")
                        .principal(() -> "testUser"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    public void testDeleteOffer() throws Exception {
        mockMvc.perform(delete("/v1/job-service/offer/1")
                        .principal(() -> "testUser"))
                .andExpect(status().isOk());

        verify(offerService).deleteOfferById(eq("1"), eq("testUser"));
    }
}
