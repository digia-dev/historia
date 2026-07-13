# [021] - Loyalty & Referral Program

## Overview
Build the customer loyalty program with points system (earn on purchases, reviews, referrals), tiered membership (Classic, Silver, Gold, Platinum), and referral tracking with rewards.

## Objective
Create an engaging loyalty ecosystem that rewards customer engagement across all touchpoints — purchases (Rp 10.000 = 1 point), reviews (50 points), referrals (100 points), birthdays (bonus 50 points) — with tier progression that unlocks exclusive benefits.

## Requirements
- [ ] Points earning rules: Rp 10.000 spent = 1 point, review submitted = 50 points, referral signup = 100 points, referral first purchase = 200 bonus points, birthday bonus = 50 points
- [ ] Points redemption: 100 points = Rp 10.000 discount, minimum redemption 100 points, maximum 50% of order total
- [ ] Tier system: Classic (0-499 points/year, basic benefits), Silver (500-1999 points/year, 5% extra points, free shipping), Gold (2000-4999 points/year, 10% extra points, free shipping, early access), Platinum (5000+ points/year, 15% extra points, free shipping, early access, exclusive events invite, dedicated CS)
- [ ] Points history: transaction log (earned, spent, expired, adjusted) with description in Bahasa Indonesia
- [ ] Points expiry: points expire 12 months after earning, notification 30 days before expiry
- [ ] Referral program: unique referral link per user (historia.id/r/[kode-referal]), referral dashboard (total referred, earned points, conversion rate)
- [ ] Referral signup flow: referred user's first purchase triggers reward for both referrer and referee
- [ ] Referral code format: random 6-char alphanumeric uppercase
- [ ] Loyalty dashboard tab in customer dashboard: current points, tier progress bar (points to next tier), tier benefits list, points history table, referral link + copy button, referral stats
- [ ] Birthday bonus: collect date of birth during registration, auto-apply 50 bonus points on birthday
- [ ] Checkout points usage: "Gunakan Poin" toggle, points balance display, discount amount calculation, minimum points reminder
- [ ] Admin loyalty management: view member tiers, adjust points (manual add/deduct with reason), tier override
- [ ] All labels and descriptions in Bahasa Indonesia: "Poin Saya", "Tier Saya", "Ajak Teman", "Riwayat Poin"

## Dependencies
- [ ] DEP-004: Authentication (user ID for loyalty tracking)
- [ ] DEP-013: Checkout flow (points redemption during checkout)
- [ ] DEP-014: Customer dashboard (loyalty tab)

## Source Documents
- `C:\Historia\docs\10_Customer_Dashboard_UI.md` - Loyalty dashboard UI
- `C:\Historia\docs\13_API_Specification.md` - Loyalty and referral endpoints

## Files to Create
- `backend/src/domain/loyalty/LoyaltyRules.ts` - Points earning/redemption rules engine
- `backend/src/domain/loyalty/TierCalculator.ts` - Tier assignment and benefits
- `backend/src/application/services/LoyaltyService.ts` - Points management
- `backend/src/application/services/ReferralService.ts` - Referral tracking
- `backend/src/application/services/BirthdayBonusService.ts` - Birthday bonus scheduler
- `backend/src/application/services/PointsExpiryService.ts` - Points expiry (cron job)
- `backend/src/infrastructure/repositories/LoyaltyRepository.ts` - Points and tier data
- `backend/src/infrastructure/repositories/ReferralRepository.ts` - Referral data
- `backend/src/presentation/routes/loyaltyRoutes.ts` - Loyalty API routes
- `backend/src/presentation/routes/referralRoutes.ts` - Referral API routes
- `frontend/src/app/(dashboard)/dashboard/loyalty/page.tsx` - Loyalty dashboard
- `frontend/src/components/organisms/loyalty/TierCard.tsx` - Current tier + progress
- `frontend/src/components/organisms/loyalty/PointsHistory.tsx` - Points transaction table
- `frontend/src/components/organisms/loyalty/ReferralSection.tsx` - Referral link + stats
- `frontend/src/components/organisms/loyalty/BenefitsList.tsx` - Tier benefits display
- `frontend/src/components/molecules/loyalty/TierProgressBar.tsx` - XP bar to next tier

## Database Changes
- Create loyalty_points table (user_id, balance, lifetime_earned, tier, tier_progress JSONB)
- Create points_transactions table (user_id, amount, type ENUM: earned, spent, expired, adjusted, bonus, referral, birthday, description, reference_id, created_at)
- Create referrals table (referrer_id, referred_email, referred_user_id, status, reward_earned, created_at)
- Add tier column to users table (default 'classic')

## API Endpoints
- `GET /api/loyalty/points` - Points balance and tier
- `GET /api/loyalty/points/history` - Points transaction history
- `GET /api/loyalty/tier` - Current tier info and next tier progress
- `GET /api/loyalty/benefits` - Tier benefits details
- `GET /api/referral/link` - Get referral link
- `GET /api/referral/stats` - Referral statistics
- `POST /api/checkout/apply-points` - Apply points to order
- `POST /api/admin/loyalty/adjust-points` - Admin adjust points

### Frontend Components
TierCard - Current tier badge, points balance, tier progress bar to next level
PointsHistory - Sortable/filterable transaction log
ReferralSection - Referral link with copy button, QR code, stats cards
BenefitsList - Tier-specific benefits with icons
TierProgressBar - Visual progress bar showing points earned vs points needed

### Backend Services
- LoyaltyService: Points earn/spend, tier calculation, benefits
- ReferralService: Referral code generation, tracking, rewards
- BirthdayBonusService: Cron-based birthday bonus application
- PointsExpiryService: 12-month expiry with notification

### Tests Required
- Unit: Test points calculation (Rp 10.000 = 1 point)
- Unit: Test tier thresholds (0-499, 500-1999, 2000-4999, 5000+)
- Unit: Test points redemption constraints (min 100, max 50% of order)
- Unit: Test referral code generation (6-char alphanumeric)
- Integration: Test points earned on order completion
- Integration: Test referral reward on referred user's first purchase
- Integration: Test points expiry notification 30 days before
- Integration: Test birthday bonus auto-application

### Acceptance Criteria
1. Points earned correctly on purchase (Rp 10.000 = 1 point)
2. Tier progress bar shows accurate progress to next tier
3. Points redemption applies discount at checkout (min 100, max 50% of order)
4. Referral link generates and tracks successful referrals
5. Points history shows all transaction types with descriptions
6. Birthday bonus auto-applies on user's birthday
7. Points expire after 12 months with 30-day warning
8. Admin can adjust points with reason
9. All text in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
