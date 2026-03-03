# Community Hub - Deployment Guide

## Production Deployment Checklist

### Backend (Django) Preparation

#### 1. Environment Variables
Create a `.env` file in the backend directory:

```env
SECRET_KEY=your-super-secret-key-here-change-this
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
DATABASE_URL=postgresql://user:password@localhost:5432/community_hub
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

#### 2. Update Settings
In `backend/community_hub/settings.py`:

```python
import os
from decouple import config

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)
ALLOWED_HOSTS = config('ALLOWED_HOSTS', cast=lambda v: [s.strip() for s in v.split(',')])

# Database - Use PostgreSQL in production
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME'),
        'USER': config('DB_USER'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST', default='localhost'),
        'PORT': config('DB_PORT', default='5432'),
    }
}

# Security Settings
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'

# Static files
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')
STATIC_URL = '/static/'

# Media files
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
MEDIA_URL = '/media/'
```

#### 3. Install Production Dependencies
```bash
pip install gunicorn psycopg2-binary python-decouple whitenoise
```

Update `requirements.txt`:
```txt
Django==5.0.1
djangorestframework==3.14.0
django-cors-headers==4.3.1
drf-yasg==1.21.7
Pillow==10.2.0
python-decouple==3.8
gunicorn==21.2.0
psycopg2-binary==2.9.9
whitenoise==6.6.0
```

#### 4. Configure Static Files
Add to `settings.py`:
```python
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # Add this
    # ... other middleware
]

STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'
```

#### 5. Collect Static Files
```bash
python manage.py collectstatic --noinput
```

### Frontend (React) Preparation

#### 1. Update API URL
Create `.env.production` in frontend directory:
```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

Update `src/api/axios.js`:
```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
```

#### 2. Build for Production
```bash
cd frontend
npm run build
```

This creates optimized files in `frontend/dist/`

## Deployment Options

### Option 1: Traditional VPS (DigitalOcean, Linode, AWS EC2)

#### Backend Deployment

1. **Install System Dependencies**
```bash
sudo apt update
sudo apt install python3-pip python3-venv postgresql nginx
```

2. **Setup PostgreSQL**
```bash
sudo -u postgres psql
CREATE DATABASE community_hub;
CREATE USER community_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE community_hub TO community_user;
\q
```

3. **Deploy Django App**
```bash
cd /var/www/community-hub/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
```

4. **Configure Gunicorn**
Create `/etc/systemd/system/gunicorn.service`:
```ini
[Unit]
Description=gunicorn daemon
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/community-hub/backend
ExecStart=/var/www/community-hub/backend/venv/bin/gunicorn \
    --workers 3 \
    --bind unix:/var/www/community-hub/backend/gunicorn.sock \
    community_hub.wsgi:application

[Install]
WantedBy=multi-user.target
```

Start Gunicorn:
```bash
sudo systemctl start gunicorn
sudo systemctl enable gunicorn
```

5. **Configure Nginx**
Create `/etc/nginx/sites-available/community-hub`:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location = /favicon.ico { access_log off; log_not_found off; }
    
    location /static/ {
        root /var/www/community-hub/backend;
    }
    
    location /media/ {
        root /var/www/community-hub/backend;
    }

    location / {
        include proxy_params;
        proxy_pass http://unix:/var/www/community-hub/backend/gunicorn.sock;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/community-hub /etc/nginx/sites-enabled
sudo nginx -t
sudo systemctl restart nginx
```

#### Frontend Deployment

1. **Copy Build Files**
```bash
sudo cp -r frontend/dist/* /var/www/community-hub/frontend/
```

2. **Configure Nginx for Frontend**
Create `/etc/nginx/sites-available/community-hub-frontend`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/community-hub/frontend;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/community-hub-frontend /etc/nginx/sites-enabled
sudo systemctl restart nginx
```

3. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot --nginx -d api.yourdomain.com
```

### Option 2: Heroku Deployment

#### Backend on Heroku

1. **Create Heroku App**
```bash
heroku create community-hub-api
```

2. **Add PostgreSQL**
```bash
heroku addons:create heroku-postgresql:mini
```

3. **Create Procfile**
```
web: gunicorn community_hub.wsgi --log-file -
```

4. **Create runtime.txt**
```
python-3.11.0
```

5. **Deploy**
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
heroku run python manage.py migrate
heroku run python manage.py createsuperuser
```

#### Frontend on Vercel/Netlify

**Vercel:**
```bash
npm install -g vercel
cd frontend
vercel --prod
```

**Netlify:**
```bash
npm install -g netlify-cli
cd frontend
npm run build
netlify deploy --prod --dir=dist
```

### Option 3: Docker Deployment

#### Backend Dockerfile
Create `backend/Dockerfile`:
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN python manage.py collectstatic --noinput

EXPOSE 8000

CMD ["gunicorn", "community_hub.wsgi:application", "--bind", "0.0.0.0:8000"]
```

#### Frontend Dockerfile
Create `frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: community_hub
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: ./backend
    command: gunicorn community_hub.wsgi:application --bind 0.0.0.0:8000
    volumes:
      - ./backend:/app
      - static_volume:/app/staticfiles
      - media_volume:/app/media
    ports:
      - "8000:8000"
    env_file:
      - ./backend/.env
    depends_on:
      - db

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
  static_volume:
  media_volume:
```

Deploy:
```bash
docker-compose up -d
```

## Post-Deployment

### 1. Create Superuser
```bash
python manage.py createsuperuser
```

### 2. Load Sample Data (Optional)
```bash
python manage.py shell < manage_commands.py
```

### 3. Setup Monitoring
- Use services like Sentry for error tracking
- Setup uptime monitoring (UptimeRobot, Pingdom)
- Configure log aggregation (Papertrail, Loggly)

### 4. Backup Strategy
```bash
# Database backup
pg_dump community_hub > backup_$(date +%Y%m%d).sql

# Automated daily backups
0 2 * * * pg_dump community_hub > /backups/backup_$(date +\%Y\%m\%d).sql
```

### 5. Performance Optimization
- Enable Redis for caching
- Setup CDN for static files (Cloudflare, AWS CloudFront)
- Optimize database queries
- Enable gzip compression

## Maintenance

### Update Application
```bash
# Backend
cd backend
git pull
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
sudo systemctl restart gunicorn

# Frontend
cd frontend
git pull
npm install
npm run build
sudo cp -r dist/* /var/www/community-hub/frontend/
```

### Monitor Logs
```bash
# Gunicorn logs
sudo journalctl -u gunicorn -f

# Nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

## Security Best Practices

1. Keep dependencies updated
2. Use strong SECRET_KEY
3. Enable HTTPS only
4. Regular security audits
5. Implement rate limiting
6. Use environment variables for secrets
7. Regular backups
8. Monitor for suspicious activity

## Troubleshooting

### Common Issues

**502 Bad Gateway**
- Check Gunicorn is running: `sudo systemctl status gunicorn`
- Check socket file exists: `ls -l /var/www/community-hub/backend/gunicorn.sock`

**Static files not loading**
- Run collectstatic: `python manage.py collectstatic`
- Check Nginx configuration
- Verify file permissions

**Database connection errors**
- Check PostgreSQL is running: `sudo systemctl status postgresql`
- Verify database credentials in .env
- Check database exists: `sudo -u postgres psql -l`

**CORS errors**
- Verify CORS_ALLOWED_ORIGINS in settings.py
- Check frontend is using correct API URL

## Support Resources

- Django Documentation: https://docs.djangoproject.com/
- React Documentation: https://react.dev/
- Nginx Documentation: https://nginx.org/en/docs/
- PostgreSQL Documentation: https://www.postgresql.org/docs/
