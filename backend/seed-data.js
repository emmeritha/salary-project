#!/usr/bin/env node

/**
 * Sample Data Script - HR Management System
 * 
 * This script populates the database with sample employee data for testing
 * Run with: node seed-data.js
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'employees.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database error:', err);
    process.exit(1);
  }
  console.log('Connected to database');
  seedDatabase();
});

const sampleEmployees = [
  {
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@rugoma.com',
    phone: '+256701234567',
    position: 'HR Manager',
    department: 'HR',
    salary: 4500000,
    hireDate: '2022-01-15',
    status: 'Active'
  },
  {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@rugoma.com',
    phone: '+256702345678',
    position: 'Senior Developer',
    department: 'IT',
    salary: 5200000,
    hireDate: '2021-06-20',
    status: 'Active'
  },
  {
    firstName: 'Robert',
    lastName: 'Johnson',
    email: 'robert.johnson@rugoma.com',
    phone: '+256703456789',
    position: 'Finance Director',
    department: 'Finance',
    salary: 6500000,
    hireDate: '2020-03-10',
    status: 'Active'
  },
  {
    firstName: 'Sarah',
    lastName: 'Williams',
    email: 'sarah.williams@rugoma.com',
    phone: '+256704567890',
    position: 'Junior Developer',
    department: 'IT',
    salary: 3800000,
    hireDate: '2023-02-01',
    status: 'Active'
  },
  {
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@rugoma.com',
    phone: '+256705678901',
    position: 'Sales Manager',
    department: 'Sales',
    salary: 4800000,
    hireDate: '2022-09-15',
    status: 'Active'
  },
  {
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@rugoma.com',
    phone: '+256706789012',
    position: 'Marketing Specialist',
    department: 'Marketing',
    salary: 3500000,
    hireDate: '2023-05-01',
    status: 'Active'
  },
  {
    firstName: 'David',
    lastName: 'Miller',
    email: 'david.miller@rugoma.com',
    phone: '+256707890123',
    position: 'Operations Manager',
    department: 'Operations',
    salary: 4200000,
    hireDate: '2021-11-20',
    status: 'Active'
  },
  {
    firstName: 'Lisa',
    lastName: 'Wilson',
    email: 'lisa.wilson@rugoma.com',
    phone: '+256708901234',
    position: 'HR Assistant',
    department: 'HR',
    salary: 2800000,
    hireDate: '2023-08-01',
    status: 'Active'
  },
  {
    firstName: 'James',
    lastName: 'Taylor',
    email: 'james.taylor@rugoma.com',
    phone: '+256709012345',
    position: 'Systems Administrator',
    department: 'IT',
    salary: 4100000,
    hireDate: '2022-04-10',
    status: 'Active'
  },
  {
    firstName: 'Patricia',
    lastName: 'Anderson',
    email: 'patricia.anderson@rugoma.com',
    phone: '+256700123456',
    position: 'Accountant',
    department: 'Finance',
    salary: 3600000,
    hireDate: '2022-07-15',
    status: 'Active'
  }
];

function seedDatabase() {
  // Check if data already exists
  db.get('SELECT COUNT(*) as count FROM employees', (err, row) => {
    if (err) {
      console.error('Error checking database:', err);
      process.exit(1);
    }

    if (row.count > 0) {
      console.log(`Database already contains ${row.count} employees. Skipping seed.`);
      console.log('To reset, delete employees.db and restart the server.');
      db.close();
      process.exit(0);
    }

    insertSampleData();
  });
}

function insertSampleData() {
  let inserted = 0;

  sampleEmployees.forEach((employee, index) => {
    db.run(
      `INSERT INTO employees (firstName, lastName, email, phone, position, department, salary, hireDate, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        employee.firstName,
        employee.lastName,
        employee.email,
        employee.phone,
        employee.position,
        employee.department,
        employee.salary,
        employee.hireDate,
        employee.status
      ],
      function(err) {
        if (err) {
          console.error(`Error inserting employee ${index + 1}:`, err.message);
        } else {
          inserted++;
          console.log(`✓ Inserted: ${employee.firstName} ${employee.lastName}`);
        }

        // Close database after all insertions
        if (inserted + (sampleEmployees.length - inserted - 1) === sampleEmployees.length - 1) {
          console.log(`\n✅ Successfully seeded database with ${inserted} employees!`);
          console.log('\nSample data includes:');
          console.log('- HR Department: 2 employees');
          console.log('- IT Department: 3 employees');
          console.log('- Finance Department: 2 employees');
          console.log('- Sales Department: 1 employee');
          console.log('- Marketing Department: 1 employee');
          console.log('- Operations Department: 1 employee');
          db.close();
          process.exit(0);
        }
      }
    );
  });
}

// Handle errors
process.on('uncaughtException', (err) => {
  console.error('Unexpected error:', err);
  db.close();
  process.exit(1);
});
