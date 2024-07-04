package com.gride29.jobservice.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import redis.clients.jedis.Jedis;

@Configuration
public class JedisConfig {

    @Value("${jedis.host}")
    private String jedisHost;

    @Value("${jedis.password}")
    private String jedisPassword;

    @Bean
    public Jedis jedis() {
        Jedis jedis = new Jedis(jedisHost, 6379, true);
        jedis.auth(jedisPassword);
        return jedis;
    }
}
