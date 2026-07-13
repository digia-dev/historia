---
name: build-react-component
description: Use when creating new React components. Covers TypeScript props, Tailwind tokens, Framer Motion, a11y, all states, Storybook.
---

# Build a React Component

## Purpose
Create production-quality React components following atomic design. TypeScript strict, Tailwind design tokens, Framer Motion animations (slow luxury), WCAG 2.1 AA, Indonesian defaults, all states (loading/empty/error/success/disabled), Storybook stories.

## Input
- Component type (atom/molecule/organism), design tokens (docs/08), component spec (docs/18), motion requirements (docs/17), UI spec (docs/09/10/11)

## Output
- `.tsx` component, `.types.ts` (optional), `.stories.tsx`, `.test.tsx`

## Checklist
- [ ] Props interface with TypeScript strict, exported, JSDoc documented
- [ ] Tailwind classes from design tokens (not hardcoded hex)
- [ ] Framer Motion with duration/easing tokens
- [ ] ARIA labels, keyboard handlers, focus indicators
- [ ] RTL-compatible, Indonesian text defaults
- [ ] All states: loading, empty, error, success, disabled
- [ ] Storybook stories for each variant and state
- [ ] Unit tests with Vitest + RTL

## Best Practices
- `'use client'` only when interactivity needed
- `useReducedMotion()` for accessibility
- `cva` for variant-based Tailwind classes
- Indonesian text: "Memproses...", "Tidak ada data", "Terjadi kesalahan", "Coba lagi"
- `formatIDR()` for currency, `formatDate()` for dates
