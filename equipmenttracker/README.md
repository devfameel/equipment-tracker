# EyeROV Equipment Tracker

A full-stack Equipment Management System built using **Java Spring Boot, React, Microsoft SQL Server, and Docker**. The application allows users to manage equipment records, organize equipment types, monitor equipment status, and receive real-time updates.

## 1. Project Overview

EyeROV Equipment Tracker is a web-based equipment management application that provides a centralized platform for managing equipment information.

Users can register, log in, add equipment, update equipment details, manage equipment types, and monitor equipment availability.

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

### DevOps
- Docker
- Docker Compose
- Nginx

## 3. Main Features

### User Authentication
- User registration
- User login and logout
- Password hashing using BCrypt
- Session-based authentication
- Protected application pages

### Equipment Management
- Add new equipment
- View equipment records
- Update equipment details
- Delete equipment records
- Assign equipment types
- Manage equipment status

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

The application uses Microsoft SQL Server as its relational database.

The main logical tables are:

### 4.1 app_user

Stores registered user account information.

| Column | Description |
|---|---|
| id | Primary key |
| full_name | User's full name |
| email | User email address (unique) |
| password | BCrypt-hashed password |

### 4.2 equipment_type

Stores the available equipment categories or types.

| Column | Description |
|---|---|
| id | Primary key |
| type_name | Equipment type name |

### 4.3 equipment

Stores individual equipment information.

| Column | Description |
|---|---|
| id | Primary key |
| equipment_name | Equipment name |
| equipment_type_id | Foreign key referencing equipment_type |
| status | Current equipment status |

**Equipment Status Values:**
- `AVAILABLE`
- `IN_USE`
- `MAINTENANCE`

### Database Relationships

- One equipment type can have multiple equipment records.
- Each equipment record belongs to one equipment type.
- Each registered user has an independent account record.

### Entity Relationship Diagram

```text
+----------------------+
|       app_user       |
+----------------------+
| id (PK)              |
| full_name            |
| email (UNIQUE)       |
| password             |
+----------------------+


+----------------------+          +----------------------+
|    equipment_type    |          |      equipment       |
+----------------------+          +----------------------+
| id (PK)              |  1 ---- * | id (PK)              |
| type_name            |          | equipment_name       |
+----------------------+          | equipment_type_id FK |
                                  | status               |
                                  +----------------------+
```

**Note:** This is the logical database structure based on the application entities. Actual SQL Server table and column names depend on the JPA entity mappings and Hibernate naming strategy.

## 5. Project Folder Structure

```text
Equipment-Tracker/
│
├── equipmenttracker/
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
│   ├── pom.xml
│   └── Dockerfile
│
├── equipment-tracker-frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   └── nginx.conf
│
├── docker-compose.yml
├── .env
├── .gitignore
└── README.md
```

## 6. API Information

Backend API base URL:

```text
http://localhost:8080/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current logged-in user |
| POST | `/api/auth/logout` | User logout |

Other equipment and equipment-type API routes are defined in their respective backend controllers.

## 7. WebSocket Configuration

WebSocket endpoint:

```text
/ws
```

STOMP subscriptions:

```text
/topic/equipment-updates
/topic/equipment-type-updates
```

The WebSocket connection allows the frontend to receive equipment and equipment-type updates in real time.

## 8. Running the Project Using Docker

Docker Compose is used to run the frontend and backend together.

### Prerequisites

- Docker Desktop
- Microsoft SQL Server running on Windows
- Database `portfolio_db`
- SQL Server TCP/IP enabled on port `1433`

### Environment Configuration

Create a `.env` file in the main project directory:

```env
DB_USERNAME=your_sql_server_username
DB_PASSWORD=your_sql_server_password
```

Do not commit the `.env` file to GitHub.

### First-Time Build and Start

Open PowerShell in the main project directory:

```powershell
docker compose up -d --build
```

### Start the Application Later

```powershell
docker compose up -d
```

### Check Running Containers

```powershell
docker compose ps
```

### View Backend Logs

```powershell
docker compose logs -f backend
```

### View Frontend Logs

```powershell
docker compose logs -f frontend
```

### Stop the Application

```powershell
docker compose down
```

## 9. Application URLs

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Login Page | http://localhost:5173/login |
| Backend | http://localhost:8080 |
| Authentication API | http://localhost:8080/api/auth |
| WebSocket | ws://localhost:8080/ws |

When using the Docker frontend, API requests and WebSocket connections are routed through Nginx.

## 10. Security Notes

- Passwords are stored as BCrypt hashes, not plain text.
- Database credentials are maintained in environment variables.
- Authentication uses HTTP sessions.
- CSRF protection and WebSocket message authentication should be reviewed before production deployment.

## 11. Author

**Project:** EyeROV Equipment Tracker

**Description:** Full-Stack Equipment Management System

**Backend:** Java Spring Boot

**Frontend:** React

**Database:** Microsoft SQL Server

**Deployment:** Docker and Docker Compose
