# [024] - Accessibility (a11y)

## Overview
Implement WCAG 2.1 AA accessibility compliance across all pages: semantic HTML, ARIA attributes, keyboard navigation, focus management, screen reader support, and color contrast validation.

## Objective
Ensure Historia is usable by everyone including users with visual, motor, cognitive, and hearing impairments — with color contrast ratios meeting WCAG AA (4.5:1 normal text, 3:1 large text), full keyboard operability, and ARIA live regions for dynamic content updates.

## Requirements
- [ ] Semantic HTML5: header, nav, main, aside, section, article, footer landmarks on all pages
- [ ] Skip navigation link: visible on focus, jumps to main content (Lewati ke konten utama)
- [ ] Heading hierarchy: single h1 per page, sequential h2-h6 without skipping levels
- [ ] ARIA landmarks: banner, navigation, main, complementary, contentinfo roles
- [ ] ARIA labels: all interactive elements have aria-label or aria-labelledby
- [ ] ARIA live regions: dynamic content updates (cart count, notifications, toast messages) use aria-live="polite"
- [ ] ARIA expanded: accordion, dropdown, menu toggles have aria-expanded
- [ ] ARIA current: current page in navigation has aria-current="page"
- [ ] ARIA hidden: decorative icons have aria-hidden="true"
- [ ] ARIA required: form fields have aria-required, error messages linked via aria-describedby
- [ ] Keyboard navigation: Tab order follows visual order, no TabIndex > 0, focus indicators visible (3px outline with 3:1 contrast)
- [ ] Focus trap: modal, drawer, dialog trap focus with Escape to close
- [ ] Keyboard shortcuts: no single-character shortcuts, custom shortcuts documented and remappable
- [ ] Screen reader: alt text on all images, form labels associated with inputs, table headers with scope, status messages announced
- [ ] Color contrast: text 4.5:1, large text 3:1, UI components 3:1, checked using automated tools
- [ ] Color not sole indicator: error states show icon + text, not just red color
- [ ] Motion: respects prefers-reduced-motion, reduced-motion alternative for animations
- [ ] Touch target size: min 44x44px (from task 023)
- [ ] Error identification: form errors listed at top of form (ringkasan kesalahan) + inline field error
- [ ] Language attribute: lang="id" on html element, lang changes for English content
- [ ] PDF accessibility: BA documents generated with PDF/UA compliance (tagged, reading order)
- [ ] Testing: axe-core automated audit, manual keyboard audit, screen reader (NVDA/ VoiceOver) audit

## Dependencies
- [ ] DEP-005: Global component library (a11y built into atoms/molecules/organisms)
- [ ] DEP-023: Responsive design (touch targets, focus management)

## Source Documents
- `C:\Historia\docs\08_Design_System.md` - Accessibility tokens (contrast ratios, focus indicators)
- `C:\Historia\docs\14_Frontend_Architecture.md` - Accessibility-first approach
- `C:\Historia\docs\18_Component_Library.md` - ARIA attributes per component

## Files to Create
- `frontend/src/components/atoms/SkipLink.tsx` - Skip navigation link
- `frontend/src/components/atoms/FocusTrap.tsx` - Focus trap wrapper
- `frontend/src/components/atoms/LiveRegion.tsx` - ARIA live region
- `frontend/src/components/atoms/ErrorSummary.tsx` - Form error summary (ringkasan kesalahan)
- `frontend/src/hooks/useFocusTrap.ts` - Focus trap hook
- `frontend/src/hooks/useKeyboardNavigation.ts` - Keyboard navigation hook
- `frontend/src/lib/a11y/contrastChecker.ts` - Color contrast validation utility
- `frontend/src/lib/a11y/announce.ts` - Screen reader announcement utility
- `frontend/scripts/a11y-audit.js` - Automated accessibility audit script
- `frontend/.jest/setup/a11y.ts` - Jest-axe configuration

## Database Changes
None

## API Endpoints
None (accessibility layer)

### Frontend Components
SkipLink - Visually hidden until focused, "Lewati ke konten utama"
FocusTrap - Wrapper for modals/dialogs, traps Tab and Escape
LiveRegion - aria-live container for dynamic updates
ErrorSummary - Lists all form errors at top, linked to fields via aria-describedby

### Backend Services
None

### Tests Required
- Unit: Test aria-expanded toggles on accordion/dropdown
- Unit: Test focus trap (Tab cycles within trap, Escape exits)
- Unit: Test error summary generates correct field links
- Integration: axe-core audit on every page (0 violations)
- Integration: Keyboard-only navigation (Tab through all interactive elements)
- Integration: Screen reader test with NVDA/VoiceOver on critical flows
- Integration: Color contrast check on all color token combinations

### Acceptance Criteria
1. Skip link visible on Tab press, navigates to main content
2. All pages have single h1 and sequential heading hierarchy
3. Modal/drawer traps keyboard focus and closes on Escape
4. Form errors shown as summary at top + inline with aria-describedby
5. All images have meaningful alt text
6. Decorative icons have aria-hidden="true"
7. Dynamic content (cart count, toast) announced by screen reader
8. Color pairs meet WCAG AA contrast ratios
9. Error states include icon + text (not color alone)
10. axe-core audit reports 0 violations on all pages

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Accessibility audit passed (axe-core)
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
