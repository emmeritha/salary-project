# Deployment Guide - HR Management System

## 🌐 Production Deployment

### Backend Deployment

#### Option 1: Using PM2 (Node.js Process Manager)

1. Install PM2 globally:
```bash
npm install -g pm2
```

2. Start the backend with PM2:
```bash
cd backend
pm2 start server.js --name "hr-backend"
```

3. Setup auto-restart on reboot:
```bash
pm2 startup
pm2 save
```

#### Option 2: Using Docker

1. Create `Dockerfile` in backend folder:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

2. Build and run:
```bash
docker build -t hr-backend .
docker run -p 5000:5000 hr-backend
```

### Frontend Deployment

#### Option 1: Static Hosting (Vercel, Netlify, GitHub Pages)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `build/` folder to your hosting service

3. Configure API URL for production:
   - Update `API_BASE_URL` in `src/api.js` to your production backend URL

#### Option 2: Serve with Backend

1. Build frontend:
```bash
cd frontend
npm run build
```

2. Copy build folder to backend:
```bash
cp -r frontend/build backend/public
```

3. Update server.js to serve static files:
```javascript
app.use(express.static(path.join(__dirname, 'public')));
```

## 🔐 Security Considerations

### Before Production:

1. **Environment Variables:**
   - Store database path in `.env`
   - Use environment-specific configurations

2. **CORS Configuration:**
   Update `server.js`:
   ```javascript
   const corsOptions = {
     origin: 'https://yourdomain.com',
     credentials: true
   };
   app.use(cors(corsOptions));
   ```

3. **Input Validation:**
   - Validate all inputs on backend
   - Sanitize email and phone inputs

4. **Database Security:**
   - Regular backups of `employees.db`
   - Consider migrating to PostgreSQL for production

5. **Authentication:** (For future implementation)
   - Add user authentication
   - Implement role-based access control (RBAC)
   - Use JWT tokens

## 📊 Database Migration

### Backup Current Database:
```bash
cp backend/employees.db backend/employees.db.backup
```

### Export to PostgreSQL:
```bash
# Install migration tools
npm install sqlite3 pg-promise

# Create migration script
node migrate-to-postgres.js
```

## 🚀 Performance Optimization

### Frontend:
- Enable gzip compression
- Implement code splitting
- Lazy load components
- Cache API responses

### Backend:
- Add database indexing
- Implement pagination for large employee lists
- Cache frequently accessed reports
- Add request rate limiting

## 📈 Monitoring

### Recommended Tools:
- **PM2 Plus** - Monitor Node.js processes
- **New Relic** - Application performance monitoring
- **LogRocket** - Frontend error tracking
- **Sentry** - Error tracking and reporting

### Health Check Endpoint:
Add to backend:
```javascript
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example:

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install and build
        run: |
          cd frontend && npm install && npm run build
          cd ../backend && npm install
      
      - name: Deploy
        run: npm run deploy
```

## 📋 Pre-Deployment Checklist

- [ ] Backend dependencies installed
- [ ] Frontend build created
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] API endpoints tested
- [ ] CORS configured for production domain
- [ ] Error logging configured
- [ ] Database indexes created
- [ ] SSL/HTTPS enabled
- [ ] Monitoring tools configured

## 🆘 Rollback Procedure

1. Keep backup of previous version
2. Restore database backup:
   ```bash
   cp backend/employees.db.backup backend/employees.db
   ```
3. Redeploy previous version
4. Monitor error logs

---

For more information, see the main README.md
