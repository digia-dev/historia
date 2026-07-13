# [012] - Brand Stories & Editorial Content

## Overview
Build the editorial storytelling section with story cards, full article pages, timeline visualization, and social sharing — featuring the founding narrative of Ratih Soedharmono.

## Objective
Create an immersive brand storytelling experience that communicates Historia's heritage (founded 1966 by Ratih Soedharmono, revived by granddaughter Anya), the significance of each fragrance ingredient, and the brand's Indonesian cultural roots through rich media and journal-style layout.

## Requirements
- [ ] Story listing page: grid of story cards (image, title, excerpt, date, read time), sort by newest/oldest, category filter (Sejarah Cerita, Filosofi Bahan, Heritage)
- [ ] Story detail page: hero image with parallax, article body with rich typography (display, heading, body, pullquote), floating table of contents, related stories at bottom
- [ ] Story card component: cover image, category badge, title (3 lines max), excerpt (2 lines), reading time "3 menit baca", date "12 Juni 2025"
- [ ] Timeline component: horizontal timeline showing key milestones (1966 founding, 1970s golden era, 1990s transition, 2024 revival by Anya, 2025 AI Perfumer launch), with year, title, description, optional image
- [ ] Pullquote component: large stylized quote from article
- [ ] Ingredient spotlight component: inline highlight in articles showing ingredient name, Latin name, Indonesian significance, link to product catalog
- [ ] Social sharing buttons: WhatsApp (share text + link), Instagram (open app), Twitter/X
- [ ] Related stories: 3 cards at bottom of article
- [ ] Editorial typography from docs/02 and docs/08: display for hero, heading for sections, body for content, pullquote for emphasis
- [ ] Motion: fade-in on scroll for story cards (duration 500ms, ease-out), parallax on hero images
- [ ] All stories in Bahasa Indonesia with proper diacritics and Indonesian typographic conventions
- [ ] Story covers: Historia founding story, ingredients (melati, cendana, akar wangi), Indonesian perfume heritage, craftsmanship process

## Dependencies
- [ ] DEP-005: Global component library (Card, Typography, Badge, Breadcrumb, Image)
- [ ] DEP-007: Product catalog linking (ingredient -> product)

## Source Documents
- `C:\Historia\docs\02_Brand_Guideline.md` - Brand story narrative (Ratih Soedharmono founding story)
- `C:\Historia\docs\04_UX_Blueprint.md` - Storytelling as marketing strategy
- `C:\Historia\docs\09_Website_UI_Specification.md` - Story page UI specs
- `C:\Historia\docs\17_Motion_Guideline.md` - Animation tokens for scroll and parallax
- `C:\Historia\docs\18_Component_Library.md` - StoryCard, Pullquote component specs

## Files to Create
- `frontend/src/app/(marketing)/cerita/page.tsx` - Story listing page
- `frontend/src/app/(marketing)/cerita/[slug]/page.tsx` - Story detail page
- `frontend/src/components/organisms/stories/StoryGrid.tsx` - Story card grid
- `frontend/src/components/molecules/StoryCard.tsx` - Story card component
- `frontend/src/components/organisms/stories/TimelineSection.tsx` - Brand timeline
- `frontend/src/components/atoms/Pullquote.tsx` - Stylized pullquote
- `frontend/src/components/molecules/IngredientSpotlight.tsx` - Inline ingredient highlight
- `frontend/src/components/molecules/SocialShare.tsx` - Share buttons
- `frontend/src/components/organisms/stories/RelatedStories.tsx` - Related stories
- `frontend/src/hooks/useScrollAnimation.ts` - Scroll-based animation hook
- `backend/src/presentation/routes/storyRoutes.ts` - Story API routes
- `backend/src/application/services/StoryService.ts` - Story business logic
- `backend/src/infrastructure/repositories/StoryRepository.ts` - Story data access

## Database Changes
- Create stories table if not present (from DEP-003): id, title, slug, excerpt, content (rich text), cover_image, category, author, published_at, reading_time, related_story_ids, metadata JSONB (SEO fields)

## API Endpoints
- `GET /api/stories` - Story listing with category filter and sort
- `GET /api/stories/:slug` - Story detail with full content
- `GET /api/stories/featured` - Featured stories for landing page
- `GET /api/stories/:slug/related` - Related story suggestions

### Frontend Components
StoryGrid - Card grid with category filter and sort
StoryCard - Image, badge, title, excerpt, read time, date
TimelineSection - Horizontal interactive timeline
Pullquote - Large stylized quote
IngredientSpotlight - Inline ingredient highlight with tooltip
SocialShare - WhatsApp, Instagram, Twitter share buttons
RelatedStories - 3-card related section

### Backend Services
- StoryService: Story CRUD, category filtering, related story algorithm

### Tests Required
- Unit: Verify story card truncation (title 3 lines, excerpt 2 lines)
- Unit: Verify reading time calculation (200 words/min)
- Integration: Verify story listing with category filter
- Integration: Verify social share URLs constructed correctly
- E2E: Story listing -> view detail -> scroll timeline -> share flow

### Acceptance Criteria
1. Story listing shows grid of cards with correct truncation
2. Story detail renders hero image with parallax effect
3. Timeline displays 6 milestones with correct dates and descriptions
4. Pullquote renders as large stylized text with decorative element
5. Ingredient spotlight shows tooltip with ingredient info
6. Social share buttons open correct apps/URLs
7. Related stories show 3 relevant articles
8. Scroll animations play with correct easing (500ms ease-out)
9. All stories in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Content reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
