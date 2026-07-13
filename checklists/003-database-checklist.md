# 003 Database Checklist

## Schema & Migrations
- [ ] Migration is reversible (has up/down)
- [ ] Primary key is UUIDv7, not serial
- [ ] timestamptz for all date columns with default now()
- [ ] Foreign keys with appropriate ON DELETE behavior
- [ ] Indexes: B-tree for equality, GIN for JSONB/FTS, partial for filtered queries
- [ ] JSONB columns have GIN index
- [ ] RLS policy defined for user-scoped tables (stories, formulas, orders)
- [ ] Partition strategy for high-volume tables (orders, audit_logs monthly)
- [ ] Column comments added for documentation
- [ ] ENUM types used for constrained fields (payment_method, shipping_carrier, order_status)
- [ ] No raw SQL in application code (use Drizzle ORM)
- [ ] Connection pooling via PgBouncer configured
- [ ] Seed data for reference tables (ingredients, roles, permissions)
