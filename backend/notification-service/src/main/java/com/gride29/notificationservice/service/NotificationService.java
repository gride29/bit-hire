package com.gride29.notificationservice.service;

import com.gride29.notificationservice.email.MailgunEmailSender;
import com.gride29.notificationservice.email.exc.EmailException;
import com.gride29.notificationservice.email.model.Email;
import com.gride29.notificationservice.email.model.MailgunResponse;
import com.gride29.notificationservice.email.proc.EmailBuilder;
import com.gride29.notificationservice.email.request.EmailRequest;
import com.gride29.notificationservice.model.Notification;
import com.gride29.notificationservice.model.SubmissionNotification;
import com.gride29.notificationservice.repository.NotificationRepository;
import com.gride29.notificationservice.repository.SubmissionNotificationRepository;
import com.gride29.notificationservice.request.SendNotificationRequest;
import com.gride29.notificationservice.request.SendSubmissionNotificationRequest;
import com.gride29.notificationservice.request.SendTaskAssignmentNotificationRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository notificationRepository;
    private final SubmissionNotificationRepository submissionNotificationRepository;
    private final EmailBuilder emailBuilder;
    private final MailgunEmailSender emailSender;

    public void save(SendNotificationRequest request) {
        var notification = Notification.builder()
                .id(UUID.randomUUID().toString())
                .userId(request.getUserId())
                .offerId(request.getOfferId())
                .message(request.getMessage())
                .build();
        notificationRepository.save(notification);
    }

    public void saveSubmissionNotification(SendSubmissionNotificationRequest request) {
        SubmissionNotification notification = SubmissionNotification.builder()
                .submissionId(request.getSubmissionId())
                .jobId(request.getJobId())
                .userId(request.getUserId())
                .message(request.getMessage())
                .build();
        submissionNotificationRepository.save(notification);
    }

    public MailgunResponse sendEmail(EmailRequest emailRequest) throws EmailException {
        Email email = emailBuilder.builder()
                .subject(emailRequest.getSubject())
                .body(emailRequest.getBody())
                .addRecipient(emailRequest.getRecipient())
                .sender(emailRequest.getSenderName(), emailRequest.getSenderEmailAddress())
                .build();

        return emailSender.sendEmail(email);
    }

    public void sendSubmissionNotificationEmail(SendSubmissionNotificationRequest request) throws EmailException {
        String subject = "Nowa aplikacja na stanowisko: " + request.getJobName();
        String body = String.format("Drogi %s,\n\nOtrzymałeś nową aplikację na stanowisko, które utworzyłeś: %s.\n\nSzczegóły aplikacji:\nImię i nazwisko: %s\nEmail: %s\nTelefon: %s\nLink do aplikacji: http://localhost:3000/submission/%s \n\nPozdrawiamy\nZespół Rekrutacyjny BitHire",
                request.getRecruiterName(), request.getJobName(), request.getCandidateName(), request.getCandidateEmail(), request.getCandidatePhone(), request.getSubmissionId());

        Email email = emailBuilder.builder()
                .subject(subject)
                .body(body)
                .addRecipient(request.getRecruiterEmail())
                .sender("Panel Rekrutacyjny", "panel@bithire.com")
                .build();

        emailSender.sendEmail(email);
    }

    public void sendTaskAssignmentNotificationEmail(SendTaskAssignmentNotificationRequest request) throws EmailException {
        String subject = "Nowe zadanie rekrutacyjne na stanowisko: " + request.getJobName();
        String body = String.format(
                "Drogi %s,\n\nOtrzymałeś nowe zadanie rekrutacyjne na stanowisko, na które aplikowałeś: %s.\n\n" +
                        "Link do zadania: http://localhost:3000/submission/%s" +
                        "\n\nPozdrawiamy\nZespół Rekrutacyjny BitHire",
                request.getCandidateName(), request.getJobName(), request.getSubmissionId()
        );

        Email email = emailBuilder.builder()
                .subject(subject)
                .body(body)
                .addRecipient(request.getCandidateEmail())
                .sender("Panel Rekrutacyjny", "panel@bithire.com")
                .build();

        emailSender.sendEmail(email);
    }

    public List<Notification> getAllByUserId(String id) {
        return notificationRepository.findAllByUserIdOrderByCreationTimestampDesc(id);
    }
}
