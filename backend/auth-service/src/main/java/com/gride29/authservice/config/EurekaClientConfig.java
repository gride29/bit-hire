package com.gride29.authservice.config;

import org.springframework.cloud.netflix.eureka.EnableEurekaClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;

@Configuration
public class EurekaClientConfig {

    private final Environment environment;

    public EurekaClientConfig(Environment environment) {
        this.environment = environment;
    }

    @Bean
    public void logEurekaClientProperties() {
        String[] keys = {
                "eureka.instance.prefer-ip-address",
                "eureka.client.service-url.default-zone",
                "server.port",
                "application-title",
                "spring.application.name"
        };

        for (String key : keys) {
            String value = environment.getProperty(key);
            System.out.println("Eureka Client Property - " + key + ": " + value);
        }
    }
}
