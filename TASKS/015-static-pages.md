# [015] - Static Pages: About, Contact, FAQ, Terms

## Overview
Build the static marketing pages: Tentang Kami (brand story), Kontak (contact form with WhatsApp integration), Pertanyaan Umum (FAQ), and Syarat & Ketentuan (terms and privacy).

## Objective
Create essential informational pages that communicate Historia's brand story (Ratih Soedharmono's legacy), provide customer support touchpoints, answer common questions, and establish legal trust.

## Requirements
- [ ] Tentang Kami page: brand founding story (1966, Ratih Soedharmono), revival narrative (2024, granddaughter Anya), mission "menghidupkan kembali sejarah wewangian Indonesia", team section (founder, perfumers, artisans), timeline milestones, values section (Authenticity, Craftsmanship, Sustainability, Heritage)
- [ ] Kontak page: contact form (nama, email, subjek, pesan), WhatsApp direct button "Hubungi via WhatsApp" with pre-filled message, email contact, physical address (Jakarta), social media links, business hours
- [ ] Pertanyaan Umum (FAQ): accordion categorized by section (Pemesanan, Pembayaran, Pengiriman, Pengembalian, Produk, AI Perfumer), 5-7 questions per category, search functionality
- [ ] Syarat & Ketentuan: terms of service sections (akun pengguna, pemesanan, pembayaran, pengiriman, pengembalian, kekayaan intelektual, privasi), privacy policy sections (data collection, usage, cookies, GDPR compliance, Indonesian UU ITE compliance)
- [ ] Rich typography from docs/08: display for hero, heading for sections, body for content
- [ ] Breadcrumb navigation: Beranda > Tentang Kami / Kontak / FAQ / Syarat & Ketentuan
- [ ] SEO metadata per page (title, description, og:image)
- [ ] Contact form validation: email format, required fields, min/max length
- [ ] Contact form submission stores inquiry in database and sends email notification
- [ ] All content in Bahasa Indonesia with proper legal terminology for Syarat & Ketentuan

## Dependencies
- [ ] DEP-005: Global component library (Accordion, FormField, Breadcrumb, HeroSection style)

## Source Documents
- `C:\Historia\docs\02_Brand_Guideline.md` - Brand story, mission, values
- `C:\Historia\docs\04_UX_Blueprint.md` - Information architecture
- `C:\Historia\docs\09_Website_UI_Specification.md` - Static page UI specs

## Files to Create
- `frontend/src/app/(marketing)/tentang-kami/page.tsx` - About page
- `frontend/src/app/(marketing)/kontak/page.tsx` - Contact page
- `frontend/src/app/(marketing)/faq/page.tsx` - FAQ page
- `frontend/src/app/(marketing)/syarat-ketentuan/page.tsx` - Terms page
- `frontend/src/components/organisms/pages/TeamSection.tsx` - Team member cards
- `frontend/src/components/organisms/pages/ValuesSection.tsx` - Brand values grid
- `frontend/src/components/organisms/pages/ContactForm.tsx` - Contact form
- `frontend/src/components/organisms/pages/FAQSearch.tsx` - FAQ search
- `frontend/src/components/organisms/pages/FAQCategory.tsx` - FAQ accordion category
- `frontend/src/components/atoms/WhatsAppButton.tsx` - WhatsApp direct chat button
- `backend/src/presentation/routes/inquiryRoutes.ts` - Contact inquiry routes
- `backend/src/application/services/InquiryService.ts` - Inquiry handling and notification

## Database Changes
- Create inquiries table if not present: id, name, email, subject, message, status, created_at

## API Endpoints
- `POST /api/inquiry` - Submit contact form inquiry
- `GET /api/faq?category=` - Fetch FAQ entries by category

### Frontend Components
TeamSection - Founders, perfumers, artisans with photos
ValuesSection - 4 brand value cards (Authenticity, Craftsmanship, Sustainability, Heritage)
ContactForm - Validated form with name, email, subject, message
FAQSearch - Real-time search filtering FAQ items
FAQCategory - Categorized accordion sections
WhatsAppButton - WhatsApp direct chat with pre-filled message

### Backend Services
- InquiryService: Validate, store, and email notification for contact inquiries
- FAQService: Categorized FAQ retrieval with search

### Tests Required
- Unit: Test contact form validation (email regex, required fields, length limits)
- Unit: Test FAQ search filtering
- Integration: Test contact form submission and email trigger
- E2E: Navigate to all 4 static pages, verify content and links

### Acceptance Criteria
1. Tentang Kami page displays brand story, team, values, and timeline
2. Kontak page form validates and submits successfully
3. WhatsApp button opens wa.me with pre-filled message
4. FAQ accordion categories toggle and search filters in real-time
5. Syarat & Ketentuan renders legal content with proper formatting
6. Breadcrumb navigation correct on all pages
7. All text in Bahasa Indonesia with proper legal terminology
8. SEO metadata set on all 4 pages

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Legal reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
