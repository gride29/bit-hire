package com.gride29.userservice.controller;

import com.gride29.userservice.dto.AuthUserDto;
import com.gride29.userservice.dto.SubmissionDto;
import com.gride29.userservice.dto.UserCompanyDto;
import com.gride29.userservice.dto.UserDto;
import com.gride29.userservice.request.RegisterRequest;
import com.gride29.userservice.request.UserUpdateRequest;
import com.gride29.userservice.service.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/v1/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;
    private final ModelMapper modelMapper;

    @PostMapping("/save")
    public ResponseEntity<UserDto> save(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(modelMapper.map(userService.saveUser(request), UserDto.class));
    }

    @GetMapping("/getAll")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDto>> getAll() {
        return ResponseEntity.ok(userService.getAll().stream()
                .map(user -> modelMapper.map(user, UserDto.class)).toList());
    }

    @GetMapping("/getUserById/{id}")
    public ResponseEntity<UserDto> getUserById(@PathVariable String id) {
        return ResponseEntity.ok(modelMapper.map(userService.getUserById(id), UserDto.class));
    }

    @GetMapping("/getUserCompany/{id}")
    public ResponseEntity<UserCompanyDto> getUserCompany(@PathVariable String id) {
        return ResponseEntity.ok(userService.getUserCompany(id));
    }

    @GetMapping("/getAllCompanyUsers")
    public ResponseEntity<List<UserDto>> getAllCompanyUsers() {
        return ResponseEntity.ok(userService.getAllCompanyUsers().stream()
                .map(user -> modelMapper.map(user, UserDto.class)).toList());
    }

    @GetMapping("/getUserSubmissions/{id}")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#id).username == authentication.name")
    public ResponseEntity<List<SubmissionDto>> getUserSubmissions(@PathVariable String id) {
        return ResponseEntity.ok(userService.getSubmissionsByUserId(id));
    }

    @GetMapping("/getUserByEmail/{email}")
    public ResponseEntity<UserDto> getUserByEmail(@PathVariable String email) {
        return ResponseEntity.ok(modelMapper.map(userService.getUserByEmail(email), UserDto.class));
    }

    @GetMapping("/getUserByUsername/{username}")
    public ResponseEntity<AuthUserDto> getUserByUsername(@PathVariable String username) {
        return ResponseEntity.ok(modelMapper.map(userService.getUserByUsername(username), AuthUserDto.class));
    }

    @GetMapping("/getByUsername/{username}")
    public ResponseEntity<UserDto> getByUsername(@PathVariable String username) {
        return ResponseEntity.ok(modelMapper.map(userService.getUserByUsername(username), UserDto.class));
    }

    @PutMapping("/update")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#request.id).username == authentication.name")
    public ResponseEntity<UserDto> updateUserById(@Valid @RequestBody UserUpdateRequest request) {
        return ResponseEntity.ok(modelMapper.map(userService.updateUserById(request), UserDto.class));
    }

    @PutMapping("/updateCompanyDetails")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#request.id).username == authentication.name")
    public ResponseEntity<UserDto> updateCompanyDetails(@Valid @RequestBody UserUpdateRequest request) {
        return ResponseEntity.ok(modelMapper.map(userService.updateCompanyDetails(request), UserDto.class));
    }

    @DeleteMapping("/deleteUserById/{id}")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#id).username == authentication.name")
    public ResponseEntity<Void> deleteUserById(@PathVariable String id) {
        userService.deleteUserById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/isCompanyUser/{username}")
    public ResponseEntity<Boolean> isCompanyUser(@PathVariable String username) {
        return ResponseEntity.ok(userService.isCompanyUser(username));
    }

    @PostMapping("/getUsersByIds")
    public ResponseEntity<List<UserCompanyDto>> getUsersByIds(@RequestBody List<String> ids) {
        return ResponseEntity.ok(userService.getUsersByIds(ids));
    }

    @GetMapping("/{userId}/favorites")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#userId).username == authentication.name")
    public List<String> getFavorites(@PathVariable String userId) {
        return userService.getFavorites(userId);
    }

    @GetMapping("/{userId}/favorites/{jobId}")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#userId).username == authentication.name")
    public ResponseEntity<Void> addFavorite(@PathVariable String userId, @PathVariable String jobId) {
        userService.addFavorite(userId, jobId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{userId}/favorites/{jobId}")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#userId).username == authentication.name")
    public ResponseEntity<Void> removeFavorite(@PathVariable String userId, @PathVariable String jobId) {
        userService.removeFavorite(userId, jobId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{userId}/submissions/{submissionId}")
    @PreAuthorize("hasRole('ADMIN') or @userService.getUserById(#userId).username == authentication.name")
    public ResponseEntity<Void> removeUserSubmission(@PathVariable String userId, @PathVariable String submissionId) {
        userService.removeSubmissionFromUser(userId, submissionId);
        return ResponseEntity.ok().build();
    }
}
