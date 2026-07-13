# HISTORIA PERFUMERY — Master Dokumentasi

> **Ceritamu. Wangimu. Karya Kami.**
>
> Platform preservasi memori yang mengekspresikan diri melalui wewangian.
> AI-guided conversation → custom perfume formula → hand-blended bottle.
> Pasar utama: Indonesia (Jakarta, Surabaya, Bandung, Yogyakarta, Bali).

---

## Daftar Isi

1. [Ringkasan Proyek](#ringkasan-proyek)
2. [Tech Stack](#tech-stack)
3. [Index Dokumen (Stage 01–20)](#index-dokumen-stage-01-20)
4. [Referensi Cepat](#referensi-cepat)
5. [12 Fase Implementasi](#12-fase-implementasi)
6. [Cara Menggunakan Dokumentasi Ini](#cara-menggunakan-dokumentasi-ini)

---

## Ringkasan Proyek

| Aspek | Detail |
|-------|--------|
| **Produk** | Parfum custom berbasis AI — user bercerita, AI menerjemahkan memori menjadi formula wewangian |
| **Model Bisnis** | DTC luxury, made-to-order (30ml/50ml/100ml), The Atelier Membership, Limited Editions, Gift Experiences, B2B/White-label |
| **Target Audience** | Urban professionals 25-45, penghasilan menengah-atas, pecinta niche fragrance |
| **Harga Pokok** | 30ml Rp 450.000 / 50ml **Rp 850.000** / 100ml Rp 1.250.000 |
| **AOV Target** | Rp 850.000 |
| **Market** | Indonesia (Jakarta, Surabaya, Bandung, Yogyakarta, Bali) — heritage: Florence, Italy |
| **Regulasi** | BPOM, PSE Kominfo, UU PDP, PPN 11%, halal certification (opsional) |

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Frontend** | Next.js 14+ (App Router), TypeScript strict, Tailwind CSS, Framer Motion, React Query, Zustand, React Hook Form + Zod |
| **Backend** | Node.js + Express, TypeScript, Drizzle ORM, PostgreSQL 15, Redis 7, BullMQ |
| **AI (Rasa)** | GPT-4 (primary), Claude 3.5 Opus (fallback) — 9-phase state machine, WebSocket streaming |
| **Payment Gateway** | Midtrans / Xendit — QRIS, Virtual Account, E-Wallet (GoPay/OVO/Dana/ShopeePay/LinkAja), Credit Card, Convenience Store (Alfamart/Indomaret), BNPL (GoPay Later/Kredivo/Akulaku) |
| **Shipping Integration** | RajaOngkir / Biteship — JNE, J&T, Sicepat, GoSend, GrabExpress, Anteraja |
| **Notification** | WhatsApp Business API (Twilio/Fonnte) — primary; Email — secondary |
| **Deployment** | Vercel (frontend), AWS/GCP Jakarta Region (backend), Neon PostgreSQL, Redis Cloud, Cloudflare R2 / Cloudinary |
| **Monitoring** | Sentry, Better Uptime, Datadog |
| **Testing** | Vitest, React Testing Library, Playwright, Storybook + Chromatic, axe-core, k6 |

---

## Index Dokumen (Stage 01–20)

### Stage 01 — Business Discovery
| | |
|---|---|
| **File** | `01_Business_Discovery.md` |
| **Panjang** | 2.094 baris, 19 seksi |
| **Isi** | Executive summary, product vision, brand philosophy, market analysis, risk matrix, SWOT, 10 revenue streams, unit economics, KPI targets, pricing strategy, 3-year roadmap |
| **Untuk** | Founder, investor, strategist |

### Stage 02 — Brand Guideline
| | |
|---|---|
| **File** | `02_Brand_Guideline.md` |
| **Panjang** | 1.876 baris, 23 seksi |
| **Isi** | Brand identity system, 20 design principles, color palette (hex 60 tokens), typography (IvyPresto/Inter/Cormorant), photography direction, packaging specs, motion philosophy, tone of voice guide (Bahasa Indonesia "Anda"), brand persona, verbal identity, brand applications, logo usage, social media, crisis communication |
| **Untuk** | Designer, copywriter, marketer |

### Stage 03 — Product Architecture
| | |
|---|---|
| **File** | `03_Product_Architecture.md` |
| **Panjang** | 2.159 baris, 22 seksi |
| **Isi** | Complete sitemap (60+ URLs), 16 user types, RBAC matrix (32 permission codes), Rasa 9-phase state machine, order 12-step lifecycle, 15 edge cases, 30 product principles, third-party integrations, API service map, checkout flow, formula management lifecycle |
| **Untuk** | PM, engineer, QA |

### Stage 04 — UX Blueprint
| | |
|---|---|
| **File** | `04_UX_Blueprint.md` |
| **Panjang** | 2.218 baris, 12 seksi |
| **Isi** | 15 UX principles, 4 core customer flows, 11 wireframes (ASCII art), interaction architecture, states per page (loading/empty/error/success), mobile UX patterns, accessibility WCAG 2.1 AA, Indonesian payment/shipping wireframes |
| **Untuk** | UX designer, frontend engineer |

### Stage 05 — Customer Journey
| | |
|---|---|
| **File** | `05_Customer_Journey.md` |
| **Panjang** | 541 baris, 12 seksi |
| **Isi** | 6 personas Indonesia (Rara, Aris, Nina, Damar, Ratna, Bima), 5 journey stages (Awareness → Advocacy), loyalty tiers (Kertas/Kain/Emas), emotional journey graph, 3 moments of truth, channel matrix, KPI targets per stage, pain points & solutions |
| **Untuk** | Marketer, product manager |

### Stage 06 — UX Flow
| | |
|---|---|
| **File** | `06_UX_Flow.md` |
| **Panjang** | 1.002 baris, 14 seksi |
| **Isi** | 11 core flows (Onboarding, Onboarding Conversation, Checkout, Order Fulfillment, Gift Purchase, Formula Revision, Journal Reading, Wishlist, Dashboard, CMS, Payment Refund) — step-by-step actions, error flows, edge cases, ASCII flow diagrams, QRIS/VA/Convenience Store payment flows, installment flow |
| **Untuk** | Engineer, QA, UX designer |

### Stage 07 — CMS Workflow
| | |
|---|---|
| **File** | `07_CMS_Workflow.md` |
| **Panjang** | 994 baris, 16 seksi |
| **Isi** | 7 content types, 5 user roles with permission matrix, content lifecycle state machine, editorial pipeline (draft→review→publish→archive), media/CDN, order/refund workflow, analytics dashboards, localization (id/en), audit logging, compliance workflows |
| **Untuk** | Content manager, admin, engineer |

### Stage 08 — Design System
| | |
|---|---|
| **File** | `08_Design_System.md` |
| **Panjang** | 2.337 baris, 20 seksi |
| **Isi** | 180+ design tokens (60 color tokens, 30+ typography levels, spacing 2-160px, radius, shadow, opacity, blur), 50+ atoms, 30+ molecules, 20+ organisms, grid system (12-col, 8px base), motion system, accessibility patterns, Indonesian locale support (DD/MM/YYYY, Rp, diacritics) |
| **Untuk** | Designer, frontend engineer |

### Stage 09 — Website UI Specification
| | |
|---|---|
| **File** | `09_Website_UI_Specification.md` |
| **Panjang** | 3.051 baris, 11 seksi |
| **Isi** | 11 public pages (Landing, About, Craft, Journal, Article, FAQ, Contact, Gift, Rasa/Conversation, Formula, Story) — every section, layout, spacing, responsive breakpoints, animation, loading/empty/error/success states, SEO metadata per page, all text in Bahasa Indonesia |
| **Untuk** | Frontend engineer, designer |

### Stage 10 — Customer Dashboard UI
| | |
|---|---|
| **File** | `10_Customer_Dashboard_UI.md` |
| **Panjang** | 818 baris, 14 seksi |
| **Isi** | Sidebar nav (8 items — Beranda, Cerita Saya, Koleksi Saya, Pesanan Saya, Formula Tersimpan, Favorit, Referral, Pengaturan), dashboard home (welcome vs returning states), My Stories, My Collection (formula cards filter/sort), Orders (animated timeline per status), Saved Formulas, Wishlist, Referrals, Settings, responsive (sidebar desktop/collapsed tablet/bottom nav mobile) |
| **Untuk** | Frontend engineer, designer |

### Stage 11 — CMS Admin UI
| | |
|---|---|
| **File** | `11_CMS_Admin_UI.md` |
| **Panjang** | 928 baris, 16 seksi |
| **Isi** | Sidebar nav (9 groups: Dashboard, Konten, Produk, Pesanan, Pelanggan, Media, Analitik, Pengaturan, Log), KPI cards, content management (artikel, halaman, FAQ), product management (koleksi, formula, bahan baku), order management, user management, media library, analytics, system settings, data tables, form patterns, notification center |
| **Untuk** | Backend engineer, admin, frontend engineer |

### Stage 12 — Database ERD
| | |
|---|---|
| **File** | `12_Database_ERD.md` |
| **Panjang** | 1.238 baris, 9 seksi |
| **Isi** | ASCII ERD, 19+ tables with full DDL (users, stories, formulas, formula_versions, orders, order_items, products, collections, collection_formulas, payments, shipping, addresses, reviews, faq, notifications, sessions, audit_logs, wishlist_items, cart_items, timeline_events, pages, coupons, article_tags, gift_options, notification_preferences), index strategy (primary/unique/composite/FTS/partial), partitioning (orders, audit_logs — monthly), migration/seeding, RLS policies, backup/PITR, all ENUM values for Indonesia (qris, gopay, jne, sicepat, etc.) |
| **Untuk** | Backend engineer, DBA, DevOps |

### Stage 13 — API Specification
| | |
|---|---|
| **File** | `13_API_Specification.md` |
| **Panjang** | 2.179 baris, 23 seksi |
| **Isi** | 50+ endpoints across auth, users, stories, formulas, products/collections, orders, journal, FAQ, reviews, referrals, notifications, CMS CRUD, webhooks — payment via Midtrans/Xendit (QRIS, VA, E-Wallet, CC, Convenience Store, Refund), shipping via RajaOngkir (cost/track), cascading location API, JWT auth, cursor/page pagination, rate limiting tiers, Accept-Language `id` |
| **Untuk** | Backend engineer, frontend engineer, mobile developer |

### Stage 14 — Frontend Architecture
| | |
|---|---|
| **File** | `14_Frontend_Architecture.md` |
| **Panjang** | 773 baris, 7 seksi |
| **Isi** | Next.js 14 App Router, TypeScript strict, atomic design folder structure, all routes mapped, data fetching strategy (server components vs React Query + hydration), layout hierarchy, SEO metadata API (id-ID), performance budgets (FCP <1.5s, LCP <2.5s), WCAG 2.1 AA, Indonesian currency/date/phone formatting utilities, Midtrans Snap component, RajaOngkir shipping component |
| **Untuk** | Frontend engineer |

### Stage 15 — Backend Architecture
| | |
|---|---|
| **File** | `15_Backend_Architecture.md` |
| **Panjang** | 1.119 baris, 14 seksi |
| **Isi** | Clean Architecture hexagonal layers (domain/application/infrastructure/presentation), Drizzle ORM + PostgreSQL, Redis caching, BullMQ queues, WebSocket for AI streaming, JWT auth, Midtrans/Xendit payment provider implementations, RajaOngkir shipping provider, WhatsApp notification channels (Twilio/Fonnte), regulatory compliance middleware (BPOM/PSE/UU PDP), language detection middleware, location provider, Sentry error tracking, Docker multi-stage build |
| **Untuk** | Backend engineer, DevOps |

### Stage 16 — AI Perfumer Engine (Rasa)
| | |
|---|---|
| **File** | `16_AI_Perfumer_Engine.md` |
| **Panjang** | 1.118 baris, 13 seksi |
| **Isi** | Rasa: 9-phase state machine **Bahasa Indonesia** (SAPA → CERITA → EMOSI → RASA → CATATAN → FORMULA → REFLEKSI → NAMA → TUTUP), prompt engineering (persona/phase/guardrail layers — Indonesian), 8-dimension emotion→fragrance mapping table with Indonesian emotions (Bahagia, Rindu, Galau, Tenang, Semangat, Romantis, Nostalgia, Sedih, Santai, Percaya Diri), 200+ ingredient DB (including melati, cendana, kenanga, nilam, akar wangi), conversation memory, safety moderation with Indonesian hotlines, performance budgets (<500ms first response, <5s formula generation), mixed Indonesian-English support |
| **Untuk** | AI/ML engineer, backend engineer |

### Stage 17 — Motion Guideline
| | |
|---|---|
| **File** | `17_Motion_Guideline.md` |
| **Panjang** | 2.161 baris, 14 seksi |
| **Isi** | Slow luxury motion philosophy, design tokens (durations 100-1200ms, 7 easings), page transitions by route group, scroll-triggered reveals (IntersectionObserver at 85%), hover interactions, micro-interactions (typing dots, checkmark draw-path), Rasa conversation animations, narrative sequences (landing load, order success), reduced motion compliance, Lebaran/17 Agustus festive animation references |
| **Untuk** | Frontend engineer, motion designer |

### Stage 18 — Component Library
| | |
|---|---|
| **File** | `18_Component_Library.md` |
| **Panjang** | 3.229 baris, 6 seksi |
| **Isi** | Complete atomic design: 10 button variants, 8 input types, 6 badge variants, 50+ icons, 30+ text styles, 7 card variants, 18 molecules (accordion, carousel, tabs, modal, toast, tooltip, pagination, timeline, stepper, search, file upload, avatar, rating, divider, social login, coupon, address form, phone input), 7 organisms (navigation, hero, formula pyramid, conversation view, checkout form, order timeline, dashboard grid), 5 templates — all labels/placeholders/text in **Bahasa Indonesia** |
| **Untuk** | Frontend engineer, designer |

### Stage 19 — Testing Strategy
| | |
|---|---|
| **File** | `19_Testing_Strategy.md` |
| **Panjang** | 2.713 baris, 14 seksi |
| **Isi** | Testing pyramid (unit 70%/integration 20%/E2E 10%), Vitest + React Testing Library + Playwright + Storybook Chromatic + k6, coverage target >80%, CI/CD <15 menit, localization testing (id-ID locale), Midtrans/Xendit payment flow tests, RajaOngkir shipping integration tests, WhatsApp notification tests, currency format tests (Rp with id-ID), date format tests (DD/MM/YYYY), Indonesian address validation tests, axe-core accessibility, E2E specs for all 11 Indonesian flows |
| **Untuk** | QA engineer, engineer |

### Stage 20 — Production Implementation
| | |
|---|---|
| **File** | `20_Production_Implementation.md` |
| **Panjang** | 3.183 baris, 14 seksi |
| **Isi** | 6-phase roadmap (Foundation → Launch Prep → Growth), deployment architecture (Vercel + AWS/GCP Jakarta), 27 database tables full DDL, Midtrans/Xendit integration code, RajaOngkir integration code, WhatsApp notification service, backup/PITR/disaster recovery, compliance (BPOM/PSE/UU PDP/PPN), 50-item launch checklist, monitoring (Sentry/Datadog/Better Uptime), hosting costs estimation, security audit checklist |
| **Untuk** | DevOps, engineer, founder |

---

## Referensi Cepat

### Pembayaran (Midtrans / Xendit)

| Metode | Tipe | Keterangan |
|--------|------|------------|
| QRIS | QR Code | Scan via GoPay/OVO/Dana/ShopeePay/LinkAja |
| Virtual Account | Bank Transfer | BCA, Mandiri, BNI, BRI |
| E-Wallet | Wallet | GoPay, OVO, Dana, ShopeePay, LinkAja |
| Credit Card | CC | Visa, Mastercard, JCB |
| Convenience Store | Cash | Alfamart, Indomaret |
| GoPay Later | BNPL | Cicilan 3/6/12 bulan |
| Kredivo | BNPL | Cicilan 3/6/12 bulan |
| Akulaku | BNPL | Cicilan 3/6/12 bulan |

### Pengiriman (RajaOngkir / Biteship)

| Kurir | Layanan | Estimasi | Biaya |
|-------|---------|----------|-------|
| JNE | REG | 3-7 hari | Rp 15.000-30.000 |
| JNE | OKE | 4-8 hari | Rp 10.000-20.000 |
| JNE | YES | 1-2 hari | Rp 35.000-70.000 |
| J&T | REG | 2-5 hari | Rp 20.000-35.000 |
| J&T | Express | 1-2 hari | Rp 35.000-70.000 |
| Sicepat | REG | 2-6 hari | Rp 15.000-30.000 |
| Sicepat | BEST | 3-7 hari | Rp 10.000-25.000 |
| Sicepat | Express | 1-2 hari | Rp 35.000-70.000 |
| GoSend | Same Day | 3-6 jam (Jabodetabek) | Rp 50.000-100.000 |
| GrabExpress | Same Day | 3-6 jam (Jabodetabek) | Rp 50.000-100.000 |
| Gratis ongkir | — | Minimal belanja Rp 150.000 | — |

### Harga Produk

| Produk | Harga |
|--------|-------|
| Custom 30ml | Rp 450.000 |
| Custom 50ml (best-seller) | Rp 850.000 |
| Custom 100ml | Rp 1.250.000 |
| Discovery Set | Rp 99.000 |
| Gift Standard | Rp 750.000 |
| Gift Premium | Rp 1.200.000 |
| Gift Wedding (couple) | Rp 2.500.000 |
| Limited Edition | Rp 1.500.000 - Rp 3.500.000 |
| The Atelier Membership | Rp 1.500.000/tahun |
| Atelier Membership+ | Rp 1.995.000/tahun |
| Journal Subscription | Rp 49.000/bulan |
| B2B (min 5 botol) | Rp 650.000/botol |
| White-label API setup | Rp 50.000.000 + Rp 15.000.000/bulan |

### Regulasi & Compliance

| Regulasi | Keterangan | Timeline |
|----------|------------|----------|
| **BPOM** | Sertifikasi kosmetik — wajib sebelum penjualan | 2-6 bulan |
| **PSE Kominfo** | Pendaftaran Penyelenggara Sistem Elektronik | 2-4 minggu |
| **UU PDP** | Perlindungan Data Pribadi — consent, right to erasure, data portability | Berkelanjutan |
| **PPN 11%** | Pajak Pertambahan Nilai — invoice & E-Faktur | Saat penjualan |
| **NPWP** | Nomor Pokok Wajib Pajak perusahaan | Sebelum operasi |
| **Halal** | Sertifikasi halal (opsional, direkomendasikan) | 3-6 bulan |

---

## 12 Fase Implementasi

| Fase | Scope | Kompleksitas | Key Deliverables |
|------|-------|-------------|------------------|
| **0** | Project Foundation | S | Next.js + Express scaffolding, CI/CD, Docker, ESLint/Prettier, TypeScript config |
| **1** | Shared Libraries | M | Types, Zod schemas, API client, design tokens CSS variables, Tailwind config, custom hooks |
| **2** | Authentication | L | JWT access + refresh, NextAuth.js, register/login/password-reset/WhatsApp OTP, role middleware |
| **3** | Database | L | 27 tables (DDL), migrations, seeds, indexes, partitioning, RLS, repositories, Drizzle schema |
| **4** | API Core | M | Middleware stack, 50+ routes, controllers, error handling, rate limiting, localization |
| **5** | AI Engine (Rasa) | XL | 9-phase state machine, WebSocket streaming, emotion analysis, ingredient DB, formula generation — all in Bahasa Indonesia |
| **6** | Business Logic | L | Stories, formulas, orders, payments (Midtrans/Xendit), shipping (RajaOngkir), referrals, notifications (WhatsApp) use cases |
| **7** | CMS | L | Admin API endpoints + admin dashboard UI (15+ pages in Bahasa Indonesia) |
| **8** | Customer Dashboard | XL | Dashboard, stories, orders, profile, bottle builder, checkout — full Indonesian UX |
| **9** | Marketing Website | L | Landing, journal, about, FAQ, contact — all public pages, SEO id-ID |
| **10** | Testing | L | Unit (80%+), integration, E2E (Playwright), visual (Chromatic), localization tests |
| **11** | Optimization & Deploy | M | CWV (FCP<1.5s LCP<2.5s), Lighthouse 90+, Docker, Vercel + AWS/GCP Jakarta, BPOM/PSE final |

---

## Cara Menggunakan Dokumentasi Ini

### Untuk Founder / Strategist
Baca: `01` (bisnis & KPI) → `02` (brand) → `05` (customer journey)

### Untuk Designer
Baca: `02` (brand) → `08` (design system) → `17` (motion) → `09`/`10`/`11` (UI specs) → `04` (UX blueprint)

### Untuk Frontend Engineer
Baca: `14` (frontend arch) → `08` (design tokens) → `18` (component library) → `09`/`10`/`11` (UI specs) → `17` (motion) → `13` (API) → `19` (testing)

### Untuk Backend Engineer
Baca: `15` (backend arch) → `12` (database ERD) → `13` (API spec) → `03` (product arch) → `16` (AI engine) → `19` (testing)

### Untuk DevOps
Baca: `20` (production impl) → `15` (backend arch) → `12` (database) → `14` (frontend arch) → seluruh 20 dokumen

### Untuk QA Engineer
Baca: `19` (testing strategy) → `06` (UX flow) → `13` (API spec) → `03` (product arch edge cases) → `04` (UX states)

---

> **Historia Perfumery** — rev. 1.1.0 (Indonesian Market Adaptation)
> Juli 2026
