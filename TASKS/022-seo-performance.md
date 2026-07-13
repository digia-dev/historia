# [022] - SEO & Performance Optimization

## Overview
Implement comprehensive SEO optimization (metadata, structured data, sitemaps, canonical URLs) and performance optimization (Core Web Vitals, code splitting, image optimization, caching strategy).

## Objective
Achieve top search rankings for Indonesian perfume keywords and Lighthouse scores of 95+ Performance, 100 Accessibility, 100 Best Practices, 100 SEO across all marketing pages, with image-heavy product pages under 2s Largest Contentful Paint (LCP).

## Requirements
- [ ] Dynamic metadata generation for all pages: title (50-60 chars), description (150-160 chars), og:image, og:title, og:description, twitter:card
- [ ] Product pages: meta keywords with Indonesian terms (parfum custom, parfum pria, parfum wanita, wewangian Indonesia, parfum melati)
- [ ] Story pages: article structured data (Article schema.org), author, published_date, image
- [ ] Product pages: Product structured data (schema.org/Product), brand, offers, aggregateRating, review
- [ ] Collection pages: CollectionPage structured data
- [ ] Breadcrumb structured data on all pages with BreadcrumbList schema
- [ ] Organization structured data: name, logo, url, social profiles, contact info
- [ ] FAQ schema on FAQ page (Question/Answer structured data)
- [ ] Sitemap generation: XML sitemap with all dynamic routes, lastmod date, change frequency
- [ ] Robots.txt: allow/disallow rules, sitemap URL reference
- [ ] Canonical URLs: self-referencing canonical on all pages, prevent duplicate content
- [ ] Hreflang tags: id (primary, Jakarta), en (secondary) per locale
- [ ] Image optimization: Next/Image with WebP format, responsive srcset (375w, 768w, 1200w, 1920w), lazy loading, blur placeholder
- [ ] Font optimization: system font stack fallback, font-display: swap, preload critical fonts
- [ ] Code splitting: dynamic imports for heavy components (chart library, rich text editor, lightbox), route-based code splitting via Next.js App Router
- [ ] Bundle analysis: analyze bundle size, identify large dependencies, tree-shake unused exports
- [ ] Caching strategy: SSR pages with stale-while-revalidate (SWR) 60s, static pages CDN cache 1h, API responses cached with Redis (TTL per endpoint)
- [ ] CDN configuration: CloudFront/Cloudflare for static assets, image optimization at edge
- [ ] Performance budget: JS bundle < 200KB initial, images < 100KB average, LCP < 2.5s, TBT < 200ms, CLS < 0.1

## Dependencies
- [ ] DEP-006: Landing page (metadata generation pattern)
- [ ] DEP-007: Product catalog (SEO-optimized product pages)
- [ ] DEP-012: Brand stories (structured data for articles)
- [ ] DEP-015: Static pages (FAQ schema, organization schema)

## Source Documents
- `C:\Historia\docs\04_UX_Blueprint.md` - SEO strategy, content hierarchy
- `C:\Historia\docs\14_Frontend_Architecture.md` - Performance optimization strategy
- `C:\Historia\docs\20_Production_Implementation.md` - CDN, caching, performance budget

## Files to Create
- `frontend/src/lib/seo/metadata.ts` - Dynamic metadata generation utility
- `frontend/src/lib/seo/structured-data.ts` - JSON-LD structured data generators
- `frontend/src/lib/seo/schema.ts` - Schema.org type definitions
- `frontend/src/app/sitemap.ts` - Dynamic sitemap generation
- `frontend/src/app/robots.ts` - Robots.txt generation
- `frontend/src/components/atoms/StructuredData.tsx` - JSON-LD injection component
- `frontend/src/lib/performance/imageLoader.ts` - Custom Next/Image loader
- `frontend/src/lib/performance/analytics.ts` - Web Vitals reporting
- `frontend/next.config.js` - Image optimization, bundle analyzer, caching headers
- `frontend/scripts/bundle-analysis.js` - Bundle analysis script

## Database Changes
None

## API Endpoints
None (SEO/performance layer)

### Frontend Components
StructuredData atom - Injects JSON-LD into page head

### Backend Services
None (frontend + infrastructure)

### Tests Required
- Unit: Test metadata generation (title length 50-60, description 150-160)
- Unit: Test structured data JSON-LD validates against schema.org
- Unit: Test sitemap URL generation with correct lastmod
- Integration: Verify all pages have canonical URL
- Integration: Verify all pages have hreflang tags
- Performance: Lighthouse audit (95+ Performance, 100 Accessibility, 100 SEO)
- Performance: LCP measurement on product pages (< 2.5s)
- Performance: Bundle size check (< 200KB initial JS)

### Acceptance Criteria
1. All marketing pages have unique title (50-60 chars) and description (150-160 chars)
2. Product pages include Product structured data (schema.org)
3. Story pages include Article structured data
4. FAQ page includes FAQ structured data (Question/Answer)
5. Sitemap includes all dynamic product, collection, story routes
6. Robots.txt correctly disallows /admin, /dashboard, /api
7. Canonical URLs on all pages
8. Hreflang id/en on all localized pages
9. Images served as WebP with responsive srcset
10. Lighthouse Performance 95+, Accessibility 100, Best Practices 100, SEO 100
11. LCP < 2.5s on product pages
12. Initial JS bundle < 200KB

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Lighthouse audit passed
- [ ] SEO reviewed
- [ ] Performance verified
- [ ] Deployed to staging
