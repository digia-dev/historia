# [006] - Landing Page (Marketing Site)

## Overview
Build the Historia landing page with 7 sections: hero, brand story, best-seller products, AI Perfumer Rasa preview, testimonials, FAQ, newsletter CTA — fully responsive and optimized for Indonesian market.

## Objective
Create the primary conversion funnel for Historia Perfumery with atmospheric design (warm earth tones #F6F2EC, #8B7355, #1D1D1B), journal-style layout combining product photography with editorial storytelling, and seamless navigation to product detail, AI Perfumer, and checkout flows.

## Requirements
- [ ] Hero section: headline "Weaving Stories, One Scent at a Time", subtitle in Bahasa Indonesia, CTA "Coba AI Perfumer Rasa" linking to AI Perfumer page, atmospheric background video/image
- [ ] Brand story section: "Tentang Kami" with Historia founding narrative, signature tagline "Sejarah yang Harum. Cerita yang Abadi."
- [ ] Best-seller products section: grid of 4 products with ProductCard (image, name, price Rp, star rating 1-5)
- [ ] AI Perfumer Rasa preview: teaser card with illustration, "Buat Parfum Sesuai Kepribadianmu" heading, "Mulai" CTA link to AI Perfumer flow
- [ ] Testimonials carousel: 3 customer reviews as cards with avatar, name, city, star rating, review text
- [ ] FAQ section: accordion with 5-7 questions (pengiriman, pembayaran, pengembalian, custom parfum, bahan baku, keanggotaan)
- [ ] Newsletter CTA section: heading "Dapatkan Info Terbaru", email input + submit button, consent checkbox "Saya setuju menerima newsletter"
- [ ] Mobile navigation: hamburger menu with drawer, showing Home, Koleksi, AI Perfumer, Tentang Kami, Kontak
- [ ] Footer: brand logo, tagline, navigation links, social media icons (Instagram, TikTok, WhatsApp), contact info, copyright
- [ ] Indonesian language throughout: "Koleksi Terlaris", "Apa Kata Mereka", "Pertanyaan Umum", "Hubungi Kami"
- [ ] Pricing in IDR with Rp prefix, formatted without decimals for round prices
- [ ] Semantic HTML5 (header, nav, main, section, footer) with ARIA landmarks
- [ ] Animate sections on scroll using Framer Motion with duration/easing tokens from docs/17

## Dependencies
- [ ] DEP-005: Global component library (Button, ProductCard, ReviewCard, FAQ accordion, etc.)

## Source Documents
- `C:\Historia\docs\04_UX_Blueprint.md` - Page layout strategy, conversion funnel
- `C:\Historia\docs\05_Customer_Journey.md` - Visitor journey touchpoints
- `C:\Historia\docs\06_UX_Flow.md` - Navigation flow, hero to product flow
- `C:\Historia\docs\09_Website_UI_Specification.md` - Landing page specs (sections 1-7)

## Files to Create
- `frontend/src/app/(marketing)/page.tsx` - Landing page composition
- `frontend/src/app/(marketing)/layout.tsx` - Marketing layout (header, footer)
- `frontend/src/components/organisms/sections/HeroSection.tsx` - Hero with CTA
- `frontend/src/components/organisms/sections/BrandStorySection.tsx` - "Tentang Kami"
- `frontend/src/components/organisms/sections/BestSellerSection.tsx` - Product grid
- `frontend/src/components/organisms/sections/AIPerfumerPreview.tsx` - AI teaser
- `frontend/src/components/organisms/sections/TestimonialSection.tsx` - Carousel
- `frontend/src/components/organisms/sections/FAQSection.tsx` - Accordion FAQ
- `frontend/src/components/organisms/sections/NewsletterSection.tsx` - Signup CTA
- `frontend/src/components/organisms/NavigationMenu.tsx` - Desktop nav
- `frontend/src/components/organisms/MobileMenu.tsx` - Hamburger drawer
- `frontend/src/components/organisms/Footer.tsx` - Site footer

## Database Changes
None (content served via CMS API)

## API Endpoints
- `GET /api/products?limit=4&sort=best_seller` - Best-seller products
- `GET /api/reviews?limit=3&featured=true` - Featured testimonials
- `GET /api/faq` - FAQ entries
- `POST /api/newsletter/subscribe` - Newsletter signup

### Frontend Components
7 sections, 2 navigation organisms, 1 footer — all using component library atoms/molecules

### Backend Services
- ProductService: Fetch best-seller products
- ReviewService: Fetch featured reviews
- FAQService: Fetch FAQ entries
- NewsletterService: Subscribe email to newsletter list

### Tests Required
- Unit: Verify all 7 sections render without errors
- Unit: Verify navigation links point to correct routes
- Integration: Verify mobile menu opens/closes
- Integration: Verify newsletter form submits and shows success toast
- Integration: Verify FAQ accordion toggles
- E2E: Complete landing page scroll and CTA click flow

### Acceptance Criteria
1. All 7 sections load and render correctly at mobile (375px), tablet (768px), desktop (1440px)
2. Navigation menu links are functional and highlight active page
3. Mobile hamburger menu opens drawer overlay with all nav items
4. Product cards show image, name, price (Rp format), and star rating
5. FAQ accordion expands/collapses on click
6. Newsletter form validates email and shows success message in Bahasa Indonesia
7. Scroll animations play with correct easing and duration from docs/17
8. All text content in Bahasa Indonesia with proper diacritics

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Design reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
