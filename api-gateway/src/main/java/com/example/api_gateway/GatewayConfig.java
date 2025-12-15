package com.example.api_gateway;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {
    
    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
            .route("student-service", r -> r
                .path("/student-service/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://student-service"))
            .route("course-service", r -> r
                .path("/course-service/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://course-service"))
            .route("enrollment-service", r -> r
                .path("/enrollment-service/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://enrollment-service"))
            .route("grade-service", r -> r
                .path("/grade-service/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://grade-service"))
            .build();
    }
}