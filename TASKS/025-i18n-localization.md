# [025] - Internationalization & Localization

## Overview
Implement full i18n support with Bahasa Indonesia (id) as primary locale and English (en) as secondary, including UI strings, date/number formatting, RTL-safe layout, and locale-specific SEO.

## Objective
Deliver a fully localized experience with id-ID default, en-US fallback, locale-aware routing (/ vs /en/), Indonesian number formatting (Rp 1.000.000,00), date formatting (12 Juni 2025), and right-to-left layout readiness for future Arabic locale.

## Requirements
- [ ] i18n library setup: next-intl for Next.js App Router with server and client components
- [ ] Locale detection: Accept-Language header, cookie override, URL prefix (/en/ for English)
- [ ] Translation files: id.json (500+ keys, primary), en.json (500+ keys, secondary)
- [ ] Translation categories: common (buttons, labels, nav, footer), auth (login, register, password), products (catalog, detail, ingredients), cart (checkout, payment), dashboard (orders, profile, loyalty), stories, reviews, errors, validation, notifications, admin
- [ ] Interpolation: dynamic values in translations ("{name}, selamat datang!"), plural forms (1 item, 2+ items)
- [ ] Rich text translations: links within translated text ("Baca <link>syarat & ketentuan</link>")
- [ ] Number formatting: IDR currency (Rp 1.000.000, format), decimal (1.234,56), percentage (50%)
- [ ] Date formatting: id ("12 Juni 2025"), en ("June 12, 2025"), relative time ("2 hari yang lalu")
- [ ] Locale-aware sorting: Indonesian alphabetical order with diacritics
- [ ] RTL readiness: logical properties (margin-inline-start instead of margin-left), direction detection, future RTL overrides
- [ ] SEO per locale: hreflang tags (from task 022), localized metadata (title, description), localized sitemap
- [ ] Locale switcher: dropdown in footer (Bahasa Indonesia / English), cookie remembers preference for 30 days
- [ ] Missing translation fallback: key displayed in development, English value in production
- [ ] Translation management: JSON files in messages/ directory, type-safe with TypeScript
- [ ] Date/time picker localization: Gregorian calendar, Indonesian day/month names
- [ ] All UI components use translation keys (no hardcoded text)
- [ ] Testing: snapshot tests for each locale, verify no missing keys

## Dependencies
- [ ] DEP-005: Global component library (accept locale props)
- [ ] DEP-022: SEO hreflang and localized metadata

## Source Documents
- `C:\Historia\docs\02_Brand_Guideline.md` - Bahasa Indonesia as primary language
- `C:\Historia\docs\04_UX_Blueprint.md` - Target market Indonesia (localization)
- `C:\Historia\docs\14_Frontend_Architecture.md` - i18n strategy

## Files to Create
- `frontend/messages/id.json` - Bahasa Indonesia translations (500+ keys)
- `frontend/messages/en.json` - English translations (500+ keys)
- `frontend/src/i18n/request.ts` - Server-side locale loading
- `frontend/src/i18n/config.ts` - i18n configuration (locales, default, cookie)
- `frontend/src/i18n/navigation.ts` - Locale-aware navigation utilities
- `frontend/src/components/molecules/LocaleSwitcher.tsx` - Language dropdown
- `frontend/src/components/atoms/LocaleProvider.tsx` - Client locale provider
- `frontend/src/hooks/useLocale.ts` - Locale hook
- `frontend/src/lib/format/currency.ts` - IDR currency formatting
- `frontend/src/lib/format/date.ts` - Indonesian date formatting
- `frontend/src/lib/format/number.ts` - Number formatting with locale
- `frontend/src/lib/format/relativeTime.ts` - Relative time ("2 hari yang lalu")

## Database Changes
None (locale stored in user preferences)

## API Endpoints
None (frontend-only i18n layer)

### Frontend Components
LocaleSwitcher - Dropdown in footer/header for id/en
LocaleProvider - Client component providing locale context

### Backend Services
None

### Tests Required
- Unit: Test IDR currency formatting (Rp 1.000.000, Rp 50.000)
- Unit: Test Indonesian date formatting (12 Juni 2025)
- Unit: Test relative time ("2 hari yang lalu", "baru saja")
- Unit: Verify no missing translation keys between id.json and en.json
- Integration: Verify locale detection from Accept-Language header
- Integration: Verify locale switch persists via cookie
- Integration: Verify localized SEO metadata and hreflang tags
- E2E: Switch locale -> verify all UI text changes -> refresh -> verify persistence

### Acceptance Criteria
1. All UI text displayed in Bahasa Indonesia by default
2. English available via /en/ prefix
3. Currency formatted as Rp 1.000.000 (Id) and IDR 1,000,000 (en)
4. Date formatted as 12 Juni 2025 (id) and June 12, 2025 (en)
5. Locale switcher in footer changes all text without page reload
6. Locale preference persisted in cookie (30 days)
7. SEO hreflang tags correct for both locales
8. Missing translation key shows English fallback
9. TypeScript types ensure translation keys are type-safe
10. All text interpolation works correctly

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
