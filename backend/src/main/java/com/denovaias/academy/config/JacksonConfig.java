package com.denovaias.academy.config;

import com.fasterxml.jackson.core.StreamReadConstraints;
import org.springframework.boot.autoconfigure.jackson.Jackson2ObjectMapperBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Raises Jackson's maximum JSON string length from the 20M char default to 50M chars
 * so base64 data URLs for videos up to 20 MB (~28M chars) can be deserialized cleanly.
 */
@Configuration
public class JacksonConfig {

    private static final int MAX_JSON_STRING_LENGTH = 50_000_000;

    @Bean
    public Jackson2ObjectMapperBuilderCustomizer streamReadConstraintsCustomizer() {
        return builder -> builder.postConfigurer(objectMapper ->
            objectMapper.getFactory().setStreamReadConstraints(
                StreamReadConstraints.builder()
                    .maxStringLength(MAX_JSON_STRING_LENGTH)
                    .build()
            )
        );
    }
}
