package com.gride29.userservice.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.gride29.userservice.model.CompanyDetails;
import com.gride29.userservice.model.UserDetails;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserCompanyDto {
    private String id;
    private String username;
    private String email;
    private String companyName;
    private String companyLogo;
}
