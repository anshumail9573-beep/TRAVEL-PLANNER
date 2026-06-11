# Architecture Guide - Travel Planner

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Frontend (React)                   │
│  - React 18 + TypeScript                            │
│  - Redux Toolkit for state management               │
│  - Tailwind CSS for styling                         │
│  - Mapbox GL for map integration                    │
│  - Axios for API calls                              │
└────────────────┬────────────────────────────────────┘
                 │ HTTP/REST
┌────────────────▼────────────────────────────────────┐
│                  Backend (Express)                   │
│  - Node.js + TypeScript                             │
│  - Express.js framework                             │
│  - JWT authentication                               │
│  - Middleware for CORS, logging, error handling     │
└────────────────┬────────────────────────────────────┘
                 │
    ┌────────────┼────────────┬────────────────┐
    │            │            │                │
┌───▼──┐  ┌─────▼──┐  ┌──────▼─────┐  ┌──────▼──┐
│ DB   │  │ Cache  │  │ AI Service │  │ Mapbox  │
│(PG)  │  │(Redis) │  │ (OpenAI)   │  │ API     │
└──────┘  └────────┘  └────────────┘  └─────────┘
```

## Folder Structure

### Frontend
```
frontend/
├── src/
│   ├── components/         # Reusable React components
│   ├── pages/              # Page components
│   ├── services/           # API services
│   ├── store/              # Redux slices and configuration
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── styles/             # Global CSS
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
└── package.json
```

### Backend
```
backend/
├── src/
│   ├── routes/             # API route handlers
│   ├── controllers/        # Business logic controllers
│   ├── services/           # Business logic services
│   ├── models/             # Data models
│   ├── middleware/         # Express middleware
│   ├── utils/              # Utility functions
│   ├── config/             # Configuration files
│   ├── ai/                 # AI service integrations
│   ├── database/           # Database utilities
│   └── server.ts           # Main server file
└── package.json
```

## Data Flow

### Authentication Flow
1. User submits login/register form
2. Frontend sends request to backend
3. Backend validates credentials
4. Backend generates JWT token
5. Frontend stores token in localStorage
6. Token is included in subsequent API requests

### Trip Creation Flow
1. User creates trip on frontend
2. Redux action dispatches
3. Frontend sends POST request with trip data
4. Backend validates input
5. Backend stores trip in PostgreSQL
6. Backend returns created trip
7. Frontend updates Redux store
8. UI updates to reflect new trip

### AI Itinerary Generation Flow
1. User requests AI itinerary on frontend
2. Frontend sends request with preferences
3. Backend receives request
4. Backend calls OpenAI API
5. OpenAI returns generated itinerary
6. Backend transforms response
7. Backend stores itinerary in database
8. Frontend receives and displays itinerary

## Technology Decisions

### Frontend Stack Rationale
- **React 18**: Industry standard for UI
- **TypeScript**: Type safety and better DX
- **Redux Toolkit**: Simplified state management
- **Tailwind CSS**: Utility-first styling, fast development
- **Vite**: Fast bundler and dev server
- **Mapbox GL**: Feature-rich mapping library

### Backend Stack Rationale
- **Express.js**: Lightweight, flexible framework
- **PostgreSQL**: Reliable relational database
- **TypeScript**: Consistency with frontend, type safety
- **JWT**: Stateless authentication
- **Redis**: Caching and session management
- **OpenAI**: Advanced AI capabilities

## API Architecture

The application follows a RESTful API design with clear separation of concerns:

```
/api/
  /auth           # Authentication endpoints
  /users          # User management
  /trips          # Trip management
  /itineraries    # Itinerary management
  /destinations   # Destination search
  /budget         # Budget tracking
  /ai             # AI features
  /admin          # Admin panel
```

## Database Schema

Core entities:
- **Users**: User accounts and profiles
- **Trips**: Travel trips/vacations
- **Itineraries**: Day-by-day trip plans
- **Destinations**: Travel destinations
- **BudgetItems**: Expense tracking
- **PackingChecklists**: Packing items
- **TravelNotes**: Travel journal entries
- **TripCollaborators**: Trip sharing
- **Favorites**: Saved trips/destinations
- **Notifications**: User notifications

## Security Measures

1. **JWT Authentication**: Token-based authentication
2. **Password Hashing**: bcryptjs for password security
3. **CORS Protection**: Configured CORS middleware
4. **Rate Limiting**: 100 requests per 15 minutes
5. **Input Validation**: Server-side validation
6. **SQL Injection Prevention**: Parameterized queries
7. **Helmet.js**: HTTP security headers
8. **Environment Variables**: Sensitive data in .env

## Caching Strategy

- **Redis**: Session caching, frequently accessed data
- **Browser Cache**: Static assets with proper headers
- **API Response Caching**: Short-lived cache for read-only endpoints

## Error Handling

- Centralized error handler middleware
- Consistent error response format
- Proper HTTP status codes
- Detailed error logging

## Performance Optimizations

- Code splitting for frontend bundles
- Database query optimization
- Redis caching layer
- Lazy loading components
- Image optimization
- API pagination
