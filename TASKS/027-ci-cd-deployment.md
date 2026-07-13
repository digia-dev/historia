# [027] - CI/CD & Deployment Pipeline

## Overview
Set up production-grade CI/CD pipeline with GitHub Actions, Docker containerization, staging/production environments, automated deployments, and infrastructure monitoring.

## Objective
Deliver a fully automated deployment pipeline with zero-downtime deployments, environment parity (dev/staging/production), automated rollback on failure, and comprehensive monitoring with Datadog/Sentry.

## Requirements
- [ ] GitHub Actions workflows: CI (lint, typecheck, test, build), CD (deploy staging, deploy production), PR checks (required status checks, branch protection)
- [ ] CI workflow triggers: push to main/staging, pull request to main, scheduled (daily dependency audit)
- [ ] CD workflow triggers: merge to staging (auto-deploy staging), merge to main (manual approval for production), tagged release (production deploy)
- [ ] Docker multi-stage builds: build stage (Node 20, install deps, build), production stage (Node 20 slim, dist only)
- [ ] Docker Compose for local: frontend, backend, PostgreSQL 16, Redis 7, PgBouncer
- [ ] Environment-specific configuration: .env.development, .env.staging, .env.production with validation on startup
- [ ] Infrastructure as Code: Terraform for AWS resources (ECS Fargate, RDS PostgreSQL, ElastiCache Redis, CloudFront CDN, S3 assets)
- [ ] Deployment strategy: Blue-green deployment on ECS Fargate, health check grace period 60s, drain connections 30s
- [ ] Auto-scaling: ECS Service Auto Scaling (min 2, max 10), CPU target 70%, memory target 80%, scheduled scaling for promo events
- [ ] Database migrations: Run as pre-deploy step, automated rollback on failure, migration locking to prevent concurrent runs
- [ ] CDN configuration: CloudFront distribution for static assets, custom origin (S3), cache policies, TTLs
- [ ] Monitoring: Datadog (APM, logs, metrics), Sentry (error tracking), uptime monitoring (checkly/Pingdom)
- [ ] Alerting: Datadog monitors (5xx errors > 1%, p99 latency > 2s, disk > 80%), PagerDuty integration, Slack notifications
- [ ] Logging: structured JSON logging (winston), log aggregation in Datadog, 30-day retention
- [ ] Backup strategy: RDS automated backups (daily, 30-day retention), point-in-time recovery, Redis snapshot hourly
- [ ] Disaster recovery: multi-AZ RDS, ECS tasks spread across AZs, RTO < 1 hour, RPO < 5 minutes
- [ ] Security scanning: Snyk/Trivy for dependency vulnerabilities, GitHub Dependabot, secret scanning (GitHub Advanced Security)
- [ ] SSL/TLS: automatic certificate management via ACM, HTTPS redirect, HSTS headers
- [ ] Indonesian hosting consideration: AWS Asia Pacific (Jakarta) region ap-southeast-3

## Dependencies
- [ ] DEP-001: Project scaffolding (Docker, CI configuration)
- [ ] DEP-003: Database migrations (run in pipeline)

## Source Documents
- `C:\Historia\docs\20_Production_Implementation.md` - Complete DevOps and deployment specification

## Files to Create
- `.github/workflows/ci.yml` - CI pipeline
- `.github/workflows/deploy-staging.yml` - Staging deployment
- `.github/workflows/deploy-production.yml` - Production deployment (manual approval)
- `.github/workflows/security-audit.yml` - Weekly dependency audit
- `Dockerfile` - Multi-stage build (Node 20)
- `docker-compose.yml` - Local development services
- `docker-compose.prod.yml` - Production-like compose
- `infrastructure/terraform/` - Terraform modules (network, compute, database, cache, cdn)
- `infrastructure/terraform/env/staging/` - Staging environment
- `infrastructure/terraform/env/production/` - Production environment
- `infrastructure/monitoring/datadog/` - Datadog monitors and dashboards
- `infrastructure/scripts/deploy.sh` - Deployment script
- `infrastructure/scripts/migrate.sh` - Database migration script
- `infrastructure/scripts/rollback.sh` - Rollback script
- `infrastructure/scripts/backup.sh` - Backup verification script
- `.snyk` - Snyk security policy
- `frontend/next.config.js` - CDN and caching headers (extended)

## Database Changes
None (migration handled by pipeline)

## API Endpoints
- `GET /api/health` - Health check (extended with dependency status)
- `GET /api/health/ready` - Readiness check
- `GET /api/metrics` - Application metrics endpoint

### Frontend Components
None (infrastructure)

### Backend Services
- HealthService: Extended to check database, Redis, payment gateway connectivity

### Tests Required
- Integration: Verify health check endpoint returns dependency statuses
- Integration: Verify migration script runs and rolls back correctly
- Integration: Verify Docker build succeeds
- Integration: Verify blue-green health check passes

### Acceptance Criteria
1. CI pipeline runs lint, typecheck, test, build in <10 minutes
2. PR checks block merge on CI failure
3. Staging auto-deploys on merge to staging branch
4. Production deploy requires manual approval
5. Blue-green deployment with zero downtime
6. Database migration runs before app starts
7. Auto-scaling triggers at 70% CPU
8. Sentry captures and reports errors
9. Datadog dashboard shows application metrics
10. SSL/TLS valid with automatic renewal

### Definition of Done
- [ ] Infrastructure deployed
- [ ] CI/CD pipeline passing
- [ ] Monitoring configured
- [ ] Security reviewed
- [ ] Documentation updated
- [ ] Production ready
