package com.gride29.jobservice.controller;

import com.gride29.jobservice.service.TimerService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

public class TimerControllerTest {

    @Mock
    private TimerService timerService;

    private TimerController timerController;

    private MockMvc mockMvc;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        timerController = new TimerController(timerService);
        mockMvc = MockMvcBuilders.standaloneSetup(timerController).build();
    }

    @Test
    public void testStartTimer() throws Exception {
        String submissionId = "submission123";

        mockMvc.perform(get("/v1/job-service/timer/start")
                        .param("submissionId", submissionId))
                .andExpect(status().isOk());

        verify(timerService, times(1)).startTimer(submissionId);
    }

    @Test
    public void testGetTimer() throws Exception {
        String submissionId = "submission123";
        int timerValue = 3600;

        when(timerService.getTimer(submissionId)).thenReturn(timerValue);

        mockMvc.perform(get("/v1/job-service/timer/" + submissionId))
                .andExpect(status().isOk())
                .andExpect(content().string(String.valueOf(timerValue)));
    }
}

