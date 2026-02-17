# 🚀 SETUP INSTRUCTIONS - IntelliTrust

Follow these steps to run the IntelliTrust application locally.

---

## ✅ Prerequisites Checklist

Before starting, make sure you have:

- [ ] Java JDK 17+ installed
- [ ] MySQL 8.0+ installed and running
- [ ] Node.js 18+ installed (with npm)
- [ ] Maven 3.6+ installed

---

## 📝 Step-by-Step Setup

### STEP 1: Database Setup (5 minutes)

```bash
# 1. Start MySQL service (Windows)
# Check services or use MySQL Workbench

# 2. Login to MySQL command line
mysql -u root -p
# Enter your MySQL root password

# 3. The schema.sql will auto-create the database, or create manually:
CREATE DATABASE intellitrust_db;
exit;

# 4. Import the database schema
cd "c:\Users\ELCOT\Documents\Intelli - Trust\backend"
mysql -u root -p intellitrust_db < schema.sql
# Enter password when prompted
```

**✓ Database is ready!**

---

### STEP 2: Backend Setup (5 minutes)

```bash
# 1. Navigate to backend folder
cd "c:\Users\ELCOT\Documents\Intelli - Trust\backend"

# 2. IMPORTANT: Update your MySQL password
# Open: src/main/resources/application.properties
# Change this line:
# spring.datasource.password=YOUR_ACTUAL_MYSQL_PASSWORD

# 3. Build the project
mvn clean install

# 4. Run the backend
mvn spring-boot:run
```

**Wait for this message:**
```
╔════════════════════════════════════════════════════════╗
║   IntelliTrust - Fake News Detection System           ║
║   Backend Server Running on http://localhost:8080      ║
╚════════════════════════════════════════════════════════╝
```

**✓ Backend is running on http://localhost:8080**

---

### STEP 3: Frontend Setup (5 minutes)

**Open a NEW terminal/command prompt** (keep backend running)

```bash
# 1. Navigate to frontend folder
cd "c:\Users\ELCOT\Documents\Intelli - Trust\frontend"

# 2. Install dependencies (first time only)
npm install

# 3. Start the development server
npm run dev
```

**Wait for this message:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**✓ Frontend is running on http://localhost:5173**

---

## 🎉 Access the Application

1. **Open your browser** and go to: `http://localhost:5173`

2. **Test with Admin Account:**
   - Email: `admin@intellitrust.com`
   - Password: `admin123`

3. **Or create a new account** using the Register page

---

## 🧪 Quick Test Flow

1. **Login** with admin credentials
2. Go to **Dashboard** - see analytics
3. Go to **Analyze** page
4. Paste this test content:
   ```
   BREAKING: You won't believe this shocking secret that was just exposed! 
   This is absolutely devastating and will change everything you know!
   ```
5. Click **Analyze Now**
6. See the fake news detection results!
7. Check **History** to see past analyses
8. Go to **Admin** panel to manage blacklisted domains

---

## 🛑 Stopping the Application

**Backend:**
- Press `Ctrl + C` in the backend terminal

**Frontend:**
- Press `Ctrl + C` in the frontend terminal

---

## 🔧 Common Issues & Solutions

### Issue: Backend won't start - Database connection error
**Solution:**
- Make sure MySQL is running
- Check username/password in `application.properties`
- Verify database `intellitrust_db` exists

### Issue: Frontend shows "Network Error"
**Solution:**
- Make sure backend is running on port 8080
- Check `.env` file has correct API URL
- Restart both servers

### Issue: Port 8080 already in use
**Solution:**
```bash
# Windows - Find and kill process
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Issue: npm install fails
**Solution:**
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

---

## 📦 What You Get

After successful setup:

✅ Working backend API at http://localhost:8080
✅ Beautiful React frontend at http://localhost:5173
✅ MySQL database with sample data
✅ Admin account ready to use
✅ Multi-layer fake news detection engine
✅ Interactive dashboards and analytics

---

## 🎯 Next Steps

- **Customize**: Modify detection keywords in `DetectionService.java`
- **Style**: Update colors in `tailwind.config.js`
- **Enhance**: Add more detection layers
- **Deploy**: Build for production deployment

---

## 📧 Need Help?

1. Check the main README.md
2. Review troubleshooting section
3. Check console errors in browser (F12)
4. Verify all services are running

---

<div align="center">
  <h3>🎊 Happy Testing! 🎊</h3>
  <p>You're all set to detect fake news!</p>
</div>
