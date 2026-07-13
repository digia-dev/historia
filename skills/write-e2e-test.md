---
name: write-e2e-test
description: Use when creating E2E tests. Covers Playwright, critical paths (Rasa conversation, checkout, payment, shipping), mobile viewport, Indonesian locale.
---

# Write E2E Test

## Purpose
Create E2E tests with Playwright per docs/19 testing strategy. Critical paths: landing page → start Rasa conversation → complete all 9 phases → checkout → payment → shipping → receive order confirmation.

## Test Scenarios
- Full purchase journey (critical path)
- Rasa conversation: all 9 phases (SAPA through TUTUP)
- Payment: QRIS, GoPay, BCA VA, Alfamart
- Shipping: JNE, J&T, Sicepat, GoSend
- Mobile responsive: iPhone 12, Pixel 5, Galaxy S23 viewports

## Checklist
- [ ] Critical path E2E: Rasa → formula → cart → checkout → payment → confirmation
- [ ] Mobile viewport test for all critical flows
- [ ] Indonesian locale and currency displayed correctly
- [ ] Error states: network failure, payment timeout, invalid address
- [ ] Auth flows: register (WhatsApp OTP), login, refresh token
- [ ] testId attributes on interactive elements for reliable selectors
- [ ] Screenshot diffing for visual regression
