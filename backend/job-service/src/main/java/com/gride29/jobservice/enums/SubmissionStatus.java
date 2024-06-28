package com.gride29.jobservice.enums;

public enum SubmissionStatus {
    SUBMITTED,      // Initial status when submission is made
    UNDER_REVIEW,   // When the submission is being reviewed
    REJECTED,       // When the submission is rejected
    APPROVED,       // When the submission is approved
    ASSIGN_TASK,    // Status to allow the candidate to view the recruitment task
    TASK_OPENED,    // Status to indicate the recruitment task has been opened
    TASK_COMPLETED, // When the candidate has completed the recruitment task
    OFFERED,        // When an offer is made to the candidate
    HIRED,          // When the candidate is hired
    CLOSED          // When the submission process is closed
}
