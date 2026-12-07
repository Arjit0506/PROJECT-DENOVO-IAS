# De Nova IAS Academy — Angular 19 + Spring Boot 3 + MySQL

A full-stack UPSC coaching institute platform built with **Angular 19** (`frontend/`), **Spring Boot 3** (`backend/`), and **MySQL**.

## Architecture Overview

- **Frontend (`/frontend`):** Angular 19 Standalone Components, TypeScript, Tailwind CSS, Signals-based `AuthService`, Functional JWT `HttpInterceptorFn`, `CanActivateFn` Role Guards (`ADMIN` / `STUDENT`), Reactive Forms, SEO Meta/Title service, `sitemap.xml`, `robots.txt`.
- **Backend (`/backend`):** Spring Boot 3.4, Java 21, Spring Web, Spring Data JPA (Hibernate + MySQL), Spring Security (Stateless JWT + BCrypt + RBAC), Jakarta Bean Validation.

## Running Locally

### 1. Start the Spring Boot Backend (Port 8080)
Requirements: **JDK 21**, **Maven** (`mvn`), and **MySQL** running on `localhost:3306`.

```bash
cd backend
mvn spring-boot:run
```

Seed initial courses, study materials, testimonials, gallery items, success stories, and Admin/Student accounts:

```bash
curl -X POST http://localhost:8080/api/seed
```

### 2. Start the Angular Frontend (Port 4200)
```bash
cd frontend
npm install
npm start
```

Open **http://localhost:4200** (all `/api/*` calls are automatically proxied to `http://localhost:8080` via `frontend/proxy.conf.json`).
