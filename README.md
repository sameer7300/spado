# SPADO - Sustainable Peace And Development Organization

<div align="center">
  <img src="frontend/src/assets/images/logo.png" alt="SPADO Logo" width="200"/>
  
  [![Django](https://img.shields.io/badge/Django-5.0.7-green.svg)](https://djangoproject.com/)
  [![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
</div>

## 🌟 Overview

SPADO is a comprehensive web application for the Sustainable Peace And Development Organization, featuring a modern full-stack architecture with Django REST API backend and React TypeScript frontend. The project includes an advanced Elementor-like page builder system for dynamic content management.

### ✨ Key Features

- 🎨 **Advanced Page Builder** - Drag-and-drop interface with 8+ widget types
- 📱 **Responsive Design** - Mobile-first approach with modern UI/UX
- 🔐 **Authentication System** - Role-based access control with superuser privileges
- 📊 **Content Management** - 20+ content models covering all organizational needs
- 🌐 **REST API** - 15+ endpoints for seamless frontend-backend communication
- 📧 **Email Integration** - Automated notifications and contact form processing
- 🎯 **SEO Optimized** - Meta tags, structured URLs, and social media integration
- 📝 **Blog System** - Full-featured blog with categories and rich content
- ⭐ **Testimonial System** - Complete workflow with approval and email notifications

## 🏗️ Architecture

```
SPADO/
├── 🐍 Backend (Django 5.0.7)
│   ├── core/              # Main content models & APIs
│   ├── testimonials/      # Testimonial management system
│   ├── contact_form/      # Contact form handling
│   ├── pagebuilder/       # Page builder backend
│   └── spado_project/     # Django project settings
│
├── ⚛️ Frontend (React 18 + TypeScript)
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # 25+ page components
│   │   ├── pagebuilder/   # Page builder interface
│   │   ├── services/      # API communication layer
│   │   └── types/         # TypeScript definitions
│   └── public/            # Static assets
│
├── 📁 Media & Static Files
├── 🗄️ Database (SQLite with 27+ migrations)
└── 📚 Documentation
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 18+
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/spado.git
cd spado
```

### 2. Backend Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup database
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start Django server
python manage.py runserver
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000/api
- **Django Admin**: http://localhost:8000/admin
- **Page Builder**: http://localhost:5173/pagebuilder

## 📖 Documentation

- [📋 Installation Guide](INSTALLATION.md) - Detailed setup instructions
- [🔌 API Documentation](API_DOCUMENTATION.md) - Complete API reference
- [🚀 Deployment Guide](DEPLOYMENT.md) - Production deployment instructions
- [🎨 Page Builder Guide](README-PAGEBUILDER.md) - Page builder documentation
- [🤝 Contributing Guidelines](CONTRIBUTING.md) - Development guidelines

## 🛠️ Technology Stack

### Backend
- **Django 5.0.7** - Web framework
- **Django REST Framework 3.15.1** - API development
- **SQLite** - Database (easily switchable to PostgreSQL/MySQL)
- **Django CKEditor 6.7.0** - Rich text editing
- **Pillow 10.0.0** - Image processing
- **CORS Headers 4.3.1** - Cross-origin resource sharing

### Frontend
- **React 18.3.1** - UI library
- **TypeScript 5.8.3** - Type safety
- **Vite 7.1.2** - Build tool and dev server
- **React Router DOM 7.8.1** - Client-side routing
- **Axios 1.11.0** - HTTP client
- **Zustand 5.0.8** - State management
- **Framer Motion 11.18.2** - Animations
- **DND Kit** - Drag and drop functionality
- **TipTap** - Rich text editor for page builder

## 🎯 Core Features

### Content Management System
- **Dynamic Page Heroes** for 40+ page types
- **Rich Text Content** with CKEditor integration
- **Media Management** with organized upload paths
- **SEO-Friendly URLs** with automatic slug generation
- **Multi-language Support** ready architecture

### Page Builder System
- **Drag & Drop Interface** - Intuitive visual editor
- **8 Widget Types**: Hero, Text, Image, Feature, Button, TextImage, TextSlider, TextVideo
- **Visual Property Editor** - Real-time editing with color pickers
- **Undo/Redo System** - Full history management (50 states)
- **Preview Mode** - Live preview of pages
- **Version Control** - Draft/published states with auto-versioning
- **Responsive Design** - Mobile-first widget system

### API Architecture
- **RESTful Design** - Clean, predictable endpoints
- **Filtering & Pagination** - Efficient data retrieval
- **Slug-based Lookups** - SEO-friendly URL patterns
- **CORS Enabled** - Seamless frontend integration
- **Error Handling** - Comprehensive error responses

## 📱 Responsive Design

The application is built with a mobile-first approach:

- **Breakpoints**: Mobile (320px+), Tablet (768px+), Desktop (1024px+)
- **Touch-Friendly** - Optimized for touch interactions
- **Progressive Enhancement** - Works on all devices
- **Performance Optimized** - Fast loading on all connections

## 🔐 Security Features

- **Authentication System** - Django's built-in auth with custom extensions
- **Role-Based Access** - Superuser privileges for admin features
- **CSRF Protection** - Cross-site request forgery protection
- **Input Validation** - Comprehensive data validation
- **File Upload Security** - Safe file handling and validation

## 🌐 Deployment

### Development
```bash
# Backend
python manage.py runserver

# Frontend
cd frontend && npm run dev
```

### Production
```bash
# Build frontend
cd frontend && npm run build

# Collect static files
python manage.py collectstatic

# Run with production server (e.g., Gunicorn)
gunicorn spado_project.wsgi:application
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed production setup.

## 📊 Project Statistics

- **Backend**: 20+ Django models, 15+ API endpoints, 27+ database migrations
- **Frontend**: 25+ React components, 8 page builder widgets, TypeScript throughout
- **Features**: Authentication, CMS, Page Builder, Blog, Testimonials, Contact Forms
- **Lines of Code**: 10,000+ lines across Python, TypeScript, and CSS

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check our comprehensive docs in the `/docs` folder
- **Issues**: Report bugs and request features via GitHub Issues
- **Email**: Contact us at info@spado.org.pk
- **Community**: Join our discussions in GitHub Discussions

## 🙏 Acknowledgments

- Django and React communities for excellent frameworks
- Contributors who helped build this project
- SPADO organization for their mission of sustainable peace and development

---

<div align="center">
  <p>Built with ❤️ for sustainable peace and development</p>
  <p>© 2024 Sustainable Peace And Development Organization (SPADO)</p>
</div>
