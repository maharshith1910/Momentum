package com.maharshith.backend.auth.security;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class LoginRateLimiterService {

    private static final int MAX_ATTEMPTS = 5;

    private final Cache<String, AtomicInteger> attemptsCache = Caffeine.newBuilder()
            .expireAfterWrite(1, TimeUnit.MINUTES)
            .build();

    private String buildKey(String ip, String email) {
        String safeIp = (ip == null || ip.isBlank()) ? "unknown" : ip.trim();
        String safeEmail = (email == null || email.isBlank()) ? "unknown" : email.trim().toLowerCase();
        return safeIp + ":" + safeEmail;
    }

    public boolean isBlocked(String ip, String email) {
        AtomicInteger attempts = attemptsCache.getIfPresent(buildKey(ip, email));
        return attempts != null && attempts.get() >= MAX_ATTEMPTS;
    }

    public void recordFailure(String ip, String email) {
        String key = buildKey(ip, email);
        AtomicInteger attempts = attemptsCache.get(key, k -> new AtomicInteger(0));
        if (attempts != null) {
            attempts.incrementAndGet();
        }
    }

    public void recordSuccess(String ip, String email) {
        attemptsCache.invalidate(buildKey(ip, email));
    }

    public void clearAll() {
        attemptsCache.invalidateAll();
    }
}
