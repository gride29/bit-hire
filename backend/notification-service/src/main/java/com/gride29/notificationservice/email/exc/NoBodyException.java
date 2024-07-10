package com.gride29.notificationservice.email.exc;

public class NoBodyException extends EmailException {
    public NoBodyException() {
        super("No email body provided.");
    }
}