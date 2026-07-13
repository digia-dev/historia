---
name: review-performance
description: Use when auditing performance. Covers Lighthouse, Core Web Vitals, bundle analysis, image optimization, CDN, caching, Jakarta server latency.
---

# Review Performance

## Purpose
Audit performance for Historia Perfumery targeting Indonesian market. Lighthouse scores, Core Web Vitals, bundle analysis, image optimization, CDN with Jakarta edge, caching strategy, server latency for Java users.

## Targets
- Lighthouse Performance ≥ 90
- LCP < 2.5s, FID < 100ms, CLS < 0.1
- First Load JS < 250KB (critical), < 500KB (total)
- API response < 200ms p95

## Checklist
- [ ] Lighthouse desktop + mobile audit (Performance, Accessibility, SEO, Best Practices)
- [ ] Bundle analyzer: code splitting for route groups, dynamic imports for heavy components
- [ ] Image optimization: next/image with WebP, lazy loading, proper sizes
- [ ] Font optimization: next/font with display=swap, subsetting Latin-only
- [ ] CDN: Cloudflare or Cloudfront with Jakarta edge
- [ ] Caching: static pages ISR 60s, API responses with Cache-Control, Redis cache
- [ ] Jakarta server (AWS/GCP Asia Pacific) for low-latency API
- [ ] WebSocket connection pooling for Rasa conversation
