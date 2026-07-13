# [002] - Design Tokens & Tailwind Configuration

## Overview
Create the complete design token system with 180+ CSS custom properties and corresponding Tailwind CSS theme extension.

## Objective
Establish a token-first design architecture where every visual property (color 60 tokens, typography 30 levels, spacing 2-160px, radius, shadow, opacity, blur) is defined as a single source of truth flowing from CSS variables to Tailwind utilities.

## Requirements
- [ ] Define 60 color tokens: background (8), text (6), border (7), interactive (8), semantic (8), accent (6), chart (7), tag (5)
- [ ] Define 30+ typography levels: display (4), heading (5), body (5), UI (4), editorial (2), label/caption/overline, button variants
- [ ] Define spacing tokens: 2px to 160px (15 levels)
- [ ] Define radius tokens: none to full (7 levels)
- [ ] Define shadow tokens: none to 2xl (8 levels)
- [ ] Define opacity tokens: 0 to 100 (7 levels)
- [ ] Define blur tokens: sm to xl (4 levels)
- [ ] Define animation tokens: duration (100ms to 1200ms), easing (7 types), delay
- [ ] Define z-index tokens: base to loader (10 levels)
- [ ] Define grid/breakpoint/elevation tokens
- [ ] Create tailwind.config.ts theme.extend with all tokens mapped
- [ ] Create Theme type in lib/theme.ts
- [ ] Apply CSS custom properties on :root in globals.css
- [ ] Ensure Indonesian locale support: DD/MM/YYYY, Rp currency, diacritics

## Dependencies
- [ ] DEP-001: Project scaffolding

## Source Documents
- `C:\Historia\docs\08_Design_System.md` - Complete token documentation (sections 3.1-3.14, 180+ tokens)

## Files to Create
- `frontend/src/app/globals.css` - CSS custom properties on :root
- `frontend/tailwind.config.ts` - Full theme extension with all tokens
- `frontend/src/lib/theme.ts` - Theme type definitions
- `frontend/src/lib/tokens.ts` - Token constants for JavaScript usage

## Database Changes
None

## API Endpoints
None

### Frontend Components
None (design token layer consumed by all components)

### Backend Services
None

### Tests Required
- Unit: Verify CSS variable values match token constants
- Unit: Verify Tailwind classes resolve to correct values
- Integration: Verify components render with correct token values

### Acceptance Criteria
1. All 180+ tokens are defined as CSS variables on :root
2. tailwind.config.ts extends theme with all tokens
3. Tokens are typed in lib/theme.ts for TypeScript consumption
4. Color palette matches brand doc: bg-primary #F6F2EC, text-primary #1D1D1B, etc.
5. Typography system includes all 30+ levels from docs/08 section 4

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
