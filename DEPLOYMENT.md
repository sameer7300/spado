# SPADO Deployment Guide

This guide covers deployment strategies and configurations for the SPADO project in production environments.

## 📋 Table of Contents

- [Deployment Overview](#deployment-overview)
- [Environment Preparation](#environment-preparation)
- [Database Setup](#database-setup)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Web Server Configuration](#web-server-configuration)
- [SSL/TLS Setup](#ssltls-setup)
- [Monitoring & Logging](#monitoring--logging)
- [Backup Strategy](#backup-strategy)
- [Troubleshooting](#troubleshooting)

## 🌐 Deployment Overview

### Architecture
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Load Balancer │────│   Web Server     │────│   Django App    │
│   (Nginx/CF)    │    │   (Nginx/Apache) │    │   (Gunicorn)    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │                        │
                                │                        │
                       ┌──────────────────┐    ┌─────────────────┐
                       │   Static Files   │    │   Database      │
                       │   (CDN/S3)       │    │   (PostgreSQL)  │
                       └──────────────────┘    └─────────────────┘
```

### Deployment Options

#### 1. **Traditional VPS/Server**
- Full control over environment
- Cost-effective for medium traffic
- Requires system administration

#### 2. **Docker Containers**
- Consistent environments
- Easy scaling
- Container orchestration support

#### 3. **Platform as a Service (PaaS)**
- Heroku, Railway, DigitalOcean App Platform
- Simplified deployment
- Automatic scaling

#### 4. **Cloud Providers**
- AWS, Google Cloud, Azure
- Scalable infrastructure
- Managed services available

## 🔧 Environment Preparation

### System Requirements

#### Minimum Requirements
- **CPU**: 2 cores
- **RAM**: 4GB
- **Storage**: 20GB SSD
- **OS**: Ubuntu 20.04+ / CentOS 8+ / Debian 11+

#### Recommended for Production
- **CPU**: 4+ cores
- **RAM**: 8GB+
- **Storage**: 50GB+ SSD
- **Network**: 1Gbps

### Software Dependencies

#### System Packages
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install -y python3 python3-pip python3-venv nodejs npm nginx postgresql postgresql-contrib redis-server supervisor git curl wget

# CentOS/RHEL
sudo yum update
sudo yum install -y python3 python3-pip nodejs npm nginx postgresql postgresql-server redis supervisor git curl wget
```

#### Python Dependencies
```bash
# Create production virtual environment
python3 -m venv /opt/spado/venv
source /opt/spado/venv/bin/activate
pip install --upgrade pip
```

## 🗄️ Database Setup

### PostgreSQL Configuration

#### Installation & Setup
```bash
# Ubuntu/Debian
sudo apt install postgresql postgresql-contrib

# Initialize and start PostgreSQL
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create database and user
sudo -u postgres psql
```

```sql
-- In PostgreSQL shell
CREATE DATABASE spado_prod;
CREATE USER spado_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE spado_prod TO spado_user;
ALTER USER spado_user CREATEDB;
\q
```

#### Database Configuration
```bash
# Edit PostgreSQL configuration
sudo nano /etc/postgresql/13/main/postgresql.conf

# Key settings for production
listen_addresses = 'localhost'
max_connections = 100
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 4MB
maintenance_work_mem = 64MB
```

#### Security Settings
```bash
# Edit pg_hba.conf
sudo nano /etc/postgresql/13/main/pg_hba.conf

# Add/modify these lines
local   spado_prod    spado_user                     md5
host    spado_prod    spado_user    127.0.0.1/32     md5
```

### Database Backup Setup
```bash
# Create backup script
sudo nano /opt/spado/scripts/backup_db.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/opt/spado/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="spado_prod"
DB_USER="spado_user"

mkdir -p $BACKUP_DIR
pg_dump -U $DB_USER -h localhost $DB_NAME | gzip > $BACKUP_DIR/spado_backup_$DATE.sql.gz

# Keep only last 7 days of backups
find $BACKUP_DIR -name "spado_backup_*.sql.gz" -mtime +7 -delete
```

```bash
# Make executable and add to cron
chmod +x /opt/spado/scripts/backup_db.sh
crontab -e

# Add daily backup at 2 AM
0 2 * * * /opt/spado/scripts/backup_db.sh
```

## 🐍 Backend Deployment

### Application Setup

#### Clone and Configure
```bash
# Create application directory
sudo mkdir -p /opt/spado
sudo chown $USER:$USER /opt/spado
cd /opt/spado

# Clone repository
git clone https://github.com/your-org/spado.git .

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
pip install gunicorn psycopg2-binary
```

#### Production Environment Variables
```bash
# Create production environment file
nano /opt/spado/.env.prod
```

```env
# Django Settings
SECRET_KEY=your-very-secure-secret-key-here
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com,your-server-ip

# Database
DATABASE_URL=postgresql://spado_user:your_secure_password@localhost:5432/spado_prod

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@yourdomain.com
EMAIL_HOST_PASSWORD=your-app-password
DEFAULT_FROM_EMAIL=SPADO <noreply@yourdomain.com>

# Security
SECURE_SSL_REDIRECT=True
SECURE_PROXY_SSL_HEADER=HTTP_X_FORWARDED_PROTO,https
SESSION_COOKIE_SECURE=True
CSRF_COOKIE_SECURE=True

# Static and Media Files
STATIC_ROOT=/opt/spado/staticfiles
MEDIA_ROOT=/opt/spado/media
STATIC_URL=/static/
MEDIA_URL=/media/

# Cache (Redis)
CACHE_URL=redis://127.0.0.1:6379/1
```

#### Django Configuration
```bash
# Activate environment
source /opt/spado/venv/bin/activate

# Run migrations
python manage.py migrate

# Collect static files
python manage.py collectstatic --noinput

# Create superuser
python manage.py createsuperuser

# Test configuration
python manage.py check --deploy
```

### Gunicorn Configuration

#### Create Gunicorn Configuration
```bash
nano /opt/spado/gunicorn.conf.py
```

```python
# Gunicorn configuration file
bind = "127.0.0.1:8000"
workers = 4
worker_class = "sync"
worker_connections = 1000
max_requests = 1000
max_requests_jitter = 100
timeout = 30
keepalive = 2
preload_app = True
user = "spado"
group = "spado"
tmp_upload_dir = None
errorlog = "/opt/spado/logs/gunicorn_error.log"
accesslog = "/opt/spado/logs/gunicorn_access.log"
loglevel = "info"
```

#### Create System Service
```bash
sudo nano /etc/systemd/system/spado.service
```

```ini
[Unit]
Description=SPADO Django Application
After=network.target postgresql.service

[Service]
Type=notify
User=spado
Group=spado
WorkingDirectory=/opt/spado
Environment=PATH=/opt/spado/venv/bin
EnvironmentFile=/opt/spado/.env.prod
ExecStart=/opt/spado/venv/bin/gunicorn --config /opt/spado/gunicorn.conf.py spado_project.wsgi:application
ExecReload=/bin/kill -s HUP $MAINPID
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

#### Start and Enable Service
```bash
# Create spado user
sudo useradd --system --home /opt/spado --shell /bin/bash spado
sudo chown -R spado:spado /opt/spado

# Create log directory
sudo mkdir -p /opt/spado/logs
sudo chown spado:spado /opt/spado/logs

# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable spado
sudo systemctl start spado
sudo systemctl status spado
```

## ⚛️ Frontend Deployment

### Build Process

#### Local Build
```bash
cd /opt/spado/frontend

# Install dependencies
npm ci --production

# Create production environment
nano .env.production
```

```env
VITE_API_URL=https://yourdomain.com/api
VITE_SITE_URL=https://yourdomain.com
```

```bash
# Build for production
npm run build

# Verify build
ls -la dist/
```

### Static File Serving

#### Option 1: Nginx Direct Serving
```bash
# Copy build files to web directory
sudo mkdir -p /var/www/spado
sudo cp -r /opt/spado/frontend/dist/* /var/www/spado/
sudo chown -R www-data:www-data /var/www/spado
```

#### Option 2: CDN Deployment
```bash
# Upload to S3/CloudFlare/etc.
aws s3 sync /opt/spado/frontend/dist/ s3://your-bucket-name/ --delete
```

## 🌐 Web Server Configuration

### Nginx Configuration

#### Main Configuration
```bash
sudo nano /etc/nginx/sites-available/spado
```

```nginx
# SPADO Nginx Configuration
upstream spado_backend {
    server 127.0.0.1:8000;
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

# HTTPS Configuration
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";
    add_header Referrer-Policy "strict-origin-when-cross-origin";

    # Frontend (React)
    location / {
        root /var/www/spado;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # Backend API
    location /api/ {
        proxy_pass http://spado_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_redirect off;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Django Admin
    location /admin/ {
        proxy_pass http://spado_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Static files (Django)
    location /static/ {
        alias /opt/spado/staticfiles/;
        expires 1y;
        add_header Cache-Control "public";
    }

    # Media files
    location /media/ {
        alias /opt/spado/media/;
        expires 1y;
        add_header Cache-Control "public";
    }

    # File upload size
    client_max_body_size 50M;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
```

#### Enable Site
```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/spado /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

## 🔒 SSL/TLS Setup

### Let's Encrypt (Certbot)

#### Installation
```bash
# Ubuntu/Debian
sudo apt install certbot python3-certbot-nginx

# CentOS/RHEL
sudo yum install certbot python3-certbot-nginx
```

#### Certificate Generation
```bash
# Generate certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Test auto-renewal
sudo certbot renew --dry-run

# Setup auto-renewal cron job
sudo crontab -e

# Add this line for automatic renewal
0 12 * * * /usr/bin/certbot renew --quiet
```

## 📊 Monitoring & Logging

### Application Monitoring

#### Supervisor Configuration
```bash
sudo nano /etc/supervisor/conf.d/spado.conf
```

```ini
[program:spado]
command=/opt/spado/venv/bin/gunicorn --config /opt/spado/gunicorn.conf.py spado_project.wsgi:application
directory=/opt/spado
user=spado
autostart=true
autorestart=true
redirect_stderr=true
stdout_logfile=/opt/spado/logs/supervisor.log
environment=PATH="/opt/spado/venv/bin"
```

#### Log Rotation
```bash
sudo nano /etc/logrotate.d/spado
```

```
/opt/spado/logs/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 spado spado
    postrotate
        systemctl reload spado
    endscript
}
```

### System Monitoring

#### Basic Monitoring Script
```bash
nano /opt/spado/scripts/health_check.sh
```

```bash
#!/bin/bash
# SPADO Health Check Script

LOG_FILE="/opt/spado/logs/health_check.log"
DATE=$(date '+%Y-%m-%d %H:%M:%S')

# Check Django application
if curl -f -s http://127.0.0.1:8000/api/core/navigation/ > /dev/null; then
    echo "$DATE - Django: OK" >> $LOG_FILE
else
    echo "$DATE - Django: ERROR" >> $LOG_FILE
    systemctl restart spado
fi

# Check PostgreSQL
if pg_isready -h localhost -p 5432 > /dev/null; then
    echo "$DATE - PostgreSQL: OK" >> $LOG_FILE
else
    echo "$DATE - PostgreSQL: ERROR" >> $LOG_FILE
fi

# Check Nginx
if systemctl is-active --quiet nginx; then
    echo "$DATE - Nginx: OK" >> $LOG_FILE
else
    echo "$DATE - Nginx: ERROR" >> $LOG_FILE
    systemctl restart nginx
fi
```

```bash
# Make executable and add to cron
chmod +x /opt/spado/scripts/health_check.sh

# Add to crontab (every 5 minutes)
crontab -e
*/5 * * * * /opt/spado/scripts/health_check.sh
```

## 💾 Backup Strategy

### Automated Backup Script
```bash
nano /opt/spado/scripts/full_backup.sh
```

```bash
#!/bin/bash
# SPADO Full Backup Script

BACKUP_DIR="/opt/spado/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="spado_full_backup_$DATE"

mkdir -p $BACKUP_DIR

# Database backup
pg_dump -U spado_user -h localhost spado_prod | gzip > $BACKUP_DIR/${BACKUP_NAME}_db.sql.gz

# Media files backup
tar -czf $BACKUP_DIR/${BACKUP_NAME}_media.tar.gz -C /opt/spado media/

# Application code backup (excluding venv and logs)
tar --exclude='venv' --exclude='logs' --exclude='*.pyc' --exclude='__pycache__' \
    -czf $BACKUP_DIR/${BACKUP_NAME}_code.tar.gz -C /opt spado/

# Upload to remote storage (optional)
# aws s3 cp $BACKUP_DIR/${BACKUP_NAME}* s3://your-backup-bucket/

# Clean old backups (keep 30 days)
find $BACKUP_DIR -name "spado_full_backup_*" -mtime +30 -delete

echo "Backup completed: $BACKUP_NAME"
```

### Restore Procedure
```bash
# Restore database
gunzip -c backup_db.sql.gz | psql -U spado_user -h localhost spado_prod

# Restore media files
tar -xzf backup_media.tar.gz -C /opt/spado/

# Restore application code
tar -xzf backup_code.tar.gz -C /opt/

# Restart services
sudo systemctl restart spado nginx
```

## 🔧 Troubleshooting

### Common Issues

#### 1. **502 Bad Gateway**
```bash
# Check Gunicorn status
sudo systemctl status spado

# Check Gunicorn logs
tail -f /opt/spado/logs/gunicorn_error.log

# Check Nginx error logs
tail -f /var/log/nginx/error.log

# Restart services
sudo systemctl restart spado nginx
```

#### 2. **Static Files Not Loading**
```bash
# Collect static files
cd /opt/spado
source venv/bin/activate
python manage.py collectstatic --noinput

# Check permissions
sudo chown -R spado:spado /opt/spado/staticfiles
sudo chmod -R 755 /opt/spado/staticfiles
```

#### 3. **Database Connection Issues**
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Test connection
psql -U spado_user -h localhost spado_prod

# Check logs
tail -f /var/log/postgresql/postgresql-13-main.log
```

#### 4. **SSL Certificate Issues**
```bash
# Check certificate status
sudo certbot certificates

# Renew certificate
sudo certbot renew

# Test SSL configuration
openssl s_client -connect yourdomain.com:443
```

### Performance Optimization

#### Database Optimization
```sql
-- Analyze database performance
ANALYZE;

-- Check slow queries
SELECT query, mean_time, calls 
FROM pg_stat_statements 
ORDER BY mean_time DESC 
LIMIT 10;
```

#### Application Optimization
```bash
# Enable Django caching
pip install django-redis

# Add to settings.py
CACHES = {
    'default': {
        'BACKEND': 'django_redis.cache.RedisCache',
        'LOCATION': 'redis://127.0.0.1:6379/1',
        'OPTIONS': {
            'CLIENT_CLASS': 'django_redis.client.DefaultClient',
        }
    }
}
```

## 📋 Deployment Checklist

### Pre-deployment
- [ ] Code tested in staging environment
- [ ] Database migrations reviewed
- [ ] Environment variables configured
- [ ] SSL certificates ready
- [ ] Backup procedures tested

### Deployment
- [ ] Database backed up
- [ ] Application deployed
- [ ] Migrations run
- [ ] Static files collected
- [ ] Services restarted
- [ ] Health checks passing

### Post-deployment
- [ ] Application functionality verified
- [ ] Performance monitoring active
- [ ] Error tracking configured
- [ ] Backup schedule confirmed
- [ ] Documentation updated

## 🚀 Continuous Deployment

### GitHub Actions Example
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to server
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /opt/spado
            git pull origin main
            source venv/bin/activate
            pip install -r requirements.txt
            python manage.py migrate
            python manage.py collectstatic --noinput
            sudo systemctl restart spado
```

---

**For additional support, refer to the [README.md](README.md) or contact the development team.**
