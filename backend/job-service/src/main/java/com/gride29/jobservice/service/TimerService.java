package com.gride29.jobservice.service;

import com.gride29.jobservice.model.Timer;
import com.gride29.jobservice.repository.TimerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class TimerService {

    private final TimerRepository timerRepository;
    private final ConcurrentHashMap<String, Long> timers = new ConcurrentHashMap<>();

    public void startTimer(String submissionId) {
        long endTime = Instant.now().getEpochSecond() + 3600;

        // Save to memory and database
        timers.put(submissionId, endTime);
        Timer timer = Timer.builder()
                .submissionId(submissionId)
                .endTime(endTime)
                .build();
        timerRepository.save(timer);
    }

    public int getTimer(String submissionId) {
        Long endTime = timers.get(submissionId);

        if (endTime == null) {
            // Load from database if not in memory
            endTime = timerRepository.findById(submissionId)
                    .map(Timer::getEndTime)
                    .orElse(Instant.now().getEpochSecond() + 3600); // Default to 1 hour

            timers.put(submissionId, endTime);
        }

        long currentTime = Instant.now().getEpochSecond();
        return (int) Math.max(endTime - currentTime, 0);
    }

    @Scheduled(fixedRate = 60000)
    public void syncTimersToDatabase() {
        long currentTime = Instant.now().getEpochSecond();

        timers.forEach((submissionId, endTime) -> {
            if (endTime > currentTime) {
                Timer timer = Timer.builder()
                        .submissionId(submissionId)
                        .endTime(endTime)
                        .build();
                timerRepository.save(timer);
            }
        });

        timers.clear(); // Clear in-memory timers after syncing
    }
}
