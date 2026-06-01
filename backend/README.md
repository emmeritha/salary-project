# Backend - HR Management System

Node.js/Express backend for the HR Management System.

## Quick Start

```bash
npm install
npm start
```

Server runs on `http://localhost:5000`

## API Routes

### Employees
- `GET /api/employees` - List all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Reports
- `GET /api/reports/salary` - Salary report with summary
- `GET /api/reports/department` - Department report

## Database

SQLite database (`employees.db`) is created automatically on first run.

## Dependencies

- express - Web framework
- sqlite3 - Database
- cors - CORS middleware
- body-parser - JSON parser

## Development

Use `npm run dev` with nodemon for auto-reload (requires nodemon installation)
