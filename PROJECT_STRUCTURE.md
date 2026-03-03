# Community Hub - Project Structure

## Overview
```
community-hub/
├── backend/                    # Django REST API
│   ├── community_hub/         # Main Django project
│   │   ├── __init__.py
│   │   ├── settings.py        # Django settings
│   │   ├── urls.py            # Main URL configuration
│   │   ├── wsgi.py            # WSGI configuration
│   │   └── asgi.py            # ASGI configuration
│   │
│   ├── members/               # Members app
│   │   ├── migrations/        # Database migrations
│   │   ├── __init__.py
│   │   ├── admin.py           # Admin panel configuration
│   │   ├── apps.py            # App configuration
│   │   ├── models.py          # Member data model
│   │   ├── serializers.py     # API serializers
│   │   ├── urls.py            # Members URLs
│   │   └── views.py           # API views
│   │
│   ├── events/                # Events app
│   │   ├── migrations/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py          # Event data model
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── announcements/         # Announcements app
│   │   ├── migrations/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py          # Announcement data model
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── manage.py              # Django management script
│   ├── manage_commands.py     # Sample data population script
│   ├── requirements.txt       # Python dependencies
│   ├── setup.bat              # Windows setup script
│   ├── setup.sh               # Unix/Mac setup script
│   ├── .env.example           # Environment variables template
│   └── db.sqlite3             # SQLite database (created after setup)
│
├── frontend/                  # React + Vite application
│   ├── public/                # Static assets
│   │   └── vite.svg
│   │
│   ├── src/
│   │   ├── api/               # API configuration
│   │   │   └── axios.js       # Axios instance
│   │   │
│   │   ├── components/        # Reusable components
│   │   │   ├── Layout.jsx     # Main layout wrapper
│   │   │   ├── Sidebar.jsx    # Admin sidebar
│   │   │   ├── StatCard.jsx   # Statistics card
│   │   │   ├── EventCard.jsx  # Event card component
│   │   │   └── LoadingSpinner.jsx
│   │   │
│   │   ├── pages/             # Page components
│   │   │   ├── Home.jsx       # Landing page
│   │   │   ├── Members.jsx    # Member management
│   │   │   ├── Events.jsx     # Events listing
│   │   │   ├── EventDetail.jsx # Event details
│   │   │   └── Announcements.jsx
│   │   │
│   │   ├── hooks/             # Custom React hooks
│   │   │   └── useFetch.js    # Data fetching hook
│   │   │
│   │   ├── utils/             # Utility functions
│   │   │   └── formatters.js  # Date/time formatters
│   │   │
│   │   ├── App.jsx            # Main App component
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles
│   │
│   ├── index.html             # HTML template
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind CSS config
│   ├── postcss.config.js      # PostCSS config
│   └── .env.example           # Environment variables template
│
├── .gitignore                 # Git ignore rules
├── README.md                  # Project documentation
├── SETUP_GUIDE.md            # Detailed setup instructions
└── PROJECT_STRUCTURE.md      # This file

```

## Key Files Explained

### Backend

#### `community_hub/settings.py`
- Django configuration
- Database settings
- Installed apps
- CORS configuration
- REST Framework settings

#### `members/models.py`
- Member data structure
- Fields: name, email, role, status, avatar, location, etc.
- Choices for roles and statuses

#### `events/models.py`
- Event data structure
- Fields: title, description, date, time, location, capacity, etc.
- Event status management

#### `announcements/models.py`
- Announcement data structure
- Fields: title, content, category, is_read
- Timestamp tracking

#### `*/views.py`
- API endpoints using ViewSets
- CRUD operations
- Custom actions (stats, filters)

#### `*/serializers.py`
- Data serialization for API
- Validation rules
- Field definitions

### Frontend

#### `src/App.jsx`
- Main application component
- Route definitions
- Layout wrapper

#### `src/components/Layout.jsx`
- Navigation bar
- Footer
- Page wrapper

#### `src/pages/*.jsx`
- Individual page components
- Data fetching
- UI rendering

#### `src/api/axios.js`
- Axios configuration
- Base URL setup
- Request/response interceptors

#### `tailwind.config.js`
- Custom color scheme
- Theme extensions
- Content paths

## Data Flow

### API Request Flow
```
Frontend Component
    ↓
API Call (axios)
    ↓
Django URL Router
    ↓
ViewSet
    ↓
Serializer
    ↓
Model (Database)
    ↓
Response (JSON)
    ↓
Frontend State Update
    ↓
UI Re-render
```

### Component Hierarchy
```
App
├── Layout
│   ├── Navigation
│   ├── Page Content
│   │   ├── Home
│   │   ├── Members
│   │   ├── Events
│   │   │   └── EventCard
│   │   ├── EventDetail
│   │   └── Announcements
│   └── Footer
```

## API Endpoints

### Members
- `GET /api/members/` - List all members
- `POST /api/members/` - Create member
- `GET /api/members/{id}/` - Get member
- `PUT /api/members/{id}/` - Update member
- `DELETE /api/members/{id}/` - Delete member
- `GET /api/members/stats/` - Get statistics

### Events
- `GET /api/events/` - List all events
- `POST /api/events/` - Create event
- `GET /api/events/{id}/` - Get event
- `PUT /api/events/{id}/` - Update event
- `DELETE /api/events/{id}/` - Delete event
- `GET /api/events/stats/` - Get statistics

### Announcements
- `GET /api/announcements/` - List all announcements
- `POST /api/announcements/` - Create announcement
- `GET /api/announcements/{id}/` - Get announcement
- `PUT /api/announcements/{id}/` - Update announcement
- `DELETE /api/announcements/{id}/` - Delete announcement

## Database Schema

### Members Table
- id (Primary Key)
- name (String)
- email (String, Unique)
- role (Choice: admin, moderator, member)
- status (Choice: active, inactive, pending)
- avatar (Image)
- location (String)
- phone (String)
- occupation (String)
- education (String)
- bio (Text)
- interests (JSON)
- joined_date (DateTime)

### Events Table
- id (Primary Key)
- title (String)
- description (Text)
- category (String)
- date (Date)
- time (Time)
- location (String)
- capacity (Integer)
- registered_count (Integer)
- status (Choice: active, full, completed, cancelled)
- image (Image)
- is_virtual (Boolean)
- created_at (DateTime)

### Announcements Table
- id (Primary Key)
- title (String)
- content (Text)
- category (Choice: urgent, general, event, alert)
- is_read (Boolean)
- created_at (DateTime)

## Technology Stack

### Backend
- **Framework**: Django 5.0
- **API**: Django REST Framework 3.14
- **Documentation**: drf-yasg (Swagger)
- **Database**: SQLite (dev), PostgreSQL (prod)
- **CORS**: django-cors-headers

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router 6
- **HTTP Client**: Axios 1.6

### Development Tools
- **Python**: 3.8+
- **Node.js**: 16+
- **Package Managers**: pip, npm

## Future Enhancements

1. **Authentication**
   - User registration/login
   - JWT tokens
   - Protected routes

2. **Real-time Features**
   - WebSocket notifications
   - Live event updates
   - Chat functionality

3. **Advanced Features**
   - Image upload
   - Email notifications
   - Payment integration
   - Calendar integration
   - Social sharing

4. **Analytics**
   - Dashboard charts
   - User engagement metrics
   - Event attendance tracking

5. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support
