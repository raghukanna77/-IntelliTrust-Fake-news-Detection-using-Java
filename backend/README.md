# IntelliTrust Backend

Spring Boot backend for IntelliTrust fake news detection system.

## Quick Start

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run
```

## Configuration

Update `src/main/resources/application.properties`:

```properties
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD
```

## Database Setup

```bash
mysql -u root -p intellitrust_db < schema.sql
```

## API Documentation

Server runs on: `http://localhost:8080`

### Endpoints

- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `POST /api/news/analyze` - Analyze news (Protected)
- `GET /api/news/history` - Get history (Protected)
- `GET /api/admin/*` - Admin endpoints (Admin only)

## Technologies

- Java 17
- Spring Boot 3.2.0
- Spring Security (JWT)
- MySQL
- Hibernate/JPA
- Maven
