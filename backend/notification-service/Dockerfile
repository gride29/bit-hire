# Use a base image with Maven to build the application
FROM maven:3.8.4-openjdk-17 AS build

# Set the working directory
WORKDIR /app

# Copy the Maven project files
COPY pom.xml .

# Download the project dependencies
RUN mvn dependency:go-offline -B

# Copy the application source code
COPY src ./src

# Build the application
RUN mvn package -DskipTests

# Use a lightweight base image for the final image
FROM openjdk:17-jdk-slim

# Set the working directory
WORKDIR /opt/app

# Copy the JAR file from the build stage
COPY --from=build /app/target/notification-service-0.0.1-SNAPSHOT.jar .

# Set the environment variables for Mailgun
ARG MAILGUN_API_KEY
ENV MAILGUN_API_KEY=$MAILGUN_API_KEY

ARG MAILGUN_DOMAIN
ENV MAILGUN_DOMAIN=$MAILGUN_DOMAIN

# Set the command to run the Spring Boot application
CMD ["java", "-jar", "notification-service-0.0.1-SNAPSHOT.jar"]