# ⚡ QUICK REFERENCE - IntelliTrust

## 🚀 Start Commands

### Backend (Terminal 1)
```bash
cd backend
mvn spring-boot:run
```

### Frontend (Terminal 2)
```bash
cd frontend
npm install    # First time only
npm run dev
```

**Or just run:** `start.bat`

---

## 🔑 Test Credentials

**Admin Account:**
- Email: `admin@intellitrust.com`
- Password: `admin123`

---

## 🌐 URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8080
- **API Base:** http://localhost:8080/api

---

## 📝 Test Data for Analysis

Copy and paste this into the Analyze page:

```
BREAKING: You won't believe this shocking secret that was exposed! 
This devastating news will change everything you thought you knew. 
Doctors hate this one simple trick that celebrities don't want you to know!
```

Expected Result:
- High fake probability (70%+)
- Low credibility score
- HIGH risk level
- Multiple detection reasons

---

## 🔧 Configuration Files to Check

**Backend:** `backend/src/main/resources/application.properties`
```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

**Frontend:** `frontend/.env`
```env
VITE_API_URL=http://localhost:8080/api
```

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `README.md` | Full documentation |
| `SETUP_GUIDE.md` | Setup instructions |
| `PROJECT_SUMMARY.md` | Technical overview |
| `start.bat` | Quick start script |

---

## 🎯 Common Tasks

### Add Domain to Blacklist (Admin)
1. Login as admin
2. Go to Admin panel
3. Enter domain (e.g., `fakenews.com`)
4. Add reason
5. Click "Add to Blacklist"

### Analyze News
1. Go to "Analyze" page
2. Paste content
3. Optionally add URL
4. Click "Analyze Now"
5. View results

### View History
1. Go to "History" page
2. Search by title
3. Filter by risk level

---

## 🐛 Quick Troubleshooting

**Backend won't start?**
- Check MySQL is running
- Verify password in application.properties

**Frontend can't connect?**
- Ensure backend is running (port 8080)
- Check .env file

**Database error?**
- Run: `mysql -u root -p intellitrust_db < schema.sql`

---

## 📊 API Endpoints Quick Reference

### Public
```
POST /api/auth/register
POST /api/auth/login
```

### Protected (Needs token)
```
POST /api/news/analyze
GET  /api/news/history
```

### Admin Only
```
GET    /api/admin/analytics
POST   /api/admin/blacklist
GET    /api/admin/blacklist
DELETE /api/admin/blacklist/{id}
GET    /api/admin/users
```

---

## 🎨 UI Color Scheme

- **Primary:** Blue (#3b82f6)
- **Secondary:** Purple (#9333ea)
- **Background:** Dark (#020617)
- **Success:** Green (#10b981)
- **Warning:** Yellow (#f59e0b)
- **Danger:** Red (#ef4444)

---

## 📦 Tech Stack

**Backend:** Java 17, Spring Boot, MySQL, JWT
**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion

---

## ✅ Pre-launch Checklist

- [ ] MySQL is running
- [ ] Database created
- [ ] Schema imported
- [ ] Backend application.properties updated
- [ ] Backend running on port 8080
- [ ] Frontend dependencies installed
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can login with admin credentials

---

<div align="center">
  <p><strong>Everything you need at a glance!</strong></p>
</div>
