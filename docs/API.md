# API Documentation - Travel Planner

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Error Responses
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

## Endpoints

### Authentication

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 201 Created
{
  "user": { "id": "uuid", "email": "john@example.com", "name": "John Doe" },
  "token": "jwt_token"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "user": { "id": "uuid", "email": "john@example.com", "name": "John Doe", "role": "user" },
  "token": "jwt_token"
}
```

#### Logout
```
POST /auth/logout
Authorization: Bearer <token>

Response: 200 OK
{ "message": "Logged out successfully" }
```

#### Refresh Token
```
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "refresh_token"
}

Response: 200 OK
{ "token": "new_jwt_token" }
```

### Trips

#### Get All Trips
```
GET /trips
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": "uuid",
    "title": "Summer Vacation",
    "destination": "Paris",
    "startDate": "2024-07-01",
    "endDate": "2024-07-15",
    "budget": 5000,
    "spent": 1200,
    "status": "planning"
  }
]
```

#### Create Trip
```
POST /trips
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Summer Vacation",
  "description": "European adventure",
  "destination": "Paris",
  "startDate": "2024-07-01",
  "endDate": "2024-07-15",
  "budget": 5000
}

Response: 201 Created
{
  "id": "uuid",
  "title": "Summer Vacation",
  "destination": "Paris",
  ...
}
```

#### Get Trip Details
```
GET /trips/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "title": "Summer Vacation",
  "destination": "Paris",
  ...
}
```

#### Update Trip
```
PUT /trips/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "European Summer",
  "budget": 6000
}

Response: 200 OK
{ "id": "uuid", "title": "European Summer", ... }
```

#### Delete Trip
```
DELETE /trips/:id
Authorization: Bearer <token>

Response: 200 OK
{ "message": "Trip deleted successfully" }
```

### Itineraries

#### Get Itineraries
```
GET /trips/:tripId/itineraries
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": "uuid",
    "dayNumber": 1,
    "title": "Arrival",
    "location": "Paris",
    "startTime": "09:00",
    "endTime": "17:00"
  }
]
```

#### Create Itinerary
```
POST /trips/:tripId/itineraries
Authorization: Bearer <token>
Content-Type: application/json

{
  "dayNumber": 1,
  "title": "Arrival",
  "description": "Arrive at airport, check in hotel",
  "location": "Paris",
  "startTime": "09:00",
  "endTime": "17:00"
}

Response: 201 Created
```

### Destinations

#### Search Destinations
```
GET /destinations?query=Paris&limit=10
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": "uuid",
    "name": "Paris",
    "country": "France",
    "description": "...",
    "attractions": [...],
    "estimatedBudget": 2000
  }
]
```

#### Get Destination Details
```
GET /destinations/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "id": "uuid",
  "name": "Paris",
  ...
}
```

### Budget

#### Get Budget Items
```
GET /trips/:tripId/budget
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": "uuid",
    "category": "accommodation",
    "description": "Hotel booking",
    "amount": 1500,
    "currency": "USD"
  }
]
```

#### Add Budget Item
```
POST /trips/:tripId/budget
Authorization: Bearer <token>
Content-Type: application/json

{
  "category": "accommodation",
  "description": "Hotel booking",
  "amount": 1500,
  "currency": "USD"
}

Response: 201 Created
```

### AI Features

#### Generate Itinerary
```
POST /ai/generate-itinerary
Authorization: Bearer <token>
Content-Type: application/json

{
  "destination": "Paris",
  "days": 7,
  "interests": ["culture", "food", "art"],
  "budget": 3000
}

Response: 200 OK
{
  "days": [
    {
      "day": 1,
      "activities": [...]
    }
  ]
}
```

#### Get Recommendations
```
POST /ai/recommendations
Authorization: Bearer <token>
Content-Type: application/json

{
  "interests": ["beach", "adventure"],
  "budget": 2000,
  "tripDuration": 7
}

Response: 200 OK
[
  { "name": "Bali", "score": 0.95, "reason": "..." }
]
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

API endpoints are rate-limited to 100 requests per 15 minutes per IP address.
