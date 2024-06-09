package com.gride29.userservice.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.gride29.userservice.model.CompanyDetails;
import com.gride29.userservice.model.UserDetails;
import lombok.Data;

import java.util.List;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserDto {
    private String id;
    private String username;
    private String email;
    private UserDetails userDetails;
    private CompanyDetails companyDetails;
    private List<String> favorites;
    private List<String> submissions;
}
