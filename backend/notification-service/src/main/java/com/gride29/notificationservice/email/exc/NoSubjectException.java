package com.gride29.notificationservice.email.exc;

public class NoSubjectException extends EmailException {
    public NoSubjectException() {
        super("No email subject provided.");
    }
}