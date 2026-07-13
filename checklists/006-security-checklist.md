# 006 Security Checklist

## OWASP & Application Security
- [ ] OWASP Top 10: No XSS (React escaping), CSRF (SameSite cookies), SQL injection (parameterized queries), Broken auth (JWT properly validated)
- [ ] Rate limiting applied to all endpoints (10 req/min auth, 30 req/min public, 20 req/min AI)
- [ ] CORS: only trusted origins, no wildcard in production
- [ ] Helmet security headers: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options
- [ ] JWT: short-lived (15min access), rotated refresh tokens (7d), stored in HTTP-only secure cookies
- [ ] Password hashing: bcrypt with 12 rounds minimum
- [ ] Input validation: Zod on all request bodies, query params sanitized
- [ ] PII handling: stories anonymized after 30 days, no PII in logs
- [ ] UU PDP: right to erasure endpoint, data portability export, consent record
- [ ] Payment data: never stored directly, use Midtrans/Xendit tokens
- [ ] Dependency vulnerability scan (npm audit, Snyk) in CI
- [ ] Secrets management: no secrets in code, env vars via vault/CI
