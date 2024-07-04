package com.gride29.jobservice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.gride29.jobservice.service.TimerService;

@RestController
@RequestMapping("/v1/job-service/timer")
public class TimerController {

    private final TimerService timerService;

    @Autowired
    public TimerController(TimerService timerService) {
        this.timerService = timerService;
    }

    @GetMapping("/start")
    public void startTimer(@RequestParam String submissionId) {
        timerService.startTimer(submissionId);
    }

    @GetMapping("/{submissionId}")
    public int getTimer(@PathVariable String submissionId) {
        return timerService.getTimer(submissionId);
    }
}
