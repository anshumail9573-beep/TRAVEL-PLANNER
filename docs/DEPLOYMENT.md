# Deployment Guide - Travel Planner

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations completed
- [ ] API endpoints tested
- [ ] Frontend build successful
- [ ] Security audit completed
- [ ] HTTPS enabled
- [ ] Backups configured
- [ ] Monitoring set up

## Local Deployment (Docker)

### Prerequisites
- Docker Desktop installed
- Docker Compose installed

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd TravelPlanner
```

2. **Configure environment variables**
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. **Edit .env files with your settings**
```bash
# backend/.env
DATABASE_URL=postgresql://travelplanner:password@postgres:5432/travelplanner
JWT_SECRET=your-secret-key-here
OPENAI_API_KEY=your-openai-key
MAPBOX_ACCESS_TOKEN=your-mapbox-token
```

4. **Build and run services**
```bash
docker-compose up --build
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API Docs: http://localhost:3000/api

## Production Deployment

### AWS Deployment

#### RDS (Database)
```bash
# Create RDS PostgreSQL instance
aws rds create-db-instance \
  --db-instance-identifier travel-planner-prod \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password <strong-password>
```

#### ECR (Container Registry)
```bash
# Create ECR repositories
aws ecr create-repository --repository-name travel-planner-backend
aws ecr create-repository --repository-name travel-planner-frontend

# Build and push images
docker tag travel-planner-backend:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/travel-planner-backend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/travel-planner-backend:latest
```

#### ECS (Container Orchestration)
```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name travel-planner-prod

# Create task definitions and services
# (See Terraform files for complete setup)
```

### Heroku Deployment

1. **Create Heroku apps**
```bash
heroku create travel-planner-backend
heroku create travel-planner-frontend
```

2. **Configure database**
```bash
heroku addons:create heroku-postgresql:standard-0 --app travel-planner-backend
```

3. **Set environment variables**
```bash
heroku config:set \
  JWT_SECRET=your-secret \
  OPENAI_API_KEY=your-key \
  --app travel-planner-backend
```

4. **Deploy**
```bash
git push heroku main
```

### Google Cloud Deployment

1. **Create Cloud SQL instance**
```bash
gcloud sql instances create travel-planner-db \
  --database-version=POSTGRES_14 \
  --tier=db-f1-micro \
  --region=us-central1
```

2. **Create Cloud Run services**
```bash
# Build and deploy backend
gcloud run deploy travel-planner-backend \
  --source . \
  --platform managed \
  --region us-central1

# Build and deploy frontend
gcloud run deploy travel-planner-frontend \
  --source . \
  --platform managed \
  --region us-central1
```

## Database Migration

```bash
# Using migrations script
npm run migrate

# Manual migration
psql -h localhost -U travelplanner -d travelplanner < database/schema.sql
```

## SSL/TLS Certificate

### Let's Encrypt (Free)
```bash
sudo certbot certonly --standalone -d yourdomain.com

# Configure in Nginx
ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
```

## Nginx Configuration

```nginx
upstream backend {
  server localhost:3000;
}

upstream frontend {
  server localhost:5173;
}

server {
  listen 443 ssl http2;
  server_name yourdomain.com;
  
  ssl_certificate /path/to/cert.pem;
  ssl_certificate_key /path/to/key.pem;
  
  # Frontend
  location / {
    proxy_pass http://frontend;
  }
  
  # API
  location /api {
    proxy_pass http://backend;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

## Monitoring & Logging

### CloudWatch (AWS)
```bash
# Log backend errors
aws logs create-log-group --log-group-name /travel-planner/backend
aws logs create-log-stream --log-group-name /travel-planner/backend --log-stream-name production
```

### Sentry (Error Tracking)
```bash
# Add to backend
npm install @sentry/node

# Configure in server.ts
import * as Sentry from '@sentry/node';
Sentry.init({ dsn: process.env.SENTRY_DSN });
```

### DataDog (Monitoring)
```bash
# Install agent
npm install dd-trace

# Configure
const tracer = require('dd-trace').init();
```

## Backup Strategy

### Daily Backups
```bash
# AWS RDS automated backups (configure in console)
# 30-day retention

# Manual backup
aws rds create-db-snapshot \
  --db-instance-identifier travel-planner-prod \
  --db-snapshot-identifier backup-$(date +%Y%m%d)
```

## Scaling Strategy

### Horizontal Scaling
- Use load balancer (AWS ELB, Google Cloud LB)
- Multiple backend instances
- Database replication

### Vertical Scaling
- Increase instance size
- Increase database capacity
- Increase cache memory

## Performance Optimization

1. **CDN for static assets**
   - CloudFront (AWS)
   - Cloud CDN (Google Cloud)

2. **Database optimization**
   - Add appropriate indexes
   - Query optimization
   - Read replicas

3. **Caching strategy**
   - Redis for session caching
   - Browser caching
   - API response caching

## Health Checks

```bash
# Backend health check
curl http://localhost:3000/health

# Database connection check
psql -h localhost -U travelplanner -d travelplanner -c "SELECT 1"
```

## Rollback Procedure

```bash
# Docker: Use image tags
docker pull <image>:v1.0.0
docker-compose up -d

# Heroku: Use releases
heroku releases --app travel-planner-backend
heroku releases:rollback v10 --app travel-planner-backend

# AWS: Use CloudFormation
aws cloudformation update-stack --stack-name travel-planner --template-body file://template.yaml --parameters ParameterKey=Version,ParameterValue=v1.0.0
```

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL connection
psql -h <host> -U <user> -d <database>

# Check connection pool
SELECT pid, usename, datname FROM pg_stat_activity;
```

### High Memory Usage
```bash
# Check process memory
docker stats

# Profile Node.js
node --prof app.js
node --prof-process isolate-*.log > results.txt
```

### Slow Queries
```bash
# Enable query logging in PostgreSQL
ALTER DATABASE travel_planner SET log_statement = 'all';
ALTER DATABASE travel_planner SET log_duration = 'on';

# Check logs
tail -f /var/log/postgresql/postgresql.log
```

## Maintenance Windows

- Schedule during low-traffic hours
- Notify users in advance
- Set maintenance page
- Keep backups before maintenance
- Test rollback procedures

## Documentation Links
- [AWS Deployment](https://aws.amazon.com/getting-started/)
- [Heroku Deployment](https://devcenter.heroku.com/)
- [Google Cloud Run](https://cloud.google.com/run/docs)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
