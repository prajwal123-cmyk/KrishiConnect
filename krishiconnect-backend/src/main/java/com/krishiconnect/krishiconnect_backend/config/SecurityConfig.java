
package com.krishiconnect.krishiconnect_backend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .cors(cors ->
                cors.configurationSource(corsConfigurationSource())
            )

            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // Allow OPTIONS requests
                .requestMatchers(
                    HttpMethod.OPTIONS, "/**"
                ).permitAll()

                // Public registration and login APIs
                .requestMatchers(
                    "/",
                    "/api/farmers/register",
                    "/api/farmers/login",
                    "/api/customers/register",
                    "/api/customers/login",
                    "/api/admin/login"
                ).permitAll()

                // Payment flows are customer-only
                .requestMatchers(
                    "/api/create-order",
                    "/api/verify-payment"
                ).hasRole("CUSTOMER")

                // Public marketplace product APIs
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/products/all",
                    "/api/products/category/**",
                    "/api/products/search"
                ).permitAll()

                // Public product reviews
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/reviews/product/**"
                ).permitAll()

                // Only customers can add, update or delete reviews
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/reviews/**"
                ).hasRole("CUSTOMER")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/reviews/**"
                ).hasRole("CUSTOMER")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/reviews/**"
                ).hasRole("CUSTOMER")

                // Admin-only APIs
                .requestMatchers(
                    "/api/admin/**",
                    "/api/orders/admin/**"
                ).hasRole("ADMIN")

                // Farmer-only APIs
                .requestMatchers(
                    "/api/farmers/profile/**",
                    "/api/products/add/**",
                    "/api/products/farmer/**",
                    "/api/products/update/**",
                    "/api/products/delete/**",
                    "/api/products/stock/**"
                ).hasRole("FARMER")

                // All remaining APIs require authentication
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            )

            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable());

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "OPTIONS"
            )
        );

        configuration.setAllowedHeaders(
            List.of("*")
        );

        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
            "/**",
            configuration
        );

        return source;
    }
}
