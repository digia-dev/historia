# HISTORIA PERFUMERY — Complete Master Roadmap

> **Ceritamu. Wangimu. Karya Kami.**
> Execution system for the Indonesian market (Jakarta, Surabaya, Bandung, Yogyakarta, Bali)

---

## Project Overview

| Aspek | Detail |
|-------|--------|
| **Product** | Memory preservation platform expressed through fragrance |
| **AI Perfumer** | Rasa — translates stories into custom perfumes via 9-phase conversation |
| **Target Market** | Indonesia (Jakarta, Surabaya, Bandung, Yogyakarta, Bali) |
| **HQ** | Jl. Kemang Raya No. 42, Jakarta Selatan |
| **Heritage** | Florence, Italy |
| **Model** | DTC luxury, made-to-order |
| **Pricing** | 30ml Rp 450.000 / 50ml Rp 850.000 / 100ml Rp 1.250.000 |
| **AOV Target** | Rp 850.000 |
| **Regulasi** | BPOM, PSE Kominfo, UU PDP, PPN 11% |

---

## Architecture Overview

### 5 Domains

| Domain | Purpose |
|--------|---------|
| **Public Website** | Brand presence, editorial content, acquisition |
| **Customer Portal** | Rasa conversation, formula management, orders, collection |
| **AI Perfumer (Rasa)** | Conversation engine, emotion detection, formula generation |
| **Internal CMS** | Production, order fulfillment, content management |
| **Supporting Systems** | CRM, Analytics, Notifications, Search, API |

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 App Router, TypeScript strict, Tailwind CSS, Framer Motion, Zustand, React Query, React Hook Form + Zod, next-intl |
| **Backend** | Node.js/Express, Clean Architecture Hexagonal, Drizzle ORM, PostgreSQL 16, Redis 7, BullMQ |
| **AI (Rasa)** | GPT-4 primary + Claude 3.5 Opus fallback, 9-phase state machine (SAPA/CERITA/EMOSI/RASA/CATATAN/FORMULA/REFLEKSI/NAMA/TUTUP), WebSocket streaming |
| **Payment** | Midtrans / Xendit — QRIS, Virtual Account, E-Wallet (GoPay/OVO/Dana/ShopeePay/LinkAja), Credit Card, Convenience Store (Alfamart/Indomaret), BNPL (GoPay Later/Kredivo/Akulaku) |
| **Shipping** | RajaOngkir / Biteship — JNE, J&T, Sicepat, GoSend, GrabExpress, Anteraja |
| **Notification** | WhatsApp Business API (Twilio/Fonnte) primary, Email secondary |
| **Deployment** | Vercel (frontend), AWS/GCP Jakarta Region (backend), Neon PostgreSQL, Redis Cloud, Cloudflare R2/Cloudinary |
| **Monitoring** | Sentry, Better Uptime, Datadog |
| **Testing** | Vitest, React Testing Library, Playwright, Storybook + Chromatic, axe-core, k6 |

### Database (27 Tables)

users, stories, formulas, formula_versions, orders, order_items, payments, shipping, addresses, reviews, faq, notifications, sessions, audit_logs, wishlist_items, cart_items, timeline_events, pages, coupons, article_tags, gift_options, notification_preferences, products, collections, collection_formulas, ingredients, formula_products

---

## Development Order (34 Tasks)

### Phase 0: Foundation (Months 1-2)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 001 | **Project Scaffolding** — Next.js + Express + TypeScript + Docker + CI/CD | — | P0 | Supporting |
| 002 | **Design System & Tailwind Tokens** — 180+ tokens, theme.ts, CSS variables | 001 | P0 | Supporting |
| 003 | **Database Schema & Migrations** — 27 tables, indexes, partitioning, RLS | 001 | P0 | Supporting |
| 004 | **Authentication System** — JWT, NextAuth.js, register/login/OTP/refresh, RBAC middleware | 001, 003 | P0 | Supporting |

### Phase 1: Marketing Website (Months 2-4)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 005 | **Shared Component Library** — atoms, molecules, organisms, templates | 002, 004 | P0 | Public Website |
| 006 | **Landing Page & Public Pages** — hero, about, craft, FAQ, contact, press | 005 | P0 | Public Website |
| 007 | **Journal & Article System** — CRUD, filtering, SEO, RSS | 003, 005 | P1 | Public Website |
| 008 | **Localization & i18n** — next-intl, Bahasa Indonesia primary, English secondary | 005 | P1 | Public Website |

### Phase 2: AI Perfumer Rasa (Months 3-5)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 009 | **AI Conversation Engine** — 9-phase state machine, WebSocket, LLM integration | 003, 005 | P0 | AI Perfumer Rasa |
| 010 | **Emotion-to-Fragrance Mapping** — 8-dimension vector, Indonesian emotion taxonomy | 009 | P0 | AI Perfumer Rasa |
| 011 | **Formula Generation Engine** — constraint satisfaction, IFRA compliance, validation | 010 | P0 | AI Perfumer Rasa |
| 012 | **Conversation UI Components** — chat interface, typing dots, formula preview | 005, 009 | P0 | AI Perfumer Rasa |

### Phase 3: Customer Portal (Months 4-6)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 013 | **Customer Dashboard** — sidebar (8 items), home, stories, collection, orders, saved, wishlist, referrals, settings | 005, 004 | P0 | Customer Portal |
| 014 | **Story Management** — create, edit, view story history, auto-save | 012 | P0 | Customer Portal |
| 015 | **Formula & Bottle Builder** — 3D preview, size/engraving/cap options, pricing | 011 | P0 | Customer Portal |
| 016 | **Cart & Checkout** — address form Indonesia, shipping selection, promo codes | 013, 015, 008 | P0 | Customer Portal |

### Phase 4: Commerce & CMS (Months 5-8)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 017 | **Payment Integration** — Midtrans/Xendit (QRIS, VA, E-Wallet, CC, Convenience Store, BNPL) | 016, 003 | P0 | Supporting Systems |
| 018 | **Shipping Integration** — RajaOngkir (JNE/J&T/Sicepat/GoSend), tracking, cost calculation | 016 | P0 | Supporting Systems |
| 019 | **Order Fulfillment** — status machine (12-step lifecycle), async processing | 017, 018 | P0 | Supporting Systems |
| 020 | **Notification System** — WhatsApp API, email, in-app, push, templates | 019 | P0 | Supporting Systems |
| 021 | **CMS - Content Management** — articles, pages, FAQ, media library, SEO | 005, 003 | P1 | Internal CMS |
| 022 | **CMS - Product & Inventory** — formulas, ingredients, collections, BPOM tracking | 019, 003 | P1 | Internal CMS |
| 023 | **CMS - Order & User Management** — order admin, customer support, refunds, reports | 019, 021 | P1 | Internal CMS |

### Phase 5: Launch Prep (Months 7-9)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 024 | **Referral & Rewards Program** — referral codes, loyalty tiers (Kertas/Kain/Emas) | 019 | P1 | Customer Portal |
| 025 | **Analytics & Reporting** — Mixpanel/GA4, dashboard KPIs, export | 023 | P1 | Supporting Systems |
| 026 | **Testing Suite** — unit 70%, integration 20%, E2E 10%, Playwright, Chromatic | ALL | P0 | Supporting Systems |
| 027 | **Security Audit & Penetration Testing** — OWASP, BPOM audit, UU PDP compliance | 026 | P0 | Supporting Systems |
| 028 | **Performance Optimization** — CWV, Lighthouse 90+, bundle analysis, CDN | 026 | P1 | Supporting Systems |
| 029 | **CI/CD Pipeline & Deployment** — GitHub Actions, Docker, Vercel+GCP Jakarta, monitoring | 027, 028 | P0 | Supporting Systems |

### Phase 6: Growth (Months 9-12)

| # | Task | Deps | Priority | Domain |
|----|------|------|----------|--------|
| 030 | **The Atelier Membership** — subscription, recurring billing via Midtrans | 019, 017 | P2 | Customer Portal |
| 031 | **Limited Editions & Drops** — exclusive batches, waitlist, countdown | 022 | P2 | Public Website |
| 032 | **PWA & Mobile Optimization** | 029 | P2 | Supporting Systems |
| 033 | **International Expansion i18n** — English, other languages | 029 | P2 | Supporting Systems |

---

## Risk Register

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| LLM integration delays | Medium | High | Start Phase 2 AI work early; maintain fallback rule-based system |
| BPOM registration timeline (6-9 months) | Medium | High | Begin BPOM cosmetic registration in Phase 0 |
| Payment gateway compliance (Midtrans/Xendit) | Medium | High | Engage early; sandbox testing from Phase 3 onward |
| PSE Kominfo registration delay | Low | Medium | Register as PSE in Phase 2 |
| UU PDP non-compliance | Low | High | Privacy-by-design throughout; legal review Phase 4 |
| Indonesian cloud latency | Medium | Medium | Use GCP/AWS Jakarta region; Cloudflare CDN edge nodes |
| Ingredient database incomplete | Low | Medium | Seed 200+ ingredients in Phase 0; community sourcing plan |
| Performance issues with formula generation | Medium | Medium | Async processing; queue-based generation; timeout limits |
| Scope creep on CMS | High | Medium | Strict feature prioritization; MVP cuts documented |
| Team availability | Medium | High | Cross-training; documentation; knowledge sharing |

---

## Priority Matrix

| Priority | Definition | Tasks |
|----------|-----------|-------|
| **P0** | Blocking — must ship before any other work can proceed | 001, 002, 003, 004, 005, 006, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018, 019, 020, 026, 027, 029 |
| **P1** | Important — core experience or revenue-critical | 007, 008, 021, 022, 023, 024, 025, 028 |
| **P2** | Nice-to-have — growth and expansion | 030, 031, 032, 033 |

---

## Acceptance Criteria Template

Every task must define acceptance criteria using this template:

```
Given [context/state]
When [user/system action]
Then [expected outcome]

Acceptance Criteria:
1. [Criterion 1]
2. [Criterion 2]
3. [Criterion 3]

Edge Cases:
- [Edge case 1]
- [Edge case 2]

Non-Goals:
- [What this task explicitly does NOT cover]
```

---

## Definition of Done

1. **Code Review** — PR approved by at least 1 senior engineer
2. **Tests Passing** — All unit/integration/E2E tests green; coverage meets target (>80%)
3. **QA Sign-off** — Manual QA pass on all acceptance criteria; edge cases verified
4. **Docs Updated** — Relevant documentation in `/docs/` updated to reflect changes
5. **Deployment Green** — CI/CD pipeline passes; staging deployment successful with no errors
6. **Accessibility** — WCAG 2.1 AA checks pass (axe-core)
7. **Performance** — No regression in FCP, LCP, CLS, INP metrics
8. **Security** — No new vulnerabilities introduced; input validation via Zod
