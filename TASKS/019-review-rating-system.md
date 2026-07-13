# [019] - Review & Rating System

## Overview
Build the product review system with star ratings (1-5), verified purchase badge, photo uploads, admin moderation, and Indonesian-language review prompts.

## Objective
Create a trustworthy review ecosystem where customers share authentic experiences with Historia products, featuring verified purchase badges, photo reviews, helpful vote system, and AI-powered review moderation.

## Requirements
- [ ] Review submission form: star rating (clickable stars 1-5), review text (min 20 chars, max 1000 chars), photo upload (up to 3 images, max 5MB each, JPEG/PNG/WebP), "Bagikan Pengalamanmu" heading
- [ ] Verified purchase badge: "Pembelian Terverifikasi" badge on reviews from confirmed orders
- [ ] Review display: star rating, customer name, date (12 Juni 2025 format), review text, photo gallery, verified badge, helpful count
- [ ] Review summary: average rating (1 decimal), rating distribution bar chart (5 bars: 5 ★, 4 ★, etc.), total review count
- [ ] Photo gallery: lightbox viewer for review photos with swipe support
- [ ] Helpful vote: "Membantu" button with count, one vote per user per review
- [ ] Review sorting: Terbaru, Tertinggi, Terendah, Paling Membantu
- [ ] Review filtering: by star rating (clickable filter chips), with photo only toggle
- [ ] Admin moderation: approve/reject reviews, flag inappropriate content, edit review text
- [ ] Review approval workflow: new reviews auto-published for verified purchases, pending review for non-verified
- [ ] Indonesian review prompts: "Apa yang kamu suka dari parfum ini?", "Bagaimana ketahanan wanginya?", "Cocok untuk acara apa?"
- [ ] Empty state: "Belum ada ulasan. Jadilah yang pertama memberikan ulasan!"
- [ ] Review pagination: 10 reviews per page with load more

## Dependencies
- [ ] DEP-004: Authentication (user must be logged in to review)
- [ ] DEP-007: Product catalog (reviews displayed on product pages)
- [ ] DEP-014: Customer dashboard (my reviews section)

## Source Documents
- `C:\Historia\docs\09_Website_UI_Specification.md` - Review UI on product pages
- `C:\Historia\docs\10_Customer_Dashboard_UI.md` - My reviews section
- `C:\Historia\docs\13_API_Specification.md` - Review API endpoints

## Files to Create
- `frontend/src/components/organisms/reviews/ReviewSummary.tsx` - Average + distribution
- `frontend/src/components/organisms/reviews/ReviewList.tsx` - Review list with sort/filter
- `frontend/src/components/molecules/ReviewCard.tsx` - Single review display
- `frontend/src/components/organisms/reviews/ReviewForm.tsx` - Review submission form
- `frontend/src/components/molecules/StarRating.tsx` - Interactive clickable stars
- `frontend/src/components/molecules/StarRatingDisplay.tsx` - Read-only star display
- `frontend/src/components/molecules/RatingDistribution.tsx` - Distribution bar chart
- `frontend/src/components/molecules/ReviewPhotoGallery.tsx` - Photo thumbnails + lightbox
- `frontend/src/components/atoms/HelpfulButton.tsx` - Helpful vote button
- `frontend/src/hooks/useReviews.ts` - Review query + mutation hooks
- `backend/src/presentation/routes/reviewRoutes.ts` - Review API routes
- `backend/src/application/services/ReviewService.ts` - Review business logic
- `backend/src/application/services/ReviewModerationService.ts` - Admin moderation
- `backend/src/infrastructure/repositories/ReviewRepository.ts` - Review data access

## Database Changes
None (uses reviews table from DEP-003: id, product_id, user_id, rating, text, photos JSONB, is_verified_purchase, is_approved, helpful_count, created_at)

## API Endpoints
- `GET /api/products/:id/reviews` - Product reviews with sort/filter/pagination
- `GET /api/products/:id/reviews/stats` - Review statistics (average, distribution)
- `POST /api/reviews` - Submit review
- `PUT /api/reviews/:id` - Edit own review
- `DELETE /api/reviews/:id` - Delete own review
- `POST /api/reviews/:id/helpful` - Toggle helpful vote
- `GET /api/admin/reviews` - Admin review list (pending, approved, rejected)
- `PUT /api/admin/reviews/:id/moderate` - Approve/reject review
- `POST /api/reviews/:id/photos` - Upload review photos

### Frontend Components
ReviewSummary - Average rating number + distribution bar chart
ReviewList - Filtered/sorted list with pagination
ReviewCard - Star rating, text, photos, verified badge, helpful button
ReviewForm - Star selector + textarea + photo upload
StarRating - Interactive clickable stars (1-5)
StarRatingDisplay - Read-only star display
RatingDistribution - 5 horizontal bars for distribution
ReviewPhotoGallery - Thumbnails with lightbox modal
HelpfulButton - Toggle helpful vote

### Backend Services
- ReviewService: Review CRUD, helpful votes, photo uploads
- ReviewModerationService: Admin approve/reject workflow

### Tests Required
- Unit: Test star rating validation (1-5 integer)
- Unit: Test review text validation (min 20, max 1000 chars)
- Unit: Test photo upload size/format validation
- Integration: Test review submission and auto-approval for verified purchase
- Integration: Test helpful vote toggle (add/remove, unique per user)
- Integration: Test admin moderation workflow
- E2E: View product -> read reviews -> submit review flow

### Acceptance Criteria
1. Review summary shows correct average and distribution
2. Star rating selector works on mobile and desktop
3. Review form validates min 20 chars and max 3 photos
4. Verified purchase badge displays on qualifying reviews
5. Photo gallery opens lightbox with swipe support
6. Helpful vote toggles correctly (one per user)
7. Sort and filter options work correctly
8. Admin can approve/reject reviews
9. All text in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
