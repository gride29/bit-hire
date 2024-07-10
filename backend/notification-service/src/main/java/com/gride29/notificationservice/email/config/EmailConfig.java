package com.gride29.notificationservice.email.config;

import com.gride29.notificationservice.email.EmailSender;
import com.gride29.notificationservice.email.MailgunEmailSender;
import com.gride29.notificationservice.email.proc.EmailBuilder;
import com.gride29.notificationservice.email.proc.EmailValidator;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class EmailConfig {

//    @Bean
//    public EmailBuilder emailBuilder(EmailSenderConfiguration configuration) {
//        return new EmailBuilder(configuration);
//    }
//
//    @Bean
//    public EmailSender emailSender(EmailSenderConfiguration configuration, EmailValidator emailValidator) {
//        return new MailgunEmailSender(configuration, emailValidator);
//    }
}
