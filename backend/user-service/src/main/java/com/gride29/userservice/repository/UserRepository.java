package com.gride29.userservice.repository;

import com.gride29.userservice.enums.Active;
import com.gride29.userservice.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, String> {

    Optional<User> findByEmail(String email);

    Optional<User> findByUsername(String username);

    List<User> findAllByActive(Active active);

    List<User> findAllByCompanyDetailsIsNotNull();
}
