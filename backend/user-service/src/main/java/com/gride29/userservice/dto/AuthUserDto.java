package com.gride29.userservice.dto;

import com.gride29.userservice.enums.Role;
import lombok.Data;

@Data
public class AuthUserDto {
    private String id;
    private String username;
    private String password;
    private Role role;
    private String email;
}