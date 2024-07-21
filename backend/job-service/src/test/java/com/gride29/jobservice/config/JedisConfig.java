package com.gride29.jobservice.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import redis.clients.jedis.Jedis;

@Configuration
@Profile("test")
public class JedisConfig {

    @Value("${jedis.test.host}")
    private String jedisHost;

    @Value("${jedis.test.password}")
    private String jedisPassword;

    @Bean
    public Jedis jedis() {
        Jedis jedis = new Jedis(jedisHost, 6379, true);
        jedis.auth(jedisPassword);
        return jedis;
    }
}
