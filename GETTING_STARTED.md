# Getting Started with Community Hub

Welcome! This guide will help you get the Community Hub application up and running in minutes.

## Prerequisites

Before you begin, make sure you have:

- **Python 3.8+** installed ([Download](https://www.python.org/downloads/))
- **Node.js 16+** installed ([Download](https://nodejs.org/))
- **Git** (optional, for cloning)

### Check Your Installation

```bash
python --version
node --version
npm --version
```

## Installation Methods

### Method 1: Automated Setup (Recommended) ⚡

This is the fastest way to get started!

**Windows:**
```bash
start.bat
```

**Mac/Linux:**
```bash
chmod +x start.sh
./start.sh
```

That's it! The script will:
1. Set up Python virtual environment
2. Install all dependencies
3. Create and populate the database
4. Start both servers automatically

### Method 2: Manual Setup 🔧

If you prefer to set things up manually or the automated script doesn't work:

#### Step 1: Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create database
python manage.py makemigrations
python manage.py migrate

# Load sample data
python manage.py shell < manage_commands.py

# Start server
python manage.py runserver
```

#### Step 2: Frontend Setup (New Terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## Access the Application

Once both servers are running:

### Main Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api

### Documentation & Admin
- **API Docs (Swagger)**: http://localhost:8000/swagger/
- **API Docs (ReDoc)**: http://localhost:8000/redoc/
- **Admin Panel**: http://localhost:8000/admin/

## First Steps

### 1. Explore the Frontend

Visit http://localhost:3000 and explore:
- **Home Page**: Landing page with hero section
- **Events**: Browse community events
- **Announcements**: View community updates
- **Members**: Admin dashboard (sample data included)

### 2. Test the API

Visit http://localhost:8000/swagger/ to:
- View all available endpoints
- Test API calls directly
- See request/response formats

### 3. Access Admin Panel

Create a superuser account:

```bash
cd backend
python manage.py createsuperuser
```

Then visit http://localhost:8000/admin/ and log in.

## Sample Data

The application comes pre-loaded with:
- **5 Members**: Including admins, moderators, and regular members
- **7 Events**: Various categories (Tech, Sports, Arts, Social)
- **6 Announcements**: Different priorities and categories

## Common Tasks

### Start the Servers

If you closed the terminals, restart the servers:

**Backend:**
```bash
cd backend
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm run dev
```

### Stop the Servers

Press `Ctrl+C` in each terminal window.

### Reset the Database

```bash
cd backend
rm db.sqlite3
python manage.py migrate
python manage.py shell < manage_commands.py
```

### Update Dependencies

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

## Project Structure

```
community-hub/
├── backend/              # Django REST API
│   ├── community_hub/   # Settings & configuration
│   ├── members/         # Members management
│   ├── events/          # Events management
│   ├── announcements/   # Announcements
│   └── manage.py        # Django CLI
│
├── frontend/            # React application
│   ├── src/
│   │   ├── pages/      # Page components
│   │   ├── components/ # Reusable components
│   │   └── api/        # API configuration
│   └── package.json
│
└── Documentation files
```

## Next Steps

### Learn More

- **[Setup Guide](SETUP_GUIDE.md)** - Detailed setup instructions
- **[API Testing](API_TESTING.md)** - How to test the API
- **[Project Structure](PROJECT_STRUCTURE.md)** - Code organization
- **[Deployment](DEPLOYMENT.md)** - Production deployment

### Customize the Application

1. **Change Colors**: Edit `frontend/tailwind.config.js`
2. **Add Features**: Create new components in `frontend/src/components/`
3. **Modify API**: Update models in `backend/*/models.py`
4. **Add Pages**: Create new routes in `frontend/src/App.jsx`

### Development Tips

- **Hot Reload**: Both servers support hot reload - changes appear automatically
- **API Docs**: Use Swagger UI for testing API endpoints
- **Admin Panel**: Use Django admin for quick data management
- **Browser DevTools**: Use React DevTools extension for debugging

## Troubleshooting

### Backend Won't Start

**Issue**: `ModuleNotFoundError`
```bash
# Make sure virtual environment is activated
cd backend
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
```

**Issue**: `Port 8000 already in use`
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**Issue**: Database errors
```bash
# Reset database
cd backend
rm db.sqlite3
python manage.py migrate
python manage.py shell < manage_commands.py
```

### Frontend Won't Start

**Issue**: `Cannot find module`
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Issue**: `Port 3000 already in use`
- Vite will automatically prompt to use port 3001

### API Connection Errors

**Issue**: CORS errors in browser console
- Ensure backend is running on port 8000
- Check `CORS_ALLOW_ALL_ORIGINS` in `backend/community_hub/settings.py`

**Issue**: 404 errors
- Verify backend URL in `frontend/src/api/axios.js`
- Check backend is running: http://localhost:8000/api/members/

## Getting Help

### Documentation
- Check the README.md for overview
- Read SETUP_GUIDE.md for detailed instructions
- Review API_TESTING.md for API usage

### Common Questions

**Q: Can I use a different port?**
A: Yes! For backend: `python manage.py runserver 8001`

**Q: How do I add more sample data?**
A: Edit `backend/manage_commands.py` and run it again

**Q: Can I use PostgreSQL instead of SQLite?**
A: Yes! See DEPLOYMENT.md for database configuration

**Q: How do I deploy to production?**
A: See DEPLOYMENT.md for complete deployment guide

## Quick Reference

### Useful Commands

```bash
# Backend
python manage.py runserver          # Start server
python manage.py makemigrations     # Create migrations
python manage.py migrate            # Apply migrations
python manage.py createsuperuser    # Create admin user
python manage.py shell              # Django shell

# Frontend
npm run dev                         # Start dev server
npm run build                       # Build for production
npm run preview                     # Preview production build
```

### Important URLs

```
Frontend:        http://localhost:3000
Backend API:     http://localhost:8000/api
Swagger Docs:    http://localhost:8000/swagger/
ReDoc:           http://localhost:8000/redoc/
Admin Panel:     http://localhost:8000/admin/
```

### Default Credentials

No authentication is required for the API in development mode. For the admin panel, create a superuser using:

```bash
python manage.py createsuperuser
```

## What's Next?

Now that you have the application running:

1. ✅ Explore the frontend interface
2. ✅ Test the API using Swagger UI
3. ✅ Create a superuser and access admin panel
4. ✅ Review the code structure
5. ✅ Start customizing for your needs

## Support

If you encounter any issues:
1. Check this guide first
2. Review the troubleshooting section
3. Check the detailed documentation files
4. Look for error messages in the terminal

## Contributing

Want to improve the project?
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Happy coding! 🚀**

If you found this helpful, consider giving the project a star ⭐
