package com.gride29.jobservice.client;

import com.gride29.jobservice.dto.UserDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "user-service", path = "/v1/user")
public interface UserServiceClient {
    @GetMapping("/getUserById/{id}")
    ResponseEntity<UserDto> getUserById(@PathVariable String id);

    @GetMapping("/getUserCompany/{id}")
    ResponseEntity<UserDto> getUserCompany(@PathVariable String id);

    @GetMapping("/isCompanyUser/{username}")
    ResponseEntity<Boolean> isCompanyUser(@PathVariable String username);

    @GetMapping("/getByUsername/{username}")
    ResponseEntity<UserDto> getByUsername(@PathVariable String username);
}
