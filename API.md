# API Documentation - HR Management System

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently, the API has no authentication. This should be implemented for production.

---

## Endpoints

### 1. Get All Employees
**Request:**
```http
GET /api/employees
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+256701234567",
    "position": "Developer",
    "department": "IT",
    "salary": 5000000,
    "hireDate": "2024-01-15",
    "status": "Active",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### 2. Get Single Employee
**Request:**
```http
GET /api/employees/:id
```

**Parameters:**
- `id` (integer, required) - Employee ID

**Response (200 OK):**
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+256701234567",
  "position": "Developer",
  "department": "IT",
  "salary": 5000000,
  "hireDate": "2024-01-15",
  "status": "Active",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Error (404 Not Found):**
```json
{
  "error": "Employee not found"
}
```

---

### 3. Create Employee
**Request:**
```http
POST /api/employees
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "phone": "+256702345678",
  "position": "Manager",
  "department": "HR",
  "salary": 4500000,
  "hireDate": "2024-02-01",
  "status": "Active"
}
```

**Request Body:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| firstName | string | Yes | Employee's first name |
| lastName | string | Yes | Employee's last name |
| email | string | Yes | Unique email address |
| phone | string | Yes | Phone number |
| position | string | Yes | Job position |
| department | string | Yes | Department name |
| salary | number | Yes | Annual salary |
| hireDate | string | Yes | Hire date (YYYY-MM-DD) |
| status | string | No | Active/Inactive/Leave (default: Active) |

**Response (201 Created):**
```json
{
  "id": 2,
  "message": "Employee created successfully"
}
```

**Error (400 Bad Request):**
```json
{
  "error": "All fields are required"
}
```

**Error (500 Internal Server Error):**
```json
{
  "error": "UNIQUE constraint failed: employees.email"
}
```

---

### 4. Update Employee
**Request:**
```http
PUT /api/employees/:id
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "phone": "+256702345678",
  "position": "Senior Manager",
  "department": "HR",
  "salary": 5000000,
  "hireDate": "2024-02-01",
  "status": "Active"
}
```

**Parameters:**
- `id` (integer, required) - Employee ID

**Response (200 OK):**
```json
{
  "message": "Employee updated successfully"
}
```

**Error (404 Not Found):**
```json
{
  "error": "Employee not found"
}
```

---

### 5. Delete Employee
**Request:**
```http
DELETE /api/employees/:id
```

**Parameters:**
- `id` (integer, required) - Employee ID

**Response (200 OK):**
```json
{
  "message": "Employee deleted successfully"
}
```

**Error (404 Not Found):**
```json
{
  "error": "Employee not found"
}
```

---

## Report Endpoints

### 6. Get Salary Report
**Request:**
```http
GET /api/reports/salary
```

**Response (200 OK):**
```json
{
  "employees": [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "position": "Developer",
      "department": "IT",
      "salary": 5000000,
      "hireDate": "2024-01-15",
      "status": "Active"
    }
  ],
  "summary": {
    "totalEmployees": 10,
    "totalSalaryExpense": 45000000,
    "averageSalary": "4500000.00"
  }
}
```

**Query Parameters:**
- None (automatically filters Active employees)

---

### 7. Get Department Report
**Request:**
```http
GET /api/reports/department
```

**Response (200 OK):**
```json
[
  {
    "department": "Finance",
    "employeeCount": 3,
    "averageSalary": 4000000,
    "totalSalary": 12000000
  },
  {
    "department": "IT",
    "employeeCount": 5,
    "averageSalary": 4500000,
    "totalSalary": 22500000
  }
]
```

---

## Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request data |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Internal server error |

---

## Error Handling

All errors return JSON format:
```json
{
  "error": "Error message describing what went wrong"
}
```

---

## Validation Rules

### Email
- Must be unique across database
- Must be valid email format
- Cannot be empty

### Phone
- Can contain numbers, spaces, and special characters
- Cannot be empty

### Salary
- Must be a positive number
- Accepts decimals (e.g., 5000000.50)

### Hire Date
- Must be valid date
- Format: YYYY-MM-DD
- Cannot be in future

### Department
- Must be one of: HR, IT, Finance, Operations, Sales, Marketing
- Case-sensitive

### Status
- Valid values: Active, Inactive, Leave
- Default: Active
- Case-sensitive

---

## Rate Limiting

Currently not implemented. Recommended for production:
```
- 100 requests per minute per IP address
- 1000 requests per hour per user
```

---

## CORS Configuration

Current CORS allows all origins. For production, specify:
```javascript
const corsOptions = {
  origin: 'https://yourdomain.com',
  credentials: true,
  optionsSuccessStatus: 200
};
```

---

## Testing API with cURL

### Create Employee:
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+256701234567",
    "position": "Developer",
    "department": "IT",
    "salary": 5000000,
    "hireDate": "2024-01-15"
  }'
```

### Get All Employees:
```bash
curl http://localhost:5000/api/employees
```

### Get Single Employee:
```bash
curl http://localhost:5000/api/employees/1
```

### Update Employee:
```bash
curl -X PUT http://localhost:5000/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Doe",
    "email": "jane@example.com",
    "phone": "+256701234567",
    "position": "Senior Developer",
    "department": "IT",
    "salary": 5500000,
    "hireDate": "2024-01-15"
  }'
```

### Delete Employee:
```bash
curl -X DELETE http://localhost:5000/api/employees/1
```

### Get Salary Report:
```bash
curl http://localhost:5000/api/reports/salary
```

### Get Department Report:
```bash
curl http://localhost:5000/api/reports/department
```

---

## Postman Collection

Import into Postman for easier API testing. Collection includes pre-configured requests for all endpoints.

---

For frontend integration, use the provided `api.js` file which wraps these endpoints.

**Last Updated:** 2026-06-01
