# [023] - Responsive Design & Mobile Optimization

## Overview
Ensure all pages are fully responsive at 3 breakpoints (375px mobile, 768px tablet, 1440px desktop) with touch-optimized interactions, smooth animations, and mobile-first CSS.

## Objective
Deliver a flawless mobile experience for Indonesian users who predominantly browse via smartphone (70% of target audience), with thumb-friendly tap targets (min 44px), smooth scroll animations, and no horizontal overflow at any viewport width.

## Requirements
- [ ] Mobile-first CSS: base styles at 375px, media query upgrades at 768px (tablet) and 1024px+ (desktop)
- [ ] Touch targets: all interactive elements min 44x44px, 8px gap between tap targets
- [ ] Bottom navigation: mobile bottom tab bar (Home, Koleksi, AI Perfumer, Akun, Keranjang) on authenticated pages
- [ ] Mobile header: hamburger menu, search icon, cart icon with badge, logo centered
- [ ] Touch-friendly carousels: horizontal swipe on product grids, testimonials, image galleries
- [ ] Smooth scrolling: scroll-snap on horizontal carousels, overscroll-behavior containment
- [ ] No horizontal overflow: tested at 320px minimum viewport width
- [ ] Readable text: body text min 16px (no zoom-induced layout shifts), line-height 1.5
- [ ] Form optimization: inputs use appropriate type attributes (tel for phone, email for email, number for quantity), autocomplete attributes
- [ ] Keyboard avoidance: inputs at top of viewport when focused, scroll-into-view
- [ ] Safe areas: notch and status bar safe area insets (env(safe-area-inset-*))
- [ ] Device adaptation: viewport meta tag with initial-scale=1, maximum-scale=5 (allow pinch zoom)
- [ ] Touch feedback: active state on tap (opacity/scale transition 100ms), haptic feedback simulation
- [ ] Reduced motion: respect prefers-reduced-motion, disable parallax and complex animations
- [ ] Mobile contact: tap-to-call phone numbers (tel:), WhatsApp direct links (wa.me)
- [ ] Indonesian context: mobile data saver consideration (optimize image sizes, lazy load below-fold)
- [ ] 3G/4G optimization: progressive loading, skeleton screens, retry on network error with Indonesian message

## Dependencies
- [ ] DEP-006 through DEP-015: All pages need responsive treatment

## Source Documents
- `C:\Historia\docs\08_Design_System.md` - Responsive breakpoints (375, 768, 1024, 1440)
- `C:\Historia\docs\14_Frontend_Architecture.md` - Mobile-first approach
- `C:\Historia\docs\17_Motion_Guideline.md` - Touch animation tokens (duration 100ms, transform scale 0.97)

## Files to Create
- `frontend/src/components/organisms/MobileBottomNav.tsx` - Bottom tab bar
- `frontend/src/components/organisms/MobileHeader.tsx` - Mobile header with hamburger
- `frontend/src/hooks/useViewport.ts` - Viewport detection hook
- `frontend/src/hooks/useTouchSwipe.ts` - Swipe gesture hook
- `frontend/src/hooks/useReducedMotion.ts` - prefers-reduced-motion hook
- `frontend/src/lib/responsive/breakpoints.ts` - Breakpoint constants
- `frontend/src/lib/responsive/mediaQueries.ts` - Media query helper functions
- `frontend/src/components/atoms/TouchFeedback.tsx` - Touch feedback wrapper
- `frontend/src/components/atoms/SafeArea.tsx` - Safe area inset component
- `frontend/styles/responsive.css` - Global responsive utilities

## Database Changes
None

## API Endpoints
None (frontend-only responsive layer)

### Frontend Components
MobileBottomNav - 5-tab bottom navigation bar (Home, Koleksi, AI Perfumer, Akun, Keranjang)
MobileHeader - Hamburger menu, search, cart badge
TouchFeedback - Wrapper that adds active state animation on touch
SafeArea - Applies safe area insets for notched devices

### Backend Services
None

### Tests Required
- Unit: Test responsive hook returns correct breakpoint
- Unit: Test swipe gesture hook (swipe left/right detection)
- Integration: Verify all pages render without overflow at 320px, 375px, 768px, 1440px
- Integration: Verify touch targets are min 44x44px
- Integration: Verify keyboard doesn't overlap focused inputs
- E2E: Mobile navigation flow through all main pages
- E2E: Touch carousel swipe interaction

### Acceptance Criteria
1. All pages render without horizontal overflow at 320px, 375px, 768px, 1440px
2. Touch targets minimum 44x44px with adequate spacing
3. Bottom navigation bar visible on authenticated mobile pages
4. Hamburger menu opens/closes on mobile
5. Horizontal carousels support touch swipe
6. Forms auto-scroll into view on input focus
7. Safe area insets applied on notched devices
8. prefers-reduced-motion disables animations
9. Text readable at 16px minimum with comfortable line-height
10. Tap-to-call and WhatsApp links work on mobile

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Mobile tested on iOS Safari, Android Chrome
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
