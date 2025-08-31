# SPADO Installation Guide

This guide provides detailed instructions for setting up the SPADO project on your local development environment.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software
- **Python 3.8+** (recommended: Python 3.10 or 3.11)
- **Node.js 18+** (LTS version recommended)
- **npm** or **yarn** package manager
- **Git** for version control

### Optional but Recommended
- **Virtual Environment** (venv, conda, or virtualenv)
- **VS Code** or your preferred IDE
- **Postman** or similar API testing tool

## 🔧 System Setup

### Windows
```bash
# Install Python from python.org
# Install Node.js from nodejs.org
# Install Git from git-scm.com

# Verify installations
python --version
node --version
npm --version
git --version
```

### macOS
```bash
# Using Homebrew
brew install python@3.11 node git

# Verify installations
python3 --version
node --version
npm --version
git --version
```

### Linux (Ubuntu/Debian)
```bash
# Update package list
sudo apt update

# Install Python, Node.js, and Git
sudo apt install python3 python3-pip python3-venv nodejs npm git

# Verify installations
python3 --version
node --version
npm --version
git --version
```

## 📥 Project Setup

### 1. Clone the Repository

```bash
# Clone the project
git clone https://github.com/your-org/spado.git
cd spado

# Verify project structure
ls -la
```

### 2. Backend Setup (Django)

#### Create Virtual Environment
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

# Verify activation (should show (venv) in prompt)
which python  # Should point to venv/bin/python
```

#### Install Python Dependencies
```bash
# Upgrade pip
pip install --upgrade pip

# Install project dependencies
pip install -r requirements.txt

# Verify installation
pip list
```

#### Environment Configuration
```bash
# Create environment file
cp .env.example .env  # If .env.example exists
# OR create .env manually

# Edit .env file with your settings
nano .env  # or use your preferred editor
```

**Sample .env file:**
```env
# Django Settings
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database (SQLite is default, no additional config needed)
# For PostgreSQL:
# DATABASE_URL=postgresql://user:password@localhost:5432/spado_db

# Email Configuration
EMAIL_HOST_USER=your-email@example.com
EMAIL_HOST_PASSWORD=your-email-password

# Media and Static Files
MEDIA_ROOT=media/
STATIC_ROOT=staticfiles/
```

#### Database Setup
```bash
# Run initial migrations
python manage.py migrate

# Create superuser account
python manage.py createsuperuser
# Follow prompts to create admin account

# Load initial data (if fixtures exist)
python manage.py loaddata initial_data.json  # Optional

# Verify database setup
python manage.py showmigrations
```

#### Test Backend
```bash
# Start Django development server
python manage.py runserver

# Server should start at http://127.0.0.1:8000/
# Test admin interface at http://127.0.0.1:8000/admin/
# Test API at http://127.0.0.1:8000/api/
```

### 3. Frontend Setup (React)

#### Navigate to Frontend Directory
```bash
# Open new terminal and navigate to frontend
cd frontend

# Verify package.json exists
ls -la package.json
```

#### Install Node Dependencies
```bash
# Install dependencies
npm install

# Or using yarn
yarn install

# Verify installation
npm list --depth=0
```

#### Environment Configuration
```bash
# Create frontend environment file
cp .env.example .env.local  # If exists
# OR create .env.local manually

# Edit environment file
nano .env.local
```

**Sample .env.local file:**
```env
# API Configuration
VITE_API_URL=http://127.0.0.1:8000/api

# Development Settings
VITE_DEV_MODE=true
```

#### Test Frontend
```bash
# Start Vite development server
npm run dev

# Server should start at http://localhost:5173/
# Vite will proxy API requests to Django backend
```

## 🔍 Verification Steps

### 1. Backend Verification
```bash
# In backend terminal
python manage.py check
python manage.py test  # If tests exist

# Test API endpoints
curl http://127.0.0.1:8000/api/core/navigation/
```

### 2. Frontend Verification
```bash
# In frontend terminal
npm run lint     # Check code quality
npm run build    # Test production build
npm run preview  # Preview production build
```

### 3. Full Stack Integration
1. **Backend running**: http://127.0.0.1:8000/
2. **Frontend running**: http://localhost:5173/
3. **API communication**: Frontend should load data from backend
4. **Admin access**: http://127.0.0.1:8000/admin/ with superuser credentials
5. **Page builder**: http://localhost:5173/pagebuilder (requires superuser login)

## 🛠️ Development Tools Setup

### VS Code Extensions (Recommended)
```json
{
  "recommendations": [
    "ms-python.python",
    "ms-python.pylint",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next",
    "ms-vscode.vscode-json"
  ]
}
```

### Django Extensions
```bash
# Install useful Django extensions for development
pip install django-extensions
pip install django-debug-toolbar

# Add to INSTALLED_APPS in settings.py
```

### Frontend Development Tools
```bash
# Install global tools
npm install -g @typescript-eslint/cli
npm install -g prettier

# Setup pre-commit hooks (optional)
npm install --save-dev husky lint-staged
```

## 🗄️ Database Configuration

### SQLite (Default)
No additional configuration needed. Database file will be created as `db.sqlite3`.

### PostgreSQL (Production Recommended)
```bash
# Install PostgreSQL
# Ubuntu/Debian
sudo apt install postgresql postgresql-contrib

# macOS
brew install postgresql

# Windows: Download from postgresql.org

# Install Python PostgreSQL adapter
pip install psycopg2-binary

# Update .env file
DATABASE_URL=postgresql://username:password@localhost:5432/spado_db

# Create database
sudo -u postgres createdb spado_db
```

### MySQL (Alternative)
```bash
# Install MySQL
# Ubuntu/Debian
sudo apt install mysql-server

# macOS
brew install mysql

# Install Python MySQL adapter
pip install mysqlclient

# Update .env file
DATABASE_URL=mysql://username:password@localhost:3306/spado_db
```

## 📧 Email Configuration

### Development (Console Backend)
```python
# In settings.py for development
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
```

### Production (SMTP)
```env
# In .env file
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
DEFAULT_FROM_EMAIL=SPADO <your-email@gmail.com>
```

## 🚨 Troubleshooting

### Common Issues

#### Python/Django Issues
```bash
# Module not found error
pip install --upgrade pip
pip install -r requirements.txt

# Migration issues
python manage.py makemigrations
python manage.py migrate --run-syncdb

# Static files issues
python manage.py collectstatic

# Permission issues (Linux/macOS)
sudo chown -R $USER:$USER .
```

#### Node/React Issues
```bash
# Node modules issues
rm -rf node_modules package-lock.json
npm install

# Port already in use
lsof -ti:5173 | xargs kill -9  # Kill process on port 5173

# Build issues
npm run build --verbose
```

#### CORS Issues
```python
# In settings.py, ensure CORS is properly configured
CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
]

CORS_ALLOW_CREDENTIALS = True
```

### Performance Issues
```bash
# Django debug toolbar (development only)
pip install django-debug-toolbar

# Frontend bundle analysis
npm run build
npm run analyze  # If configured
```

## 📚 Next Steps

After successful installation:

1. **Explore the Admin Interface**: http://127.0.0.1:8000/admin/
2. **Try the Page Builder**: http://localhost:5173/pagebuilder
3. **Read API Documentation**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
4. **Check Contributing Guidelines**: [CONTRIBUTING.md](CONTRIBUTING.md)
5. **Review Deployment Guide**: [DEPLOYMENT.md](DEPLOYMENT.md)

## 🆘 Getting Help

If you encounter issues:

1. **Check the logs**: Both Django and Vite provide detailed error messages
2. **Verify prerequisites**: Ensure all required software is installed
3. **Check environment variables**: Verify .env files are properly configured
4. **Review documentation**: Check project-specific docs
5. **Search issues**: Look for similar problems in GitHub issues
6. **Ask for help**: Create a new issue with detailed error information

## 📝 Development Workflow

```bash
# Daily development routine
# Terminal 1: Backend
cd spado
source venv/bin/activate  # Windows: venv\Scripts\activate
python manage.py runserver

# Terminal 2: Frontend
cd spado/frontend
npm run dev

# Terminal 3: Additional commands
cd spado
source venv/bin/activate
# Run migrations, tests, etc.
```

---

**Happy coding! 🚀**
