# KnotNetworks Frontend

A modern, responsive React-based frontend application for the KnotNetworks CRM platform. Built with Vite, React 19, Tailwind CSS, and React Router for optimal performance and user experience.

## 🏗️ Architecture Overview

```
Frontend/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── AdminDashboardComponents/  # Admin dashboard specific components
│   │   ├── DashboradComponentrs/      # User dashboard components
│   │   ├── Common/           # Shared/common components
│   │   └── Blog/             # Blog-related components
│   ├── pages/                # Page components and routing
│   │   ├── products/         # Product-specific pages
│   │   └── ...               # Main application pages
│   ├── data/                 # Static data and configurations
│   ├── utils/                # Utility functions and helpers
│   ├── assets/               # Images, icons, and static assets
│   ├── App.jsx               # Main application component
│   ├── RoutePage.jsx         # Routing configuration
│   └── main.jsx              # Application entry point
├── public/                   # Public assets
├── dist/                     # Build output
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── README.md                # This documentation
```

##  Core Features

### 🎨 Modern UI/UX Design
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark/Light Theme Support**: Customizable color schemes
- **Modern Components**: Beautiful, accessible UI components
- **Smooth Animations**: Enhanced user experience with transitions
- **Optimized Images**: Web-optimized images with lazy loading

### 🔐 Authentication System
- **User Registration**: Complete registration flow with validation
- **User Login**: Secure login with JWT token management
- **Super Admin Login**: Separate admin authentication system
- **Session Management**: Automatic token refresh and session handling
- **Protected Routes**: Role-based route protection

###  Dashboard Systems
- **User Dashboard**: Personal dashboard with KYC status and account management
- **Super Admin Dashboard**: Comprehensive admin interface with analytics
- **Real-time Updates**: Live data updates and notifications
- **Responsive Layouts**: Optimized for all device sizes

### 📝 KYC Management
- **Comprehensive KYC Forms**: Multi-step form with validation
- **File Upload Support**: Document upload capabilities
- **Status Tracking**: Real-time KYC status updates
- **Progress Indicators**: Visual progress tracking

###  Contact Management
- **Contact Forms**: Public and authenticated contact submissions
- **Admin Interface**: Contact management for administrators
- **Email Integration**: Automated email notifications
- **Status Tracking**: Contact submission status management

###  Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive layouts for tablets
- **Desktop Experience**: Enhanced desktop interface
- **Cross-Browser**: Compatible with all modern browsers

## 🛠️ Technology Stack

### Core Technologies
- **React 19.1.1**: Latest React with concurrent features
- **Vite 7.1.0**: Fast build tool and development server
- **React Router DOM 6.28.0**: Client-side routing
- **Tailwind CSS 3.4.17**: Utility-first CSS framework

### UI Libraries
- **Lucide React 0.539.0**: Beautiful icon library
- **React Icons 5.5.0**: Comprehensive icon collection
- **Cobe 0.6.4**: 3D globe visualization

### Development Tools
- **ESLint 9.32.0**: Code linting and formatting
- **PostCSS 8.4.49**: CSS processing
- **Autoprefixer 10.4.20**: CSS vendor prefixing

##  Prerequisites

### System Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v8.0.0 or higher (or yarn v1.22.0+)
- **Modern Browser**: Chrome, Firefox, Safari, Edge (latest versions)

### Development Tools
- **VS Code**: Recommended IDE with React extensions
- **Git**: For version control
- **Chrome DevTools**: For debugging and performance analysis

## 🚀 Installation & Setup

### 1. Repository Setup
```bash
# Clone the repository
git clone <repository-url>
cd Knot-CRM/Frontend

# Install dependencies
npm install
```

### 2. Environment Configuration
```bash
# Create environment file (if needed)
cp .env.example .env

# Edit environment variables
nano .env
```

### 3. Development Server
```bash
# Start development server
npm run dev

# The application will be available at:
# http://localhost:5173
```

### 4. Build for Production
```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

### Components Directory
```
src/components/
├── AdminDashboardComponents/     # Admin dashboard components
│   ├── Analytics.jsx            # Analytics and charts
│   ├── ContactUs.jsx            # Contact management
│   ├── Kyc.jsx                  # KYC management
│   ├── Overview.jsx             # Dashboard overview
│   ├── Security.jsx             # Security settings
│   ├── Settings.jsx             # General settings
│   ├── SystemStatus.jsx         # System monitoring
│   └── UserManagement.jsx       # User management
├── DashboradComponentrs/         # User dashboard components
│   ├── Overview.jsx             # User overview
│   ├── PhoneNumbers.jsx         # Phone number management
│   ├── Reports.jsx              # User reports
│   ├── Settings.jsx             # User settings
│   └── Users.jsx                # User profile
├── Common/                      # Shared components
│   ├── Breadcrumb.jsx           # Navigation breadcrumbs
│   ├── OptimizedImage.jsx       # Image optimization
│   └── SectionTitle.jsx         # Section headers
├── Blog/                        # Blog components
│   ├── blogData.jsx             # Blog data
│   ├── index.jsx                # Blog listing
│   ├── RelatedPost.jsx          # Related posts
│   ├── SharePost.jsx            # Social sharing
│   ├── SingleBlog.jsx           # Blog detail
│   └── TagButton.jsx            # Tag components
├── Header.jsx                   # Main navigation header
├── Footer.jsx                   # Site footer
├── AboutSection.jsx             # About page section
├── Features.jsx                 # Features showcase
├── Testimonial.jsx              # Testimonials
└── Video.jsx                    # Video components
```
<code_block_to_apply_changes_from>
```
src/pages/
├── Home.jsx                     # Landing page
├── About.jsx                    # About page
├── Contact.jsx                  # Contact page
├── Login.jsx                    # User login
├── Register.jsx                 # User registration
├── SuperAdminLogin.jsx          # Admin login
├── Dashboard.jsx                # User dashboard
├── SuperAdminDashboard.jsx      # Admin dashboard
├── KYCPage.jsx                  # KYC form page
├── Services.jsx                 # Services page
├── Blog.jsx                     # Blog listing
├── BlogDetails.jsx              # Blog detail page
├── Carrier.jsx                  # Carrier page
└── products/                    # Product pages
    ├── TollFreeNumber.jsx       # Toll-free number page
    └── TollFreeProvider.jsx     # Provider page
```

##  Design System

### Color Palette
```javascript
// Tailwind CSS Color Configuration
colors: {
  primary: "#4A6CF7",           // Primary brand color
  yellow: "#FBB040",            // Accent color
  "body-color": "#788293",      // Body text color
  "body-color-dark": "#959CB1", // Dark mode body text
  "gray-dark": "#1E232E",       // Dark gray
  "gray-light": "#F0F2F9",      // Light gray
  stroke: "#E3E8EF",            // Border color
  "stroke-dark": "#353943",     // Dark mode border
  "bg-color-dark": "#171C28",   // Dark background
}
```

### Typography
- **Font Family**: System fonts with fallbacks
- **Font Sizes**: Responsive typography scale
- **Line Heights**: Optimized for readability
- **Font Weights**: Regular, medium, semibold, bold

### Spacing System
- **Base Unit**: 4px (0.25rem)
- **Spacing Scale**: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64
- **Container Max Widths**: Responsive breakpoints

### Component Library
- **Buttons**: Primary, secondary, outline, ghost variants
- **Forms**: Input fields, textareas, select dropdowns
- **Cards**: Content containers with shadows
- **Modals**: Overlay dialogs and popups
- **Navigation**: Header, footer, breadcrumbs
- **Tables**: Data display components

## 🔐 Authentication System

### User Authentication Flow
```javascript
// Authentication utility functions
export const isAuthenticated = () => {
  const accessToken = localStorage.getItem('accessToken');
  const user = localStorage.getItem('user');
  return !!(accessToken && user);
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const logout = async () => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (refreshToken) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
    }

    // Clear authentication data
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');

    return { success: true, message: 'Logged out successfully' };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, message: 'Logout failed' };
  }
};
```

### Protected Routes
```javascript
// Route protection with authentication check
<Route 
  path="/dashboard" 
  element={
    isAuthenticated() ? (
      <Dashboard />
    ) : (
      <Navigate to="/login" state={{ from: { pathname: "/dashboard" } }} replace />
    )
  } 
/>
```

## 📊 Dashboard Systems

### User Dashboard Features
- **Account Overview**: Personal information and status
- **KYC Management**: Submit and track KYC applications
- **Phone Numbers**: Manage toll-free numbers
- **Reports**: View usage and analytics
- **Settings**: Account and security settings

### Super Admin Dashboard Features
- **Analytics**: System-wide analytics and metrics
- **User Management**: Manage all user accounts
- **KYC Review**: Review and approve KYC submissions
- **Contact Management**: Handle contact form submissions
- **System Status**: Monitor system health
- **Security**: Security settings and logs

## 📝 KYC Management System

### KYC Form Features
- **Multi-step Form**: Progressive form completion
- **Real-time Validation**: Client-side validation
- **File Upload**: Document upload support
- **Progress Tracking**: Visual progress indicators
- **Auto-save**: Form data persistence
- **Status Updates**: Real-time status notifications

### KYC Form Fields
```javascript
const kycFields = [
  // Business Information
  'dba_name', 'business_type', 'customer_legal_name',
  'state_country', 'year_of_incorporation', 'federal_tax_number',
  
  // Address Information
  'physical_address', 'billing_address', 'parent_company_address',
  
  // Contact Information
  'website', 'social_media', 'owners_info',
  
  // Compliance Contacts
  'compliance_contact_name', 'compliance_contact_email', 'compliance_contact_phone',
  
  // Operations Contacts
  'operations_contact_name', 'operations_contact_email', 'operations_contact_phone',
  
  // Business Details
  'services_provided', 'business_served', 'telemarketing', 'auto_dialed',
  
  // Additional Information
  'additional_details'
];
```

##  Contact Management

### Contact Form Features
- **Public Access**: Anonymous contact submissions
- **Authenticated Access**: User-specific contact forms
- **File Attachments**: Support for file uploads
- **Status Tracking**: Real-time status updates
- **Admin Interface**: Contact management for admins

### Contact Form Validation
```javascript
const contactValidation = {
  user_name: {
    required: true,
    minLength: 2,
    maxLength: 100
  },
  user_email: {
    required: true,
    email: true
  },
  user_phone: {
    required: true,
    phone: true
  },
  subject: {
    required: true,
    minLength: 5,
    maxLength: 200
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 2000
  }
};
```

## 🎯 Performance Optimization

### Code Splitting
```javascript
// Lazy loading for better performance
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

// Loading component for Suspense
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-[400px]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);
```

### Image Optimization
```javascript
// Optimized image component
const OptimizedImage = ({ src, alt, className, ...props }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`w-full h-auto ${className}`}
      loading="lazy"
      {...props}
    />
  );
};
```

### Bundle Optimization
- **Tree Shaking**: Remove unused code
- **Code Splitting**: Split code into smaller chunks
- **Lazy Loading**: Load components on demand
- **Asset Optimization**: Optimize images and fonts

##  Configuration

### Vite Configuration
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
```

### Tailwind CSS Configuration
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4A6CF7",
        // ... other colors
      },
      boxShadow: {
        signUp: "0px 5px 10px rgba(4, 10, 34, 0.2)",
        // ... other shadows
      },
    },
  },
  plugins: [],
};
```

### ESLint Configuration
```javascript
export default [
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        React: 'readonly',
        JSX: 'readonly',
      },
    },
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      'react-refresh': reactRefreshPlugin,
    },
    rules: {
      // ... ESLint rules
    },
  },
];
```

## 🚀 Deployment

### Production Build
```bash
# Build for production
npm run build

# The build output will be in the dist/ directory
```

### Static Hosting
```bash
# Deploy to Netlify
netlify deploy --prod --dir=dist

# Deploy to Vercel
vercel --prod

# Deploy to GitHub Pages
npm run deploy
```

### Docker Deployment
```dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /usr/share/nginx/html;
    index index.html;

    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://backend:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 🧪 Testing

### Unit Testing Setup
```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

### Component Testing
```javascript
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './pages/Login';

test('renders login form', () => {
  render(
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  );
  
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
});
```

## 📱 Responsive Design

### Breakpoints
```css
/* Tailwind CSS breakpoints */
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X large devices */
```

### Mobile-First Approach
```javascript
// Responsive component example
const ResponsiveCard = ({ children }) => (
  <div className="
    w-full 
    p-4 
    md:p-6 
    lg:p-8 
    bg-white 
    rounded-lg 
    shadow-md 
    md:shadow-lg
  ">
    {children}
  </div>
);
```

## 🔒 Security Features

### XSS Protection
- **Content Security Policy**: Configured CSP headers
- **Input Sanitization**: Sanitize user inputs
- **HTTPS Enforcement**: Secure communication

### Authentication Security
- **JWT Token Management**: Secure token handling
- **Token Refresh**: Automatic token renewal
- **Session Management**: Secure session handling

### Data Protection
- **Local Storage Security**: Secure data storage
- **API Security**: Secure API communication
- **Error Handling**: Secure error messages

## 📊 Analytics & Monitoring

### Performance Monitoring
```javascript
// Performance monitoring
const reportWebVitals = (metric) => {
  console.log(metric);
  // Send to analytics service
};

// Error boundary for error tracking
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Send to error tracking service
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}
```

## 📝 Available Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

## 🤝 Contributing Guidelines

### Code Style
- **ESLint**: Follow ESLint configuration
- **Prettier**: Use Prettier for code formatting
- **Component Structure**: Follow React best practices
- **Naming Conventions**: Use consistent naming

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

### Commit Message Format
```
type(scope): description

feat(auth): add OTP verification component
fix(dashboard): resolve layout issue on mobile
docs(readme): update installation instructions
style(components): format code according to style guide
refactor(utils): optimize authentication functions
test(login): add unit tests for login form
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

##  Support & Troubleshooting

### Common Issues

#### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

#### Development Server Issues
```bash
# Check if port is in use
lsof -i :5173

# Kill process using port
kill -9 <PID>

# Start development server
npm run dev
```

#### API Connection Issues
```bash
# Check backend server
curl http://localhost:5000/health

# Check Vite proxy configuration
# Ensure backend is running on port 5000
```

### Getting Help
- **Email Support**: support@knotnetworks.com
- **GitHub Issues**: Create an issue in the repository
- **Documentation**: Check this README and inline code comments
- **Community**: Join our developer community

## 🔄 Recent Updates

### v1.2.0 - Enhanced UI/UX
- ✅ Added responsive design improvements
- ✅ Enhanced mobile navigation
- ✅ Improved form validation and error handling
- ✅ Added loading states and animations
- ✅ Optimized image loading and performance
- ✅ Enhanced accessibility features

### v1.1.0 - Dashboard Enhancements
- ✅ Added comprehensive user dashboard
- ✅ Implemented super admin dashboard
- ✅ Added KYC management interface
- ✅ Enhanced contact management system
- ✅ Added real-time status updates
- ✅ Improved data visualization

### v1.0.0 - Core Application
- ✅ Complete authentication system
- ✅ Responsive landing page
- ✅ KYC form with validation
- ✅ Contact management system
- ✅ Blog and content pages
- ✅ Product showcase pages
- ✅ Modern UI with Tailwind CSS
- ✅ React Router navigation
- ✅ Vite build optimization

---

**Built with ❤️ by the KnotNetworks Team**

For more information, visit [https://knotnetworks.com](https://knotnetworks.com)
```

This comprehensive README.md for the Frontend includes:

1. **Complete Architecture Overview** - Detailed project structure and organization
2. **Technology Stack** - All dependencies and their purposes
3. **Installation Guide** - Step-by-step setup instructions
4. **Component Documentation** - Detailed component structure and usage
5. **Authentication System** - Complete auth flow and utilities
6. **Dashboard Systems** - User and admin dashboard features
7. **KYC Management** - Form features and validation
8. **Performance Optimization** - Code splitting, lazy loading, and optimization
9. **Configuration Details** - Vite, Tailwind, and ESLint configurations
10. **Deployment Guide** - Production deployment with various platforms
11. **Testing Setup** - Unit testing and component testing
12. **Responsive Design** - Mobile-first approach and breakpoints
13. **Security Features** - XSS protection and authentication security
14. **Contributing Guidelines** - Code style and Git workflow
15. **Troubleshooting** - Common issues and solutions

The README provides everything needed to understand, develop, and deploy the KnotNetworks frontend application.