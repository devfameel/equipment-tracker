# EyeROV Equipment Tracker

A full-stack equipment management web application developed using **Java Spring Boot, React, and Microsoft SQL Server**. The system allows users to manage equipment records, organize equipment types, track equipment status, and receive real-time updates.

## 1. Project Overview

EyeROV Equipment Tracker provides a centralized platform for managing equipment information.

Users can register and log in, manage equipment records, organize equipment types, update equipment status, and monitor changes through real-time notifications.

## 2. Technologies Used

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate ORM
- Spring Web
- Spring WebSocket
- Maven
- BCrypt Password Hashing

### Frontend
- React
- JavaScript
- Vite
- Axios
- React Router
- STOMP.js
- SockJS
- CSS

### Database
- Microsoft SQL Server
- SQL

## 3. Key Features

### User Authentication
- User registration and login
- User logout
- Password hashing using BCrypt
- Session-based authentication
- Protected application pages

### Equipment Management
- Add new equipment
- View equipment records
- Update equipment information
- Delete equipment records
- Assign equipment types
- Track equipment status

### Equipment Type Management
- Create equipment types
- View equipment types
- Update equipment types
- Delete equipment types

### Real-Time Updates
- WebSocket integration
- STOMP messaging
- Real-time equipment updates
- Real-time equipment type updates

## 4. Database Structure

**Database Name:** `portfolio_db`

The application uses Microsoft SQL Server for storing user accounts, equipment information, and equipment categories.

### 4.1 User Table (`app_user`)

Stores registered user information.

| Column | Description |
|---|---|
| id | Primary key |
| full_name | User's full name |
| email | User email address |
| password | BCrypt-hashed password |

### 4.2 Equipment Type Table (`equipment_type`)

Stores equipment categories.

| Column | Description |
|---|---|
| id | Primary key |
| type_name | Equipment type name |

### 4.3 Equipment Table (`equipment`)

Stores equipment details.

| Column | Description |
|---|---|
| id | Primary key |
| equipment_name | Equipment name |
| equipment_type_id | Foreign key referencing equipment type |
| status | Current equipment status |

### Equipment Status

The application supports the following equipment statuses:

- `AVAILABLE`
- `IN_USE`
- `MAINTENANCE`

### Entity Relationship

```text
+----------------------+
|       app_user       |
+----------------------+
| id (PK)              |
| full_name            |
| email                |
| password             |
+----------------------+


+----------------------+       +----------------------+
|    equipment_type    |       |      equipment       |
+----------------------+       +----------------------+
| id (PK)              | 1 --- *| id (PK)              |
| type_name            |       | equipment_name       |
+----------------------+       | equipment_type_id FK |
                               | status               |
                               +----------------------+
```

**Relationship:**
- One equipment type can be associated with multiple equipment records.
- Each equipment record belongs to one equipment type.
- User accounts are maintained separately.

*Note: The table and column names above describe the logical data model. Actual SQL Server names depend on the JPA entity mappings and Hibernate naming strategy.*

## 5. Project Structure

```text
Equipment-Tracker/
│
├── equipmenttracker/                  # Spring Boot Backend
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/eyerov/equipmenttracker/
│   │       │       ├── config/
│   │       │       ├── controllers/
│   │       │       ├── dtos/
│   │       │       ├── entity/
│   │       │       ├── enums/
│   │       │       ├── exceptions/
│   │       │       ├── repository/
│   │       │       ├── security/
│   │       │       └── services/
│   │       └── resources/
│   │
│   ├── pom.xml
│   └── mvnw
│
├── equipment-tracker-frontend/         # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## 6. API Information

**Backend Base URL:**

```text
http://localhost:8080/api
```

### Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve the current user |
| POST | `/api/auth/logout` | Log out the current user |

Equipment and equipment-type endpoints are implemented in their respective REST controllers.

## 7. WebSocket Configuration

The application uses WebSocket and STOMP messaging to provide real-time updates.

**WebSocket Endpoint:**

```text
ws://localhost:8080/ws
```

**STOMP Topics:**

```text
/topic/equipment-updates
/topic/equipment-type-updates
```

The frontend subscribes to these topics to receive equipment and equipment-type updates.

## 8. Running the Project Locally

### Prerequisites

Install the following software:

- Java Development Kit (JDK) 17
- Maven (or use the included Maven Wrapper)
- Node.js and npm
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)
- Visual Studio Code or IntelliJ IDEA

### Step 1: Clone the Repository

```bash
git clone https://github.com/devfameel/equipment-tracker.git
```

Navigate into the project:

```bash
cd equipment-tracker
```

### Step 2: Configure the Database

Create a database named:

```sql
CREATE DATABASE portfolio_db;
```

Configure your database connection in:

`equipmenttracker/src/main/resources/application.properties`

Example:

```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=portfolio_db;encrypt=true;trustServerCertificate=true
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.microsoft.sqlserver.jdbc.SQLServerDriver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.open-in-view=false
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.SQLServerDialect
```

Set `DB_USERNAME` and `DB_PASSWORD` as environment variables using your own SQL Server credentials.

For Windows PowerShell:

```powershell
$env:DB_USERNAME="your_sql_server_username"
$env:DB_PASSWORD="your_sql_server_password"
```

Hibernate is configured to update the database schema automatically when the application starts.

### Step 3: Run the Backend

Open a terminal:

```powershell
cd equipmenttracker
```

Run the Spring Boot application using the Maven Wrapper:

```powershell
.\mvnw.cmd spring-boot:run
```

Alternatively, open the backend project in IntelliJ IDEA and run:

`EquipmenttrackerApplication.java`

Backend URL:

```text
http://localhost:8080
```

### Step 4: Run the Frontend

Open another terminal:

```powershell
cd equipment-tracker-frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 9. Application URLs

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Login Page | http://localhost:5173/login |
| Backend | http://localhost:8080 |
| Authentication API | http://localhost:8080/api/auth |
| WebSocket | ws://localhost:8080/ws |

## 10. Security Notes

- Passwords are hashed using BCrypt before storage.
- Database credentials should be configured through environment variables.
- Authentication uses HTTP sessions.
- CSRF protection is disabled in the current development configuration. Production deployment requires appropriate CSRF protection.
- WebSocket authentication and authorization should be reviewed before production deployment.

## 11. Author

**Project Name:** EyeROV Equipment Tracker

**Project Type:** Full-Stack Web Application

**Backend:** Java Spring Boot

**Frontend:** React

**Database:** Microsoft SQL Server

**Version Control:** Git and GitHub

**GitHub Repository:** https://github.com/devfameel/equipment-tracker