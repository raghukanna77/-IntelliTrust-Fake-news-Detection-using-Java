# IntelliTrust - AI Powered Multi-Layer Fake News Detection System

<div align="center">
  <h3>🛡️ Protect Yourself from Misinformation</h3>
  <p>A complete full-stack application with intelligent fake news detection using multi-layer analysis</p>
</div>

---

## 🌟 Features

### User Features
- **User Authentication** - Secure JWT-based login and registration
- **Real-time Analysis** - Instant fake news detection with detailed explanations
- **Multi-Layer Detection**:
  - Layer 1: Fake probability based on suspicious keywords
  - Layer 2: Emotional language analysis
  - Layer 3: Clickbait pattern detection
  - Layer 4: Source credibility verification
  - Layer 5: Risk level assessment
- **Analysis History** - View and search past analyses
- **Interactive Dashboard** - Visual analytics with charts

### Admin Features
- **Domain Blacklist Management** - Add/remove suspicious domains
- **User Management** - View all registered users
- **Analytics Dashboard** - System-wide statistics
- **Export Reports** - Download user data as CSV

---

## 🏗️ Tech Stack

### Backend
- **Java 17** - Modern Java features
- **Spring Boot 3.2.0** - Application framework
- **Spring Security** - JWT authentication
- **Spring Data JPA** - Database ORM
- **MySQL** - Relational database
- **Maven** - Build tool

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Router** - Navigation

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Java Development Kit (JDK) 17 or higher**
  - Download: https://www.oracle.com/java/technologies/downloads/
  
- **MySQL 8.0 or higher**
  - Download: https://dev.mysql.com/downloads/mysql/
  
- **Node.js 18 or higher** (includes npm)
  - Download: https://nodejs.org/
  
- **Maven 3.6 or higher**
  - Download: https://maven.apache.org/download.cgi

---

## 🚀 Quick Start

### 1️⃣ Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Create database (or use schema.sql)
CREATE DATABASE intellitrust_db;

# Exit MySQL
exit;

# Import schema (from backend folder)
cd backend
mysql -u root -p intellitrust_db < schema.sql
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Configure database credentials
# Edit src/main/resources/application.properties
# Update: spring.datasource.username and spring.datasource.password

# Build and run
mvn clean install
mvn spring-boot:run
```

**Backend will start at: http://localhost:8080**

### 3️⃣ Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will start at: http://localhost:5173**

---

## 🔐 Default Admin Credentials

```
Email: admin@intellitrust.com
Password: admin123
```

---

## 📁 Project Structure

```
Intelli - Trust/
│
├── backend/                      # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/intellitrust/
│   │   │   │   ├── IntelliTrustApplication.java
│   │   │   │   ├── config/       # Security & CORS config
│   │   │   │   ├── controller/   # REST endpoints
│   │   │   │   ├── dto/          # Data transfer objects
│   │   │   │   ├── entity/       # JPA entities
│   │   │   │   ├── repository/   # Database repositories
│   │   │   │   ├── security/     # JWT authentication
│   │   │   │   └── service/      # Business logic
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── pom.xml
│   └── schema.sql                # Database schema
│
└── frontend/                     # React Frontend
    ├── src/
    │   ├── components/           # Reusable components
    │   ├── context/              # Auth context
    │   ├── pages/                # Page components
    │   ├── services/             # API services
    │   ├── App.jsx               # Main app component
    │   ├── main.jsx              # Entry point
    │   └── index.css             # Global styles
    ├── public/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

---

## 🔧 Configuration

### Backend Configuration

**File:** `backend/src/main/resources/application.properties`

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/intellitrust_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

# JWT
jwt.secret=YOUR_SECRET_KEY
jwt.expiration=86400000

# Server
server.port=8080
```

### Frontend Configuration

**File:** `frontend/.env`

```env
VITE_API_URL=http://localhost:8080/api
```

---

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### News Analysis
- `POST /api/news/analyze` - Analyze news content
- `GET /api/news/history` - Get user's analysis history

### Admin (Requires ADMIN role)
- `GET /api/admin/analytics` - Get system analytics
- `POST /api/admin/blacklist` - Add domain to blacklist
- `GET /api/admin/blacklist` - Get all blacklisted domains
- `DELETE /api/admin/blacklist/{id}` - Remove domain from blacklist
- `GET /api/admin/users` - Get all users

---

## 🧪 Testing the Application

### Testing User Flow

1. **Register**: Create a new account at http://localhost:5173/register
2. **Login**: Sign in with your credentials
3. **Analyze**: Go to "Analyze" page and paste news content
4. **Results**: View fake probability, credibility score, and risk level
5. **History**: Check your analysis history
6. **Dashboard**: View statistics and charts

### Testing Admin Flow

1. **Login as Admin**: Use admin@intellitrust.com / admin123
2. **Admin Panel**: Access admin-only features
3. **Blacklist**: Add suspicious domains
4. **Users**: View all registered users
5. **Export**: Download user data as CSV

---

## 🎨 UI Features

- **Dark Cyber Theme** - Modern dark interface with blue/purple gradients
- **Glass Morphism** - Frosted glass effect cards
- **Smooth Animations** - Framer Motion powered transitions
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Interactive Charts** - Pie charts, bar charts, and progress bars
- **Toast Notifications** - Real-time feedback for user actions

---

## 🔬 Detection Algorithm

The system uses a 5-layer detection approach:

### Layer 1: Fake Probability (Base Score)
- Scans for suspicious keywords: "shocking", "breaking", "secret", etc.
- Base score: 20-40% + keyword bonuses

### Layer 2: Emotion Analysis
- Detects emotional language
- Increases score based on emotional word count

### Layer 3: Clickbait Detection
- Identifies clickbait patterns
- Phrases like "You won't believe", "This will shock you"

### Layer 4: Source Credibility
- Checks domain against blacklist
- Validates against trusted sources
- Reduces credibility for unknown/blacklisted domains

### Layer 5: Risk Assessment
- **HIGH**: Fake probability > 70%
- **MEDIUM**: Fake probability 40-70%
- **LOW**: Fake probability < 40%

---

## 🛠️ Build for Production

### Backend

```bash
cd backend
mvn clean package
java -jar target/intellitrust-backend-1.0.0.jar
```

### Frontend

```bash
cd frontend
npm run build
# Serve the 'dist' folder with any static file server
```

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: `Access denied for user 'root'@'localhost'`
- **Solution**: Update MySQL password in `application.properties`

**Problem**: `Port 8080 already in use`
- **Solution**: Change port in `application.properties` or kill process using port 8080

**Problem**: `Table doesn't exist`
- **Solution**: Run `schema.sql` or ensure `spring.jpa.hibernate.ddl-auto=update`

### Frontend Issues

**Problem**: `Cannot connect to backend`
- **Solution**: Ensure backend is running on port 8080 and CORS is configured

**Problem**: `Module not found`
- **Solution**: Run `npm install` to install dependencies

**Problem**: `Blank page`
- **Solution**: Check browser console for errors, ensure all imports are correct

---

## 📝 Future Enhancements

- Integration with real ML/AI models (TensorFlow, PyTorch)
- Natural Language Processing (NLP) for deeper analysis
- Fact-checking API integration
- Social media sentiment analysis
- Multi-language support
- Browser extension
- Mobile app (React Native)
- Advanced reporting and analytics

---

## 👨‍💻 Development

### Adding New Features

1. **Backend**: Create service → Add controller endpoint → Update DTO if needed
2. **Frontend**: Create API call → Update UI component → Add routing if needed

### Code Style

- **Backend**: Follow Java naming conventions, use Lombok for boilerplate
- **Frontend**: Use functional components, hooks, and Tailwind utilities

---

## 📄 License

This project is created for educational and demonstration purposes.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📧 Support

For issues or questions:
- Check the troubleshooting section
- Review the code documentation
- Open an issue on GitHub

---

## ⭐ Acknowledgments

- Spring Boot community for excellent documentation
- React and Vite teams for amazing developer experience
- Tailwind CSS for beautiful styling utilities
- All open-source contributors

---

<div align="center">
  <p>Made with ❤️ for fighting misinformation</p>
  <p>⭐ Star this repo if you find it useful!</p>
</div>
