# Deployment Guide

## Prerequisites

- Docker & Docker Compose 2.0+
- Node.js 18+
- PostgreSQL 14
- MongoDB 6
- Redis 7
- 8GB RAM minimum
- 50GB disk space

## Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd aadhaar-intelligence-platform
```

### 2. Environment Setup
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Docker Deployment
```bash
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f backend
```

### 4. Access Services
- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:5000/api
- **PostgreSQL**: localhost:5432
- **MongoDB**: localhost:27017
- **Redis**: localhost:6379

## Database Initialization

### PostgreSQL
```bash
docker-compose exec postgres psql -U aadhaar_admin -d aadhaar_intelligence -f /docker-entrypoint-initdb.d/init.sql
```

### MongoDB
```bash
docker-compose exec mongodb mongosh --username mongo_admin --authenticationDatabase admin --password SecureMongoPass123!
```

## Production Deployment

### Security Checklist
- [ ] Change all default passwords
- [ ] Enable HTTPS/TLS certificates
- [ ] Setup WAF (Web Application Firewall)
- [ ] Configure VPN access
- [ ] Enable backup automation
- [ ] Setup monitoring & alerts
- [ ] Configure log aggregation
- [ ] Enable audit logging

### Scaling
- Use Kubernetes for orchestration
- Setup load balancing
- Configure auto-scaling policies
- Implement caching layer
- Setup database replication

## Monitoring

### Key Metrics
- API response time < 200ms
- Database query time < 50ms
- Cache hit rate > 85%
- Error rate < 0.1%

### Health Checks
```bash
curl http://localhost:5000/api/health
curl http://localhost:3000
```

## Backup & Recovery

### Daily Backups
```bash
docker-compose exec postgres pg_dump -U aadhaar_admin -d aadhaar_intelligence > backup_$(date +%Y%m%d).sql
docker-compose exec mongodb mongodump --username mongo_admin --authenticationDatabase admin --password SecureMongoPass123! --out ./mongo_backup
```

### Restore
```bash
docker-compose exec postgres psql -U aadhaar_admin -d aadhaar_intelligence < backup_YYYYMMDD.sql
```

## Troubleshooting

### Services Not Starting
```bash
docker-compose logs <service_name>
docker-compose restart <service_name>
```

### Connection Issues
```bash
docker-compose down
docker-compose up -d --build
```

### Performance Issues
- Check resource usage: `docker stats`
- Optimize database queries
- Clear Redis cache: `redis-cli FLUSHALL`

## Support

- Documentation: See README.md
- Security Issues: security@aadhaar-intelligence.gov.in
- Technical Support: support@aadhaar-intelligence.gov.in
