# 001 Frontend Checklist

## TypeScript & Code Quality
- [ ] TypeScript strict mode enabled, no `any` types
- [ ] Component uses design tokens (no hardcoded colors/spacing)
- [ ] All states covered: loading, empty, error, success, disabled
- [ ] Responsive: mobile (<768px), tablet (768-1024px), desktop (>1024px)
- [ ] Animations use Framer Motion with reduced-motion fallback
- [ ] Accessibility: alt text, ARIA labels, keyboard nav, focus visible, color contrast 4.5:1
- [ ] Bundle size < 200KB per route
- [ ] Locale: Indonesian default, all user-facing text in i18n messages
- [ ] Currency/date/phone formatted for id-ID locale
- [ ] React Query for server state, Zustand for client state, NO mixing
- [ ] Error boundaries at route segment level
- [ ] Performance: React Server Components as default, client components as leaf nodes
- [ ] SEO meta tags for public pages (title, description, OG, schema.org)
- [ ] Storybook story for new components (all variants + states)
