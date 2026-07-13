# [005] - Global Component Library

## Overview
Build the complete Historia UI component library following atomic design methodology: 30 atoms, 16 molecules, 10 organisms, 5 templates — all derived from design tokens and documented via Storybook.

## Objective
Create a reusable, accessible, performant component library used across all sections (marketing site, customer dashboard, CMS admin) ensuring pixel-perfect consistency with the Figma design system baseline (375px mobile, 1440px desktop, tablet breakpoints 768-1024px).

## Requirements
- [ ] Build 30 atoms: Button (5 variants: primary, secondary, tertiary, ghost, danger; 3 sizes: sm, md, lg; loading state; icon support), Input (text, email, password, search, tel; states: default, hover, focus, error, disabled; helper text), Textarea, Select, Checkbox, Radio, Toggle, Badge (5 tag colors from tokens), Tag, Chip, Avatar, Icon (Lucide + custom icons), Typography, Spinner, Skeleton, Divider, Tooltip, Modal, Drawer, Toast, Alert, ProgressBar, Accordion, Tabs, Pagination, Breadcrumb, Stepper, Card, Image, VideoPlayer
- [ ] Build 16 molecules: SearchBar, FilterBar, ProductCard, StoryCard, ReviewCard, OrderCard, AddressCard, CartItem, WishlistItem, NavigationMenu, MobileMenu, Footer, Header, FormField, PriceDisplay, StarRating
- [ ] Build 10 organisms: HeroSection, ProductGrid, StoryGrid, TestimonialCarousel, FAQSection, ContactForm, NewsletterSignup, CategoryNavbar, CompareTable, TimelineSection
- [ ] Build 5 templates: ProductDetailPage, StoryDetailPage, CartPage, CheckoutPage, ProfilePage
- [ ] All components support RTL-aware layout (dir="ltr")
- [ ] All interactive components support keyboard navigation (Tab, Enter, Escape, Arrow keys)
- [ ] All components accept className prop for composition
- [ ] All components have Storybook stories with controls and accessibility audits
- [ ] Mobile-first responsive design (375px base, tablet 768px, desktop 1440px)
- [ ] Indonesian language: no hardcoded English text, all strings via i18n (Bahasa Indonesia default)
- [ ] Supported locales: id-ID (primary), en-US (secondary)
- [ ] Motion tokens from docs/17: duration, easing presets on interactive states

## Dependencies
- [ ] DEP-002: Design tokens configured in Tailwind CSS
- [ ] DEP-004: Authentication components (ProtectedRoute, LoginForm)

## Source Documents
- `C:\Historia\docs\08_Design_System.md` - Design tokens, typography system, spacing
- `C:\Historia\docs\09_Website_UI_Specification.md` - Marketing site components
- `C:\Historia\docs\10_Customer_Dashboard_UI.md` - Dashboard components
- `C:\Historia\docs\11_CMS_Admin_UI.md` - Admin components
- `C:\Historia\docs\18_Component_Library.md` - Component specs, states, variants

## Files to Create
- `frontend/src/components/atoms/Button/` - Button with variants, sizes, loading state
- `frontend/src/components/atoms/Input/` - Input with states and types
- `frontend/src/components/atoms/Badge/` - Badge with tag palette
- `frontend/src/components/atoms/Modal/` - Modal with focus trap
- `frontend/src/components/atoms/Toast/` - Toast notification stack
- `frontend/src/components/molecules/ProductCard/` - Product card with rating, price
- `frontend/src/components/molecules/ReviewCard/` - Review card with star rating
- `frontend/src/components/organisms/HeroSection/` - Hero with CTA
- `frontend/src/components/organisms/ProductGrid/` - Product grid with pagination
- `frontend/src/components/templates/ProductDetailPage/` - Product detail layout
- `frontend/stories/` - Storybook stories for all components
- `frontend/src/lib/i18n/` - i18n configuration and Bahasa Indonesia strings

## Database Changes
None

## API Endpoints
None (component library consumed by page components)

### Frontend Components
56 total components across 4 atomic levels, all with Storybook coverage

### Backend Services
None

### Tests Required
- Unit: Render test for each component (40+ tests)
- Unit: Test all component variants (Button: 5 variants x 3 sizes x 2 states = 30 combinations)
- Integration: Test component composition (ProductCard in ProductGrid)
- Integration: Test accessibility (ARIA labels, role attributes, keyboard navigation)
- Integration: Test responsive rendering at 375px, 768px, 1440px breakpoints
- E2E: Verify Storybook compiles all stories without errors

### Acceptance Criteria
1. All 56 components render without errors at 3 breakpoints (375, 768, 1440px)
2. Storybook compiles with all stories passing accessibility audit
3. Components match pixel-perfect designs from docs/08, docs/18
4. Keyboard navigation works for all interactive components
5. All user-facing strings in Bahasa Indonesia
6. Tailwind tokens apply correctly (spacing, color, typography, radius, shadow)

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Accessibility reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
