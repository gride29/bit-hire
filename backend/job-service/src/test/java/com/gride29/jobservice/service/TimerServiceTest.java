package com.gride29.jobservice.service;

import com.gride29.jobservice.model.Timer;
import com.gride29.jobservice.repository.TimerRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.Instant;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class TimerServiceTest {

    @Mock
    private TimerRepository timerRepository;

    @InjectMocks
    private TimerService timerService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testStartTimer() {
        timerService.startTimer("sub1");
        verify(timerRepository, times(1)).save(any(Timer.class));
    }

    @Test
    public void testGetTimer_InMemory() {
        timerService.startTimer("sub1");
        int timeLeft = timerService.getTimer("sub1");
        assertTrue(timeLeft > 0 && timeLeft <= 3600);
    }

    @Test
    public void testGetTimer_FromDb() {
        long endTime = Instant.now().getEpochSecond() + 1000;
        Timer timer = new Timer("sub1", endTime);
        
        when(timerRepository.findById("sub1")).thenReturn(Optional.of(timer));

        int timeLeft = timerService.getTimer("sub1");
        assertTrue(timeLeft > 0 && timeLeft <= 1000);
    }

    @Test
    public void testGetTimer_New() {
        when(timerRepository.findById("sub1")).thenReturn(Optional.empty());
        int timeLeft = timerService.getTimer("sub1");
        assertTrue(timeLeft > 0 && timeLeft <= 3600);
    }

    @Test
    public void testSyncTimersToDatabase() {
        timerService.startTimer("sub1");
        timerService.syncTimersToDatabase();
        
        verify(timerRepository, times(2)).save(any(Timer.class));
    }
}

