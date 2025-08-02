FROM gradle:8-jdk21

WORKDIR /app

# Set up certs
COPY certs/ ./certs
RUN chmod +x ./certs/*.sh
RUN ./certs/java-install.sh

# Set up Gradle
COPY build.gradle .
COPY settings.gradle .
# Download dependencies
RUN gradle dependencies --no-daemon

COPY entrypoint.sh ./entrypoint.sh

# Copy source code last
COPY src/ ./src
RUN chmod +x ./entrypoint.sh

EXPOSE 5005
EXPOSE 8080