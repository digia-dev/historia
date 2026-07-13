# [029] - Monitoring & Observability

## Overview
Implement comprehensive monitoring with structured logging, distributed tracing, application metrics, custom dashboards, and alerting for production systems.

## Objective
Achieve full observability across all services with Datadog APM (distributed tracing), structured JSON logging (30-day retention), custom business metrics (orders/minute, revenue/hour, AI formula generations), and real-time alerting for anomalies.

## Requirements
- [ ] Structured logging: winston with JSON format, log levels (error, warn, info, debug, trace), correlation ID per request, automatic context (request ID, user ID, session ID)
- [ ] Log categories: HTTP requests (method, path, status, duration), database queries (query, duration, rows), external API calls (service, duration, status), business events (order placed, payment received, formula generated), errors (stack trace, context, severity)
- [ ] Distributed tracing: OpenTelemetry instrumentation for Express, Drizzle ORM, Redis, HTTP clients, trace ID propagation via headers, Datadog APM ingestion
- [ ] Application metrics (Datadog): HTTP metrics (request rate, error rate, p50/p95/p99 latency), database metrics (query count, slow queries > 100ms, connection pool usage), business metrics (orders created/min, revenue/min, active users, formula generations, cart abandons)
- [ ] Custom dashboards: Executive dashboard (revenue, orders, users, growth trends), Operations dashboard (error rates, latency, infrastructure), Business dashboard (conversion funnel, AI usage, loyalty metrics)
- [ ] Alerts: PagerDuty integration for critical alerts (5xx > 1%, p99 > 2s, payment failure rate > 5%), Slack notifications for warnings (error rate > 0.5%, slow queries, disk > 70%), email for informational
- [ ] Health check endpoints: /api/health (basic), /api/health/ready (dependencies ready), /api/health/startup (app initialized)
- [ ] Sentry error tracking: source maps upload, error grouping, user context, breadcrumbs, performance tracing (transactions 100% sampled in dev, 10% in prod)
- [ ] Synthetic monitoring: Playwright-based uptime checks every 1min on critical user journeys (login, browse, checkout), Slack alert on failure
- [ ] Database monitoring: pg_stat_statements for slow query identification, connection pool monitoring, table size tracking, index usage statistics
- [ ] Infrastructure monitoring: ECS CPU/memory, RDS connections/storage, Redis hit rate/memory, CloudFront error rate/cache hit rate
- [ ] SLA monitoring: uptime (99.9%), response time (p99 < 2s), error rate (< 0.1%), dashboard with SLA compliance
- [ ] APM for AI Perfumer: trace formula generation (duration, ingredient count, refinement steps), alert on generation > 5s

## Dependencies
- [ ] DEP-027: CI/CD deployment (Datadog agent, Sentry SDK configured)

## Source Documents
- `C:\Historia\docs\20_Production_Implementation.md` - Monitoring and observability strategy

## Files to Create
- `backend/src/infrastructure/logging/logger.ts` - Winston JSON logger
- `backend/src/infrastructure/logging/correlationId.ts` - Correlation ID middleware
- `backend/src/infrastructure/monitoring/metrics.ts` - Datadog metrics client
- `backend/src/infrastructure/monitoring/tracing.ts` - OpenTelemetry setup
- `backend/src/infrastructure/monitoring/healthCheck.ts` - Health check endpoints
- `backend/src/infrastructure/monitoring/sentry.ts` - Sentry initialization
- `backend/src/infrastructure/monitoring/databaseMonitor.ts` - pg_stat_statements queries
- `infrastructure/monitoring/datadog/dashboards/executive.json` - Executive dashboard
- `infrastructure/monitoring/datadog/dashboards/operations.json` - Operations dashboard
- `infrastructure/monitoring/datadog/dashboards/business.json` - Business dashboard
- `infrastructure/monitoring/datadog/monitors/errors.json` - Error rate monitors
- `infrastructure/monitoring/datadog/monitors/latency.json` - Latency monitors
- `infrastructure/monitoring/datadog/monitors/business.json` - Business metrics monitors
- `infrastructure/monitoring/sentry/performance.json` - Sentry performance config
- `infrastructure/monitoring/synthetics/journeys/` - Playwright synthetic tests
- `infrastructure/monitoring/alerting/pagerduty.json` - PagerDuty integration
- `infrastructure/monitoring/alerting/slack.json` - Slack notification templates
- `.sentryclirc` - Sentry CLI configuration

## Database Changes
- Create monitoring schema with pg_stat_statements extension

## API Endpoints
- `GET /api/health` - Basic health check
- `GET /api/health/ready` - Readiness probe (dependencies)
- `GET /api/health/startup` - Startup probe
- `GET /api/metrics` - Prometheus metrics (if using Prometheus)

### Frontend Components
None (infrastructure/backend)

### Backend Services
- Logger: Winston JSON logger with correlation IDs
- MetricsClient: Datadog statsd client for custom metrics
- Tracer: OpenTelemetry instrumentation
- HealthService: Dependency health checks
- DatabaseMonitor: Slow query and index usage analysis

### Tests Required
- Unit: Test logger outputs correct JSON format
- Unit: Test correlation ID propagation
- Integration: Verify health check endpoints return correct status
- Integration: Verify Sentry captures unhandled errors
- Integration: Verify metrics are published to Datadog (mock)

### Acceptance Criteria
1. All logs output in JSON format with correlation ID
2. Distributed traces show end-to-end request flow
3. Datadog dashboards display real-time metrics
4. Sentry captures errors with user context and breadcrumbs
5. Health check endpoints respond correctly
6. Alerts trigger on error rate > 1% and p99 > 2s
7. Synthetic monitoring runs Playwright checks every minute
8. Database monitoring identifies slow queries

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Monitoring configured
- [ ] Dashboards created
- [ ] Documentation updated
- [ ] Production ready
