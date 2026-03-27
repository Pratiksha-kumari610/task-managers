# TeamFlow Lite - Task Management System

A full-stack task management application built as a capstone project.

## 🚀 Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Axios, Lucide React
- **Backend:** Spring Boot 3.x, Spring Security (JWT), Spring Data JPA
- **Database:** MySQL 8.x
- **DevOps:** Docker, Docker Compose, GitHub Actions (CI)

## 🏗️ Architecture

TeamFlow Lite follows a classic three-tier architecture:
1. **Presentation Layer:** Single Page Application (SPA) built with React.
2. **Business Logic Layer:** RESTful API built with Spring Boot.
3. **Data Access Layer:** Persistent storage in MySQL via JPA/Hibernate.

### 🔑 Key Features

- **User Authentication:** Secure JWT-based login and registration.
- **Role-Based Access:** 
  - `ADMIN`: Full access to users and all tasks.
  - `USER`: Create tasks and manage assigned tasks.
- **Task Management:** CRUD operations, status tracking (To Do, In Progress, Done), and filtering.
- **Modern UI:** Clean, responsive interface built with Tailwind CSS.

## 🛠️ Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js (v18+)
- Java 17+ & Maven (for local development)

### Running with Docker (Recommended)

1. Clone the repository.
2. Run the following command in the root directory:
   ```bash
   docker-compose up --build
   ```
3. Access the application:
   - **Frontend:** [http://localhost:4173](http://localhost:4173)
   - **Backend API:** [http://localhost:8080/api](http://localhost:8080/api)

### Local Development

#### Backend
1. Navigate to `backend/`.
2. Configure `application.properties` with your local MySQL settings.
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

#### Frontend
1. Navigate to `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Access at [http://localhost:5173](http://localhost:5173).

## 📊 Database Design (ERD)

```mermaid
erDiagram
    USERS ||--o{ TASKS : "assigned_to"
    USERS ||--o{ TASKS : "created_by"
    USERS {
        Long id PK
        String name
        String email UK
        String password_hash
        Enum role
        LocalDateTime created_at
    }
    TASKS {
        Long id PK
        String title
        String description
        Enum status
        Long assigned_to FK
        Long created_by FK
        LocalDateTime created_at
        LocalDateTime updated_at
    }
```

## 🔐 Sample Users

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| User | user@example.com | user123 |

*(Note: Register these users via the UI during your first run)*

## 📡 API Design

### Auth
- `POST /api/auth/signup`: Register a new user.
- `POST /api/auth/signin`: Login and receive JWT.

### Tasks
- `GET /api/tasks`: List all tasks (supports `status` and `assignedToId` filters).
- `POST /api/tasks`: Create a new task.
- `GET /api/tasks/{id}`: Get task details.
- `PUT /api/tasks/{id}`: Update task details.
- `DELETE /api/tasks/{id}`: Delete a task (Admin only).

### Users
- `GET /api/users`: List all users (Admin only).
- `GET /api/users/{id}`: Get user profile.

## 🧪 CI/CD

GitHub Actions automatically builds and verifies the project on every push to the `main` branch. See `.github/workflows/ci.yml` for details.
