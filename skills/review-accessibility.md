---
name: review-accessibility
description: Use when auditing accessibility. Covers WCAG 2.1 AA, axe-core, keyboard navigation, screen reader, color contrast, focus management, reduced motion.
---

# Review Accessibility

## Purpose
Audit accessibility per WCAG 2.1 AA standards. axe-core automated testing, keyboard navigation, screen reader testing (NVDA/JAWS), color contrast ratios, focus management, reduced motion.

## Checklist
- [ ] axe-core scan: 0 critical, 0 serious violations
- [ ] Keyboard navigation: Tab, Shift+Tab, Enter, Space, Escape flow works
- [ ] Visible focus indicators: 3px outline, ring-3 focus:ring-border-focus
- [ ] Color contrast: text ≥4.5:1, large text ≥3:1, UI components ≥3:1
- [ ] Screen reader: all interactive elements have aria-label or visible label
- [ ] aria-expanded, aria-controls, aria-selected, aria-describedby on appropriate elements
- [ ] Reduced motion: `prefers-reduced-motion: reduce` respected
- [ ] Skip-to-content link visible on focus
- [ ] Landmark regions (header, nav, main, footer)
- [ ] Focus trap in modals and dialogs
