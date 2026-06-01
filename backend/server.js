const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup
const dbPath = path.join(__dirname, 'employees.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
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
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Employees table initialized');
    }
  });
}

// Routes

// GET - Get all employees
app.get('/api/employees', (req, res) => {
  db.all('SELECT * FROM employees ORDER BY id DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET - Get single employee by ID
app.get('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM employees WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    res.json(row);
  });
});

// POST - Create new employee
app.post('/api/employees', (req, res) => {
  const { firstName, lastName, email, phone, position, department, salary, hireDate, status } = req.body;

  // Validation
  if (!firstName || !lastName || !email || !phone || !position || !department || !salary || !hireDate) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  db.run(
    `INSERT INTO employees (firstName, lastName, email, phone, position, department, salary, hireDate, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [firstName, lastName, email, phone, position, department, salary, hireDate, status || 'Active'],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.status(201).json({ id: this.lastID, message: 'Employee created successfully' });
    }
  );
});

// PUT - Update employee
app.put('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, email, phone, position, department, salary, hireDate, status } = req.body;

  if (!firstName || !lastName || !email || !phone || !position || !department || !salary || !hireDate) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  db.run(
    `UPDATE employees SET firstName = ?, lastName = ?, email = ?, phone = ?, position = ?, department = ?, salary = ?, hireDate = ?, status = ?
     WHERE id = ?`,
    [firstName, lastName, email, phone, position, department, salary, hireDate, status, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Employee not found' });
        return;
      }
      res.json({ message: 'Employee updated successfully' });
    }
  );
});

// DELETE - Delete employee
app.delete('/api/employees/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM employees WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    res.json({ message: 'Employee deleted successfully' });
  });
});

// GET - Salary Report
app.get('/api/reports/salary', (req, res) => {
  db.all(
    `SELECT 
      id, firstName, lastName, position, department, salary, hireDate, status
     FROM employees
     WHERE status = 'Active'
     ORDER BY salary DESC`,
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      const totalSalary = rows.reduce((sum, emp) => sum + emp.salary, 0);
      const averageSalary = rows.length > 0 ? totalSalary / rows.length : 0;

      res.json({
        employees: rows,
        summary: {
          totalEmployees: rows.length,
          totalSalaryExpense: totalSalary,
          averageSalary: averageSalary.toFixed(2)
        }
      });
    }
  );
});

// GET - Department Report
app.get('/api/reports/department', (req, res) => {
  db.all(
    `SELECT 
      department, 
      COUNT(*) as employeeCount,
      AVG(salary) as averageSalary,
      SUM(salary) as totalSalary
     FROM employees
     WHERE status = 'Active'
     GROUP BY department
     ORDER BY department`,
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
