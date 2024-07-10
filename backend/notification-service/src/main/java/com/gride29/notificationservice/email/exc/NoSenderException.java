package com.gride29.notificationservice.email.exc;

public class NoSenderException extends EmailException {
    public NoSenderException() {
        super("No email sender provided.");
    }
}