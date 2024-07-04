package com.gride29.jobservice.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import redis.clients.jedis.Jedis;

import java.time.Instant;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class TimerService {

    private final Jedis jedis;
    private final Map<String, Long> timers = new ConcurrentHashMap<>();

    @Autowired
    public TimerService(Jedis jedis) {
        this.jedis = jedis;
    }

    public void startTimer(String submissionId) {
        long endTime = Instant.now().getEpochSecond() + 3600;
        timers.put(submissionId, endTime);
        jedis.set(submissionId, String.valueOf(endTime));
    }

    public int getTimer(String submissionId) {
        Long endTime = timers.get(submissionId);
        if (endTime == null) {
            String endTimeStr = jedis.get(submissionId);
            if (endTimeStr == null) {
                return 3600; // Default to 1 hour if no timer is set
            }
            endTime = Long.parseLong(endTimeStr);
            timers.put(submissionId, endTime);
        }
        long currentTime = Instant.now().getEpochSecond();
        return (int) Math.max(endTime - currentTime, 0);
    }

    @Scheduled(fixedRate = 60000)
    public void syncTimersToRedis() {
        long currentTime = Instant.now().getEpochSecond();
        for (Map.Entry<String, Long> entry : timers.entrySet()) {
            String submissionId = entry.getKey();
            Long endTime = entry.getValue();
            if (endTime > currentTime) {
                jedis.set(submissionId, String.valueOf(endTime));
            }
        }
        timers.clear(); // Clear the in-memory timers after syncing to Redis
    }
}