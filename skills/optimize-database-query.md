---
name: optimize-database-query
description: Use when optimizing database performance. Covers index analysis, query planning, connection pooling, caching strategies, N+1 detection.
---

# Optimize Database Query

## Purpose
Optimize PostgreSQL queries for Historia Perfumery. Index analysis, EXPLAIN ANALYZE, connection pooling via PgBouncer, Redis caching, N+1 detection, pagination optimization.

## Checklist
- [ ] EXPLAIN ANALYZE on slow queries (>100ms)
- [ ] Missing indexes: filter columns, JOIN columns, ORDER BY columns
- [ ] N+1 queries detected and batched
- [ ] Cursor-based pagination for list endpoints
- [ ] Redis caching: shipping costs (1h), product catalog (5m), user sessions
- [ ] Connection pool: PgBouncer with 20-50 connections
- [ ] JSONB indexing with GIN indexes for schema-less fields
- [ ] Partial indexes for soft-delete/filtered queries
- [ ] Materialized views for dashboard/reporting queries
