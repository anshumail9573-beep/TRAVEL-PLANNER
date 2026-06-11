# Travel Planner Application - Development Guide

## Project Overview
A comprehensive full-stack Travel Planner SaaS application with AI-powered features.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite
- **Backend**: Node.js + Express + PostgreSQL
- **Authentication**: JWT + Google OAuth
- **State Management**: Redux Toolkit
- **Maps**: Mapbox GL
- **AI Services**: OpenAI API
- **Deployment**: Docker + Docker Compose

## Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose
- Git

### Quick Start
1. Clone the repository
2. Create `.env` files in both frontend and backend
3. Run `npm install` in both directories
4. Run `docker-compose up` for database
5. Start backend: `npm run dev` in backend/
6. Start frontend: `npm run dev` in frontend/

### Environment Variables Required
See `.env.example` files in frontend/ and backend/ directories.

## Project Structure
```
TravelPlanner/
├── frontend/           # React TypeScript application
├── backend/            # Express.js API server
├── database/           # PostgreSQL schemas and migrations
├── docs/               # Documentation and guides
└── docker-compose.yml  # Docker orchestration
```

## Key Features Implemented
- User authentication and profile management
- Trip planning with itinerary creation
- Destination search and exploration
- Interactive Mapbox integration
- AI-powered itinerary generation
- Budget tracking and expense management
- Packing checklist management
- Travel notes and journal
- Trip sharing and collaboration
- Admin panel for platform management
- Real-time notifications and reminders

## Development Workflow
1. Backend changes: Test API endpoints, update models/schemas
2. Frontend changes: Update components, test with Redux store
3. Database changes: Create migration files in database/migrations/
4. Docker changes: Test with `docker-compose up`

## Available Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run migrate` - Run database migrations

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Documentation
See `docs/API.md` for complete API endpoint documentation.

## Database Migrations
See `database/migrations/` for all schema changes.

## Deployment
See `docs/DEPLOYMENT.md` for production deployment guide.
