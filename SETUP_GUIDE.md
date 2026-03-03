# Community Hub - Complete Setup Guide

## Quick Start (Windows)

### Backend Setup
1. Open Command Prompt or PowerShell
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Run the setup script:
   ```bash
   setup.bat
   ```
4. Start the server:
   ```bash
   venv\Scripts\activate
   python manage.py runserver
   ```

### Frontend Setup
1. Open a new terminal
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Manual Setup

### Backend (Django)

1. **Create Virtual Environment**
   ```bash
   cd backend
   python -m venv venv
   ```

2. **Activate Virtual Environment**
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create Database Tables**
   ```bash
   python manage.py makemigrations members
   python manage.py makemigrations events
   python manage.py makemigrations announcements
   python manage.py migrate
   ```

5. **Create Admin User (Optional)**
   ```bash
   python manage.py createsuperuser
   ```
   Follow the prompts to create an admin account.

6. **Populate Sample Data**
   ```bash
   python manage.py shell < manage_commands.py
   ```

7. **Start Development Server**
   ```bash
   python manage.py runserver
   ```
   Backend will be available at: http://localhost:8000

### Frontend (React + Vite)

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Frontend will be available at: http://localhost:3000

## Accessing the Application

### Main Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api

### API Documentation
- **Swagger UI**: http://localhost:8000/swagger/
- **ReDoc**: http://localhost:8000/redoc/

### Admin Panel
- **Django Admin**: http://localhost:8000/admin/
- Login with the superuser credentials you created

## Testing the Application

### Sample Data Included
The setup script creates:
- 5 sample members (including admins and moderators)
- 7 sample events (various categories)
- 6 sample announcements

### Test API Endpoints
Visit http://localhost:8000/swagger/ to:
- View all available endpoints
- Test API calls directly from the browser
- See request/response schemas

### Frontend Pages
- **Home**: http://localhost:3000/
- **Events**: http://localhost:3000/events
- **Announcements**: http://localhost:3000/announcements
- **Members (Admin)**: http://localhost:3000/members

## Common Issues & Solutions

### Backend Issues

**Issue**: `ModuleNotFoundError: No module named 'rest_framework'`
- **Solution**: Make sure virtual environment is activated and run `pip install -r requirements.txt`

**Issue**: `django.db.utils.OperationalError: no such table`
- **Solution**: Run migrations: `python manage.py migrate`

**Issue**: Port 8000 already in use
- **Solution**: Kill the process or use a different port: `python manage.py runserver 8001`

### Frontend Issues

**Issue**: `Cannot find module 'react'`
- **Solution**: Run `npm install` in the frontend directory

**Issue**: Port 3000 already in use
- **Solution**: The terminal will prompt you to use a different port (usually 3001)

**Issue**: API calls failing with CORS errors
- **Solution**: Make sure backend is running and CORS is properly configured

## Development Tips

### Backend Development
- Use Django admin panel for quick data management
- Check API documentation at /swagger/ for endpoint details
- View logs in the terminal where `runserver` is running

### Frontend Development
- Hot reload is enabled - changes appear automatically
- Check browser console for errors
- Use React DevTools browser extension for debugging

## Building for Production

### Backend
1. Update settings in `backend/community_hub/settings.py`:
   - Set `DEBUG = False`
   - Update `SECRET_KEY`
   - Configure `ALLOWED_HOSTS`
   - Use PostgreSQL instead of SQLite

2. Collect static files:
   ```bash
   python manage.py collectstatic
   ```

### Frontend
1. Build the production bundle:
   ```bash
   cd frontend
   npm run build
   ```

2. The built files will be in `frontend/dist/`

## Environment Variables

### Backend (.env)
Create a `.env` file in the backend directory:
```
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

### Frontend (.env)
Create a `.env` file in the frontend directory:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

## Next Steps

1. Customize the design and branding
2. Add authentication and user registration
3. Implement email notifications
4. Add image upload functionality
5. Create more detailed analytics
6. Add payment integration for events
7. Implement real-time notifications with WebSockets

## Support

For issues or questions:
- Check the README.md file
- Review Django documentation: https://docs.djangoproject.com/
- Review React documentation: https://react.dev/
- Review Tailwind CSS documentation: https://tailwindcss.com/docs

## License

MIT License - Feel free to use this project for learning or commercial purposes.
