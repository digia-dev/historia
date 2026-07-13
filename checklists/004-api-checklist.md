# 004 API Checklist

## RESTful Design
- [ ] RESTful naming: plural nouns, kebab-case, versioned (/api/v1/)
- [ ] HTTP methods correct: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE (remove)
- [ ] Status codes: 200/201/204 for success, 400/401/403/404/409/422 for errors, 500 for unexpected
- [ ] Pagination: cursor-based for user-facing, page/limit for admin
- [ ] Rate limit headers: X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset
- [ ] CORS: whitelist origins (historia.perfumery, admin.historia.perfumery)
- [ ] Content-Type: application/json only
- [ ] Idempotency-Key header support for payment/order creation
- [ ] Response envelope: { data, meta?, error? }
- [ ] Webhook signature verification for Midtrans/Xendit
- [ ] Audit logging for all state-changing operations
