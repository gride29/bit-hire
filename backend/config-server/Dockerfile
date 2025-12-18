# Use a base image with Maven to build the application
FROM maven:3.9-eclipse-temurin-17 AS build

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
FROM eclipse-temurin:17-jre

# Set the working directory
WORKDIR /opt/app

# Copy the JAR file from the build stage
COPY --from=build /app/target/config-server-0.0.1-SNAPSHOT.jar .

# Set the environment variable for the GitHub token
ARG BIT_HIRE_CONFIG_SERVER_TOKEN
ENV BIT_HIRE_CONFIG_SERVER_TOKEN=$BIT_HIRE_CONFIG_SERVER_TOKEN

# Set the command to run the Spring Boot application
CMD ["java", "-jar", "config-server-0.0.1-SNAPSHOT.jar"]