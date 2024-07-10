package com.gride29.notificationservice.email.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
@ComponentScan(basePackages = "com.com.gride29.notificationservice.email")
@ConfigurationProperties(prefix = "mailgun.email-sender")
@Getter
@Setter
public class EmailSenderConfiguration {
    @Value("${mailgun.email-sender.api-key}")
    private String apiKey;

    @Getter
    @Value("${mailgun.email-sender.messages-url}")
    private String messagesUrl;

    private String defaultSubject;
    private String defaultSenderEmailAddress;
    private String defaultSenderName;
    private Set<String> defaultRecipients;
}