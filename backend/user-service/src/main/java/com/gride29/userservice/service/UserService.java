package com.gride29.userservice.service;

import com.gride29.userservice.client.FileStorageClient;
import com.gride29.userservice.client.JobServiceClient;
import com.gride29.userservice.dto.JobDto;
import com.gride29.userservice.dto.SubmissionDto;
import com.gride29.userservice.dto.UserCompanyDto;
import com.gride29.userservice.enums.Active;
import com.gride29.userservice.enums.Role;
import com.gride29.userservice.exc.NotFoundException;
import com.gride29.userservice.model.CompanyDetails;
import com.gride29.userservice.model.User;
import com.gride29.userservice.model.UserDetails;
import com.gride29.userservice.repository.UserRepository;
import com.gride29.userservice.request.RegisterRequest;
import com.gride29.userservice.request.UserUpdateRequest;
import feign.FeignException;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final FileStorageClient fileStorageClient;
    private final ModelMapper modelMapper;
    private final JobServiceClient jobServiceClient;

    public User saveUser(RegisterRequest request) {
        User.UserBuilder userBuilder = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .email(request.getEmail())
                .role(Role.USER)
                .active(Active.ACTIVE);

        if (request.getNip() != null && request.getCompanyName() != null) {
            CompanyDetails companyDetails = CompanyDetails.builder()
                    .nip(request.getNip())
                    .companyName(request.getCompanyName())
                    .build();
            userBuilder.companyDetails(companyDetails);
        }

        User toSave = userBuilder.build();
        return userRepository.save(toSave);
    }

    public List<User> getAll() {
        return userRepository.findAllByActive(Active.ACTIVE);
    }

    public List<User> getAllCompanyUsers() {
        return userRepository.findAllByCompanyDetailsIsNotNull();
    }

    public User getUserById(String id) {
        return findUserById(id);
    }

    public UserCompanyDto getUserCompany(String id) {
        User user = findUserById(id);

        UserCompanyDto userCompanyDto = new UserCompanyDto();
        userCompanyDto.setId(user.getId());
        userCompanyDto.setUsername(user.getUsername());
        userCompanyDto.setEmail(user.getEmail());
        userCompanyDto.setCompanyName(user.getCompanyDetails().getCompanyName());
        userCompanyDto.setCompanyLogo(user.getUserDetails().getProfilePicture());

        return userCompanyDto;
    }

    public User getUserByEmail(String email) {
        return findUserByEmail(email);
    }

    public User getUserByUsername(String username) {
        return findUserByUsername(username);
    }

    public User updateUserById(UserUpdateRequest request) {
        User toUpdate = findUserById(request.getId());

        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            request.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        request.setUserDetails(updateUserDetails(toUpdate.getUserDetails(), request.getUserDetails()));
        modelMapper.map(request, toUpdate);

        return userRepository.save(toUpdate);
    }

    public User updateCompanyDetails(UserUpdateRequest request) {
        User toUpdate = findUserById(request.getId());

        CompanyDetails companyDetails = CompanyDetails.builder()
                .nip(request.getCompanyDetails().getNip())
                .companyName(request.getCompanyDetails().getCompanyName())
                .description(request.getCompanyDetails().getDescription())
                .location(request.getCompanyDetails().getLocation())
                .hardware(request.getCompanyDetails().getHardware())
                .technologies(request.getCompanyDetails().getTechnologies())
                .projects(request.getCompanyDetails().getProjects())
                .benefits(request.getCompanyDetails().getBenefits())
                .photos(request.getCompanyDetails().getPhotos())
                .build();

        toUpdate.setCompanyDetails(companyDetails);

        return userRepository.save(toUpdate);
    }

    public void deleteUserById(String id) {
        User toDelete = findUserById(id);
        toDelete.setActive(Active.INACTIVE);
        userRepository.save(toDelete);
    }

    protected User findUserById(String id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User not found"));
    }

    protected User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new NotFoundException("User not found"));
    }

    protected User findUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("User not found"));
    }

    private UserDetails updateUserDetails(UserDetails toUpdate, UserDetails request) {
        toUpdate = toUpdate == null ? new UserDetails() : toUpdate;

        modelMapper.map(request, toUpdate);

        return toUpdate;
    }

    public boolean isCompanyUser(String username) {
        User user = findUserByUsername(username);
        return user.getCompanyDetails() != null && user.getCompanyDetails().getNip() != null;
    }

    public List<UserCompanyDto> getUsersByIds(List<String> ids) {
        return userRepository.findAllById(ids).stream()
                .map(user -> {
                    UserCompanyDto dto = new UserCompanyDto();
                    dto.setId(user.getId());
                    dto.setUsername(user.getUsername());
                    dto.setEmail(user.getEmail());
                    if (user.getCompanyDetails() != null) {
                        dto.setCompanyName(user.getCompanyDetails().getCompanyName());
                    }
                    if (user.getUserDetails() != null) {
                        dto.setCompanyLogo(user.getUserDetails().getProfilePicture());
                    }
                    return dto;
                })
                .toList();
    }

    public List<String> getFavorites(String userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        return user.getFavorites();
    }

    public void addFavorite(String userId, String jobId) {
        User user = getUserById(userId);
        List<String> favorites = user.getFavorites();

        if (!favorites.contains(jobId)) {
            JobDto job = Optional.ofNullable(jobServiceClient.getJobById(jobId).getBody())
                    .orElseThrow(() -> new NotFoundException("Job not found"));

            if (job != null) {
                favorites.add(jobId);
            }
        }

        userRepository.save(user);
    }

    public void removeFavorite(String userId, String jobId) {
        User user = getUserById(userId);
        List<String> favorites = user.getFavorites();
        favorites.remove(jobId);
        userRepository.save(user);
    }

    public List<SubmissionDto> getSubmissionsByUserId(String userId) {
        return userRepository.findById(userId)
                .map(User::getSubmissions)
                .map(submissions -> {
                    List<SubmissionDto> submissionDtos = new ArrayList<>();
                    for (String submissionId : submissions) {
                        try {
                            SubmissionDto submissionDto = jobServiceClient.getSubmissionByIdOrNull(submissionId).getBody();
                            if (submissionDto != null) {
                                submissionDtos.add(submissionDto);
                            }
                        } catch (FeignException.NotFound e) {
                            // Submission not found, ignore it
                        } catch (Exception e) {
                            // Handle other exceptions if necessary
                        }
                    }
                    return submissionDtos;
                })
                .orElseThrow(() -> new NotFoundException("User not found with ID: " + userId));
    }

    @Transactional
    public void addSubmissionToUser(String userId, String submissionId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found with ID: " + userId));

        if (user.getSubmissions() == null) {
            user.setSubmissions(new ArrayList<>());
        }

        user.getSubmissions().add(submissionId);

        userRepository.save(user);
    }

    @Transactional
    public void removeSubmissionFromUser(String userId, String submissionId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found with ID: " + userId));

        if (user.getSubmissions() != null) {
            user.getSubmissions().remove(submissionId);
        }

        userRepository.save(user);
    }
}