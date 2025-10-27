FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY pom.xml ./
COPY src ./src
RUN apk add --no-cache maven && mvn -q -f pom.xml -DskipTests package
EXPOSE 8080
ENTRYPOINT ["java","-jar","target/catalog-service-0.0.1-SNAPSHOT.jar"]
