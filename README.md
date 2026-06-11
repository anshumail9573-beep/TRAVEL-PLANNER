# Travel Planner - Full-Stack AI-Powered Travel Application

A modern, feature-rich travel planning platform with AI-powered itinerary generation, budget tracking, and collaborative trip planning.

## 🌟 Features

### Core Features
- ✅ User authentication (Sign Up, Login, Logout, Forgot Password)
- ✅ User profile management with preferences
- ✅ Create, edit, delete, and save travel itineraries
- ✅ Destination search with detailed information
- ✅ Interactive map integration (Mapbox)
- ✅ AI-powered itinerary generator
- ✅ Budget calculator with expense tracking
- ✅ Packing checklist management
- ✅ Travel notes and journal
- ✅ Favorite destinations and saved trips
- ✅ Trip sharing and collaborative planning
- ✅ Notifications and reminders

### Dashboard
- Overview of upcoming trips
- Recent itineraries
- Budget summary
- Travel statistics and analytics
- Weather forecasts

### Admin Panel
- User management
- Destination management
- Platform analytics
- Content moderation

### Technical Features
- Responsive design (Desktop, Tablet, Mobile)
- Dark mode and light mode support
- Form validation and error handling
- Loading states and skeleton screens
- SEO optimization
- Accessibility compliance (WCAG 2.1)
- Docker containerization
- Comprehensive API documentation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd TravelPlanner

# Install dependencies
cd frontend && npm install
cd ../backend && npm install

# Setup environment variables
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env

# Start services with Docker
docker-compose up

# In separate terminals:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

Visit `http://localhost:5173` for the frontend and `http://localhost:3000` for the API.

## 📁 Project Structure

```
TravelPlanner/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   ├── utils/          # Utility functions
│   │   ├── hooks/          # Custom React hooks
│   │   └── styles/         # Global styles
│   ├── public/             # Static assets
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route handlers
│   │   ├── models/         # Data models
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Express middleware
│   │   ├── utils/          # Utility functions
│   │   ├── config/         # Configuration
│   │   └── ai/             # AI service integrations
│   └── package.json
│
├── database/
│   ├── migrations/         # Database migrations
│   ├── seeds/              # Seed data
│   └── schema.sql          # Database schema
│
├── docs/
│   ├── API.md              # API documentation
│   ├── DEPLOYMENT.md       # Deployment guide
│   ├── ARCHITECTURE.md     # Architecture overview
│   └── CONTRIBUTING.md     # Contributing guidelines
│
└── docker-compose.yml      # Docker orchestration
```

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Maps**: Mapbox GL
- **Form Handling**: React Hook Form
- **Date Management**: Day.js

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT + OAuth 2.0
- **Validation**: Joi
- **API Documentation**: Swagger
- **AI Services**: OpenAI API
- **Email**: Nodemailer
- **Caching**: Redis

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Version Control**: Git
- **Testing**: Jest + Supertest
- **Linting**: ESLint + Prettier

## 📖 Documentation

- [API Documentation](docs/API.md) - Complete API endpoint reference
- [Architecture Guide](docs/ARCHITECTURE.md) - System architecture and design
- [Deployment Guide](docs/DEPLOYMENT.md) - Production deployment instructions
- [Contributing Guidelines](docs/CONTRIBUTING.md) - How to contribute

## 🔐 Security

- JWT token-based authentication
- OAuth 2.0 Google login
- Password hashing with bcrypt
- CORS protection
- SQL injection prevention
- XSS protection
- Environment variable management
- API rate limiting

## 📊 Key Pages

1. **Landing Page** - Marketing and feature overview
2. **Authentication** - Sign up, login, forgot password
3. **Dashboard** - Main hub with trip overview
4. **Trip Planner** - Create and manage trips
5. **Destination Explorer** - Search and explore destinations
6. **Budget Tracker** - Expense tracking and analysis
7. **Packing List** - Checklist management
8. **Travel Journal** - Notes and memories
9. **User Profile** - Account settings and preferences
10. **Admin Dashboard** - Platform management

## 🚢 Deployment

The application is configured for easy deployment:

- **Docker Images**: Pre-configured for both frontend and backend
- **Environment Configuration**: Via `.env` files
- **Database Migrations**: Automated on startup
- **Reverse Proxy**: Nginx configuration included

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh JWT token
- `GET /api/auth/oauth/google` - Google OAuth

### Trips
- `GET /api/trips` - List user trips
- `POST /api/trips` - Create trip
- `GET /api/trips/:id` - Get trip details
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Itineraries
- `GET /api/trips/:tripId/itineraries` - List itineraries
- `POST /api/trips/:tripId/itineraries` - Create itinerary
- `PUT /api/trips/:tripId/itineraries/:id` - Update itinerary
- `DELETE /api/trips/:tripId/itineraries/:id` - Delete itinerary

### AI Services
- `POST /api/ai/generate-itinerary` - Generate AI itinerary
- `POST /api/ai/recommendations` - Get AI recommendations
- `POST /api/ai/budget-estimate` - Estimate trip budget

See [API.md](docs/API.md) for complete endpoint reference.

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

## 💬 Support

For questions and support, please create an issue in the repository.

---

**Version**: 1.0.0  
**Last Updated**: 2026-06-11  
**Maintainer**: Travel Planner Team
