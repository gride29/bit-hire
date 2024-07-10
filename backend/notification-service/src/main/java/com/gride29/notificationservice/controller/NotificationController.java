package com.gride29.notificationservice.controller;

import com.gride29.notificationservice.email.EmailSender;
import com.gride29.notificationservice.email.MailgunEmailSender;
import com.gride29.notificationservice.email.exc.EmailException;
import com.gride29.notificationservice.email.model.Email;
import com.gride29.notificationservice.email.model.MailgunResponse;
import com.gride29.notificationservice.email.proc.EmailBuilder;
import com.gride29.notificationservice.email.request.EmailRequest;
import com.gride29.notificationservice.model.Notification;
import com.gride29.notificationservice.request.SendTaskAssignmentNotificationRequest;
import com.gride29.notificationservice.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/notification")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService notificationService;

    @GetMapping("/getAllByUserId/{userId}")
    public ResponseEntity<List<Notification>> getAllByUserId(@PathVariable String userId) {
        return ResponseEntity.ok(notificationService.getAllByUserId(userId));
    }

    @PostMapping("/sendEmail")
    public ResponseEntity<MailgunResponse> sendEmail(@RequestBody EmailRequest emailRequest) {
        try {
            MailgunResponse response = notificationService.sendEmail(emailRequest);
            return ResponseEntity.ok(response);
        } catch (EmailException e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    @PostMapping("/sendTaskAssignmentEmail")
    public ResponseEntity<Void> sendTaskAssignmentEmail(@RequestBody SendTaskAssignmentNotificationRequest request) {
        try {
            notificationService.sendTaskAssignmentNotificationEmail(request);
            return ResponseEntity.ok().build();
        } catch (EmailException e) {
            return ResponseEntity.status(500).build();
        }
    }
}