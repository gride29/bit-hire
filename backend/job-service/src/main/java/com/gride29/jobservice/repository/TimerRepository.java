package com.gride29.jobservice.repository;

import com.gride29.jobservice.model.Timer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimerRepository extends JpaRepository<Timer, String> {
}
