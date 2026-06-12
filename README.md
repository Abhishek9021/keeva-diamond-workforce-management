# Keeva Diamond Operations & Workforce Management System

![Dashboard Preview](./dashboard-preview.webp)

A production-ready full-stack enterprise application for diamond manufacturing operations, workforce management, and salary tracking.

## ✨ Features

- **Employee Management**: Create, view, search, and manage diamond manufacturing employees with department associations.
- **Diamond Management**: Track diamond inventory, carat weights, and statuses throughout the manufacturing pipeline.
- **Work Entry Tracking**: Log daily diamond operations (Cutting, Polishing, Grading) and link them to specific employees and diamonds.
- **Salary Calculation**: Automatically compute employee salaries based on piece rate (Quantity × Rate) per work entry.
- **Dashboard Analytics**: Visualize key performance indicators, salary distributions, and overall operational statistics.
- **JWT Authentication**: Secure the application with robust JSON Web Token (JWT) based authentication.
- **Swagger API Documentation**: Fully documented and interactive RESTful API endpoints.
- **Docker Support**: Containerized for seamless setup and reliable deployments.
- **Unit Testing**: Comprehensive backend test coverage for core business logic and services.

## 📦 Submission Deliverables

This project includes the following deliverables as per the assessment requirements:
- **Source Code Repository**: Complete Frontend and Backend implementations.
- **Database Schema Documentation**: Detailed in `docs/database-schema.md`.
- **API Documentation (Swagger)**: Accessible via the running backend server.
- **Postman Collection**: Included in the repository for easy API testing.
- **Setup Instructions**: Provided below for both Docker and local execution.
- **Architecture Explanation**: Documented below detailing the system's structural design.

## 🏗️ Architecture Explanation

The application follows a modern decoupled architecture separating the presentation layer from the business logic and data persistence layers.

### Frontend Responsibilities
The frontend is built with **Next.js 15**. It handles all User Interface (UI) rendering, client-side routing, and state management. It communicates with the backend exclusively via REST APIs, utilizing `axios` with interceptors to inject JWT tokens and handle authentication states globally.

### Backend Layered Architecture
The backend is an **Express.js** application structured using a strict layered pattern to ensure separation of concerns:
- **Routes**: Define the API endpoints and map them to specific controllers.
- **Controllers**: Handle HTTP requests and responses, extracting parameters and delegating business logic to services.
- **Services**: Contain the core business logic, orchestrating actions across different models and enforcing rules (e.g., salary calculations).
- **Repositories**: Abstract the data access layer, executing queries and interacting directly with the database models.
- **Models**: Define the Mongoose schemas and data structures.

### Database Role
**MongoDB** serves as the NoSQL document database. It stores records for Admins, Employees, Diamonds, and Work Entries. It utilizes indexes and unique constraints to ensure efficient querying and data integrity.

### Request Flow
1. **UI**: User submits a form or accesses a page.
2. **API**: The frontend sends an HTTP request to the Express backend.
3. **Middleware**: The request passes through global middleware for JWT Authentication and Zod schema validation.
4. **Service**: Validated data reaches the controller, which invokes the appropriate service.
5. **Database**: The repository executes the MongoDB query and returns the data up the chain back to the UI.

### Validation and Authentication Layers
- **Authentication**: Secured via JWT. The `/api/auth/login` endpoint issues a token, which is required as a Bearer token for all subsequent requests.
- **Validation**: Strict runtime validation is enforced using **Zod** at the middleware layer before requests ever reach the controllers, guaranteeing data integrity.

```text
┌─────────────────┐     ┌─────────────────┐     ┌──────────────┐
│   Next.js 15    │────▶│   Express.js    │────▶│   MongoDB    │
│   Frontend      │     │   REST API      │     │   Database   │
│   Port: 3000    │     │   Port: 5000    │     │   Port:27017 │
└─────────────────┘     └─────────────────┘     └──────────────┘
```

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Recharts |
| Backend | Express.js, TypeScript, Mongoose, JWT, Swagger, Zod |
| Database | MongoDB 7 |
| Testing | Jest, Supertest, mongodb-memory-server |
| DevOps | Docker, Docker Compose |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB 7+ (local) OR Docker
- npm

### Option 1: Docker (Recommended)
```bash
docker compose up
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- API Docs: http://localhost:5000/api-docs

### Option 2: Local Development

**1. Backend**
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

**2. Frontend**
```bash
cd frontend
npm install
npm run dev
```

### Default Credentials
- Username: `admin`
- Password: `admin123`

## 🔐 Environment Variables

Environment variable templates are provided via `.env.example` in both directories.

**Backend Setup:**
- Copy `backend/.env.example` to `backend/.env`

**Frontend Setup:**
- Copy `frontend/.env.example` to `frontend/.env.local`

## 🌱 Seed Data

The project includes a robust seed script for generating demo data.

Generated demo data includes:
- Admin User
- Employees
- Diamonds
- Work Entries

**Default Credentials:**
- Username: `admin`
- Password: `admin123`

## 📋 API Documentation

### Swagger Documentation
Full interactive Swagger documentation is available when running the backend at: `http://localhost:5000/api-docs`

### Postman Collection
A complete Postman Collection is provided for testing the APIs manually. It includes a pre-configured login request that automatically sets the authentication token for subsequent requests.
You can find the collection in the repository at: `postman/keeva-api.postman_collection.json`

### Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| GET/POST | `/api/employees` | List/Create employees |
| GET | `/api/employees/:id` | Get employee details |
| GET/POST | `/api/diamonds` | List/Create diamonds |
| GET | `/api/diamonds/:id` | Get diamond details |
| GET/POST | `/api/work-entries` | List/Create work entries |
| GET | `/api/salary/:employeeId` | Get employee salary |
| GET | `/api/salary` | Get all salaries |
| GET | `/api/dashboard/stats` | Aggregated Dashboard statistics & charts |

## 🧪 Testing

```bash
cd backend
npm test
```

Tests cover:
- Salary calculation logic
- Employee service (CRUD, search, pagination)
- Work entry service (business rules, salary auto-calculation)

## 📊 Business Rules

### Salary Formula
```
Salary = Quantity × Rate Per Piece
```

### Diamond Status Transitions
| Work Type | Diamond Status |
|-----------|---------------|
| Cutting | → In Progress |
| Polishing | → In Progress (remains) |
| Grading | → Completed |

## 📁 Project Structure

```
├── backend/
│   └── src/
│       ├── config/        # Database, environment, Swagger config
│       ├── controllers/   # HTTP request handlers
│       ├── interfaces/    # TypeScript interfaces
│       ├── middlewares/   # Auth, error handling, validation
│       ├── models/        # Mongoose schemas
│       ├── repositories/  # Data access layer
│       ├── routes/        # API routes with Swagger docs
│       ├── services/      # Business logic
│       ├── tests/         # Jest unit tests
│       ├── utils/         # Helpers and utilities
│       └── validators/    # Zod validation schemas
├── frontend/
│   └── src/
│       ├── app/           # Next.js App Router pages
│       ├── components/    # React components
│       ├── hooks/         # Custom hooks
│       ├── lib/           # Utilities (axios, helpers)
│       ├── providers/     # Context providers
│       └── types/         # TypeScript types
├── docs/                  # Database schema documentation
├── postman/               # Postman API collection
├── docker-compose.yml     # Docker orchestration
└── README.md
```

## 📄 License

This project was developed as an assessment submission.
