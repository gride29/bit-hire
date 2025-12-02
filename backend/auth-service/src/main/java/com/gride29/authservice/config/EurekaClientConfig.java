package com.gride29.authservice.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;

@Configuration
@Slf4j
public class EurekaClientConfig {

    private final Environment environment;

    public EurekaClientConfig(Environment environment) {
        this.environment = environment;
    }

    @Bean
    public boolean logEurekaClientProperties() {
        String[] keys = {
                "eureka.instance.prefer-ip-address",
                "eureka.client.service-url.default-zone",
                "server.port",
                "application-title",
                "spring.application.name"
        };

        for (String key : keys) {
            String value = environment.getProperty(key);
            log.info("Eureka Client Property - {}: {}", key, value);
        }

        return true;
    }
}
