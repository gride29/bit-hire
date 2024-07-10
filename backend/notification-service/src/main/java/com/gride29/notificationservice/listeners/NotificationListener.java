package com.gride29.notificationservice.listeners;

import com.gride29.notificationservice.email.exc.EmailException;
import com.gride29.notificationservice.request.SendNotificationRequest;
import com.gride29.notificationservice.request.SendSubmissionNotificationRequest;
import com.gride29.notificationservice.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.kafka.clients.consumer.ConsumerConfig;
import org.springframework.context.annotation.Bean;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.config.ConcurrentKafkaListenerContainerFactory;
import org.springframework.kafka.core.ConsumerFactory;
import org.springframework.kafka.core.DefaultKafkaConsumerFactory;
import org.springframework.kafka.support.serializer.ErrorHandlingDeserializer;
import org.springframework.kafka.support.serializer.JsonDeserializer;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationListener {
    private final NotificationService notificationService;

    @KafkaListener(topics = {"${spring.kafka.topic.name}"}, groupId = "${spring.kafka.consumer.group-id}")
    public void consume(final SendSubmissionNotificationRequest request) {
        log.info("Consumed message: {}", request.toString());
        notificationService.saveSubmissionNotification(request);
        try {
            notificationService.sendSubmissionNotificationEmail(request);
        } catch (EmailException e) {
            log.error("Failed to send email notification", e);
        }
    }

    @Bean
    public ConsumerFactory<String, SendSubmissionNotificationRequest> consumerFactory() {
        Map<String, Object> config = new HashMap<>();
        config.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, "localhost:9092");
        config.put(ConsumerConfig.GROUP_ID_CONFIG, "notification");
        config.put(JsonDeserializer.TRUSTED_PACKAGES, "com.gride29.notificationservice.request,com.gride29.jobservice.request.notification");
        config.put(JsonDeserializer.VALUE_DEFAULT_TYPE, "com.gride29.notificationservice.request.SendSubmissionNotificationRequest");
        config.put(JsonDeserializer.USE_TYPE_INFO_HEADERS, false);

        return new DefaultKafkaConsumerFactory<>(config, new ErrorHandlingDeserializer<>(new JsonDeserializer<>()), new ErrorHandlingDeserializer<>(new JsonDeserializer<>(SendSubmissionNotificationRequest.class)));
    }

    @Bean
    public ConcurrentKafkaListenerContainerFactory<String, SendSubmissionNotificationRequest> kafkaListenerContainerFactory() {
        ConcurrentKafkaListenerContainerFactory<String, SendSubmissionNotificationRequest> factory = new ConcurrentKafkaListenerContainerFactory<>();
        factory.setConsumerFactory(consumerFactory());
        return factory;
    }
}