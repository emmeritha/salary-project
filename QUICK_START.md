# QUICK START GUIDE - HR Management System

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Start Backend Server
```bash
npm start
```
✅ Backend ready at: http://localhost:5000

### Step 3: Install Frontend Dependencies (New Terminal)
```bash
cd frontend
npm install
```

### Step 4: Start Frontend
```bash
npm start
```
✅ Frontend ready at: http://localhost:3000

## ✨ You're All Set!

The application should automatically open at http://localhost:3000

### First Steps:
1. Click "➕ Add Employee" to add your first employee
2. View employees in "📋 Employee Directory"
3. Check "💰 Salary Report" for salary details
4. View "🏢 Department Report" for department statistics

## 🔧 Troubleshooting

**Backend won't start?**
- Make sure port 5000 is free: `netstat -ano | find ":5000"`
- Check Node.js is installed: `node --version`

**Frontend shows blank page?**
- Check browser console for errors (F12)
- Make sure backend is running on port 5000
- Try: Clear cache (Ctrl+Shift+Del) and refresh

**Database issues?**
- Delete `backend/employees.db` to reset
- Restart backend server

## 📞 Need Help?

Check the main README.md for detailed documentation.

---

Happy HR Management! 🎉
