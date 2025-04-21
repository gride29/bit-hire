package com.gride29.jobservice.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.gride29.jobservice.enums.OfferStatus;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class OfferDto {
    private String id;
    private String companyUserId;
    private String candidateUserId;
    private String submissionId;
    private int salary;
    private String position;
    private String description;
    private OfferStatus status;
}
