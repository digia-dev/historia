---
name: design-database-table
description: Use when creating new database tables. Covers Drizzle schema, migration files, indexing, audit columns, BPOM compliance, UU PDP consent.
---

# Design a Database Table

## Purpose
Create database tables for Historia Perfumery following docs/12 ERD. Drizzle ORM schema, migration files, proper indexing, audit columns (created_at/updated_at), BPOM tracking, UU PDP consent fields.

## Output
- Drizzle schema in `infrastructure/database/schema.ts`, migration SQL in `migrations/`

## Checklist
- [ ] UUID primary key with `uuid_generate_v4()`
- [ ] Audit columns: `created_at`, `updated_at` (both TIMESTAMP DEFAULT NOW())
- [ ] `updated_at` trigger for automatic updates
- [ ] Foreign keys with proper CASCADE/RESTRICT
- [ ] Indexes for frequently queried columns (user_id, status, category)
- [ ] JSONB for flexible data (items, notes, address components)
- [ ] Consent/opt-in columns for UU PDP compliance
- [ ] BPOM-related tracking fields where applicable
