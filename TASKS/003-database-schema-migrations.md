# [003] - Database Schema & Migrations

## Overview
Create the complete PostgreSQL database schema with 27 tables, Drizzle ORM schema definitions, indexes, partitioning, RLS policies, and seed data.

## Objective
Establish a relational + document hybrid database architecture using PostgreSQL 16+ with JSONB for flexible AI data, strict relational ACID for core entities, and built-in full-text search via GIN indexes.

## Requirements
- [ ] Create all 27 tables: users, stories, formulas, formula_versions, orders, order_items, payments, shipping, shipping_costs, addresses, reviews, faq, notifications, notification_preferences, sessions, audit_logs, wishlist_items, cart_items, timeline_events, pages, coupons, article_tags, gift_options, products, collections, collection_formulas, ingredients
- [ ] Define all ENUM types: order_status, payment_method, payment_provider, ba_type (berita_acara)
- [ ] Set up Drizzle ORM schema with all table definitions, relations, and Zod validation
- [ ] Create primary indexes (UUID PK with gen_random_uuid())
- [ ] Create unique constraints: email, slug, sku, order_number, referral_code
- [ ] Create composite indexes for common query patterns (user_id + status, order_id + status, etc.)
- [ ] Create FTS GIN indexes for articles, FAQ, products (Indonesian language)
- [ ] Create trigram fuzzy matching indexes (pg_trgm) for typo-tolerant search
- [ ] Implement monthly partitioning on orders and audit_logs tables
- [ ] Enable Row-Level Security (RLS) on tenant-scoped tables (stories, formulas, orders, addresses, notifications)
- [ ] Create seed data: 200+ ingredients, admin user, roles, sample formulas
- [ ] Create migration versioning system (YYYYMMDD_HHMMSS_description.sql)
- [ ] All monetary values stored as INTEGER (smallest unit Rp 1), currency IDR
- [ ] Indonesian address format: province, city, district, subdistrict, RT/RW, postal code
- [ ] Timestamps stored as TIMESTAMPTZ (UTC), presented as WIB (+07:00)

## Dependencies
- [ ] DEP-001: Project scaffolding

## Source Documents
- `C:\Historia\docs\12_Database_ERD.md` - Complete schema, indexes, partitioning, RLS, seeds (all 9 sections)

## Files to Create
- `backend/src/infrastructure/database/schema/` - Drizzle schema files per entity
- `backend/src/infrastructure/database/migrations/` - Versioned SQL migration files
- `backend/src/infrastructure/database/seeds/` - Seed data files
- `backend/drizzle.config.ts` - Drizzle configuration

## Database Changes
- All 27 tables created with full DDL, indexes, partitions, RLS
- Monthly partition maintenance functions for orders and audit_logs
- GIN indexes for Indonesian-language full-text search
- Seed data: 200+ ingredients, admin user, FAQ entries, sample formulas

## API Endpoints
None (database layer consumed by repositories)

### Frontend Components
None

### Backend Services
- DatabaseService: Migration runner, connection pool (PgBouncer), query execution

### Tests Required
- Unit: Verify all tables created with correct columns and constraints
- Integration: Verify migrations run up/down successfully
- Integration: Verify RLS policies restrict data access correctly
- Integration: Verify partitioning routes data to correct monthly partitions

### Acceptance Criteria
1. All 27 tables exist with correct columns, types, and constraints
2. All ENUM values match docs/12: payment methods (gopay, ovo, dana, qris, virtual_account_bca, etc.), order statuses, ba_type
3. Indonesian address fields include provinsi, kota, kecamatan, kelurahan, rt, rw, kode_pos
4. GIN indexes use 'indonesian' text search configuration
5. Monthly partitioning works for orders and audit_logs
6. RLS policies enforce user-scoped data access

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
