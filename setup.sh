#!/bin/bash

# Travel Planner Setup Script

echo "======================================"
echo "Travel Planner - Initial Setup"
echo "======================================"

# Create .env files if they don't exist
if [ ! -f backend/.env ]; then
    echo "Creating backend/.env from template..."
    cp backend/.env.example backend/.env
fi

if [ ! -f frontend/.env.local ]; then
    echo "Creating frontend/.env.local from template..."
    cp frontend/.env.example frontend/.env.local
fi

# Install dependencies
echo "Installing backend dependencies..."
cd backend
npm install
cd ..

echo "Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Create docker volumes if needed
echo "Creating Docker volumes..."
docker volume create postgres_data 2>/dev/null || true
docker volume create redis_data 2>/dev/null || true

echo ""
echo "======================================"
echo "Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. Update .env files with your API keys"
echo "2. Run: docker-compose up"
echo "3. Frontend: http://localhost:5173"
echo "4. Backend: http://localhost:3000"
echo ""
echo "For more information, see QUICKSTART.md"
