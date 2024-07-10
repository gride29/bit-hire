package com.gride29.notificationservice.email.exc;

public class NoRecipientsException extends EmailException {
    public NoRecipientsException() {
        super("No email recipients provided.");
    }
}
