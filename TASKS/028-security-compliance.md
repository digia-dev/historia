# [028] - Security & Compliance

## Overview
Implement comprehensive security measures: OWASP Top 10 protection, data encryption (at rest and in transit), audit logging, GDPR & Indonesian UU ITE compliance, and penetration testing preparation.

## Objective
Build a security-first platform that protects customer data (PII, payment info, perfume formulas), maintains tamper-proof audit trails, and complies with Indonesian regulations (UU ITE No. 11/2008, PP No. 71/2019, PDP Bill) and GDPR for potential EU customers.

## Requirements
- [ ] HTTPS enforcement: HSTS header (max-age=31536000, includeSubDomains, preload), TLS 1.3 only, redirect HTTP to HTTPS
- [ ] Security headers: Content-Security-Policy (strict CSP), X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy: strict-origin-when-cross-origin, Permissions-Policy (camera=(), microphone=(), geolocation=())
- [ ] CSP configuration: script-src 'self' + nonce, style-src 'self' + 'unsafe-inline' (for Tailwind), img-src 'self' + CDN + data:, connect-src 'self' + API + Midtrans + RajaOngkir
- [ ] Input validation: server-side validation for all inputs (sanitize HTML, escape SQL, validate email/phone format), DOMPurify for rich text
- [ ] SQL injection prevention: parameterized queries via Drizzle ORM, no raw SQL concatenation
- [ ] XSS prevention: React's built-in escaping, DOMPurify for rich text fields (CMS content, reviews)
- [ ] CSRF protection: SameSite=Strict cookies, CSRF tokens for state-changing requests
- [ ] Rate limiting: express-rate-limit per IP (100 req/min for API, 10 req/min for auth, 5 req/min for OTP)
- [ ] Authentication security: bcrypt (rounds 12) for passwords, JWT with RS256, refresh token rotation, session invalidation on password change
- [ ] Payment security: PCI DSS compliance via Midtrans (SAQ A), no raw card data stored, tokenized payments
- [ ] Data encryption at rest: RDS encryption (AES-256), S3 server-side encryption for uploads
- [ ] PII protection: email, phone, address encrypted at application level (AES-256-GCM) with key rotation, masked in logs (email: j***@example.com)
- [ ] Audit logging: all admin actions logged in audit_logs table (actor, action, resource, timestamp, IP, user-agent, diff), immutable (append-only), retention 3 years
- [ ] Data retention: user data retained for duration of account + 90 days, deleted after 90 days of account deletion, anonymized for analytics after deletion
- [ ] GDPR compliance: data export endpoint (user downloads all their data), right to erasure (delete account and all data), cookie consent banner
- [ ] UU ITE compliance: electronic signature capture for BA documents, transaction records retention 10 years (Indonesian regulation), clear terms of service
- [ ] Cookie consent: banner with accept/reject/customize, cookie categories (essential, functional, analytics, marketing), preference storage
- [ ] Vulnerability scanning: weekly Snyk/Trivy scans, GitHub secret scanning, dependency vulnerability alerts
- [ ] Security incident response plan: documented in runbook, contact list, communication templates

## Dependencies
- [ ] DEP-004: Authentication (secure auth mechanisms)
- [ ] DEP-008: Admin (audit logging for admin actions)

## Source Documents
- `C:\Historia\docs\13_API_Specification.md` - Security headers, rate limiting
- `C:\Historia\docs\14_Frontend_Architecture.md` - CSP configuration
- `C:\Historia\docs\15_Backend_Architecture.md` - Encryption, audit logging
- `C:\Historia\docs\20_Production_Implementation.md` - Security compliance checklist

## Files to Create
- `backend/src/presentation/middleware/securityHeaders.ts` - Security headers middleware
- `backend/src/presentation/middleware/csp.ts` - CSP header configuration
- `backend/src/presentation/middleware/rateLimiter.ts` - Rate limiting middleware
- `backend/src/presentation/middleware/csrf.ts` - CSRF protection
- `backend/src/presentation/middleware/auditLog.ts` - Audit logging middleware
- `backend/src/infrastructure/security/EncryptionService.ts` - AES-256-GCM encryption
- `backend/src/infrastructure/security/PIIMasker.ts` - PII masking for logs
- `backend/src/application/services/DataExportService.ts` - GDPR data export
- `backend/src/application/services/DataDeletionService.ts` - Right to erasure
- `frontend/src/components/organisms/CookieConsent.tsx` - Cookie consent banner
- `frontend/src/components/organisms/DataExport.tsx` - Data export UI (dashboard)
- `frontend/src/hooks/useCookieConsent.ts` - Cookie consent hook
- `infrastructure/security/incident-response.md` - Incident response plan
- `.snyk` - Snyk security policy

## Database Changes
- audit_logs table from DEP-003 (immutable, append-only)
- Add encrypted_pii columns or encryption_at_rest config

## API Endpoints
- `GET /api/user/data-export` - Download all user data (GDPR)
- `DELETE /api/user/delete-account` - Delete account and data (right to erasure)
- `POST /api/cookie-consent` - Save cookie preferences

### Frontend Components
CookieConsent - Banner with accept/reject/customize options
DataExport - Dashboard button to trigger data export download

### Backend Services
- EncryptionService: AES-256-GCM encryption/decryption for PII
- PIIMasker: Email/phone masking for log output
- AuditService: Append-only audit log writer
- DataExportService: User data aggregation for export
- DataDeletionService: Account deletion and data cleanup

### Tests Required
- Unit: Test CSP header generation and validation
- Unit: Test rate limiter (100 req/min, 5 req/min OTP)
- Unit: Test PII masking (email, phone)
- Unit: Test encryption round-trip (encrypt -> decrypt)
- Integration: Test audit log immutability (append-only)
- Integration: Test data export includes all user data
- Integration: Test account deletion cascades correctly
- Integration: Test cookie consent storage and enforcement
- Security: Test SQL injection attempt on search endpoint
- Security: Test XSS attempt on review submission

### Acceptance Criteria
1. All security headers present on every response
2. CSP blocks inline scripts without nonce
3. Rate limiter blocks excessive requests with 429
4. PII encrypted at rest and masked in logs
5. Audit log is append-only (no delete or update)
6. Data export returns JSON with all user data
7. Account deletion removes PII within 90 days
8. Cookie consent banner appears on first visit
9. SQL injection and XSS attempts are blocked
10. Snyk scan reports 0 critical vulnerabilities

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Security review passed
- [ ] Compliance reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
