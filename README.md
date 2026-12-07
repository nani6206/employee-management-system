# Employee Management System (Interview Practice Project)

A small full-stack CRUD application:
- Frontend: React + Vite + Axios
- Backend: Java 17 + Spring Boot + Spring Data JPA
- Database: MySQL

This is a clean practice implementation based on the Employee Management System described in your resume. It is not a recovery of your original source code. Only describe features you have actually run and understood.

## Requirements
- JDK 17+
- Node.js 18+
- MySQL 8+
- Maven

## Create the database
Run in MySQL Workbench:
```sql
CREATE DATABASE employee_db;
```

## Configure database credentials
Edit `backend/src/main/resources/application.properties` and set your MySQL username and password.

## Run the backend
From the `backend` directory:
```bash
mvn spring-boot:run
``
Backend: http://localhost:8080

## Run the frontend
```bash
cd frontend
npm install
npm run dev
``
Frontend: http://localhost:5173

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List all employees |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

Search: `GET /api/employees?search=nagar`

## Request flow
React form -> Axios HTTP request -> EmployeeController -> EmployeeService -> EmployeeRepository -> Spring Data JPA/Hibernate -> MySQL.

Be ready to explain each class and trace one request end-to-end. Do not claim features you have not implemented and tested.