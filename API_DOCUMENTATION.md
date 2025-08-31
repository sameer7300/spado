# SPADO API Documentation

This document provides comprehensive information about the SPADO REST API endpoints, request/response formats, and usage examples.

## 📋 Table of Contents

- [Base Information](#base-information)
- [Authentication](#authentication)
- [Core Content APIs](#core-content-apis)
- [Page Builder APIs](#page-builder-apis)
- [Testimonial APIs](#testimonial-apis)
- [Contact Form APIs](#contact-form-apis)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)
- [Examples](#examples)

## 🌐 Base Information

### Base URL
```
Development: http://127.0.0.1:8000/api/
Production: https://your-domain.com/api/
```

### Content Type
All API requests and responses use `application/json` content type.

### CORS Configuration
The API supports CORS for frontend applications running on:
- `http://localhost:5173` (Vite dev server)
- `http://127.0.0.1:5173`

## 🔐 Authentication

### Authentication Methods
- **Session Authentication**: For web browser requests
- **Token Authentication**: For API clients (if implemented)
- **Superuser Required**: Some endpoints require superuser privileges

### Login Endpoint
```http
POST /api/auth/login/
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}
```

### Response
```json
{
  "user": {
    "id": 1,
    "username": "admin",
    "is_superuser": true
  },
  "message": "Login successful"
}
```

## 🏠 Core Content APIs

### Navigation

#### Get Navigation Items
```http
GET /api/core/navigation/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Home",
    "url": "/",
    "order": 1,
    "is_active": true,
    "is_external": false,
    "open_in_new_tab": false,
    "css_class": "",
    "sub_navigation": [
      {
        "id": 1,
        "title": "About Us",
        "url": "/about",
        "order": 1,
        "is_active": true,
        "is_external": false,
        "open_in_new_tab": false,
        "css_class": ""
      }
    ]
  }
]
```

### Home Page Content

#### Get Home Page Sliders
```http
GET /api/core/home-sliders/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Welcome to SPADO",
    "subtitle": "Sustainable Peace and Development",
    "background_image": "/media/home/slider/slider1.jpg",
    "link_url": "https://example.com",
    "link_text": "Learn More",
    "order": 1,
    "is_active": true
  }
]
```

#### Get Welcome Section
```http
GET /api/core/welcome-section/
```

**Response:**
```json
[
  {
    "id": 1,
    "section_title": "Welcome to",
    "main_title": "Sustainable Peace And Development Organization (SPADO)",
    "description_1": "First description paragraph...",
    "description_2": "Second description paragraph...",
    "left_image": "/media/home/welcome/left.jpg",
    "right_image": "/media/home/welcome/right.jpg",
    "is_active": true
  }
]
```

#### Get Latest Events
```http
GET /api/core/events/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Peace Conference 2024",
    "description": "Annual peace conference...",
    "image": "/media/home/events/event1.jpg",
    "link_url": "/events/peace-conference-2024",
    "date_created": "2024-01-15T10:00:00Z",
    "order": 1,
    "is_active": true,
    "aos_animation": "fadeInUp",
    "aos_duration": "0.5s",
    "aos_delay": ".3s"
  }
]
```

#### Get Thematic Areas
```http
GET /api/core/thematic-areas/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Peacebuilding",
    "description": "Building sustainable peace...",
    "background_image": "/media/home/thematic/peace.jpg",
    "link_url": "peacebuilding",
    "order": 1,
    "is_active": true,
    "column_size": "col-lg-4",
    "aos_animation": "fadeInUp",
    "aos_duration": "0.5s",
    "aos_delay": ".3s"
  }
]
```

#### Get Campaigns
```http
GET /api/core/campaigns/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Stop Killer Robots",
    "description": "Campaign against autonomous weapons...",
    "image": "/media/home/campaigns/robots.jpg",
    "link_url": "stop_killer_robots",
    "order": 1,
    "is_active": true
  }
]
```

### Page Heroes

#### Get Page Hero by Page Type
```http
GET /api/core/page-heroes/?page=about
```

**Response:**
```json
[
  {
    "id": 1,
    "page": "about",
    "title": "About SPADO",
    "background_image": "/media/hero_images/about.jpg",
    "is_active": true
  }
]
```

### Content Pages

#### Get Mission Content
```http
GET /api/core/missions/
```

#### Get Peacebuilding Content
```http
GET /api/core/peacebuilding-content/
GET /api/core/peacebuilding-projects/
```

#### Get Education Content
```http
GET /api/core/education-content/
GET /api/core/education-projects/
```

#### Get Youth Engagement Content
```http
GET /api/core/youth-engagement-content/
GET /api/core/youth-engagement-projects/
GET /api/core/youth-engagement-sections/
GET /api/core/youth-engagement-gallery/
```

#### Get Climate Change Content
```http
GET /api/core/climate-change-content/
GET /api/core/climate-change-cards/
GET /api/core/climate-change-gallery/
```

#### Get Arms Control Content
```http
GET /api/core/arms-control-content/
GET /api/core/arms-control-cards/
```

#### Get Good Governance Content
```http
GET /api/core/good-governance-content/
GET /api/core/good-governance-cards/
```

### Blog System

#### Get Blog Posts
```http
GET /api/core/blog-posts/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Peace in the Digital Age",
    "slug": "peace-digital-age",
    "content": "Blog post content...",
    "author": {
      "id": 1,
      "username": "admin"
    },
    "category": {
      "id": 1,
      "name": "Peace Studies",
      "slug": "peace-studies"
    },
    "featured_image": "/media/blog/post1.jpg",
    "created_at": "2024-01-15T10:00:00Z",
    "updated_at": "2024-01-15T10:00:00Z",
    "is_published": true
  }
]
```

#### Get Single Blog Post
```http
GET /api/core/blog-posts/{slug}/
```

### Publications

#### Get Publications
```http
GET /api/core/publications/
```

#### Get Research Publications
```http
GET /api/core/research-publications/
```

## 🎨 Page Builder APIs

**Note:** All Page Builder APIs require superuser authentication.

### Pages Management

#### List Pages
```http
GET /api/pagebuilder/pages/
Authorization: Required (Superuser)
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Home Page",
    "slug": "home-page",
    "seo_title": "SPADO - Home",
    "meta_description": "Welcome to SPADO",
    "published_version": 2,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-15T10:00:00Z"
  }
]
```

#### Create Page
```http
POST /api/pagebuilder/pages/
Authorization: Required (Superuser)
Content-Type: application/json

{
  "title": "New Page",
  "slug": "new-page",
  "seo_title": "New Page - SPADO",
  "meta_description": "Description of the new page"
}
```

#### Get Page
```http
GET /api/pagebuilder/pages/{id}/
Authorization: Required (Superuser)
```

#### Update Page
```http
PUT /api/pagebuilder/pages/{id}/
Authorization: Required (Superuser)
Content-Type: application/json

{
  "title": "Updated Page Title",
  "seo_title": "Updated SEO Title"
}
```

#### Delete Page
```http
DELETE /api/pagebuilder/pages/{id}/
Authorization: Required (Superuser)
```

### Page Versions

#### List Page Versions
```http
GET /api/pagebuilder/versions/?page={page_id}
Authorization: Required (Superuser)
```

#### Create Page Version
```http
POST /api/pagebuilder/versions/
Authorization: Required (Superuser)
Content-Type: application/json

{
  "page": 1,
  "schema": {
    "sections": [
      {
        "id": "section_1",
        "type": "section",
        "props": {
          "backgroundColor": "#ffffff",
          "padding": "60px 0"
        },
        "columns": [
          {
            "id": "column_1",
            "width": 12,
            "widgets": [
              {
                "id": "widget_1",
                "type": "hero",
                "props": {
                  "heading": "Welcome to SPADO",
                  "subheading": "Building sustainable peace",
                  "backgroundImage": "/media/hero.jpg"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "notes": "Initial version"
}
```

#### Publish Version
```http
POST /api/pagebuilder/versions/{id}/publish/
Authorization: Required (Superuser)
```

### Published Pages

#### Get Published Page by Slug
```http
GET /api/pagebuilder/pages/published/{slug}/
```

**Response:**
```json
{
  "id": 1,
  "title": "Home Page",
  "slug": "home-page",
  "seo_title": "SPADO - Home",
  "meta_description": "Welcome to SPADO",
  "schema": {
    "sections": [...]
  },
  "published_at": "2024-01-15T10:00:00Z"
}
```

#### Preview Page
```http
GET /api/pagebuilder/pages/preview/{slug}/
Authorization: Required (Superuser)
```

### Media Upload

#### Upload Media Asset
```http
POST /api/pagebuilder/upload/
Authorization: Required (Superuser)
Content-Type: multipart/form-data

file: [binary file data]
alt_text: "Description of the image"
```

**Response:**
```json
{
  "id": 1,
  "url": "/media/pagebuilder/media/image.jpg",
  "filename": "image.jpg",
  "file_type": "image",
  "alt_text": "Description of the image",
  "created_at": "2024-01-15T10:00:00Z"
}
```

## ⭐ Testimonial APIs

### Get Approved Testimonials
```http
GET /api/testimonials/
```

**Response:**
```json
[
  {
    "id": 1,
    "full_name": "John Doe",
    "message": "SPADO has made a significant impact...",
    "rating": 5,
    "image_url": "/media/testimonials/john.jpg",
    "status": "approved",
    "submitted_at": "2024-01-15T10:00:00Z",
    "is_featured": true,
    "display_order": 1
  }
]
```

### Submit Testimonial
```http
POST /api/testimonials/submit/
Content-Type: application/json

{
  "full_name": "Jane Smith",
  "email": "jane@example.com",
  "message": "Excellent work by SPADO team...",
  "rating": 5
}
```

**Response:**
```json
{
  "message": "Testimonial submitted successfully. It will be reviewed before publication.",
  "id": 2
}
```

## 📞 Contact Form APIs

### Submit Contact Form
```http
POST /api/contact/submit/
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry about programs",
  "message": "I would like to know more about your programs..."
}
```

**Response:**
```json
{
  "message": "Thank you for your message. We will get back to you soon.",
  "success": true
}
```

## ❌ Error Handling

### HTTP Status Codes
- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

### Error Response Format
```json
{
  "error": "Error message",
  "details": {
    "field_name": ["Field-specific error message"]
  },
  "status_code": 400
}
```

### Common Errors

#### Validation Error (400)
```json
{
  "error": "Validation failed",
  "details": {
    "email": ["Enter a valid email address."],
    "rating": ["Ensure this value is less than or equal to 5."]
  },
  "status_code": 400
}
```

#### Authentication Error (401)
```json
{
  "error": "Authentication credentials were not provided.",
  "status_code": 401
}
```

#### Permission Error (403)
```json
{
  "error": "You do not have permission to perform this action.",
  "status_code": 403
}
```

#### Not Found Error (404)
```json
{
  "error": "Not found.",
  "status_code": 404
}
```

## 🚦 Rate Limiting

Currently, no rate limiting is implemented, but it's recommended for production:

- **General APIs**: 100 requests per minute per IP
- **Authentication**: 5 login attempts per minute per IP
- **File Upload**: 10 uploads per minute per user

## 📝 Examples

### JavaScript/Axios Examples

#### Basic API Call
```javascript
import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

// Get navigation
const getNavigation = async () => {
  try {
    const response = await axios.get(`${API_BASE}/core/navigation/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching navigation:', error);
    throw error;
  }
};
```

#### Authenticated Request
```javascript
// Login first
const login = async (username, password) => {
  const response = await axios.post(`${API_BASE}/auth/login/`, {
    username,
    password
  });
  return response.data;
};

// Make authenticated request
const createPage = async (pageData) => {
  const response = await axios.post(`${API_BASE}/pagebuilder/pages/`, pageData, {
    withCredentials: true // Include session cookies
  });
  return response.data;
};
```

#### File Upload
```javascript
const uploadMedia = async (file, altText) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('alt_text', altText);

  const response = await axios.post(`${API_BASE}/pagebuilder/upload/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    withCredentials: true
  });
  
  return response.data;
};
```

### Python/Requests Examples

#### Basic API Call
```python
import requests

API_BASE = 'http://127.0.0.1:8000/api'

# Get blog posts
response = requests.get(f'{API_BASE}/core/blog-posts/')
if response.status_code == 200:
    blog_posts = response.json()
    print(f"Found {len(blog_posts)} blog posts")
else:
    print(f"Error: {response.status_code}")
```

#### Submit Testimonial
```python
testimonial_data = {
    'full_name': 'Alice Johnson',
    'email': 'alice@example.com',
    'message': 'Great organization!',
    'rating': 5
}

response = requests.post(f'{API_BASE}/testimonials/submit/', json=testimonial_data)
if response.status_code == 201:
    print("Testimonial submitted successfully")
else:
    print(f"Error: {response.json()}")
```

### cURL Examples

#### Get Navigation
```bash
curl -X GET "http://127.0.0.1:8000/api/core/navigation/" \
  -H "Accept: application/json"
```

#### Submit Contact Form
```bash
curl -X POST "http://127.0.0.1:8000/api/contact/submit/" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "Test message"
  }'
```

## 🔍 Testing the API

### Using Postman
1. Import the API collection (if available)
2. Set base URL as environment variable
3. Test authentication endpoints first
4. Use collection runner for automated testing

### Using Django REST Framework Browser
Visit `http://127.0.0.1:8000/api/` in your browser to use the built-in API browser interface.

## 📚 Additional Resources

- [Django REST Framework Documentation](https://www.django-rest-framework.org/)
- [HTTP Status Codes Reference](https://httpstatuses.com/)
- [JSON API Specification](https://jsonapi.org/)

---

**For more information, please refer to the main [README.md](README.md) or contact the development team.**
