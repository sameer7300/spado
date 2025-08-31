# SPADO Page Builder

A comprehensive Elementor-like drag-and-drop page builder built with React, TypeScript, and Django REST API integration.

> **Note**: This is a specialized documentation for the Page Builder component. For general project information, see the main [README.md](README.md).

## 🚀 Features

- **Drag & Drop Interface**: Intuitive visual editor with dnd-kit
- **Rich Widget Library**: Hero sections, text blocks, images, features, and buttons
- **Visual Property Editor**: Real-time editing with color pickers, rich text editor, and media uploads
- **Undo/Redo System**: Full history management with keyboard shortcuts
- **Preview Mode**: Live preview of your pages
- **Authentication**: Superuser-only access control
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **API Integration**: Full CRUD operations with Django backend

## 📁 Project Structure

```
frontend/src/pagebuilder/
├── api/
│   └── client.ts              # Django API integration
├── components/
│   ├── PageBuilderEditor.tsx  # Main editor interface
│   ├── PageBuilderList.tsx    # Page management dashboard
│   ├── PublishedPageView.tsx  # Public page viewer
│   └── Toast.tsx              # Notification system
├── editor/
│   ├── Canvas.tsx             # Drag & drop canvas
│   ├── Sidebar.tsx            # Property inspector
│   ├── Toolbar.tsx            # Action buttons
│   └── Palette.tsx            # Widget library
├── renderer/
│   └── PageRenderer.tsx       # Schema-to-HTML renderer
├── state/
│   └── useBuilderStore.ts     # Zustand state management
├── widgets/
│   ├── HeroWidget.tsx         # Hero section component
│   ├── TextWidget.tsx         # Rich text component
│   ├── ImageWidget.tsx        # Image component
│   ├── FeatureWidget.tsx      # Feature box component
│   ├── ButtonWidget.tsx       # CTA button component
│   └── index.ts               # Widget registry
├── types.ts                   # TypeScript definitions
└── index.ts                   # Main exports
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+
- Django backend with pagebuilder app
- All dependencies already installed in package.json

### Environment Variables
Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8000/api
```

### Running the Application

1. **Start Django Backend**:
   ```bash
   cd backend
   python manage.py runserver
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access Page Builder**:
   - Dashboard: `http://localhost:5173/pagebuilder`
   - Editor: `http://localhost:5173/pagebuilder/editor/new`

## 🎯 Usage Guide

### Creating a New Page

1. Navigate to `/pagebuilder`
2. Click "New Page"
3. Use the drag-and-drop interface to build your page
4. Configure widgets using the sidebar inspector
5. Save as draft or publish

### Widget Library

#### Hero Widget
- Large banner with heading, subheading, and CTA button
- Background image/color support
- Text alignment options

#### Text Widget
- Rich text editor with formatting
- Font size, color, and alignment controls
- HTML content support

#### Image Widget
- Media upload integration
- Caption and alt text support
- Link functionality

#### Feature Widget
- Icon, title, and description
- Customizable colors and styling
- Optional link support

#### Button Widget
- Multiple styles (primary, secondary, outline)
- Size and alignment options
- Custom colors

### Keyboard Shortcuts

- `Ctrl/Cmd + Z`: Undo
- `Ctrl/Cmd + Y`: Redo
- `Ctrl/Cmd + S`: Save Draft

### API Endpoints

The page builder integrates with these Django endpoints:

- `GET /api/pagebuilder/pages/` - List pages
- `POST /api/pagebuilder/pages/` - Create page
- `GET /api/pagebuilder/pages/:id/` - Get page
- `PUT /api/pagebuilder/pages/:id/` - Update page
- `DELETE /api/pagebuilder/pages/:id/` - Delete page
- `POST /api/pagebuilder/pages/:id/publish/` - Publish page
- `POST /api/pagebuilder/upload/` - Upload media

## 🧩 Adding New Widgets

### 1. Create Widget Component

```tsx
// widgets/MyWidget.tsx
import React from 'react';
import { MyWidgetProps } from '../types';

interface MyWidgetComponentProps {
  props: MyWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const MyWidget: React.FC<MyWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  return (
    <div
      className={`p-4 ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
      onClick={onClick}
    >
      {/* Your widget content */}
    </div>
  );
};

export default MyWidget;
```

### 2. Add Type Definition

```tsx
// types.ts
export interface MyWidgetProps {
  title: string;
  content: string;
  // ... other props
}
```

### 3. Register Widget

```tsx
// widgets/index.ts
import MyWidget from './MyWidget';

export const widgetRegistry = {
  // ... existing widgets
  mywidget: MyWidget
};

export const widgetMetadata = {
  // ... existing metadata
  mywidget: {
    name: 'My Widget',
    icon: '🎨',
    description: 'Custom widget description',
    defaultProps: {
      title: 'Default Title',
      content: 'Default content'
    }
  }
};
```

### 4. Add Property Editor

```tsx
// editor/Sidebar.tsx - Add to renderPropertyEditor()
case 'mywidget':
  return <MyWidgetPropertyEditor props={props} onChange={handleWidgetPropsChange} />;
```

## 🔐 Authentication

The page builder requires superuser privileges:

- Authentication is checked on component mount
- API requests include CSRF tokens
- Unauthorized users are redirected to login

## 🎨 Styling

The page builder uses Tailwind CSS for styling:

- Responsive design with mobile-first approach
- Dark/light theme support ready
- Consistent color palette
- Smooth animations and transitions

## 📱 Responsive Design

All widgets are designed to be responsive:

- Mobile-first CSS classes
- Flexible grid system (12-column)
- Touch-friendly drag & drop
- Optimized for all screen sizes

## 🚨 Error Handling

Comprehensive error handling includes:

- API request failures
- Authentication errors
- Widget rendering errors
- Toast notifications for user feedback

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure Django CORS settings allow frontend domain
2. **Authentication Issues**: Check Django session/CSRF configuration
3. **Widget Not Rendering**: Verify widget is registered in widgetRegistry
4. **Drag & Drop Not Working**: Check dnd-kit sensor configuration

### Debug Mode

Enable debug logging by setting:
```javascript
localStorage.setItem('pagebuilder-debug', 'true');
```

## 🚀 Deployment

### Production Build

```bash
npm run build
```

### Environment Variables

Set production API URL:
```env
VITE_API_URL=https://your-api-domain.com/api
```

### Django Configuration

Ensure Django settings include:
- CORS configuration for production domain
- Media file serving
- Proper authentication setup

## 📈 Performance

The page builder is optimized for performance:

- Lazy loading of components
- Efficient state management with Zustand
- Optimized re-renders
- Image optimization for uploads

## 🤝 Contributing

To contribute to the page builder:

1. Follow the existing code structure
2. Add TypeScript types for new features
3. Include responsive design considerations
4. Test with Django backend integration
5. Update documentation

## 📄 License

This page builder is part of the SPADO project and follows the same licensing terms.
