# Community Hub 🏘️

A modern, full-stack web application for community management with member tracking, event management, and announcements. Built with Django REST Framework and React.

![Community Hub](https://img.shields.io/badge/Django-5.0-green) ![React](https://img.shields.io/badge/React-18-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

## ✨ Features

- **Member Management**: View, search, and manage community members with roles and statuses
- **Event Management**: Create and browse community events with registration tracking
- **Announcements**: Post and view community announcements and notifications
- **API Documentation**: Auto-generated Swagger UI at `/swagger/`
- **Mobile Responsive**: Optimized for all screen sizes
- **RESTful API**: Complete CRUD operations for all resources
- **Admin Dashboard**: Django admin panel for easy data management
- **Sample Data**: Pre-populated with realistic test data

## 🚀 Quick Start

### Automated Setup (Recommended)

**Windows:**
```bash
start.bat
```

**Mac/Linux:**
```bash
chmod +x start.sh
./start.sh
```

This will automatically:
1. Set up the backend with virtual environment
2. Install all dependencies
3. Create database and run migrations
4. Populate sample data
5. Start both servers

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Swagger Docs**: http://localhost:8000/swagger/
- **Admin Panel**: http://localhost:8000/admin/

## 📚 Documentation

- **[Setup Guide](SETUP_GUIDE.md)** - Detailed installation instructions
- **[Project Structure](PROJECT_STRUCTURE.md)** - Code organization and architecture
- **[Deployment Guide](DEPLOYMENT.md)** - Production deployment instructions

## 🛠️ Tech Stack

### Backend
- **Framework**: Django 5.0
- **API**: Django REST Framework 3.14
- **Documentation**: drf-yasg (Swagger/OpenAPI)
- **Database**: SQLite (dev) / PostgreSQL (prod)
- **CORS**: django-cors-headers

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router 6
- **HTTP Client**: Axios 1.6

## 📦 What's Included

### Sample Data
- 5 members (admins, moderators, regular members)
- 7 events across different categories
- 6 announcements with various priorities

### Pages
- Landing page with hero section
- Events listing and detail pages
- Member management dashboard
- Announcements feed
- Responsive navigation and footer

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

6. Create superuser (optional):
```bash
python manage.py createsuperuser
```

7. Start development server:
```bash
python manage.py runserver
```

Backend will run at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run at `http://localhost:3000`

## API Endpoints

### Members
- `GET /api/members/` - List all members
- `POST /api/members/` - Create new member
- `GET /api/members/{id}/` - Get member details
- `PUT /api/members/{id}/` - Update member
- `DELETE /api/members/{id}/` - Delete member
- `GET /api/members/stats/` - Get member statistics

### Events
- `GET /api/events/` - List all events
- `POST /api/events/` - Create new event
- `GET /api/events/{id}/` - Get event details
- `PUT /api/events/{id}/` - Update event
- `DELETE /api/events/{id}/` - Delete event
- `GET /api/events/stats/` - Get event statistics

### Announcements
- `GET /api/announcements/` - List all announcements
- `POST /api/announcements/` - Create new announcement
- `GET /api/announcements/{id}/` - Get announcement details
- `PUT /api/announcements/{id}/` - Update announcement
- `DELETE /api/announcements/{id}/` - Delete announcement

## API Documentation

Access the interactive API documentation:
- Swagger UI: `http://localhost:8000/swagger/`
- ReDoc: `http://localhost:8000/redoc/`

## Admin Panel

Access Django admin at `http://localhost:8000/admin/` (requires superuser account)

## Project Structure

```
community-hub/
├── backend/
│   ├── community_hub/      # Django project settings
│   ├── members/            # Members app
│   ├── events/             # Events app
│   ├── announcements/      # Announcements app
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/           # API configuration
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Development Notes

- Backend runs on port 8000
- Frontend runs on port 3000
- CORS is enabled for local development
- Frontend proxies API requests to backend
- All dates are stored in UTC

## Production Deployment

Before deploying to production:

1. Update `SECRET_KEY` in `backend/community_hub/settings.py`
2. Set `DEBUG = False`
3. Configure `ALLOWED_HOSTS`
4. Use PostgreSQL instead of SQLite
5. Set up proper static file serving
6. Configure environment variables
7. Build frontend: `npm run build`

## License

MIT License


## 🔧 Manual Setup

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

6. Load sample data:
```bash
python manage.py shell < manage_commands.py
```

7. Start development server:
```bash
python manage.py runserver
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

## 📡 API Endpoints

### Members
- `GET /api/members/` - List all members (paginated)
- `POST /api/members/` - Create new member
- `GET /api/members/{id}/` - Get member details
- `PUT /api/members/{id}/` - Update member
- `DELETE /api/members/{id}/` - Delete member
- `GET /api/members/stats/` - Get member statistics

### Events
- `GET /api/events/` - List all events (paginated)
- `POST /api/events/` - Create new event
- `GET /api/events/{id}/` - Get event details
- `PUT /api/events/{id}/` - Update event
- `DELETE /api/events/{id}/` - Delete event
- `GET /api/events/stats/` - Get event statistics

### Announcements
- `GET /api/announcements/` - List all announcements (paginated)
- `POST /api/announcements/` - Create new announcement
- `GET /api/announcements/{id}/` - Get announcement details
- `PUT /api/announcements/{id}/` - Update announcement
- `DELETE /api/announcements/{id}/` - Delete announcement

## 🎨 Screenshots

The application includes:
- Modern, clean UI with Tailwind CSS
- Responsive design for mobile, tablet, and desktop
- Interactive components and smooth transitions
- Professional color scheme and typography

## 🔐 Admin Access

Create a superuser to access the Django admin panel:

```bash
cd backend
python manage.py createsuperuser
```

Then visit http://localhost:8000/admin/

## 🧪 Testing the API

### Using Swagger UI
1. Visit http://localhost:8000/swagger/
2. Explore all available endpoints
3. Test API calls directly from the browser
4. View request/response schemas

### Using cURL
```bash
# Get all members
curl http://localhost:8000/api/members/

# Get all events
curl http://localhost:8000/api/events/

# Create a new announcement
curl -X POST http://localhost:8000/api/announcements/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content","category":"general"}'
```

## 📁 Project Structure

```
community-hub/
├── backend/              # Django REST API
│   ├── community_hub/   # Project settings
│   ├── members/         # Members app
│   ├── events/          # Events app
│   ├── announcements/   # Announcements app
│   └── manage.py
├── frontend/            # React application
│   ├── src/
│   │   ├── api/        # API configuration
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## 🚢 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed production deployment instructions including:
- VPS deployment (DigitalOcean, AWS, etc.)
- Heroku deployment
- Docker deployment
- SSL configuration
- Database setup (PostgreSQL)
- Static file serving

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 🆘 Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**Database errors:**
```bash
# Delete database and start fresh
rm backend/db.sqlite3
python manage.py migrate
python manage.py shell < manage_commands.py
```

### Frontend Issues

**Port 3000 already in use:**
- Vite will automatically prompt to use port 3001

**API connection errors:**
- Ensure backend is running on port 8000
- Check CORS settings in backend/community_hub/settings.py

## 📞 Support

For issues or questions:
- Check the [Setup Guide](SETUP_GUIDE.md)
- Review [Project Structure](PROJECT_STRUCTURE.md)
- Open an issue on GitHub

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Email notifications
- [ ] Real-time updates with WebSockets
- [ ] Image upload for events and members
- [ ] Calendar integration
- [ ] Payment processing for events
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Social media integration
- [ ] Multi-language support

---

Made with ❤️ using Django and React
