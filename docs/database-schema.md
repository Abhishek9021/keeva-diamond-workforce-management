# Keeva Diamond Operations & Workforce Management System

## Database Schema

This document details the collections, relationships, key fields, and business constraints of the MongoDB database layer.

### Collections and Relationships

```mermaid
erDiagram
    EMPLOYEE {
        ObjectId _id PK
        string employeeId UK "EMP001, EMP002..."
        string name
        string department
        date joiningDate
        date createdAt
        date updatedAt
    }

    DIAMOND {
        ObjectId _id PK
        string diamondCode UK "DIA001, DIA002..."
        number caratWeight
        string status "Pending | In Progress | Completed"
        date createdAt
        date updatedAt
    }

    WORK_ENTRY {
        ObjectId _id PK
        ObjectId employeeId FK
        ObjectId diamondId FK
        string workType "Cutting | Polishing | Grading"
        number quantity
        number ratePerPiece
        number salaryAmount "Auto: quantity × ratePerPiece"
        date date
        date createdAt
        date updatedAt
    }

    ADMIN {
        ObjectId _id PK
        string username UK
        string password "bcrypt hashed"
        date createdAt
        date updatedAt
    }

    EMPLOYEE ||--o{ WORK_ENTRY : "submits"
    DIAMOND ||--o{ WORK_ENTRY : "assigned to"
```

### Key Fields & Business Constraints

1. **Employee Collection**
   - **`employeeId`**: Must be unique across the system (e.g., EMP001). Checked via MongoDB unique index and application-level validation.
   - **`name`**: Required string field.
   - **`department`**: Required string field categorizing the employee's role.
   - **`joiningDate`**: Cannot be a future date. Enforced via application-level logic to maintain data integrity.

2. **Diamond Collection**
   - **`diamondCode`**: Must be highly unique (e.g., DIA001).
   - **`caratWeight`**: Must be a number strictly greater than 0.
   - **`status`**: Enumerable field constrained to three specific string values: `Pending`, `In Progress`, and `Completed`. The status automatically transitions based on incoming Work Entry operations associated with the diamond.

3. **Work Entry Collection**
   - **`employeeId` / `diamondId`**: Foreign keys referencing the respective collections to maintain relational integrity within the NoSQL architecture.
   - **`workType`**: Constrained to strictly `Cutting`, `Polishing`, or `Grading`.
   - **`quantity` / `ratePerPiece`**: Numerical fields. Both must be strictly greater than 0. 
   - **`salaryAmount`**: Calculated programmatically before save (`quantity × ratePerPiece`) and stored to optimize aggregation and reporting queries.

### Diamond Status Transitions

```mermaid
stateDiagram-v2
    [*] --> Pending: Diamond Created
    Pending --> InProgress: Cutting Work Entry
    InProgress --> InProgress: Polishing Work Entry
    InProgress --> Completed: Grading Work Entry
    Completed --> [*]
```

### Salary Calculation

```
salaryAmount = quantity × ratePerPiece
totalSalary = SUM(salaryAmount) for all employee work entries
```

### Example
| Quantity | Rate Per Piece | Salary Amount |
|----------|---------------|---------------|
| 100 | ₹5 | ₹500 |
| 50 | ₹10 | ₹500 |
| **Total** | | **₹1,000** |

## Indexes

| Collection | Field | Type | Purpose |
|-----------|-------|------|---------|
| Employee | employeeId | Unique | Prevent duplicates |
| Employee | name, employeeId, department | Text | Dashboard searching |
| Diamond | diamondCode | Unique | Prevent duplicates |
| Diamond | diamondCode | Text | Dashboard searching |
| WorkEntry | employeeId, date | Compound | Optimize employee filtering |
| WorkEntry | workType | Single | Optimize type filtering |
