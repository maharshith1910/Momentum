# ── Stage 1: Build ──────────────────────────────────────────────
FROM maven:3.9-eclipse-temurin-21-alpine AS builder

WORKDIR /app

# Copy pom first — leverage Docker layer cache for dependency download
COPY pom.xml .
RUN mvn dependency:go-offline -q

# Copy source and build, skipping tests for production image
COPY src ./src
RUN mvn package -DskipTests -q

# ── Stage 2: Runtime ─────────────────────────────────────────────
FROM eclipse-temurin:21-jre-alpine AS runner

# Create non-root user for security
RUN addgroup -S momentum && adduser -S momentum -G momentum

WORKDIR /app

# Copy the built JAR
COPY --from=builder /app/target/*.jar app.jar

# Change ownership
RUN chown momentum:momentum app.jar

USER momentum

EXPOSE 8080

# JVM tuning: container-aware memory, reduce startup time
ENTRYPOINT ["java", \
    "-XX:+UseContainerSupport", \
    "-XX:MaxRAMPercentage=75.0", \
    "-Djava.security.egd=file:/dev/./urandom", \
    "-jar", "app.jar"]
