---
name: create-api-endpoint
description: Use when building new REST API endpoints. Covers Zod validation, auth, rate limiting, i18n, error handling, OpenAPI docs.
---

# Create a REST API Endpoint

## Purpose
Create production-quality REST endpoints per docs/13 with hexagonal architecture (docs/15). Zod validation, JWT auth, rate limiting, Accept-Language i18n, caching headers, OpenAPI docs.

## Output
- Route in `presentation/routes/`, controller in `presentation/controllers/`, use case in `application/use-cases/`, validation in `presentation/validators/`, integration test

## Checklist
- [ ] Zod `.strict()` validation for body/query/params
- [ ] Consistent error format: `{ error: { code, message, details? } }`
- [ ] JWT auth on protected endpoints
- [ ] Rate limit tier: Public 30/min, Auth 10/min, User 60/min, AI 20/min, Payment 30/min, Shipping 30/min, Admin 200/min
- [ ] Accept-Language → Content-Language, default `id`
- [ ] Cache headers on GET (Cache-Control, ETag, Vary)
- [ ] OpenAPI docs updated
- [ ] Integration tests: success, validation error, auth error, not found, rate limit
