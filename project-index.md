# HISTORIA PERFUMERY — Project Index & Cross-Reference Map

---

## 1. Document Registry (`/docs/`)

| # | File | Tag | Length | For | Summary |
|---|------|-----|--------|-----|---------|
| 00 | `00_README.md` | `#readme` | 320 lines | All | Master index, tech stack, pricing, 12 implementation phases |
| 01 | `01_Business_Discovery.md` | `#business-discovery` | 2,094 lines | Founder, investor | Executive summary, personas (12), competitor analysis, SWOT, 10 revenue streams, KPI targets |
| 02 | `02_Brand_Guideline.md` | `#brand-guideline` | 1,876 lines | Designer, copywriter | Identity system, 20 design principles, color palette (60 tokens), typography, packaging, tone of voice |
| 03 | `03_Product_Architecture.md` | `#product-architecture` | 2,159 lines | PM, engineer, QA | Sitemap (60+ URLs), 16 user types, RBAC matrix (32 permissions), Rasa state machine, order lifecycle (12 steps), 15 edge cases |
| 04 | `04_UX_Blueprint.md` | `#ux-blueprint` | 2,218 lines | UX designer, frontend | 15 UX principles, 4 core flows, 11 wireframes (ASCII), interaction architecture, all page states |
| 05 | `05_Customer_Journey.md` | `#customer-journey` | 541 lines | Marketer, PM | 6 personas, 5 journey stages, loyalty tiers (Kertas/Kain/Emas), channel matrix, KPI targets per stage |
| 06 | `06_UX_Flow.md` | `#ux-flow` | 1,002 lines | Engineer, QA, UX | 11 core flows — onboarding, conversation, checkout, fulfillment, gift, revision, journal, wishlist, dashboard, CMS, refund |
| 07 | `07_CMS_Workflow.md` | `#cms-workflow` | 994 lines | Content manager, engineer | 7 content types, 5 admin roles, permission matrix, content lifecycle, editorial pipeline, audit logging |
| 08 | `08_Design_System.md` | `#design-system` | 2,337 lines | Designer, frontend | 180+ design tokens (60 color, 30+ typography, spacing 2-160px), 50+ atoms, 30+ molecules, 20+ organisms |
| 09 | `09_Website_UI_Specification.md` | `#website-ui` | 3,051 lines | Frontend, designer | 11 public pages — every section, layout, spacing, responsive breakpoints, animation, all states, SEO metadata |
| 10 | `10_Customer_Dashboard_UI.md` | `#dashboard-ui` | 818 lines | Frontend, designer | Sidebar (8 items), dashboard home, My Stories, My Collection, Orders, Saved Formulas, Wishlist, Referrals, Settings |
| 11 | `11_CMS_Admin_UI.md` | `#cms-admin-ui` | 928 lines | Backend, admin, frontend | Sidebar (9 groups), KPI cards, content management, product management, orders, users, media, analytics, settings |
| 12 | `12_Database_ERD.md` | `#database-erd` | 1,238 lines | Backend, DBA, DevOps | ASCII ERD, 27 tables with DDL, indexes, partitioning (monthly), RLS, migrations, ENUM values |
| 13 | `13_API_Specification.md` | `#api-spec` | 2,179 lines | Backend, frontend | 50+ endpoints, JWT auth, rate limiting tiers, Accept-Language `id`, Midtrans/Xendit, RajaOngkir |
| 14 | `14_Frontend_Architecture.md` | `#frontend-arch` | 773 lines | Frontend | Next.js 14 App Router, atomic design, data fetching strategy, layout hierarchy, performance budgets |
| 15 | `15_Backend_Architecture.md` | `#backend-arch` | 1,119 lines | Backend, DevOps | Clean Architecture hexagonal (domain/application/infrastructure/presentation), Drizzle ORM, Redis, BullMQ |
| 16 | `16_AI_Perfumer_Engine.md` | `#ai-rasa` | 1,118 lines | AI/ML, backend | Rasa 9-phase state machine (SAPA/CERITA/EMOSI/RASA/CATATAN/FORMULA/REFLEKSI/NAMA/TUTUP), 8-dimension emotion mapping, 200+ ingredients, prompt engineering |
| 17 | `17_Motion_Guideline.md` | `#motion-guideline` | 2,161 lines | Frontend, motion | Slow luxury philosophy, duration tokens (100-1200ms), 7 easings, page transitions, scroll reveals, Rasa animations |
| 18 | `18_Component_Library.md` | `#component-library` | 3,229 lines | Frontend, designer | Atomic design: 10 button variants, 8 inputs, 6 badges, 50+ icons, 18 molecules, 7 organisms, 5 templates |
| 19 | `19_Testing_Strategy.md` | `#testing-strategy` | 2,713 lines | QA, engineer | Testing pyramid (70/20/10), Vitest + RTL + Playwright + Chromatic + k6, coverage >80%, CI/CD <15 min |
| 20 | `20_Production_Implementation.md` | `#production-impl` | 3,183 lines | DevOps, engineer, founder | 6-phase roadmap, deployment architecture, Midtrans/Xendit code, RajaOngkir code, WhatsApp service, launch checklist |

---

## 2. Task Registry (`/TASKS/`)

| # | Task Name | Tag | Phase | Domain | Priority | Deps |
|---|-----------|-----|-------|--------|----------|------|
| 001 | Project Scaffolding | `#task-001` | Phase 0 | Supporting | P0 | — |
| 002 | Design System & Tailwind Tokens | `#task-002` | Phase 0 | Supporting | P0 | 001 |
| 003 | Database Schema & Migrations | `#task-003` | Phase 0 | Supporting | P0 | 001 |
| 004 | Authentication System | `#task-004` | Phase 0 | Supporting | P0 | 001, 003 |
| 005 | Shared Component Library | `#task-005` | Phase 1 | Public Website | P0 | 002, 004 |
| 006 | Landing Page & Public Pages | `#task-006` | Phase 1 | Public Website | P0 | 005 |
| 007 | Journal & Article System | `#task-007` | Phase 1 | Public Website | P1 | 003, 005 |
| 008 | Localization & i18n | `#task-008` | Phase 1 | Public Website | P1 | 005 |
| 009 | AI Conversation Engine | `#task-009` | Phase 2 | AI Perfumer Rasa | P0 | 003, 005 |
| 010 | Emotion-to-Fragrance Mapping | `#task-010` | Phase 2 | AI Perfumer Rasa | P0 | 009 |
| 011 | Formula Generation Engine | `#task-011` | Phase 2 | AI Perfumer Rasa | P0 | 010 |
| 012 | Conversation UI Components | `#task-012` | Phase 2 | AI Perfumer Rasa | P0 | 005, 009 |
| 013 | Customer Dashboard | `#task-013` | Phase 3 | Customer Portal | P0 | 005, 004 |
| 014 | Story Management | `#task-014` | Phase 3 | Customer Portal | P0 | 012 |
| 015 | Formula & Bottle Builder | `#task-015` | Phase 3 | Customer Portal | P0 | 011 |
| 016 | Cart & Checkout | `#task-016` | Phase 3 | Customer Portal | P0 | 013, 015, 008 |
| 017 | Payment Integration | `#task-017` | Phase 4 | Supporting Systems | P0 | 016, 003 |
| 018 | Shipping Integration | `#task-018` | Phase 4 | Supporting Systems | P0 | 016 |
| 019 | Order Fulfillment | `#task-019` | Phase 4 | Supporting Systems | P0 | 017, 018 |
| 020 | Notification System | `#task-020` | Phase 4 | Supporting Systems | P0 | 019 |
| 021 | CMS - Content Management | `#task-021` | Phase 4 | Internal CMS | P1 | 005, 003 |
| 022 | CMS - Product & Inventory | `#task-022` | Phase 4 | Internal CMS | P1 | 019, 003 |
| 023 | CMS - Order & User Management | `#task-023` | Phase 4 | Internal CMS | P1 | 019, 021 |
| 024 | Referral & Rewards Program | `#task-024` | Phase 5 | Customer Portal | P1 | 019 |
| 025 | Analytics & Reporting | `#task-025` | Phase 5 | Supporting Systems | P1 | 023 |
| 026 | Testing Suite | `#task-026` | Phase 5 | Supporting Systems | P0 | ALL |
| 027 | Security Audit & Penetration Testing | `#task-027` | Phase 5 | Supporting Systems | P0 | 026 |
| 028 | Performance Optimization | `#task-028` | Phase 5 | Supporting Systems | P1 | 026 |
| 029 | CI/CD Pipeline & Deployment | `#task-029` | Phase 5 | Supporting Systems | P0 | 027, 028 |
| 030 | The Atelier Membership | `#task-030` | Phase 6 | Customer Portal | P2 | 019, 017 |
| 031 | Limited Editions & Drops | `#task-031` | Phase 6 | Public Website | P2 | 022 |
| 032 | PWA & Mobile Optimization | `#task-032` | Phase 6 | Supporting Systems | P2 | 029 |
| 033 | International Expansion i18n | `#task-033` | Phase 6 | Supporting Systems | P2 | 029 |

---

## 3. Agents (`/agents/`)

*Directory created — populate with agent definition files as the execution system is built.*

---

## 4. Skills (`/skills/`)

*Directory created — populate with skill definition files as the execution system is built.*

---

## 5. Workflows (`/workflows/`)

*Directory created — populate with workflow definition files as the execution system is built.*

---

## 6. Checklists (`/checklists/`)

*Directory created — populate with checklist files as the execution system is built.*

---

## 7. Dependency Graph

```
Phase 0 (Foundation):
  001 ─┬→ 002 ─┬→ 005 ─┬→ 006
        │        │       └→ 007
        │        │       └→ 008
        │        │
        │        └→ 004 ─┬→ 013
        │                 │
        └→ 003 ─┬→ 004    │
                 │        │
                 ├→ 007   │
                 ├→ 009 ──┤
                 ├→ 017   │
                 ├→ 021   │
                 └→ 022   │

Phase 1 (Months 2-4):
  005 → 006 (Landing Page)
  005 → 007 (Journal)
  005 → 008 (i18n)

Phase 2 (Months 3-5):
  005, 003 → 009 (AI Engine) → 010 (Emotion) → 011 (Formula) 
  005, 009 → 012 (Conversation UI)

Phase 3 (Months 4-6):
  005, 004 → 013 (Dashboard)
  012 → 014 (Story Management)
  011 → 015 (Bottle Builder)
  013, 015, 008 → 016 (Cart & Checkout)

Phase 4 (Months 5-8):
  016, 003 → 017 (Payment) ─┬→ 019 (Fulfillment) ─┬→ 020 (Notifications)
  016 → 018 (Shipping) ──────┘                      │
                                                    ├→ 022 (CMS Product)
                                                    ├→ 023 (CMS Orders)
                                                    └→ 024 (Referral)
  005, 003 → 021 (CMS Content)
  019, 021 → 023 (CMS Orders)

Phase 5 (Months 7-9):
  019 → 024 (Referral)
  023 → 025 (Analytics)
  ALL → 026 (Testing) ─┬→ 027 (Security) ─┐
                        │                   │
                        └→ 028 (Perf) ─────┤
                                            ↓
                                          029 (CI/CD/Deploy)

Phase 6 (Months 9-12):
  019, 017 → 030 (Membership)
  022 → 031 (Limited Editions)
  029 → 032 (PWA)
  029 → 033 (International)
```

---

## 8. Domain-to-Task Mapping

| Domain | Tasks | Key Docs |
|--------|-------|----------|
| **Public Website** | 005, 006, 007, 008, 031 | `#website-ui`, `#component-library`, `#frontend-arch` |
| **Customer Portal** | 013, 014, 015, 016, 024, 030 | `#dashboard-ui`, `#ux-blueprint`, `#ux-flow` |
| **AI Perfumer Rasa** | 009, 010, 011, 012 | `#ai-rasa`, `#backend-arch`, `#motion-guideline` |
| **Internal CMS** | 021, 022, 023 | `#cms-admin-ui`, `#cms-workflow`, `#product-architecture` |
| **Supporting Systems** | 001, 002, 003, 004, 017, 018, 019, 020, 025, 026, 027, 028, 029, 032, 033 | `#production-impl`, `#backend-arch`, `#database-erd`, `#api-spec` |

---

## 9. Document-to-Task Cross-Reference

| Document | Drives Tasks | Drives Features |
|----------|-------------|-----------------|
| `01_Business_Discovery.md` | 024, 030 | Referral program, membership tiers |
| `02_Brand_Guideline.md` | 002, 005, 006 | Design tokens, brand identity, tone of voice, color palette |
| `03_Product_Architecture.md` | 009, 013, 014, 016, 019, 021, 022, 023 | Rasa state machine, RBAC, sitemap, order lifecycle |
| `04_UX_Blueprint.md` | 006, 012, 013, 014, 015, 016 | 11 wireframes, interaction architecture, mobile UX patterns |
| `05_Customer_Journey.md` | 013, 024, 030 | 6 personas, journey stages, loyalty tiers, KPI targets |
| `06_UX_Flow.md` | 012, 014, 016, 017, 019, 020 | 11 core flows, step-by-step actions, error flows |
| `07_CMS_Workflow.md` | 021, 022, 023 | 7 content types, 5 roles, editorial pipeline, audit logging |
| `08_Design_System.md` | 002, 005 | 180+ tokens, 50+ atoms, 30+ molecules, 20+ organisms |
| `09_Website_UI_Specification.md` | 006, 007 | 11 pages — landing, journal, about, craft, FAQ, contact |
| `10_Customer_Dashboard_UI.md` | 013, 014 | Sidebar (8 items), widget grid, story cards, collection |
| `11_CMS_Admin_UI.md` | 021, 022, 023 | Sidebar (9 groups), KPI cards, data tables, form patterns |
| `12_Database_ERD.md` | 003, 017, 018, 019 | 27 tables, DDL, indexes, partitioning, RLS, migrations |
| `13_API_Specification.md` | 004, 009, 016, 017, 018, 020 | 50+ endpoints, JWT, rate limiting, payment/shipping webhooks |
| `14_Frontend_Architecture.md` | 001, 005, 006, 008, 012 | Next.js App Router, atomic design, i18n, performance budgets |
| `15_Backend_Architecture.md` | 001, 009, 017, 018, 020 | Clean Architecture hexagonal, Drizzle, Redis, BullMQ |
| `16_AI_Perfumer_Engine.md` | 009, 010, 011 | 9-phase state machine, 8-dimension mapping, 200+ ingredients |
| `17_Motion_Guideline.md` | 005, 012, 013, 014, 015 | Duration tokens, easings, page transitions, Rasa animations |
| `18_Component_Library.md` | 005, 012 | 10 button variants, 8 inputs, 6 badges, 50+ icons, 18 molecules |
| `19_Testing_Strategy.md` | 026 | Testing pyramid, Vitest, Playwright, Chromatic, k6, >80% coverage |
| `20_Production_Implementation.md` | 001, 003, 017, 018, 019, 020, 029 | 6-phase roadmap, deployment, Midtrans/Xendit, RajaOngkir, WhatsApp |

---

## 10. File-to-Document Cross-Reference

| File | Primary Docs | Purpose |
|------|-------------|---------|
| `TASK.md` | All 20 docs | Master roadmap with phases, dependencies, risks |
| `project-rules.md` | `#frontend-arch`, `#backend-arch`, `#testing-strategy`, `#component-library`, `#ux-blueprint` | Development standards, naming, folder structure, TS config, security |
| `project-index.md` | `00_README.md`, all docs | Cross-reference map — documents, tasks, domains, dependencies |
| `TASKS/` | `20_Production_Implementation.md` | Task breakdown files per numbered task |
| `agents/` | `03_Product_Architecture.md` | Agent definition files for execution |
| `skills/` | `16_AI_Perfumer_Engine.md` | Skill definition files for execution capabilities |
| `workflows/` | `06_UX_Flow.md`, `07_CMS_Workflow.md` | Workflow definition files |
| `checklists/` | `19_Testing_Strategy.md`, `20_Production_Implementation.md` | QA and launch checklists |
