# Multi-stage build for Java 17 Spring Boot microservice ms_user
# 1. Build stage uses Maven wrapper (no need for Maven pre-installed)
# 2. Runtime stage uses a small JRE image

# ---- Build Stage ----
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /workspace

# Copy Maven wrapper & pom first (leverage layer caching for dependency download)
COPY pom.xml mvnw .
COPY .mvn .mvn
# Pre-download dependencies (go offline). If it fails we still proceed with full build.
RUN chmod +x mvnw && ./mvnw -q -e -DskipTests dependency:go-offline || true

# Copy the full source
COPY src src

# Package the application (skip tests to speed container build; adjust if you want tests)
RUN ./mvnw -q -DskipTests package \
    && mkdir -p target/dependency \
    && (cd target && jar -xf *.jar) || true

# ---- Runtime Stage ----
FROM eclipse-temurin:17-jre-alpine
# Add a non-root user
RUN addgroup -S app && adduser -S app -G app
USER app
WORKDIR /app

# Copy the fat jar
COPY --from=build /workspace/target/*.jar app.jar

# (Optional) JVM runtime tuning via env vars
ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0 -XX:+HeapDumpOnOutOfMemoryError"

# Só metadado, port está em ms_user/src/main/application.properties
EXPOSE 8081

# Health check (adjust path if you add actuator)
# HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:8080/actuator/health || exit 1

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar /app/app.jar"]
