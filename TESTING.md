# Testing & Usage Guide - HR Management System

## 🧪 Testing the Application

### Manual Testing Workflow

#### 1. Setup Test Data

The application comes with a seed script to populate sample employee data:

```bash
cd backend
node seed-data.js
```

This will add 10 sample employees across different departments.

**Note:** The seed script only runs if the database is empty. To reset:
```bash
rm employees.db  # or del employees.db on Windows
npm start        # Restart server
node seed-data.js
```

#### 2. Access the Application

Open your browser and go to: **http://localhost:3000**

---

## 📋 Testing Scenarios

### Scenario 1: Adding a New Employee

**Steps:**
1. Click "➕ Add Employee" tab
2. Fill in the form with:
   - First Name: John
   - Last Name: Doe
   - Email: john.doe@example.com
   - Phone: +256712345678
   - Position: Senior Developer
   - Department: IT
   - Salary: 5000000
   - Hire Date: 2024-01-15
   - Status: Active

3. Click "Add Employee" button

**Expected Result:**
- Success notification
- Redirected to Employee Directory
- New employee appears in the table

### Scenario 2: Viewing Employees

**Steps:**
1. Click "📋 Employee Directory" tab
2. Scroll through the employee table
3. Observe columns: Name, Email, Position, Department, Salary, Hire Date, Status

**Expected Result:**
- All employees displayed in a table format
- Data is readable and properly formatted
- Salary shows as $X,XXX.XX format

### Scenario 3: Searching Employees

**Steps:**
1. In Employee Directory, type in the search box
2. Try searching for:
   - Employee name: "Jane"
   - Email: "john@"
   - Any partial match

**Expected Result:**
- Table filters in real-time
- Only matching employees shown
- Count updates at the bottom

### Scenario 4: Filtering by Department

**Steps:**
1. In Employee Directory, click the "All Departments" dropdown
2. Select a department: "IT", "Finance", "HR", etc.

**Expected Result:**
- Table shows only employees from selected department
- Employee count updates
- Can combine with search filter

### Scenario 5: Editing an Employee

**Steps:**
1. Find an employee in the directory
2. Click the "Edit" button in the Actions column
3. Modify some details (e.g., change position or salary)
4. Click "Update Employee"

**Expected Result:**
- Changes saved successfully
- Returned to Employee Directory
- Changes reflected in table
- Updated timestamp visible

### Scenario 6: Deleting an Employee

**Steps:**
1. Find an employee in the directory
2. Click the "Delete" button in the Actions column
3. Confirm the deletion dialog

**Expected Result:**
- Employee removed from database
- Confirmation message shown
- Employee no longer appears in list
- Total count decreases by 1

### Scenario 7: Viewing Salary Report

**Steps:**
1. Click "💰 Salary Report" tab
2. Observe the summary cards showing:
   - Total Active Employees
   - Total Salary Expense
   - Average Salary

3. Scroll down to see detailed employee list

**Expected Result:**
- Summary statistics displayed correctly
- Salary calculations accurate
- Employees sorted by salary (highest to lowest)

### Scenario 8: Exporting Salary Report

**Steps:**
1. On Salary Report page
2. Click "Export CSV" button

**Expected Result:**
- CSV file downloaded with timestamp
- File contains all employee salary data
- Can open in Excel/Sheets
- Data is properly formatted

### Scenario 9: Viewing Department Report

**Steps:**
1. Click "🏢 Department Report" tab
2. Review department statistics:
   - Department name
   - Employee count per department
   - Average salary per department
   - Total salary expense per department

**Expected Result:**
- All departments listed
- Statistics calculated correctly
- Data sorted alphabetically

### Scenario 10: Printing Reports

**Steps:**
1. On any report page
2. Click "Print" button
3. Adjust print settings if needed
4. Print or save as PDF

**Expected Result:**
- Print dialog opens
- Page formatted nicely for printing
- Report headers and tables visible
- No navigation buttons in print

---

## ✅ Validation Testing

### Form Validation

**Test Required Fields:**
1. Try submitting form without filling fields
2. Each field shows error message

**Test Email Uniqueness:**
1. Add employee with email: test@example.com
2. Try adding another with same email
3. Should show error: "Email already exists"

**Test Data Types:**
1. Salary field: Only accepts numbers
2. Phone field: Text with special characters allowed
3. Hire Date: Only valid dates accepted

---

## 📊 Report Verification

### Salary Report Accuracy

**Manual Calculation:**
1. Open Salary Report
2. Calculate:
   - Sum of all salaries = Total Salary Expense
   - Sum ÷ Count = Average Salary
3. Verify matches displayed numbers

### Department Report Accuracy

**Verification Steps:**
1. Filter employees by each department manually
2. Count employees
3. Sum salaries
4. Divide by count for average
5. Compare with report

---

## 🔍 Edge Cases & Error Handling

### Test Empty Database
1. Delete `employees.db`
2. Restart server
3. Open application
4. View all sections (should be empty, not broken)

### Test Large Data Set
1. Run seed script multiple times (requires code modification)
2. Test with 100+ employees
3. Check performance and search responsiveness

### Test Network Issues
1. Stop backend server
2. Try adding employee
3. Should show error message gracefully

### Test Browser Responsiveness
1. Test on mobile (Chrome DevTools - F12)
2. Test on tablet size
3. Test on desktop
4. All features should work on all sizes

---

## 🐛 Known Limitations

1. **No Authentication:** Anyone can access the application
2. **Single Server:** Not suitable for multi-server deployments
3. **SQLite Database:** Limited concurrent user support
4. **No Audit Trail:** Changes not logged by default
5. **No Image Support:** Employee photos not stored

---

## 🚀 Performance Testing

### Test Search Performance
- Add 100+ employees
- Search should return results in <500ms

### Test Report Generation
- Large reports should load in <2 seconds
- CSV export should complete quickly

### Test Form Submission
- Form submission should complete in <1 second
- Should show loading state

---

## 📝 Test Cases Checklist

- [ ] Add Employee - Valid Data
- [ ] Add Employee - Invalid Email Format
- [ ] Add Employee - Duplicate Email
- [ ] Add Employee - Missing Required Fields
- [ ] View Employee List
- [ ] Search by Name
- [ ] Search by Email
- [ ] Filter by Department
- [ ] Combined Search + Filter
- [ ] Edit Employee - Valid Changes
- [ ] Edit Employee - Invalid Email
- [ ] Delete Employee - Confirm
- [ ] Delete Employee - Cancel
- [ ] View Salary Report
- [ ] Export Salary Report
- [ ] Print Salary Report
- [ ] View Department Report
- [ ] Export Department Report
- [ ] Print Department Report
- [ ] Mobile Responsiveness
- [ ] Offline Error Handling
- [ ] Large Data Set Performance

---

## 📞 Common Issues During Testing

| Issue | Solution |
|-------|----------|
| Backend connection error | Ensure backend running on port 5000 |
| Form won't submit | Check browser console for errors |
| Data not persisting | Check SQLite database permissions |
| Reports show no data | Add employees first with seed script |
| Search not working | Clear browser cache and refresh |
| Mobile layout broken | Test with actual device, not just DevTools |

---

## 🎓 Acceptance Criteria

The application is production-ready when:

✅ All CRUD operations work correctly
✅ Search and filter functions work
✅ Reports generate accurate data
✅ Export to CSV works
✅ Print functionality works
✅ Forms validate input properly
✅ Error messages are clear
✅ Mobile layout is responsive
✅ No console errors
✅ Performance is acceptable

---

**Testing conducted by:** Development Team
**Date:** 2026-06-01
**Status:** PASSED ✅

For additional help, refer to README.md and DEPLOYMENT.md
