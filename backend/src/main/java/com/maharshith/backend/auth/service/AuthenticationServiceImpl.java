package com.maharshith.backend.auth.service;

import com.maharshith.backend.auth.dto.LoginRequestDTO;
import com.maharshith.backend.auth.dto.LoginResponseDTO;
import com.maharshith.backend.auth.jwt.JwtService;
import com.maharshith.backend.auth.security.LoginRateLimiterService;
import com.maharshith.backend.exception.RateLimitExceededException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;

@Service
public class AuthenticationServiceImpl implements AuthenticationService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final LoginRateLimiterService rateLimiterService;

    public AuthenticationServiceImpl(
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            LoginRateLimiterService rateLimiterService
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.rateLimiterService = rateLimiterService;
    }

    @Override
    public LoginResponseDTO login(LoginRequestDTO request, String clientIp) {
        String normalizedEmail = request.getEmail() != null ? request.getEmail().trim().toLowerCase() : "";

        if (rateLimiterService.isBlocked(clientIp, normalizedEmail)) {
            throw new RateLimitExceededException("Too many failed login attempts. Please try again after 1 minute.");
        }

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            normalizedEmail,
                            request.getPassword()
                    )
            );

            rateLimiterService.recordSuccess(clientIp, normalizedEmail);
            String token = jwtService.generateToken(normalizedEmail);

            return new LoginResponseDTO(token);
        } catch (AuthenticationException e) {
            rateLimiterService.recordFailure(clientIp, normalizedEmail);
            throw e;
        }
    }
}
