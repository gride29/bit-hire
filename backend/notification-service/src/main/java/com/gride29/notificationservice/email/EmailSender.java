package com.gride29.notificationservice.email;

import com.gride29.notificationservice.email.model.Email;
import com.gride29.notificationservice.email.model.MailgunResponse;

import java.util.List;

public interface EmailSender {
    MailgunResponse sendEmail(Email email);
    List<MailgunResponse> sendEmails(List<Email> emails);
}