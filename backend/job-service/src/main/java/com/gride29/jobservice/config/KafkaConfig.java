package com.gride29.jobservice.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaConfig {

    @Value("${spring.kafka.topic.notification.name}")
    private String notificationTopicName;

    @Value("${spring.kafka.topic.submission.name}")
    private String submissionTopicName;

    @Bean
    public NewTopic notificationTopic() {
        return TopicBuilder.name(notificationTopicName)
                .build();
    }

    @Bean
    public NewTopic submissionTopic() {
        return TopicBuilder.name(submissionTopicName)
                .build();
    }
}