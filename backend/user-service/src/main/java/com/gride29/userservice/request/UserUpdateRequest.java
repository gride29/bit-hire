package com.gride29.userservice.request;

import com.gride29.userservice.model.CompanyDetails;
import com.gride29.userservice.model.UserDetails;
import lombok.Data;

import javax.validation.constraints.NotBlank;

@Data
public class UserUpdateRequest {
    @NotBlank(message = "Id is required")
    private String id;
    private String username;
    private String email;
    private String password;
    private UserDetails userDetails;
    private CompanyDetails companyDetails;
}
