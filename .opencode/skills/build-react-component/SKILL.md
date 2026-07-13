---
name: build-react-component
description: Use when creating new React components. Covers TypeScript props, Tailwind tokens, Framer Motion, a11y, all states, Storybook. Referenced by frontend tasks.
---

# Build a React Component

## Purpose
Build a production-quality React component following atomic design methodology for the Historia Perfumery platform. Components must use TypeScript with strict types, Tailwind CSS classes corresponding to design tokens, Framer Motion animations respecting the slow luxury philosophy, WCAG 2.1 AA accessibility (keyboard navigation, ARIA labels, focus indicators), RTL-compatible Indonesian text as default, all interaction states (loading, empty, error, success, disabled), and a Storybook story with controls and state variations.

## Input
- Component type (atom/molecule/organism) and name from the atomic design hierarchy
- Design token references from `docs/08_Design_System.md` (section 4: colors, spacing, typography, shadows, radius, z-index, breakpoints)
- Component specification from `docs/18_Component_Library.md` (props interface, variants, states, edge cases)
- Motion requirements from `docs/17_Motion_Guideline.md` (durations: --duration-fast 200ms, --duration-normal 300ms, --duration-slow 500ms; easings: --ease-out, --ease-spring, --ease-natural)
- UI specification from `docs/09` (public pages), `docs/10` (dashboard), or `docs/11` (CMS)

## Output
- TypeScript React component file (`.tsx`) with strict prop types
- Co-located type definition file (`.types.ts`) for complex props — optional for simple components
- Storybook story file (`.stories.tsx`) covering all variants, states, and edge cases
- Unit test file (`.test.tsx`) using Vitest + React Testing Library with user-centric queries

## Checklist
- [ ] Props interface defined with TypeScript strict types, exported, and JSDoc documented for each prop
- [ ] Tailwind classes correspond to design tokens from `docs/08` section 4 (bg-primary, text-primary, border-default, font-body, spacing 2-160px, rounded-lg, shadow-sm)
- [ ] Framer Motion animations use duration/easing tokens from `docs/17` section 2 (--duration-* as `duration`, --ease-* as CSS variables mapped to Framer Motion transition objects)
- [ ] Accessibility: ARIA labels on all interactive elements, keyboard event handlers (onKeyDown for Enter/Space/Escape), visible focus indicators (3px outline using ring-3 focus:ring-border-focus), aria-expanded/aria-controls/aria-selected as appropriate
- [ ] RTL-compatible: Indonesian text defaults, `dir="auto"` for mixed language content, proper `text-align` for bidirectional content
- [ ] All states covered: loading (skeleton/spinner with "Memuat..." text), empty (illustration + "Tidak ada data" message + CTA), error (icon + error message + "Coba lagi" retry button), success (checkmark animation + confirmation text), disabled (opacity 0.4, cursor not-allowed, pointer-events none)
- [ ] Storybook story: controls for all props, stories for each variant and state (default, hover, active, focused, disabled, loading, empty, error, success)
- [ ] Unit tests: render with default props, verify user interaction (click, type, keydown), verify accessibility (getByRole, getByLabelText), verify state transitions

## Best Practices
- Use `'use client'` directive only when interactivity (hooks, event handlers, browser APIs) is needed ([docs/14] section 1.3)
- Import design tokens as CSS custom properties via `tailwind.config.ts` theme.extend; use Tailwind utility classes, not custom CSS ([docs/08] section 3)
- Wrap all Framer Motion animations with `useReducedMotion()` from `framer-motion` to respect accessibility settings ([docs/17] section 12)
- Use semantic ARIA attributes: `aria-label` for icon-only buttons, `aria-expanded` for toggle elements, `aria-controls` pointing to controlled element ID, `aria-describedby` for error messages
- Use Indonesian default text throughout (e.g., `"Memuat..."` for loading spinner, `"Tidak ada data"` for empty state, `"Terjadi kesalahan"` for error, `"Berhasil"` for success, `"Coba lagi"` for retry, `"Simpan"` for save button)
- Format currency with `formatIDR()` from `lib/i18n/currency` — always show Rp symbol ([docs/14] section 1.4)
- Format dates with `formatDate()` from `lib/i18n/date` using DD/MM/YYYY pattern ([docs/14] section 1.4)
- Add `data-testid` prop for Playwright E2E test targeting, not for unit tests (unit tests use accessible queries)
- Use `cva` (class-variance-authority) for managing variant-based Tailwind classes

## Common Mistakes
- Hardcoding hex colors instead of using Tailwind design tokens (e.g., `text-[#1D1D1B]` instead of `text-text-primary`)
- Missing reduced motion support — always wrap animations with `useReducedMotion()` check
- Using English text instead of Indonesian defaults for labels, placeholders, error messages, feedback text
- Forgetting keyboard event handlers for non-button interactive elements (div with onClick needs onKeyDown)
- Not handling the loading state (skeleton/spinner should render before data arrives to prevent layout shift)
- Creating components at the wrong atomic level (molecule should not depend on organism, atom should not depend on molecule)

## Coding Rules
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'icon' | 'pill'
  size?: 'sm' | 'md' | 'lg'
  state?: 'default' | 'loading' | 'disabled'
  icon?: React.ReactNode
  fullWidth?: boolean
  loadingText?: string // default "Memproses..."
  ariaLabel?: string
  dataTestid?: string
  onClick?: () => void
}
```

## Examples
- `Button` component with 10 variants from `docs/18` section 2.1 — uses `ButtonProps`, Tailwind conditional classes via `cva`, Framer Motion `whileHover={{ scale: 1.015 }}` / `whileTap={{ scale: 0.97 }}`, ARIA attributes (`aria-label`, `aria-expanded`), and loading state with spinner and "Memproses..." text
- `PhoneInput` component from `docs/14` section 3.2 — +62 prefix, digit-only normalization, Indonesian error messages, auto-focus on mount, `aria-describedby` linking error message to input
- `AddressForm` organism from `docs/14` section 3.2 — cascading province→city→district→subdistrict selectors, RT/RW text fields, Indonesian labels ("Provinsi", "Kota/Kabupaten", "Kecamatan", "Kelurahan"), postal code validation for 5-digit format
- `FormulaPyramid` organism from `docs/18` section 4 — staggered Framer Motion reveal of notes pyramid (top→heart→base with 200ms delay between tiers), ingredient tooltip on hover with `role="tooltip"`, empty state when no formula exists
