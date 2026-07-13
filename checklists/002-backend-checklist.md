# 002 Backend Checklist

## Architecture & Code Quality
- [ ] Clean Architecture layers respected (presentation → application → domain → infrastructure)
- [ ] Zod validation on every request boundary
- [ ] Consistent error response format: { error: { code, message, details } }
- [ ] JWT authentication with role check on protected routes
- [ ] Rate limiting applied per endpoint tier
- [ ] Idempotency key support for mutations (orders, payments)
- [ ] Request tracing (X-Request-ID header, Pino structured logging)
- [ ] Accept-Language header handling for localization
- [ ] Unit tests >80% coverage on use cases
- [ ] OpenAPI documentation updated
- [ ] No business logic in controllers or middleware
- [ ] Repository pattern: database access through interfaces
