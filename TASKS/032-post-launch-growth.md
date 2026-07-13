# [032] - Post-Launch Growth & Analytics

## Overview
Implement post-launch growth features: A/B testing framework, conversion funnel analytics, customer feedback loops, promotion engine for flash sales and bundles, and data-driven optimization.

## Objective
Drive continuous growth after launch by instrumenting the full conversion funnel (visit -> quiz -> generate -> cart -> checkout -> purchase), running A/B tests on key pages, and building a promotion engine for Indonesian holiday campaigns (Idul Fitri, Natal, Tahun Baru, Valentine, Hari Ibu).

## Requirements
- [ ] Conversion funnel analytics: track full funnel (landing page visit -> AI Perfumer start -> quiz complete -> formula generated -> add to cart -> checkout started -> payment -> purchase complete), measure drop-off at each stage, segment by traffic source and device
- [ ] Funnel visualization: dashboard with funnel chart, stage-by-stage conversion rates, trend over time, segment comparison
- [ ] A/B testing framework: server-side assignment (50/50 split), experiment configuration via admin panel, metric tracking (conversion rate, revenue per visitor, bounce rate), statistical significance calculation (95% confidence)
- [ ] A/B test experiments: landing page hero CTA (default vs alternative), quiz step order, pricing display (Rp vs formatted), product card layout (grid vs list)
- [ ] Feature flags: LaunchDarkly or custom toggle system, gradual rollout (10% -> 25% -> 50% -> 100%), kill switch for problematic features
- [ ] Promotion engine: campaign management (name, type: flash_sale, bundle, discount, free_shipping), discount types (percentage, fixed amount, buy X get Y), schedule (start/end time, WIB), product eligibility, minimum purchase, coupon code generation
- [ ] Flash sale: countdown timer on product/cart page, stock reservation (5 min hold), queue system for high traffic, "Hanya {n} tersisa!" urgency display
- [ ] Bundle deals: product bundles with discount (Beli 2 Hemat 10%, Beli 3 Hemat 20%), bundle page with comparison to individual prices
- [ ] Indonesian holiday campaigns: Idul Fitri (parfum hadiah), Valentine (pasangan), Hari Ibu, Natal & Tahun Baru, Promo Spesial (random), pre-configured campaign templates
- [ ] Abandoned cart recovery: email reminder after 1h ("Lupa sesuatu?"), WhatsApp reminder after 24h ("Keranjangmu masih menunggu"), discount incentive for high-value carts
- [ ] Customer feedback: post-purchase NPS survey (1-10 "Seberapa mungkin kamu merekomendasikan Historia?"), in-app feedback widget, review reminder after 7 days
- [ ] Analytics dashboard (admin): revenue trends, customer acquisition cost, customer lifetime value, retention cohorts, product performance, AI Perfumer usage metrics
- [ ] Export: CSV export for all analytics views, scheduled email reports (daily/weekly/monthly)

## Dependencies
- [ ] DEP-006: Landing page (A/B test variants)
- [ ] DEP-009: AI Perfumer (funnel step tracking)
- [ ] DEP-013: Cart/checkout (abandoned cart recovery)
- [ ] DEP-021: Loyalty program (promotion integration)
- [ ] DEP-029: Monitoring (analytics data pipeline)

## Source Documents
- `C:\Historia\docs\04_UX_Blueprint.md` - Growth and conversion strategy
- `C:\Historia\docs\20_Production_Implementation.md` - Post-launch growth plan

## Files to Create
- `backend/src/application/services/AnalyticsService.ts` - Funnel and metric calculations
- `backend/src/application/services/ABTestService.ts` - A/B test assignment and tracking
- `backend/src/application/services/PromotionService.ts` - Campaign and promotion engine
- `backend/src/application/services/FlashSaleService.ts` - Flash sale with stock reservation
- `backend/src/application/services/BundleService.ts` - Bundle pricing and logic
- `backend/src/application/services/AbandonedCartService.ts` - Recovery email/WhatsApp
- `backend/src/application/services/FeedbackService.ts` - NPS and feedback collection
- `backend/src/application/services/FeatureFlagService.ts` - Feature flag management
- `backend/src/presentation/routes/analyticsRoutes.ts` - Analytics API routes
- `backend/src/presentation/routes/promotionRoutes.ts` - Promotion API routes
- `backend/src/presentation/routes/abTestRoutes.ts` - A/B test API routes
- `frontend/src/app/(admin)/admin/analytics/` - Analytics pages (extended)
- `frontend/src/app/(admin)/admin/promosi/` - Campaign management pages
- `frontend/src/app/(admin)/admin/ab-tests/` - A/B test management pages
- `frontend/src/components/organisms/analytics/FunnelChart.tsx` - Conversion funnel
- `frontend/src/components/organisms/analytics/CohortChart.tsx` - Retention cohorts
- `frontend/src/components/organisms/promotion/CountdownTimer.tsx` - Flash sale timer
- `frontend/src/components/organisms/promotion/BundleOffer.tsx` - Bundle display card
- `frontend/src/components/organisms/feedback/NPSSurvey.tsx` - Post-purchase NPS
- `frontend/src/hooks/useFeatureFlag.ts` - Feature flag hook
- `frontend/src/hooks/useABTest.ts` - A/B test assignment hook

## Database Changes
- Create analytics_events table (event_name, user_id, session_id, properties JSONB, timestamp)
- Create ab_tests table (name, variants, metrics, status, start_date, end_date)
- Create promotions table (name, type, discount_value, schedule, eligibility JSONB)
- Create feature_flags table (flag_key, enabled, rollout_percentage, overrides JSONB)

## API Endpoints
- `POST /api/analytics/track` - Track analytics event
- `GET /api/analytics/funnel` - Funnel data
- `GET /api/analytics/revenue` - Revenue analytics
- `GET /api/analytics/cohorts` - Retention cohorts
- `POST /api/ab-test/assign` - Get A/B test variant
- `POST /api/ab-test/track` - Track A/B test conversion
- `GET /api/promotions` - Active promotions
- `POST /api/promotions` - Create promotion (admin)
- `POST /api/promotions/flash-sale/reserve` - Reserve flash sale stock
- `GET /api/bundles` - Active bundle deals
- `POST /api/feedback/nps` - Submit NPS survey
- `GET /api/feature-flags` - Get active feature flags

### Frontend Components
FunnelChart - D3/Recharts funnel visualization
CohortChart - Retention cohort heatmap
CountdownTimer - Flash sale countdown with urgency
BundleOffer - Bundle comparison card showing savings
NPSSurvey - Modal with 1-10 scale after purchase
FeatureFlagProvider - Client-side flag provider

### Backend Services
- AnalyticsService: Event tracking, funnel calculation, cohort analysis
- ABTestService: Assignment, tracking, statistical significance
- PromotionService: Campaign CRUD, eligibility, coupon generation
- FlashSaleService: Stock reservation, queue, countdown management
- BundleService: Bundle pricing, discount calculations
- AbandonedCartService: Recovery workflow scheduling
- FeedbackService: NPS collection and reporting
- FeatureFlagService: Flag evaluation and gradual rollout

### Tests Required
- Unit: Test A/B test assignment is deterministic for user ID
- Unit: Test flash sale stock reservation (5 min hold, release on expiry)
- Unit: Test bundle discount calculation (Beli 2 Hemat 10%, Beli 3 Hemat 20%)
- Unit: Test promotion eligibility (minimum purchase, product filter)
- Integration: Test funnel event tracking end-to-end
- Integration: Test abandoned cart recovery triggers at correct intervals
- E2E: Flash sale purchase with countdown and stock reservation

### Acceptance Criteria
1. Conversion funnel tracks all stages with correct attribution
2. A/B test assigns users consistently and measures conversion
3. Feature flags control feature visibility with gradual rollout
4. Flash sale reserves stock for 5 minutes
5. Bundle deals show correct savings vs individual prices
6. Abandoned cart email sends after 1h, WhatsApp after 24h
7. NPS survey appears after purchase completion
8. Analytics dashboard shows revenue, cohorts, product performance
9. CSV export downloads correctly for all views
10. All promotions can be scheduled with WIB timezone

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Analytics verified
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
