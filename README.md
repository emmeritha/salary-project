# HR Management System

A comprehensive web application for managing employee records and generating HR reports. Built with **React.js** for the frontend and **Node.js/Express** for the backend.

## 🎯 Features

### Employee Management
- ✅ **Add Employees** - Record new employee details with all required information
- ✅ **View Employees** - Display all employees in an organized table with search and filter capabilities
- ✅ **Edit Employees** - Modify existing employee records
- ✅ **Delete Employees** - Remove employee records from the system
- ✅ **Search & Filter** - Find employees by name, email, or department

### Reporting
- ✅ **Salary Report** - Detailed salary information with total expense and average salary calculations
- ✅ **Department Report** - Employee count, salary statistics by department
- ✅ **Export to CSV** - Download reports in CSV format
- ✅ **Print Support** - Print-friendly report layouts

### Technical Features
- Modern React.js UI with responsive design
- RESTful API backend with Node.js/Express
- SQLite database for data persistence
- CORS enabled for frontend-backend communication
- Input validation and error handling

## 📋 Employee Fields

Each employee record contains:
- First Name
- Last Name
- Email (unique)
- Phone Number
- Position
- Department (HR, IT, Finance, Operations, Sales, Marketing)
- Salary
- Hire Date
- Status (Active, Inactive, On Leave)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Windows, macOS, or Linux

### Installation

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend server will run on **http://localhost:5000**

#### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will open at **http://localhost:3000**

## 📁 Project Structure

```
mamy/
├── backend/
│   ├── package.json           # Backend dependencies
│   ├── server.js              # Express server and API routes
│   └── employees.db           # SQLite database (auto-created)
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── EmployeeForm.js        # Add/Edit employee form
    │   │   ├── EmployeeList.js        # Employee table view
    │   │   ├── SalaryReport.js        # Salary report component
    │   │   └── DepartmentReport.js    # Department report component
    │   ├── styles/
    │   │   ├── EmployeeForm.css
    │   │   ├── EmployeeList.css
    │   │   └── Reports.css
    │   ├── api.js                     # API service functions
    │   ├── App.js                     # Main app component
    │   ├── App.css                    # App styles
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🔧 API Endpoints

### Employee Operations
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Reports
- `GET /api/reports/salary` - Get salary report with summary
- `GET /api/reports/department` - Get department-wise report

## 💾 Database

The application uses SQLite with the following schema:

```sql
CREATE TABLE employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  position TEXT NOT NULL,
  department TEXT NOT NULL,
  salary REAL NOT NULL,
  hireDate TEXT NOT NULL,
  status TEXT DEFAULT 'Active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

## 🎨 UI Components

### Navigation Tabs
- 📋 Employee Directory - View all employees
- ➕ Add Employee - Add or edit employee
- 💰 Salary Report - View salary details and statistics
- 🏢 Department Report - View department-wise statistics

## 🔒 Validation

The application includes:
- Required field validation
- Email uniqueness check
- Phone number validation
- Salary format validation
- Date validation for hire dates

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure backend is running on port 5000
- Check if Node.js and npm are installed correctly
- Verify no other service is using port 5000

### Frontend Issues
- Clear browser cache and restart
- Delete `node_modules` and reinstall with `npm install`
- Ensure you're running the latest Node.js version

### Database Issues
- The database file (`employees.db`) is created automatically
- To reset the database, delete `employees.db` and restart the server
- On Windows, check file permissions if you can't delete the database

## 🚀 Deployment

### Frontend Build
```bash
cd frontend
npm run build
```

Creates a production build in `frontend/build/` directory.

### Backend Deployment
- Ensure Node.js is installed on the server
- Install dependencies: `npm install`
- Set environment variables if needed
- Start with: `node server.js` or use a process manager like PM2

## 📝 Notes

- The backend runs on port 5000
- The frontend runs on port 3000 in development
- The proxy in `package.json` forwards API requests to the backend
- Database file is stored locally (not suitable for multi-server deployment)

## 🤝 Contributing

This is a complete HR management solution developed for Rugoma Global Technologies Ltd.

## 📄 License

All rights reserved © 2026 Rugoma Global Technologies Ltd.

## 👥 Support

For issues or questions about the HR Management System, please contact the development team.

---

**Developed by:** Technical Team  
**Organization:** Rugoma Global Technologies Ltd  
**Version:** 1.0.0  
**Last Updated:** 2026-06-01
