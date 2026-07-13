---
name: create-api-endpoint
description: Use when building new REST API endpoints. Covers Zod validation, auth, rate limiting, i18n Accept-Language, error handling, OpenAPI docs.
---

# Create a REST API Endpoint

## Purpose
Create a production-quality REST API endpoint for the Historia Perfumery platform following the specifications in `docs/13_API_Specification.md` and the hexagonal clean architecture in `docs/15_Backend_Architecture.md`. Endpoints must use Zod validation middleware, consistent error responses with localization support, proper authentication checks with JWT, correct rate limit tier based on endpoint type, localization via Accept-Language header with Indonesian default, response caching headers on GET endpoints, and OpenAPI documentation updating.

## Input
- Endpoint specification from `docs/13_API_Specification.md` (HTTP method, path, request/response schemas with examples, validation rules, auth requirement, rate limit tier, error codes)
- Business logic requirements from the product architecture in `docs/03`
- Database schema from `docs/12` for any new data access patterns

## Output
- Route definition file in `presentation/routes/` (e.g., `user.routes.ts`, `payment.routes.ts`, `shipping.routes.ts`)
- Controller file in `presentation/controllers/` (e.g., `UserController.ts`, `PaymentController.ts`) that calls the appropriate use case and formats the response
- Use case file in `application/use-cases/` (e.g., `CreateOrderUseCase.ts`, `CalculateShippingCostUseCase.ts`) with the business logic orchestration
- Validation schema file in `presentation/validators/` using Zod with strict() to reject unknown fields
- Integration test file using Vitest + Supertest that tests success and error cases
- OpenAPI documentation update (either in `docs/13` or auto-generated from Zod schemas)

## Checklist
- [ ] Zod validation schema defined for request body, query parameters, and path parameters separately — use `.strict()` to reject unknown fields ([docs/13] section 1)
- [ ] Consistent error response format: `{ error: { code: "ERROR_CODE", message: "Indonesian error message", details?: field-level errors } }` ([docs/13] section 1)
- [ ] JWT authentication check applied on protected endpoints — middleware extracts user from token, attaches to request, returns 401 if invalid/missing ([docs/13] section 1.3)
- [ ] Rate limit tier applied correctly: Public 30/min, Auth 10/min, User 60/min, AI 20/min, Payment 30/min, Shipping 30/min, Admin 200/min — verified via Redis sliding window ([docs/13] section 1.5)
- [ ] Localization via Accept-Language header: parse header, set locale context, return Content-Language header in response, default to `id` (Indonesian) ([docs/13] section 1.4)
- [ ] Response caching headers on GET endpoints: Cache-Control with appropriate max-age, ETag for conditional requests, Vary: Accept-Language, Accept-Encoding ([docs/15] section 1.1)
- [ ] OpenAPI documentation updated with request/response schemas, examples, error codes, auth requirements, rate limit tier
- [ ] Integration tests: success case (201/200 response with correct body), validation error case (400 with field-level details), auth error case (401 without token), not found case (404), rate limit case (429)

## Best Practices
- Define all Zod schemas in `presentation/validators/` — infer TypeScript types via `z.infer<>` for type safety across the stack ([docs/15] section 1.1)
- Follow clean architecture: controller only extracts input and calls use case, use case orchestrates business logic and calls ports (interfaces), infrastructure implements ports; no business logic in controllers ([docs/15] section 1.2)
- Use `formatIDR()` from `lib/i18n/currency` for all monetary values in responses — always return integers for IDR, never floats ([docs/14] section 1.4)
- Return `Content-Language` header in every response matching the request locale or defaulting to `id`
- Use cursor-based pagination for list endpoints (`cursor` param, `next_cursor` + `has_more` in response meta), page/limit pagination only for admin endpoints ([docs/13] section 1.1)
- Set `X-Request-Id` header on every response for tracing — log it in structured logs via Pino ([docs/15] section 1.3)
- Log every mutation (POST, PATCH, DELETE) to `audit_logs` table with user_id, action, entity_type, entity_id, before/after JSONB ([docs/12] section 3.14)
- Use idempotency key (`X-Idempotency-Key` header) on payment and order creation endpoints to prevent duplicate processing ([docs/15] section 1.3)

## Common Mistakes
- Missing rate limit headers in response (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`) — required for client-side backoff
- Not returning consistent error format with `code` and `message` fields — causes frontend error handling to break
- Hardcoding localization strings in controller instead of using i18n translation service
- Skipping webhook signature verification on payment (`/webhooks/payment/midtrans`) and shipping (`/webhooks/shipping`) webhooks — critical security vulnerability
- Not validating enum values for Indonesian-specific fields: payment methods (gopay, ovo, dana, qris, virtual_account_bca, alfamart, gopay_later), couriers (jne, jnt, sicepat, gosend, grabexpress), order statuses (pending, confirmed, processing, shipped, delivered, cancelled)
- Using Zod `.parse()` without try/catch instead of `.safeParse()` for graceful error handling with field-level messages

## Coding Rules
```typescript
// Example validation schema from POST /orders (docs/13 section 7.1)
export const createOrderSchema = z.object({
  items: z.array(z.object({
    type: z.enum(['formula', 'product']),
    formula_id: z.string().uuid().optional(),
    product_id: z.string().uuid().optional(),
    quantity: z.number().int().positive(),
  })).min(1, "Pesanan harus memiliki minimal 1 item"),
  shipping_address_id: z.string().uuid(),
  billing_address_id: z.string().uuid().optional(),
  coupon_code: z.string().max(20).optional(),
}).strict()
```

## Examples
- `POST /auth/register` from `docs/13` section 2.1 — Zod validation with password rules (min 8 chars, uppercase, lowercase, number, special), bcrypt 12 rounds hashing, CITEXT email duplicate check, 201 Created with user data (no password hash)
- `POST /payments/midtrans/charge` from `docs/13` section 8.1 — Midtrans Snap API call via MidtransGateway implementing IPaymentGateway, payment record creation in `payments` table with provider_data JSONB, rate limited at 30/min, idempotency key support
- `POST /shipping/cost` from `docs/13` section 9.1 — RajaOngkir API call via RajaOngkirProvider, cache result in `shipping_costs` table with 1h expiry (checked before API call), return multi-courier pricing array
- `POST /webhooks/payment/midtrans` from `docs/13` section 12 — HMAC-SHA256 signature verification using Midtrans server key before any processing, order status update (pending→processing→completed/failed), WhatsApp notification trigger via BullMQ queue
