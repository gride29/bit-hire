package com.gride29.notificationservice.email.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmailRequest {
    private String senderName;
    private String senderEmailAddress;
    private String recipient;
    private String subject;
    private String body;
}