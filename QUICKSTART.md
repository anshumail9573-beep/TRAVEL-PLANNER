# Travel Planner - Quick Reference

## Project Structure
- `frontend/` - React TypeScript application
- `backend/` - Express.js API server  
- `database/` - PostgreSQL schema and migrations
- `docs/` - Documentation
- `docker-compose.yml` - Docker orchestration

## Quick Commands

### Frontend
```bash
cd frontend
npm install              # Install dependencies
npm run dev              # Start dev server (port 5173)
npm run build            # Build for production
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
```

### Backend
```bash
cd backend
npm install              # Install dependencies
npm run dev              # Start dev server (port 3000)
npm run build            # Build TypeScript
npm run lint             # Run ESLint
npm run migrate          # Run migrations
npm test                 # Run tests
```

### Docker
```bash
docker-compose up        # Start all services
docker-compose down      # Stop all services
docker-compose logs -f   # View logs
```

## Environment Setup

### Frontend (.env)
```
VITE_API_URL=http://localhost:3000/api
VITE_MAPBOX_TOKEN=your_token
VITE_GOOGLE_CLIENT_ID=your_id
```

### Backend (.env)
```
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:pass@localhost:5432/travelplanner
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_key
MAPBOX_ACCESS_TOKEN=your_token
```

## Key Technologies
- **Frontend**: React 18, TypeScript, Tailwind CSS, Redux Toolkit, Vite
- **Backend**: Node.js, Express, TypeScript, PostgreSQL
- **Deployment**: Docker, Docker Compose
- **Authentication**: JWT, OAuth 2.0
- **Maps**: Mapbox GL
- **AI**: OpenAI API

## API Base URL
```
http://localhost:3000/api
```

## Common Routes
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Main dashboard
- `/trip-planner` - Trip planning
- `/destinations` - Destination explorer
- `/budget-tracker` - Budget management
- `/packing-list` - Packing checklist
- `/travel-journal` - Travel notes
- `/profile` - User profile
- `/admin` - Admin panel

## Database Credentials (Development)
- Host: localhost
- Port: 5432
- User: travelplanner
- Password: password
- Database: travelplanner

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Database Connection Failed
```bash
# Check PostgreSQL status
psql -U travelplanner -d travelplanner
# Run migrations
npm run migrate
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Documentation Links
- [API Documentation](docs/API.md)
- [Architecture Guide](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Contributing Guidelines](docs/CONTRIBUTING.md)

## Support
- GitHub Issues: Report bugs and feature requests
- GitHub Discussions: Ask questions
- Documentation: Check docs/ folder

---

**Last Updated**: 2024-06-11  
**Version**: 1.0.0  
**Status**: In Development
