---
name: implement-authentication
description: Use when implementing auth flows. Covers NextAuth.js v5, JWT access+refresh, WhatsApp OTP, cookie/httpOnly, role-based guards.
---

# Implement Authentication

## Purpose
Implement authentication for Historia Perfumery per docs/13 section 2. NextAuth.js v5, JWT access+refresh tokens, WhatsApp OTP for Indonesian phone numbers, httpOnly cookies, role-based authorization.

## Flow
- Register → email/phone → WhatsApp OTP → register → role assignment
- Login → verify credentials → access token (15m) + refresh token (7d)
- Refresh → POST /auth/refresh with httpOnly cookie

## Checklist
- [ ] NextAuth.js with JWT strategy, credentials + WhatsApp OTP providers
- [ ] Access token: 15 min, signed with JWT_ACCESS_SECRET
- [ ] Refresh token: 7 days, httpOnly cookie, signed with JWT_REFRESH_SECRET
- [ ] Role-based guards: customer, vip, admin, super_admin
- [ ] WhatsApp OTP via Twilio/Fonnte with 5-minute expiry
- [ ] Rate limit: 10 requests/min on OTP, 10 requests/min on login
- [ ] UU PDP consent captured during registration
- [ ] Indonesian phone validation (+62/08 format)
