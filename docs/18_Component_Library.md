# HISTORIA PERFUMERY — Component Library

> **Version:** 1.0.0  
> **Last Updated:** 2026-07-13  
> **Status:** Living Document

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Atoms](#2-atoms)
3. [Molecules](#3-molecules)
4. [Organisms](#4-organisms)
5. [Templates](#5-templates)
6. [Usage Guidelines](#6-usage-guidelines)

---

## 1. Introduction

### 1.1 Purpose

This document serves as the single source of truth for every UI component in the Historia Perfumery design system. It defines component APIs, variants, states, props, accessibility requirements, and implementation patterns. All engineers, designers, and QA personnel must refer to this document when building or testing features.

### 1.2 Design Tokens Reference

The component library is built on the following token system:

| Token Category | Example Values |
|---|---|
| Colors | `--color-cream: #F6F2EC; --color-warm-stone: #EFE8DE; --color-charcoal: #1D1D1B; --color-stone: #7A7368;` |
| Spacing | `4/8/12/16/20/24/32/40/48/64/80/96/128` (px-based grid) |
| Typography | IvyPresto (display, heading), Cormorant (subheading), Inter (body, UI) |
| Border Radius | `none(0) / sm(4) / md(8) / lg(12) / xl(16) / full(9999)` |
| Shadows | `sm / md / lg / xl / 2xl / inner / none` |
| Z-Index | `dropdown(100) / sticky(200) / modal-backdrop(300) / modal(400) / toast(500)` |
| Breakpoints | `sm(640) / md(768) / lg(1024) / xl(1280) / 2xl(1536)` |

All tokens are consumed via CSS custom properties on `:root` and exposed as a TypeScript `Theme` type in `lib/theme.ts`.

### 1.3 Atomic Design Methodology

This library follows the atomic design methodology as defined by Brad Frost. Components are organized into five distinct levels:

1. **Atoms** — The smallest, indivisible UI elements (button, input, icon, typography, etc.)
2. **Molecules** — Combinations of atoms that form functional units (card, form field, search bar, etc.)
3. **Organisms** — Complex UI sections composed of molecules and atoms (navigation, hero, checkout form, etc.)
4. **Templates** — Page-level layouts that arrange organisms into a structure (page layout, dashboard layout, etc.)
5. **Pages** — (Out of scope for this document; defined in page specifications.)

Components at each level compose upward. An atom must never depend on a molecule or organism. A molecule may compose atoms only. An organism may compose molecules and atoms.

### 1.4 File Structure Convention

```
components/
  ui/                     # Atoms (shared, generic)
    button.tsx
    input.tsx
    badge.tsx
    icon.tsx
    typography.tsx
    ...
  molecules/              # Molecules
    card.tsx
    form-field.tsx
    search-bar.tsx
    accordion.tsx
    carousel.tsx
    ...
  organisms/              # Organisms
    navigation-bar.tsx
    hero-section.tsx
    formula-pyramid.tsx
    conversation-view.tsx
    checkout-form.tsx
    ...
  templates/              # Templates
    page-layout.tsx
    dashboard-layout.tsx
    admin-layout.tsx
    auth-layout.tsx
    story-layout.tsx
```

### 1.5 Naming Convention

- **File names:** `kebab-case.tsx` for component files, `kebab-case.types.ts` for type definitions, `kebab-case.test.tsx` for tests.
- **Component names:** `PascalCase` matching the file stem (e.g., `button.tsx` exports `Button`).
- **Props interfaces:** `{ComponentName}Props` (e.g., `ButtonProps`), exported from the component file or a co-located `types.ts`.
- **CSS classes:** `historia-{component}-{variant}--{state}` (e.g., `historia-button-primary--hover`).

### 1.6 Accessibility Baseline

Every component must:
- Support keyboard navigation via `Tab`, `Enter`, `Space`, `Escape`, arrow keys as appropriate.
- Include proper ARIA attributes (`role`, `aria-label`, `aria-expanded`, `aria-controls`, `aria-selected`, `aria-current`, `aria-describedby`, etc.).
- Maintain a minimum color contrast ratio of 4.5:1 for normal text and 3:1 for large text.
- Respect `prefers-reduced-motion` by disabling or reducing animations.
- Be navigable via screen readers (NVDA, VoiceOver, JAWS).
- Include visible focus indicators (3px outline, `--color-charcoal`).

---

## 2. Atoms

### 2.1 Button

The button atom is the most polymorphic element in the design system. It supports 10 visual variants, 4 sizes, and 7 interactive states.

#### 2.1.1 Props Interface

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'text' | 'icon' | 'pill' | 'link' | 'loading' | 'social';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  state?: 'default' | 'hover' | 'active' | 'focused' | 'disabled' | 'loading';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  as?: 'button' | 'a' | 'span' | typeof Link;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string; // default: "Memproses..."
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLButtonElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  dataTestid?: string;
}
```

#### 2.1.2 Variant Specifications

**Primary (`variant="primary"`)**
- Background: `--color-charcoal (#1D1D1B)`
- Text: `--color-cream (#F6F2EC)`
- Border: none
- Hover: background `#2D2D2B`, subtle lift transform `translateY(-1px)`
- Active: background `#0D0D0B`, transform `translateY(0)`
- Focus: 3px solid `--color-charcoal` ring with 2px offset
- Disabled: opacity 0.4, cursor not-allowed, no hover effects
- Loading: show spinner + loadingText ("Memproses..."), pointer-events none

**Secondary (`variant="secondary"`)**
- Background: transparent
- Text: `--color-charcoal`
- Border: 1.5px solid `--color-charcoal`
- Hover: background `--color-warm-stone (#EFE8DE)`, border unchanged
- Active: background `#DED6CA`
- Focus: ring as primary
- Disabled: opacity 0.4

**Ghost (`variant="ghost"`)**
- Background: transparent (no border)
- Text: `--color-charcoal`
- Hover: background `--color-warm-stone`
- Active: background `#DED6CA`
- Focus: ring
- Disabled: opacity 0.4
- Use case: toolbar actions, subtle CTAs in dense UIs

**Danger (`variant="danger"`)**
- Background: `#DC2626` (red-600)
- Text: white
- Hover: background `#B91C1C`
- Active: background `#991B1B`
- Disabled: opacity 0.4
- Use case: destructive actions (delete account, cancel order)

**Text (`variant="text"`)**
- No background, no border
- Text: `--color-charcoal`
- Hover: underline
- Active: opacity 0.8
- Focus: ring
- Use case: inline actions, "Learn more" links within text blocks

**Icon (`variant="icon"`)**
- Square aspect ratio (width = height)
- Sizes: `xs(24px) / sm(32px) / md(40px) / lg(48px)`
- Background: transparent
- Border radius: `md (8px)` for all sizes
- Hover: background `--color-warm-stone`
- Active: background `#DED6CA`
- ARIA: requires `ariaLabel` prop
- Use case: toolbar icons, action buttons in cards

**Pill (`variant="pill"`)**
- Border radius: `full (9999px)`
- Same color scheme as primary
- Use case: CTA buttons in hero sections, featured promotions

**Link (`variant="link"`)**
- Renders as `<a>` tag or Next.js `<Link>` via `as` prop
- Styled as underlined text
- Underline on hover, no background
- Use case: navigational links styled as buttons

**Loading (`variant="loading"`)**
- Same styling as primary
- Content replaced by spinner + optional loadingText
- Pointer-events: none
- Use case: submit buttons during async operations

**Social (`variant="social"`)**
- Google: white bg, Google icon, charcoal text
- Apple: black bg, Apple icon, white text
- Facebook: `#1877F2` bg, Facebook icon, white text
- Includes platform icon via `icon` prop
- Use case: OAuth login buttons

#### 2.1.3 Size Specifications

| Size | Height | Padding (X) | Padding (Y) | Font Size | Icon Size |
|---|---|---|---|---|---|
| `xs` | 28px | 12px | 6px | 12px (Inter) | 14px |
| `sm` | 36px | 16px | 8px | 14px (Inter) | 16px |
| `md` | 44px | 20px | 10px | 15px (Inter) | 20px |
| `lg` | 52px | 24px | 14px | 16px (Inter) | 24px |

#### 2.1.4 State Machine

```
default ──mouseenter──> hover
default ──focus──────> focused
default ──mousedown──> active (returns to hover on mouseup)
focused ──keydown Enter/Space──> active
hover ──mousedown──> active
any ──disabled──> disabled (irreversible until prop changes)
any ──loading──> loading (irreversible until prop changes)
default ──click──> onClick fires
disabled ──any──> blocked
```

#### 2.1.5 Implementation Notes

- Use `React.forwardRef` to forward ref to the underlying HTML element.
- Use `clsx` or `cva` (class-variance-authority) for variant management.
- Export a `buttonVariants` object using `cva` for use with `asChild` patterns.
- Spinner atom replaces content during `loading` state.
- `fullWidth` applies `w-full` class, stretching to container width.
- Icon buttons must always have `ariaLabel` — enforce with a runtime warning in development.
- Social variant icons are hardcoded SVGs matching brand guidelines.

#### 2.1.6 Examples

```tsx
// Primary CTA
<Button variant="primary" size="lg" onClick={handleStart}>
  Mulai Ceritamu
</Button>

// Ghost icon button
<Button variant="icon" size="sm" ariaLabel="Bagikan formula" onClick={handleShare}>
  <ShareIcon />
</Button>

// Full-width loading submit
<Button variant="primary" size="md" fullWidth loading loadingText="Membuat parfummu...">
  Buat Parfum
</Button>

// Social login
<Button variant="social" size="md" icon={<GoogleIcon />}>
  Lanjutkan dengan Google
</Button>
```

---

### 2.2 Input

Text input with support for 8 input types, icons, character count, and validation states.

#### 2.2.1 Props Interface

```typescript
interface InputProps {
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number' | 'date' | 'url';
  size?: 'sm' | 'md' | 'lg';
  state?: 'default' | 'focused' | 'filled' | 'error' | 'success' | 'disabled' | 'readonly' | 'loading';
  label?: string;
  placeholder?: string;
  value?: string | number;
  defaultValue?: string | number;
  name?: string;
  id?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  success?: boolean;
  helperText?: string;
  maxLength?: number;
  showCharCount?: boolean;
  clearable?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  className?: string;
  ariaLabel?: string;
  ariaDescribedby?: string;
  dataTestid?: string;
}
```

#### 2.2.2 State Specifications

| State | Visual | Behavior |
|---|---|---|
| `default` | Background `white`, border 1.5px solid `--color-stone`, text `--color-charcoal` | Ready for input |
| `focused` | Border `--color-charcoal`, ring 3px `rgba(29,29,27,0.1)`, label floats up | Triggered on focus |
| `filled` | Same as default, label stays floating | If `value.length > 0` or placeholder shown |
| `error` | Border `#DC2626`, ring `rgba(220,38,38,0.1)`, error text below | On invalid input or server validation |
| `success` | Border `#16A34A`, ring `rgba(22,163,74,0.1)`, check icon | On valid input after async validation |
  | `disabled` | Opacity 0.4, cursor not-allowed, no interaction | `disabled` prop |
  | `readonly` | Same as default, no focus ring, cursor default | `readOnly` prop, value not editable |
  | `loading` | Right icon replaced by mini spinner | During async validation or search |
  | `error` with Indonesian | Error message in Indonesian: "Email tidak valid" | `error` prop |

#### 2.2.3 Size Specifications

| Size | Height | Font Size | Padding (X) | Padding (Y) | Icon Size |
|---|---|---|---|---|---|
| `sm` | 36px | 13px | 12px | 8px | 16px |
| `md` | 44px | 14px | 16px | 10px | 18px |
| `lg` | 52px | 16px | 20px | 12px | 20px |

#### 2.2.4 Floating Label Animation

- Label starts centered vertically (Y: 50%, translateY: -50%) with `font-size: 14px`.
- On focus or when `value.length > 0`, label animates to top (translateY: -120%, Y: 0) with `font-size: 11px`.
- Transition: `all 200ms ease-in-out`.
- Label color matches the current state (default: `--color-stone`, error: `#DC2626`, success: `#16A34A`).

#### 2.2.5 Character Count

- Visible when `showCharCount={true}` or always when `maxLength` is set.
- Displayed as `{current}/{maxLength}`.
- Positioned bottom-right below the input.
- Color: `--color-stone` until 80% filled, then amber, then red at 100%.
- At `maxLength`, input prevents further typing (unless `readOnly`).

#### 2.2.6 Clearable

- When `clearable={true}` and `value.length > 0`, an X icon appears in the right slot.
- Clicking X calls `onClear` and resets value to `""`.
- X icon disappears on empty value.
- X has `aria-label="Hapus input"`.

#### 2.2.7 Type-Specific Behavior

| Type | Behavior |
|---|---|
| `text` | Default, no special behavior |
| `email` | Keyboard type `email-address` on mobile, validates pattern on blur |
| `password` | Toggle visibility icon (eye/eye-off) in right slot, `type` toggles between `password` and `text` |
| `search` | Search icon in left slot by default, enter triggers `onSearch`, clearable by default |
| `tel` | Keyboard type `phone` on mobile, pattern `[0-9\-\+\(\)\s]` |
| `number` | Up/down arrows hidden via CSS `input[type=number]::-webkit-inner-spin-button { display: none }`, min/max/step validation |
| `date` | Native date picker, calendar icon in right slot |
| `url` | Keyboard type `url` on mobile, validates URL pattern on blur |

#### 2.2.8 Validation Flow

```
User types ──> onChange fires
  ┌─> If validation rules defined ──> inline validation (debounced 300ms)
  │     ├── valid ──> state = success, green border, check icon
  │     └── invalid ──> state = error, red border, error message
  └─> If no validation ──> state = filled, no indicator

User blurs ──> onBlur fires
  ┌─> If `required` and empty ──> state = error, "This field is required"
  └─> If `pattern` mismatched ──> state = error, "Invalid format"

Server validation ──> error string is passed as prop ──> state = error
```

#### 2.2.9 Examples

```tsx
// Basic email input
<Input
  type="email"
  label="Alamat Email"
  placeholder="kamu@contoh.com"
  required
  autoComplete="email"
/>

// Search input with clear
<Input
  type="search"
  placeholder="Cari formula..."
  leftIcon={<SearchIcon />}
  clearable
  onChange={handleSearch}
/>

// Password with toggle
<Input
  type="password"
  label="Kata Sandi"
  leftIcon={<LockIcon />}
  autoComplete="current-password"
/>

// Character-limited bio
<Input
  type="text"
  label="Bio"
  maxLength={160}
  showCharCount
  placeholder="Ceritakan tentang dirimu..."
/>
```

---

### 2.3 Badge / Tag

Small indicators for status, categories, counts, and labels.

#### 2.3.1 Props Interface

```typescript
interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'brand';
  size?: 'sm' | 'md';
  dot?: boolean;
  removable?: boolean;
  clickable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  dataTestid?: string;
}
```

#### 2.3.2 Variant Specifications

| Variant | Background | Text Color | Border | Use Case |
|---|---|---|---|---|
| `default` | `--color-warm-stone` | `--color-charcoal` | none | Generic labels, categories |
| `success` | `#DCFCE7` | `#166534` | none | Active, completed, verified |
| `warning` | `#FEF3C7` | `#92400E` | none | Pending, awaiting review |
| `error` | `#FEE2E2` | `#991B1B` | none | Failed, cancelled, expired |
| `info` | `#DBEAFE` | `#1E40AF` | none | New, informational |
| `brand` | `--color-charcoal` | `--color-cream` | none | Premium, exclusive, featured |

#### 2.3.3 Size Specifications

| Size | Height | Font Size | Padding (X) | Padding (Y) | Border Radius |
|---|---|---|---|---|---|
| `sm` | 20px | 11px | 8px | 2px | 4px |
| `md` | 26px | 12px | 10px | 4px | 6px |

#### 2.3.4 Dot Indicator

- A 6px colored circle before the text.
- Color matches the variant text color.
- Only visible when `dot={true}`.
- Used for online/offline status, notification indicators.

#### 2.3.5 Removable

- When `removable={true}`, a small X icon appears on the right side.
- X icon has hover state (color darkens).
- Clicking X calls `onRemove` and removes the badge from DOM.
- Animation: fade out + scale down over 150ms.

#### 2.3.6 Clickable

- When `clickable={true}`, badge becomes focusable and clickable.
- Cursor: pointer.
- Hover: subtle darkening of background by 5%.
- Keyboard: Enter/Space triggers `onClick`.
- ARIA: `role="button"`, `tabIndex={0}`.

#### 2.3.7 Examples

```tsx
// Status badge
<Badge variant="success" size="sm" dot>Aktif</Badge>

// Removable filter tag
<Badge variant="default" size="md" removable onRemove={() => removeFilter('woody')}>
  Woody
</Badge>

// Clickable category
<Badge variant="brand" size="md" clickable onClick={() => filterBy('exklusif')}>
  Eksklusif
</Badge>
```

---

### 2.4 Icon

A comprehensive SVG icon system organized by category.

#### 2.4.1 Props Interface

```typescript
interface IconProps {
  name: IconName;
  size?: 16 | 20 | 24 | 32 | 40 | 48;
  color?: string;
  className?: string;
  ariaLabel?: string;
  ariaHidden?: boolean;
  dataTestid?: string;
}

type IconName =
  // Navigation
  | 'arrow-left' | 'arrow-right' | 'arrow-up' | 'arrow-down'
  | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevron-down'
  | 'hamburger' | 'close' | 'home' | 'menu'
  // Actions
  | 'search' | 'edit' | 'trash' | 'plus' | 'minus' | 'check'
  | 'copy' | 'share' | 'download' | 'upload' | 'refresh'
  | 'filter' | 'sort' | 'more-vertical' | 'more-horizontal'
  | 'heart' | 'heart-filled' | 'bookmark' | 'bookmark-filled'
  | 'star' | 'star-filled' | 'flag'
  // Social
  | 'google' | 'apple' | 'facebook' | 'twitter' | 'instagram'
  | 'pinterest' | 'tiktok' | 'youtube' | 'linkedin'
  // Media
  | 'play' | 'pause' | 'stop' | 'rewind' | 'fast-forward'
  | 'volume' | 'volume-mute' | 'fullscreen' | 'fullscreen-exit'
  | 'camera' | 'image' | 'video'
  // Status
  | 'check-circle' | 'alert-circle' | 'alert-triangle' | 'info'
  | 'help-circle' | 'x-circle' | 'clock' | 'calendar'
  // Communication
  | 'mail' | 'send' | 'message-circle' | 'message-square'
  | 'phone' | 'phone-forwarded'
  // Commerce
  | 'shopping-bag' | 'shopping-cart' | 'credit-card' | 'truck'
  | 'gift' | 'tag' | 'percent' | 'wallet'
  // User
  | 'user' | 'users' | 'user-check' | 'user-minus' | 'user-plus'
  | 'settings' | 'log-out' | 'log-in' | 'shield'
  // File
  | 'file' | 'file-text' | 'folder' | 'paperclip' | 'attachment'
  // Arrows
  | 'chevrons-left' | 'chevrons-right' | 'chevrons-up' | 'chevrons-down'
  | 'arrow-up-left' | 'arrow-up-right' | 'arrow-down-left' | 'arrow-down-right';
```

#### 2.4.2 Size Mapping

| Size Prop | ViewBox | SVG Width/Height |
|---|---|---|
| `16` | `0 0 16 16` | 16px |
| `20` | `0 0 20 20` | 20px |
| `24` | `0 0 24 24` | 24px |
| `32` | `0 0 32 32` | 32px |
| `40` | `0 0 40 40` | 40px |
| `48` | `0 0 48 48` | 48px |

#### 2.4.3 Implementation

- All icons are inline SVG elements stored in `components/ui/icons/` as individual components with a shared wrapper.
- The `<Icon>` component uses a dynamic import pattern or a registry map to resolve `name` to the correct SVG component.
- All SVGs have `fill="currentColor"` by default, inheriting the parent element's color.
- `ariaHidden` defaults to `true` (icons are decorative by default).
- If `ariaLabel` is provided, `ariaHidden` becomes `false` and the label is applied to `aria-label`.
- Stroke-based icons (e.g., `arrow-left`) use `stroke="currentColor"` with `strokeWidth={2}` and `fill="none"`.
- Solid icons (e.g., `heart-filled`) use `fill="currentColor"`.

#### 2.4.4 Examples

```tsx
// Decorative icon
<Icon name="search" size={20} />

// Semantic icon with screen reader label
<Icon name="alert-circle" size={24} ariaLabel="Peringatan: stok rendah" color="#DC2626" />

// In a button
<Button variant="icon" size="md" ariaLabel="Bagikan">
  <Icon name="share" size={20} />
</Button>
```

---

### 2.5 Typography

A comprehensive set of text styles spanning display, heading, body, and UI text categories.

#### 2.5.1 Props Interface

```typescript
interface TypographyProps {
  variant:
    | 'display-xxl' | 'display-xl' | 'display-lg' | 'display-md' | 'display-sm'
    | 'heading-xl' | 'heading-lg' | 'heading-md' | 'heading-sm' | 'heading-xs'
    | 'subheading-lg' | 'subheading-md' | 'subheading-sm'
    | 'body-xl' | 'body-lg' | 'body-md' | 'body-sm' | 'body-xs'
    | 'ui-xl' | 'ui-lg' | 'ui-md' | 'ui-sm' | 'ui-xs'
    | 'caption' | 'overline' | 'button-lg' | 'button-md' | 'button-sm' | 'button-xs';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'caption' | 'strong' | 'em';
  responsive?: boolean;
  weight?: 'light' | 'regular' | 'medium' | 'semibold' | 'bold';
  italic?: boolean;
  uppercase?: boolean;
  truncate?: boolean | number;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'justify';
  children: React.ReactNode;
  className?: string;
  id?: string;
  dataTestid?: string;
}
```

#### 2.5.2 Style Definitions

```typescript
const typographyStyles: Record<string, { fontFamily: string; fontSize: string; lineHeight: string; letterSpacing: string; fontWeight: number }> = {
  // Display — IvyPresto (serif, for hero headings)
  'display-xxl':    { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(3rem, 6vw, 5rem)',    lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: 300 },
  'display-xl':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)',   lineHeight: '1.08', letterSpacing: '-0.02em', fontWeight: 300 },
  'display-lg':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(2rem, 4vw, 3.25rem)',  lineHeight: '1.1',  letterSpacing: '-0.01em', fontWeight: 300 },
  'display-md':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: 300 },
  'display-sm':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', lineHeight: '1.2',  letterSpacing: '0em', fontWeight: 300 },

  // Heading — IvyPresto
  'heading-xl':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',  lineHeight: '1.2',  letterSpacing: '0em', fontWeight: 400 },
  'heading-lg':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', lineHeight: '1.25', letterSpacing: '0em', fontWeight: 400 },
  'heading-md':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(1.125rem, 1.75vw, 1.5rem)', lineHeight: '1.3', letterSpacing: '0em', fontWeight: 400 },
  'heading-sm':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', lineHeight: '1.35', letterSpacing: '0.01em', fontWeight: 400 },
  'heading-xs':     { fontFamily: 'IvyPresto, Georgia, serif', fontSize: 'clamp(0.875rem, 1.25vw, 1rem)', lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: 400 },

  // Subheading — Cormorant (elegant serif for section intros)
  'subheading-lg':  { fontFamily: 'Cormorant, Georgia, serif',  fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)', lineHeight: '1.4', letterSpacing: '0.03em', fontWeight: 500 },
  'subheading-md':  { fontFamily: 'Cormorant, Georgia, serif',  fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',  lineHeight: '1.45', letterSpacing: '0.03em', fontWeight: 500 },
  'subheading-sm':  { fontFamily: 'Cormorant, Georgia, serif',  fontSize: 'clamp(0.875rem, 1vw, 1rem)',     lineHeight: '1.5',  letterSpacing: '0.02em', fontWeight: 500 },

  // Body — Inter (sans-serif, for reading)
  'body-xl':        { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(1.125rem, 1.25vw, 1.25rem)', lineHeight: '1.65', letterSpacing: '0em', fontWeight: 400 },
  'body-lg':        { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(1rem, 1.125vw, 1.125rem)',   lineHeight: '1.7',  letterSpacing: '0em', fontWeight: 400 },
  'body-md':        { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(0.938rem, 1vw, 1rem)',      lineHeight: '1.7',  letterSpacing: '0em', fontWeight: 400 },
  'body-sm':        { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(0.875rem, 0.875vw, 0.938rem)', lineHeight: '1.65', letterSpacing: '0.01em', fontWeight: 400 },
  'body-xs':        { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(0.813rem, 0.75vw, 0.875rem)', lineHeight: '1.6',  letterSpacing: '0.01em', fontWeight: 400 },

  // UI — Inter (for interface labels, data, controls)
  'ui-xl':          { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '1rem',     lineHeight: '1.4', letterSpacing: '0em', fontWeight: 500 },
  'ui-lg':          { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.938rem', lineHeight: '1.4', letterSpacing: '0em', fontWeight: 500 },
  'ui-md':          { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.875rem', lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: 500 },
  'ui-sm':          { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.813rem', lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: 500 },
  'ui-xs':          { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.75rem',  lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: 500 },

  // Special
  'caption':        { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.75rem',  lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: 400 },
  'overline':       { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.688rem', lineHeight: '1.2', letterSpacing: '0.08em', fontWeight: 600, textTransform: 'uppercase' },
  'button-lg':      { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '1rem',     lineHeight: '1',   letterSpacing: '0.02em', fontWeight: 600 },
  'button-md':      { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.875rem', lineHeight: '1',   letterSpacing: '0.02em', fontWeight: 600 },
  'button-sm':      { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.813rem', lineHeight: '1',   letterSpacing: '0.02em', fontWeight: 600 },
  'button-xs':      { fontFamily: 'Inter, system-ui, sans-serif', fontSize: '0.75rem',  lineHeight: '1',   letterSpacing: '0.02em', fontWeight: 600 },
};
```

#### 2.5.3 Responsive Variant

When `responsive={true}`, the component applies different variants at each breakpoint:

- `sm`: all body sizes are largest (e.g., `body-sm` → `body-md`), all heading sizes are at display scale.
- `md`: uses the `clamp()` value as designed.
- `lg and up`: display sizes use the upper bound of `clamp()`.

Implemented via Tailwind's responsive prefixes and CSS `@media` overrides.

#### 2.5.4 Semantic HTML (`as` prop)

The `as` prop maps to the correct HTML element for the context:

| as Value | Element | Use Case |
|---|---|---|
| `h1` - `h6` | `<h1>` - `<h6>` | Page and section headings |
| `p` | `<p>` | Paragraph text |
| `span` | `<span>` | Inline text, labels within other elements |
| `div` | `<div>` | Block-level text container |
| `label` | `<label>` | Form labels (clickable for associated input) |
| `caption` | `<caption>` | Table captions |
| `strong` | `<strong>` | Bold emphasis (semantic) |
| `em` | `<em>` | Italic emphasis (semantic) |

If no `as` prop is provided, the component maps:
- `display-*` → `<h1>`
- `heading-*` → `<h2>` (xl, lg), `<h3>` (md), `<h4>` (sm), `<h5>` (xs)
- `body-*` → `<p>`
- `ui-*` → `<span>`
- `caption` → `<span>`
- `overline` → `<span>`

#### 2.5.5 Examples

```tsx
// Hero title
<Typography variant="display-xxl" as="h1">
  Temukan Aroma Ceritamu
</Typography>

// Section heading
<Typography variant="heading-lg" as="h2">
  Cara Kerjanya
</Typography>

// Body with responsive sizing
<Typography variant="body-md" responsive>
  Setiap parfum dimulai dari percakapan. Ceritakan kisahmu pada Rasa, dan dia akan menciptakan wewangian yang unik untukmu.
</Typography>

// UI label
<Typography variant="ui-sm" as="label" htmlFor="email">
  Alamat Email
</Typography>

// Truncated text
<Typography variant="body-sm" truncate={2}>
  Ini adalah deskripsi yang sangat panjang yang akan dipotong menjadi tepat dua baris dengan elipsis di akhir...
</Typography>
```

---

### 2.6 Image

A wrapper around Next.js `next/image` with aspect ratio presets, error handling, and lazy loading.

#### 2.6.1 Props Interface

```typescript
interface ImageProps {
  src: string | StaticImport;
  alt: string;
  aspectRatio?: '1:1' | '4:3' | '16:9' | '3:4' | '2:3' | '2.35:1' | 'auto';
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  priority?: boolean;
  lazy?: boolean;
  quality?: number;
  width?: number;
  height?: number;
  fallback?: string;
  blurDataURL?: string;
  className?: string;
  wrapperClassName?: string;
  onClick?: () => void;
  dataTestid?: string;
}
```

#### 2.6.2 Aspect Ratio Presets

| Preset | Ratio | CSS | Use Case |
|---|---|---|---|
| `1:1` | 1 / 1 | `aspect-ratio: 1/1` | Square thumbnails, avatars |
| `4:3` | 4 / 3 | `aspect-ratio: 4/3` | Standard photos, cards |
| `16:9` | 16 / 9 | `aspect-ratio: 16/9` | Hero banners, video thumbnails |
| `3:4` | 3 / 4 | `aspect-ratio: 3/4` | Portrait shots, bottle images |
| `2:3` | 2 / 3 | `aspect-ratio: 2/3` | Tall portraits, product detail |
| `2.35:1` | 2.35 / 1 | `aspect-ratio: 2.35/1` | Cinematic hero banners |
| `auto` | intrinsic | none | Preserve original aspect ratio |

#### 2.6.3 Error Fallback

- If the image fails to load, a placeholder is shown:
  - Default: a muted gray rectangle with a broken-image icon.
  - Custom: via the `fallback` prop (URL to a fallback image).
- Error detection: `onError` event on the underlying `<img>`.
- Once fallback is shown, no retry is attempted (to avoid infinite loops).

#### 2.6.4 Loading Strategy

- `priority={true}` — uses `priority` on `next/image` (preloads, no lazy loading). Use for above-the-fold images.
- `lazy={true}` — (default) uses native `loading="lazy"` attribute.
- All images use `next/image`'s automatic WebP/AVIF conversion and responsive srcset generation.
- `blurDataURL` provides a base64-encoded tiny placeholder for the blur-up effect.

#### 2.6.5 Examples

```tsx
// Hero banner (cinematic)
<Image
  src="/images/hero-banner.jpg"
  alt="Historia Perfumery atelier"
  aspectRatio="2.35:1"
  objectFit="cover"
  priority
/>

// Product card thumbnail
<Image
  src="/products/perfume-01.jpg"
  alt="Midnight Rose — Eau de Parfum"
  aspectRatio="3:4"
  objectFit="cover"
  lazy
  blurDataURL="data:image/jpeg;base64,..."
/>

// Avatar
<Image
  src="/avatars/user-01.jpg"
  alt="User profile photo"
  aspectRatio="1:1"
  objectFit="cover"
  width={48}
  height={48}
/>
```

---

### 2.7 Spinner

Loading indicator with two visual variants.

#### 2.7.1 Props Interface

```typescript
interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'circle' | 'dots';
  color?: string;
  className?: string;
  ariaLabel?: string;
  dataTestid?: string;
}
```

#### 2.7.2 Specifications

| Size | Circle (diameter) | Dots (each) | Speed |
|---|---|---|---|
| `sm` | 16px (stroke 2px) | 6px | 0.6s |
| `md` | 24px (stroke 2.5px) | 8px | 0.7s |
| `lg` | 40px (stroke 3px) | 12px | 0.8s |

**Circle Variant:**
- Animated SVG circle with `stroke-dasharray` rotation.
- CSS: `@keyframes spin { 100% { transform: rotate(360deg); } }`.
- Gap in the stroke creates the spinning effect.

**Dots Variant:**
- Three dots in a row, bouncing sequentially.
- CSS: `@keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }`.
- Each dot has `animation-delay: 0s / 0.15s / 0.3s`.
- Used primarily in messaging/chat contexts (replacing "typing" indicator).

#### 2.7.3 Color

- Default: `currentColor` (inherits parent text color).
- Custom: pass any CSS color string via `color` prop.

#### 2.7.4 Accessibility

- `role="status"`.
- `aria-label` defaults to "Memuat" if not provided.
- Screen reader announces "Memuat" on mount.

#### 2.7.5 Examples

```tsx
// Standard circle spinner
<Spinner size="md" variant="circle" ariaLabel="Memuat" />

// Typing indicator (chat)
<Spinner size="sm" variant="dots" color="#7A7368" ariaLabel="Mengetik..." />

// Full-page loader
<div className="flex items-center justify-center min-h-screen">
  <Spinner size="lg" ariaLabel="Memuat halaman" />
</div>
```

---

### 2.8 Avatar

User avatar with image, initials fallback, and online status indicator.

#### 2.8.1 Props Interface

```typescript
interface AvatarProps {
  size?: 'sm' | 'md' | 'lg';
  src?: string;
  alt?: string;
  initials?: string;
  online?: boolean;
  className?: string;
  onClick?: () => void;
  dataTestid?: string;
}
```

#### 2.8.2 Size Specifications

| Size | Diameter | Initials Font Size | Online Indicator |
|---|---|---|---|
| `sm` | 32px | 12px (Inter, semibold) | 8px green dot |
| `md` | 40px | 14px (Inter, semibold) | 10px green dot |
| `lg` | 48px | 16px (Inter, semibold) | 12px green dot |

#### 2.8.3 Behavior

- If `src` is provided and loads successfully: show the image.
- If `src` fails to load or is not provided: show initials on a `--color-warm-stone` background.
- Initials are uppercased, max 2 characters.
- Online indicator: a green (`#22C55E`) circle positioned at the bottom-right of the avatar, with a 1.5px white border.
- Clickable when `onClick` is provided (cursor pointer, focusable, keyboard accessible).

#### 2.8.4 Examples

```tsx
// With image
<Avatar src="/avatars/user-01.jpg" alt="Alexandra Chen" size="md" />

// Initials only
<Avatar initials="AC" size="md" />

// With online status
<Avatar src="/avatars/user-02.jpg" alt="Marcus Wei" size="lg" online />

// With Indonesian alt text
<Avatar src="/avatars/user-03.jpg" alt="Foto profil pengguna" size="md" />
```

---

### 2.9 Divider

A visual separator for content sections.

#### 2.9.1 Props Interface

```typescript
interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  color?: string;
  thickness?: number;
  className?: string;
  dataTestid?: string;
}
```

#### 2.9.2 Specifications

**Horizontal (default):**
- Full width of container, 1px height.
- Color: `--color-stone` at 30% opacity.
- With label: centered text on a flex row with lines on both sides. Label font: `ui-xs`, `--color-stone`.

**Vertical:**
- Full height of container, 1px width.
- Color: `--color-stone` at 30% opacity.
- No label support.

#### 2.9.3 Examples

```tsx
// Simple horizontal
<Divider />

// With label
<Divider label="atau lanjutkan dengan" />

// Vertical in a flex row
<div className="flex gap-4">
  <span>Kiri</span>
  <Divider orientation="vertical" />
  <span>Kanan</span>
</div>
```

---

### 2.10 Skeleton

Loading placeholder that mimics content shape.

#### 2.10.1 Props Interface

```typescript
interface SkeletonProps {
  variant: 'text' | 'card' | 'image' | 'circle' | 'custom';
  lines?: 1 | 2 | 3 | 4;
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
  className?: string;
  dataTestid?: string;
}
```

#### 2.10.2 Variant Specifications

| Variant | Default Width | Default Height | Border Radius |
|---|---|---|---|
| `text` (1 line) | 100% | 16px | 4px |
| `text` (2 lines) | 100% (first 80%, second 100%) | 16px each | 4px |
| `text` (3 lines) | 100% (80%/100%/60%) | 16px each | 4px |
| `text` (4 lines) | 100% (80%/100%/100%/60%) | 16px each | 4px |
| `card` | 100% | 200px | 12px |
| `image` | 100% | 200px | 8px |
| `circle` | 48px | 48px | 50% |
| `custom` | as specified | as specified | as specified |

#### 2.10.3 Animation

- Pulse animation: `@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`.
- Duration: 1.5s, infinite.
- Color: `--color-warm-stone` (background).
- Respects `prefers-reduced-motion`: animation disabled, static opacity 0.6.

#### 2.10.4 Examples

```tsx
// Text skeleton (3 lines)
<Skeleton variant="text" lines={3} />

// Card skeleton
<Skeleton variant="card" />

// Circle avatar skeleton
<Skeleton variant="circle" />

// Custom dimensions
<Skeleton variant="custom" width="100%" height="400px" borderRadius="16px" />
```

---

## 3. Molecules

### 3.1 Card

A versatile content container with multiple variants for different contexts.

#### 3.1.1 Props Interface

```typescript
interface CardProps {
  variant?: 'default' | 'hover' | 'interactive' | 'formula' | 'journal' | 'product' | 'testimonial';
  image?: {
    src: string;
    alt: string;
    position: 'top' | 'left' | 'cover';
    aspectRatio?: '1:1' | '4:3' | '16:9' | '3:4' | '2:3';
  };
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hoverEffect?: 'lift' | 'glow' | 'border' | 'none';
  onClick?: () => void;
  href?: string;
  as?: 'div' | 'a' | typeof Link;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  dataTestid?: string;
}
```

#### 3.1.2 Variant Specifications

**Default:**
- Background: white
- Border: 1px solid `--color-warm-stone`
- Border radius: `lg` (12px)
- Padding: 20px
- No hover effect

**Hover:**
- Same as default
- On hover: `box-shadow` increases from `sm` to `md`, subtle `translateY(-2px)` transition
- Transition: `all 250ms ease-out`

**Interactive:**
- Same as default
- Hover: background lightens to `--color-cream`, border darkens to `--color-stone`
- Cursor: pointer
- Focus: 3px ring
- Use case: clickable cards, dashboard widgets

**Formula:**
- Left-aligned image (3:4 portrait of the bottle), card body on the right
- Semi-transparent background (`--color-cream` at 50%)
- Border: none
- Includes formula preview elements: name, notes, story preview
- Subtle border at the bottom with the scent profile color

**Journal:**
- Image on top (16:9), content below
- Image has overlay gradient for text readability
- Category badge pinned to top-left of image
- Date in `ui-xs` above the title
- Use case: blog/article cards

**Product:**
- Image on top (3:4 portrait), content below
- Price, name, rating, add-to-cart button
- Hover: zoom image by 5% (scale transform on inner image)
- Use case: product listings, collection items

**Testimonial:**
- Minimal, airy card with lots of white space
- Quote mark SVG decoration at top-left
- Avatar + name + role at bottom
- Background: `--color-cream`
- Border: none

#### 3.1.3 Shadow Levels

| Level | CSS |
|---|---|
| `none` | `box-shadow: none` |
| `sm` | `0 1px 2px rgba(29,29,27,0.05)` |
| `md` | `0 4px 6px -1px rgba(29,29,27,0.07), 0 2px 4px -2px rgba(29,29,27,0.05)` |
| `lg` | `0 10px 15px -3px rgba(29,29,27,0.08), 0 4px 6px -4px rgba(29,29,27,0.05)` |
| `xl` | `0 20px 25px -5px rgba(29,29,27,0.1), 0 8px 10px -6px rgba(29,29,27,0.05)` |

#### 3.1.4 Examples

```tsx
// Formula card
<Card variant="formula" image={{ src: "/formulas/woods.jpg", alt: "Forest Walk", position: "left", aspectRatio: "3:4" }}>
  <Typography variant="heading-sm">Forest Walk</Typography>
  <Typography variant="body-sm">Perpaduan woody dari cedar, oakmoss, dan vetiver...</Typography>
  <div className="flex gap-2 mt-3">
    <Badge variant="brand" size="sm">Woody</Badge>
    <Badge variant="default" size="sm">Earthy</Badge>
  </div>
</Card>

// Testimonial
<Card variant="testimonial">
  <Icon name="quote" size={24} color="#7A7368" />
  <Typography variant="body-md" className="mt-4 italic">
    "Rasa memahami saya lebih dari saya memahami diri sendiri. Parfum ini adalah mahakarya."
  </Typography>
  <div className="flex items-center gap-3 mt-6">
    <Avatar initials="SC" size="sm" />
    <div>
      <Typography variant="ui-sm">Sophia Chen</Typography>
      <Typography variant="caption" color="#7A7368">Pelanggan Tervalidasi</Typography>
    </div>
  </div>
</Card>

// Product card with link
<Card variant="product" image={{ src: "/products/midnight-rose.jpg", alt: "Midnight Rose", position: "top", aspectRatio: "3:4" }} hoverEffect="lift">
  <Typography variant="heading-xs">Midnight Rose</Typography>
  <Typography variant="ui-md" color="#7A7368">Rp2.700.000</Typography>
  <Button variant="primary" size="sm" fullWidth className="mt-3">Tambah ke Keranjang</Button>
</Card>
```

---

### 3.2 FormField

A composed molecule that wraps an input atom with label, error message, and helper text.

#### 3.2.1 Props Interface

```typescript
interface FormFieldProps {
  label: string;
  type: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number' | 'date' | 'url';
  name: string;
  placeholder?: string;
  value?: string | number;
  defaultValue?: string | number;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  helperText?: string;
  success?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  clearable?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  autoComplete?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  className?: string;
  dataTestid?: string;
}
```

#### 3.2.2 Layout

```
┌─────────────────────────────────────┐
│  Label * (if required)              │
│  ┌─────────────────────────────┐    │
│  │ Icon ── Input ────────── Icon │   │
│  └─────────────────────────────┘    │
│  Error message / Helper text        │
└─────────────────────────────────────┘
```

- Label -> Input -> Error/Helper all flow vertically.
- Spacing: 6px between label and input, 4px between input and message.
- Label uses `Typography variant="ui-sm" as="label"` connected via `htmlFor={name}`.
- Error uses `Typography variant="caption" color="#DC2626"`.
- Helper uses `Typography variant="caption" color="#7A7368"`.
- Character count uses `Typography variant="caption" color="#7A7368"` positioned right-aligned.

#### 3.2.3 Accessibility

- Label has `htmlFor` matching input `id`.
- Error message has `id="{name}-error"` and is referenced by input `aria-describedby`.
- Helper text is also referenced via `aria-describedby`.
- Input state is reflected in `aria-invalid` (true when error exists).

#### 3.2.4 Examples

```tsx
<FormField
  label="Alamat Email"
  type="email"
  name="email"
  placeholder="kamu@contoh.com"
  required
  autoComplete="email"
  error={errors.email}
  leftIcon={<MailIcon />}
/>

<FormField
  label="Bio"
  type="text"
  name="bio"
  maxLength={160}
  showCharCount
  helperText="Ceritakan preferensi wangimu"
/>
```

---

### 3.3 SearchBar

A full-featured search input with results dropdown.

#### 3.3.1 Props Interface

```typescript
interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  results?: SearchResult[];
  isLoading?: boolean;
  state?: 'default' | 'focused' | 'loading' | 'empty' | 'results' | 'error';
  errorMessage?: string;
  emptyMessage?: string; // Indonesian: "Tidak ada hasil ditemukan"
  debounceMs?: number;
  minChars?: number;
  maxResults?: number;
  className?: string;
  dataTestid?: string;
}

interface SearchResult {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  category?: string;
}
```

#### 3.3.2 State Machine

```
default ──focus──> focused
focused ──type (>= minChars, debounce)──> loading (show spinner)
loading ──results returned──> results
loading ──no results──> empty
loading ──error──> error
results ──select item──> fires onSelect, closes dropdown
results ──escape key──> closes dropdown, returns to focused
results ──blur──> closes dropdown, returns to default (if value empty) or focused (if value present)
any ──clear──> value = '', returns to default
```

#### 3.3.3 Keyboard Navigation

| Key | Action |
|---|---|
| `ArrowDown` | Move selection down through results |
| `ArrowUp` | Move selection up through results |
| `Enter` | Select current highlighted result |
| `Escape` | Close dropdown, return focus to input |
| `Tab` | Move out of search (blur) |

- Highlighted result has `aria-selected="true"`.
- Results container has `role="listbox"`.
- Each result has `role="option"`.
- Input has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`.

#### 3.3.4 Debounce

- Configurable via `debounceMs` (default: 300ms).
- Uses a `useDebounce` hook internally.
- Clears debounce timer on unmount.

#### 3.3.5 Examples

```tsx
<SearchBar
  placeholder="Cari formula, bahan, cerita..."
  onSearch={handleSearch}
  results={searchResults}
  isLoading={isSearching}
  minChars={2}
  emptyMessage="Formula tidak ditemukan. Coba pencarian lain?"
/>
```

---

### 3.4 Accordion

Expandable content sections with keyboard accessibility.

#### 3.4.1 Props Interface

```typescript
interface AccordionProps {
  items: AccordionItem[];
  type?: 'single' | 'multi';
  defaultExpanded?: string | string[];
  expanded?: string | string[];
  onToggle?: (id: string) => void;
  className?: string;
  dataTestid?: string;
}

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}
```

#### 3.4.2 Behavior

- `type="single"`: only one item can be expanded at a time. Expanding a new item collapses the previous.
- `type="multi"`: multiple items can be expanded simultaneously. Each toggles independently.
- Chevron icon rotates 180° on expand with `transition: transform 250ms ease`.
- Content area animates height from `0` to `auto` using `max-height` transition (or `grid-template-rows` technique for smoother animation).
- Clicking a disabled item does nothing (opacity 0.4, cursor not-allowed).
- Hash link support: if URL hash matches an accordion item `id`, that item auto-expands on page load.

#### 3.4.3 Accessibility

- Each item header is a `<button>` with `aria-expanded`.
- Content region has `role="region"` and `aria-labelledby` pointing to the header.
- Keyboard: `Tab` to focus headers, `Enter`/`Space` to toggle.

#### 3.4.4 Examples

```tsx
<Accordion
  type="single"
  items={[
    { id: "how-it-works", title: "Bagaimana AI membuat parfumku?", content: <Typography variant="body-sm">Rasa menganalisis ceritamu...</Typography> },
    { id: "ingredients", title: "Bahan apa yang digunakan?", content: <IngredientList /> },
    { id: "shipping", title: "Pengiriman", content: <ShippingInfo /> },
  ]}
/>
```

---

### 3.5 Carousel

A swipeable, auto-playing content slider with multiple navigation methods.

#### 3.5.1 Props Interface

```typescript
interface CarouselProps {
  items: CarouselItem[];
  itemsPerView?: number | { sm?: number; md?: number; lg?: number; xl?: number };
  autoPlay?: boolean;
  autoPlayInterval?: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  loop?: boolean;
  gap?: number;
  className?: string;
  dataTestid?: string;
}

interface CarouselItem {
  id: string;
  content: React.ReactNode;
  onClick?: () => void;
}
```

#### 3.5.2 Behavior

- Uses `embla-carousel-react` or custom implementation with CSS `scroll-snap`.
- Touch/swipe on mobile via pointer events.
- Keyboard: `ArrowLeft`/`ArrowRight` navigate slides.
- Auto-play: `setInterval` advances slides every `autoPlayInterval` ms (default 5000ms).
- Pause on hover: `pauseOnHover={true}` stops auto-play when cursor enters carousel area.
- Dots: clickable navigation dots at the bottom, indicate current slide.
- Arrows: prev/next chevron buttons on left/right edges, hidden on first/last slide if `loop={false}`.
- Fade or slide animation (configurable).

#### 3.5.3 Accessibility

- `role="region"` with `aria-roledescription="carousel"`.
- `aria-label` on the container describing the carousel.
- Each slide has `role="group"` and `aria-roledescription="slide"`.
- `aria-label` on each slide: `"Slide {index} of {total}"`.
- Dots have `aria-label="Go to slide {index}"`.

#### 3.5.4 Examples

```tsx
<Carousel
  items={formulaCarouselItems}
  itemsPerView={{ sm: 1, md: 2, lg: 3 }}
  autoPlay
  pauseOnHover
  showDots
  showArrows
  loop
/>
```

---

### 3.6 Tabs

A tabbed interface for organizing content into panels.

#### 3.6.1 Props Interface

```typescript
interface TabsProps {
  tabs: Tab[];
  variant?: 'underline' | 'pill';
  defaultTab?: string;
  activeTab?: string;
  onTabChange?: (id: string) => void;
  scrollable?: boolean;
  verticalOnMobile?: boolean;
  className?: string;
  dataTestid?: string;
}

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  badge?: number | string;
  icon?: React.ReactNode;
}
```

#### 3.6.2 Variants

**Underline:**
- Tab labels with bottom border on active tab.
- Active border: 2px solid `--color-charcoal`.
- Inactive: no border, text `--color-stone`.
- Hover: text darkens to `--color-charcoal`.

**Pill:**
- Each tab is a pill-shaped button.
- Active: `--color-charcoal` background, `--color-cream` text.
- Inactive: `--color-warm-stone` background, `--color-stone` text.
- Border radius: `full`.

#### 3.6.3 Behavior

- Controlled: `activeTab` + `onTabChange` props provided.
- Uncontrolled: `defaultTab` sets initial state, internal state management.
- `scrollable={true}`: horizontal scroll on overflow, hidden scrollbar, gradient fade on edges.
- `verticalOnMobile={true}`: tabs stack vertically on `sm` breakpoint.
- Badge displayed after label (e.g., "Notifications (3)").
- Animated indicator: smooth transition of the active line/pill between tabs.

#### 3.6.4 Accessibility

- Tab list: `role="tablist"`.
- Each tab: `role="tab"`, `aria-selected`, `aria-controls={panelId}`.
- Each panel: `role="tabpanel"`, `aria-labelledby={tabId}`.
- Keyboard: `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown` for vertical) to navigate, `Home`/`End` for first/last.

#### 3.6.5 Examples

```tsx
<Tabs
  variant="underline"
  tabs={[
    { id: "notes", label: "Catatan", content: <NoteBreakdown /> },
    { id: "story", label: "Ceritamu", content: <StoryPreview /> },
    { id: "details", label: "Detail", content: <FormulaDetails />, badge: "3" },
  ]}
  defaultTab="notes"
/>
```

---

### 3.7 Breadcrumb

Navigation trail showing the current page location within the site hierarchy.

#### 3.7.1 Props Interface

```typescript
interface BreadcrumbProps {
  items: BreadcrumbItem[];
  homeIcon?: boolean;
  maxItems?: number;
  collapseOnMobile?: boolean;
  className?: string;
  dataTestid?: string;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrent?: boolean;
}
```

#### 3.7.2 Behavior

- Items are separated by chevron icons (`/` or `>` depending on spacing).
- Last item has `aria-current="page"` and is not clickable.
- `homeIcon={true}`: first item is a home icon instead of text "Home".
- `maxItems`: if total items exceed this, truncate with an ellipsis item (`...`), which is a dropdown to reveal hidden items on click.
- `collapseOnMobile={true}`: on `sm` breakpoint, show only the current page label, hide all parents.

#### 3.7.3 Accessibility

- `nav` element with `aria-label="Breadcrumb"`.
- `ol` with `li` items.
- Each link has a `aria-label` describing the page (e.g., "Go to Formulas").

#### 3.7.4 Examples

```tsx
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Formulas", href: "/formulas" },
    { label: "Forest Walk", isCurrent: true },
  ]}
  homeIcon
/>
```

---

### 3.8 Pagination

Page navigation for long lists of data.

#### 3.8.1 Props Interface

```typescript
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  showPrevNext?: boolean;
  compact?: boolean;
  className?: string;
  dataTestid?: string;
}
```

#### 3.8.2 Behavior

- Renders page numbers with ellipsis truncation.
- Example: `1 ... 4 5 6 ... 10` (current = 5, total = 10).
- `siblingCount` (default 1): how many page numbers to show on each side of current page.
- `boundaryCount` (default 1): how many page numbers to show at start and end.
- Prev/Next buttons: disabled on first/last page.
- Arrow keys navigate pages when pagination is focused.
- `compact={true}`: on mobile, show only "Page X of Y" with prev/next arrows (no number buttons).

#### 3.8.3 Accessibility

- `nav` with `aria-label="Pagination"`.
- Each button has `aria-label="Go to page X"`.
- Current page has `aria-current="page"`.
- Prev/Next: `aria-label="Go to previous page"` / `aria-label="Go to next page"`.

#### 3.8.4 Examples

```tsx
<Pagination
  currentPage={1}
  totalPages={24}
  onPageChange={handlePageChange}
  siblingCount={2}
  showPrevNext
/>
```

---

### 3.9 Table

Data table with sorting, selection, and responsive behavior.

#### 3.9.1 Props Interface

```typescript
interface TableProps<T extends Record<string, any>> {
  columns: TableColumn<T>[];
  data: T[];
  sortable?: boolean;
  defaultSortColumn?: keyof T;
  defaultSortDirection?: 'asc' | 'desc';
  onSort?: (column: keyof T, direction: 'asc' | 'desc') => void;
  selectable?: boolean;
  selectedRows?: string[];
  onRowSelect?: (ids: string[]) => void;
  rowKey: keyof T;
  onRowClick?: (row: T) => void;
  emptyState?: React.ReactNode;
  isLoading?: boolean;
  loadingRows?: number;
  stickyHeader?: boolean;
  className?: string;
  dataTestid?: string;
}

interface TableColumn<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
  hideOnMobile?: boolean;
}
```

#### 3.9.2 Behavior

- Horizontal scroll on overflow (wrap in a container with `overflow-x: auto`).
- Sortable columns: click header to toggle asc/desc/none. Active sort shown with arrow icon.
- Row selection: checkbox column on the left. Shift-click for range selection.
- Empty state: centered message with optional illustration (default: "No data found").
- Loading state: skeleton rows appear (animated pulse), matching column structure.
- Sticky header: `position: sticky; top: 0; z-index: 1` on `<thead>`.
- `hideOnMobile` columns are hidden at `sm` breakpoint (CSS `display: none`).
- Row hover: subtle background change (`--color-cream`).

#### 3.9.3 Accessibility

- `<table>` with `role="table"`.
- `<thead>` with `<th scope="col">` for each column.
- Sort buttons in headers: `aria-sort="ascending|descending|none"`.
- Checkbox column: `role="cell"` with `aria-selected` on row.
- Loading state: `aria-busy="true"` on table.

#### 3.9.4 Examples

```tsx
<Table
  columns={[
    { key: "name", header: "Formula Name", sortable: true },
    { key: "status", header: "Status", render: (val) => <Badge variant={val === "active" ? "success" : "default"}>{val}</Badge> },
    { key: "date", header: "Created", sortable: true, hideOnMobile: true },
    { key: "price", header: "Price", align: "right" },
  ]}
  data={formulas}
  sortable
  rowKey="id"
  onRowClick={(row) => router.push(`/formulas/${row.id}`)}
  stickyHeader
/>
```

---

### 3.10 Modal

A dialog overlay for focused user interactions.

#### 3.10.1 Props Interface

```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: 'centered' | 'drawer';
  size?: 'sm' | 'md' | 'lg' | 'full';
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  title?: string;
  description?: string;
  className?: string;
  dataTestid?: string;
}
```

#### 3.10.2 Size Specifications (Centered)

| Size | Max Width | Border Radius | Padding |
|---|---|---|---|
| `sm` | 400px | 12px | 24px |
| `md` | 560px | 16px | 32px |
| `lg` | 720px | 16px | 40px |
| `full` | `calc(100vw - 48px)` | 12px | 24px |

**Drawer position:**
- Slides in from the right.
- Width: `sm(360px) / md(480px) / lg(640px) / full(100vw)`.
- Height: 100vh, full viewport height.
- Animation: `translateX(100%) → translateX(0)` over 300ms ease-out.

#### 3.10.3 Behavior

- Backdrop: semi-transparent (`rgba(29,29,27,0.5)`), with `backdrop-filter: blur(4px)`.
- `closeOnEscape={true}` (default): pressing Escape calls `onClose`.
- `closeOnBackdrop={true}` (default): clicking backdrop calls `onClose`.
- Focus trap: Tab/Shift+Tab cycles through focusable elements within modal only.
- Scroll lock: `overflow: hidden` on `<body>` when modal is open. Restored on close.
- Animation: scale(0.95) + fade-in on open (200ms), reverse on close. Drawer uses slide.

#### 3.10.4 Accessibility

- `role="dialog"`, `aria-modal="true"`.
- `aria-labelledby` pointing to the title element.
- `aria-describedby` pointing to the description element.
- Focus restored to trigger element on close.
- `aria-hidden="true"` on all other content when modal is open.

#### 3.10.5 Portal Rendering

- Modal is rendered via a React portal to `document.body` (or a dedicated `#modal-root` div).
- Uses `createPortal` from `react-dom`.

#### 3.10.6 Examples

```tsx
<Modal
  isOpen={isOpen}
  onClose={closeModal}
  size="md"
  title="Confirm Delete"
  description="Are you sure you want to delete this formula? This action cannot be undone."
>
  <div className="flex justify-end gap-3 mt-6">
    <Button variant="ghost" onClick={closeModal}>Cancel</Button>
    <Button variant="danger" onClick={handleDelete}>Delete</Button>
  </div>
</Modal>

// Drawer
<Modal isOpen={isOpen} onClose={close} position="drawer" size="md">
  <CartContents />
</Modal>
```

---

### 3.11 DropdownMenu

A popup menu triggered by a button or other element.

#### 3.11.1 Props Interface

```typescript
interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownMenuItem[];
  position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  onOpen?: () => void;
  onClose?: () => void;
  className?: string;
  dataTestid?: string;
}

type DropdownMenuItem = DropdownItemAction | DropdownItemDivider;

interface DropdownItemAction {
  type: 'action';
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  submenu?: DropdownMenuItem[];
  shortcut?: string;
}

interface DropdownItemDivider {
  type: 'divider';
}
```

#### 3.11.2 Behavior

- Clicking the trigger toggles the menu open/close.
- Clicking outside closes the menu.
- Menu items: hover highlights background `--color-warm-stone`.
- Disabled items: opacity 0.4, cursor not-allowed, no hover effect.
- Dividers: 1px line with 4px vertical margin.
- Submenu: hover opens a nested menu to the right (or left if near edge).
- Keyboard: `ArrowUp`/`ArrowDown` to navigate, `Enter` to select, `Escape` to close.

#### 3.11.3 Positioning

| Position | Menu Anchor | Menu Origin | Offset |
|---|---|---|---|
| `bottom-left` | bottom-left of trigger | top-left | 4px below |
| `bottom-right` | bottom-right of trigger | top-right | 4px below |
| `top-left` | top-left of trigger | bottom-left | 4px above |
| `top-right` | top-right of trigger | bottom-right | 4px above |

Floating UI library (`@floating-ui/react`) is used for positioning, ensuring the menu stays within viewport and flips if needed.

#### 3.11.4 Accessibility

- Trigger: `aria-haspopup="true"`, `aria-expanded`.
- Menu: `role="menu"`.
- Items: `role="menuitem"`.
- `aria-disabled` on disabled items.

#### 3.11.5 Examples

```tsx
<DropdownMenu
  trigger={<Button variant="icon" size="sm" ariaLabel="Options"><MoreIcon /></Button>}
  position="bottom-right"
  items={[
    { type: 'action', label: 'Edit Formula', icon: <EditIcon />, onClick: handleEdit },
    { type: 'action', label: 'Duplicate', icon: <CopyIcon />, onClick: handleDuplicate },
    { type: 'divider' },
    { type: 'action', label: 'Delete', icon: <TrashIcon />, onClick: handleDelete, danger: true },
  ]}
/>
```

---

### 3.12 Toast

Temporary notification for user feedback.

#### 3.12.1 Props Interface

```typescript
interface ToastProps {
  variant: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
  onDismiss?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
  undoable?: boolean;
  onUndo?: () => void;
  className?: string;
  dataTestid?: string;
}
```

#### 3.12.2 Variant Visuals

| Variant | Icon | Border | Background |
|---|---|---|---|
| `success` | CheckCircle (green) | Left 4px `#16A34A` | `#F0FDF4` |
| `error` | XCircle (red) | Left 4px `#DC2626` | `#FEF2F2` |
| `warning` | AlertTriangle (amber) | Left 4px `#D97706` | `#FFFBEB` |
| `info` | Info (blue) | Left 4px `#2563EB` | `#EFF6FF` |

#### 3.12.3 Behavior

- Auto-dismiss after `duration` ms (default: success=3000, error=5000, warning=4000, info=4000).
- Countdown progress bar at the bottom of the toast.
- Pause countdown on hover.
- Stackable: multiple toasts appear stacked vertically with 8px gap.
- Maximum visible: 5 toasts. Beyond that, oldest is dismissed.
- Undo action: `undoable={true}` shows an "Undo" button; clicking it calls `onUndo` and dismisses the toast.
- Enter/exit animation: slide in from right + fade (300ms), slide out + fade (200ms).

#### 3.12.4 Toast System

A global toast provider wraps the app:

```typescript
// hooks/useToast.ts
interface ToastOptions {
  variant: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  duration?: number;
  action?: { label: string; onClick: () => void };
  undoable?: boolean;
  onUndo?: () => void;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => string; // returns toast ID
  dismiss: (id: string) => void;
  dismissAll: () => void;
}
```

Usage:

```tsx
const { toast } = useToast();

toast({
  variant: 'success',
  title: 'Formula Created',
  message: 'Your custom perfume has been saved.',
  undoable: true,
  onUndo: () => deleteFormula(id),
});
```

#### 3.12.5 Accessibility

- `role="alert"` or `role="status"` (depending on variant: error→alert, others→status).
- `aria-live="polite"` for status toasts, `aria-live="assertive"` for errors.
- `aria-label` describes the notification.

---

### 3.13 Tooltip

A small popup that provides additional information on hover or focus.

#### 3.13.1 Props Interface

```typescript
interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  hideDelay?: number;
  rich?: boolean;
  className?: string;
  dataTestid?: string;
}
```

#### 3.13.2 Behavior

- Shows after `delay` ms of hovering (default: 300ms).
- Hides after `hideDelay` ms of unhovering (default: 100ms).
- `rich={true}`: allows HTML/React content (headings, lists, links). Otherwise plain text only.
- Arrow indicator pointing to the trigger element.
- Uses floating UI for positioning, auto-flips if out of viewport.
- Max width: `rich=false: 200px, rich=true: 320px`.

#### 3.13.3 Accessibility

- Trigger element gets `aria-describedby` pointing to the tooltip.
- Tooltip container has `role="tooltip"`.
- Tooltip appears on focus as well (for keyboard users).
- `Escape` key dismisses tooltip.

#### 3.13.4 Examples

```tsx
<Tooltip content="Save your formula as a favorite" position="top">
  <Button variant="icon" size="sm" ariaLabel="Save"><HeartIcon /></Button>
</Tooltip>

<Tooltip
  content={
    <div>
      <Typography variant="ui-sm">Top Notes</Typography>
      <Typography variant="caption">Bergamot, Pink Pepper, Neroli</Typography>
    </div>
  }
  rich
  position="bottom"
>
  <Icon name="info" size={16} />
</Tooltip>
```

---

### 3.14 Toggle

A binary switch control.

#### 3.14.1 Props Interface

```typescript
interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  labelPosition?: 'left' | 'right';
  disabled?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  dataTestid?: string;
}
```

#### 3.14.2 Specifications

| Size | Track (W×H) | Thumb (Diam) | Active Color |
|---|---|---|---|
| `sm` | 32px × 20px | 16px | `--color-charcoal` |
| `md` | 44px × 24px | 20px | `--color-charcoal` |

- Track: rounded pill (`border-radius: full`), gray (inactive) or `--color-charcoal` (active).
- Thumb: white circle with slight shadow, slides horizontally (transition: `left 200ms ease`).
- Disabled: opacity 0.4, cursor not-allowed.
- Label: `Typography variant="ui-sm"`.

#### 3.14.3 Accessibility

- `role="switch"`.
- `aria-checked` reflects the binary state.
- Keyboard: `Enter` or `Space` toggles state.

#### 3.14.4 Examples

```tsx
<Toggle
  checked={notificationsEnabled}
  onChange={setNotificationsEnabled}
  label="Enable email notifications"
  labelPosition="right"
/>
```

---

### 3.15 Rating

Star-based rating display and input.

#### 3.15.1 Props Interface

```typescript
interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  max?: 5;
  size?: 'sm' | 'md' | 'lg';
  readOnly?: boolean;
  showValue?: boolean;
  className?: string;
  dataTestid?: string;
}
```

#### 3.15.2 Specifications

- Stars are SVG icons (filled, half-filled, or empty).
- Hover state (when not read-only): stars up to hovered position highlight.
- Clicking sets the value (when not read-only).
- Half-star precision: click on left half of star = 0.5 increment, right half = full increment.
- `readOnly={true}`: no interaction, for display only.
- `showValue={true}`: displays numeric value next to stars (e.g., "4.5/5").
- Keyboard (non-readonly): `ArrowLeft`/`ArrowRight` to decrement/increment.

#### 3.15.3 Accessibility

- `role="radiogroup"` (input mode) or `role="img"` (read-only).
- Each star is a `role="radio"` with `aria-label="{value} star"`.
- Read-only: `aria-label="Rating: {value} out of 5"`.

#### 3.15.4 Examples

```tsx
// Read-only display
<Rating value={4.5} readOnly showValue />

// Interactive input
<Rating value={rating} onChange={setRating} size="lg" />
```

---

### 3.16 ProgressBar

A linear progress indicator.

#### 3.16.1 Props Interface

```typescript
interface ProgressBarProps {
  value?: number;   // 0-100, undefined = indeterminate
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
  dataTestid?: string;
}
```

#### 3.16.2 Specifications

| Size | Height | Font Size (label) |
|---|---|---|
| `sm` | 6px | n/a |
| `md` | 10px | 11px |
| `lg` | 14px | 12px |

- Determinate: `value` is 0-100, bar animates to the specified width (transition: `width 500ms ease`).
- Indeterminate: animated stripe pattern moving left to right (infinite, `@keyframes`).
- Color defaults to `--color-charcoal`, customizable.
- `showValue`: displays percentage text to the right of the bar.

#### 3.16.3 Accessibility

- `role="progressbar"`.
- `aria-valuenow` (determinate), `aria-valuemin="0"`, `aria-valuemax="100"`.
- `aria-label` describes what the progress represents.

#### 3.16.4 Examples

```tsx
// Determinate
<ProgressBar value={65} label="Formula generation" showValue />

// Indeterminate
<ProgressBar label="Processing your order..." />
```

---

### 3.17 Stepper

A multi-step process indicator.

#### 3.17.1 Props Interface

```typescript
interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
  clickable?: boolean;
  onStepClick?: (step: number) => void;
  className?: string;
  dataTestid?: string;
}

interface Step {
  label: string;
  description?: string;
  icon?: React.ReactNode;
  state?: 'completed' | 'active' | 'upcoming' | 'error';
}
```

#### 3.17.2 Visual Specifications

**Horizontal:**
- Steps displayed left to right with connector lines between them.
- Each step: circle (24px) with label below.
- Completed: filled circle (`--color-charcoal`), check icon, label `--color-charcoal`.
- Active: outlined circle with pulsing animation, `--color-charcoal` border.
- Upcoming: gray circle (`--color-stone` at 30%), label `--color-stone`.
- Error: red circle, X icon, label in red.

**Vertical:**
- Steps stacked vertically with connector lines on the left.
- Circle on the left, label and description on the right.
- Same state colors as horizontal.

#### 3.17.3 Behavior

- `clickable={true}`: clicking a completed or upcoming step navigates to it (calls `onStepClick`).
- Connector lines: 2px thick, `--color-stone` at 20%. Lines between completed steps are `--color-charcoal`.
- Animation: completed steps show a brief checkmark animation (stroke-dasharray).

#### 3.17.4 Accessibility

- `ol` with `aria-label="Progress"`.
- Each step is an `li`.
- Current step: `aria-current="step"`.

#### 3.17.5 Examples

```tsx
<Stepper
  steps={[
    { label: "Your Story", state: "completed" },
    { label: "Formula", state: "active", description: "Review your custom perfume" },
    { label: "Details", state: "upcoming" },
    { label: "Payment", state: "upcoming" },
  ]}
  currentStep={2}
  orientation="horizontal"
  clickable
/>
```

---

### 3.18 Timeline

A vertical timeline for displaying chronological events.

#### 3.18.1 Props Interface

```typescript
interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
  dataTestid?: string;
}

interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  state: 'completed' | 'active' | 'future';
  icon?: React.ReactNode;
  onClick?: () => void;
}
```

#### 3.18.2 Visual Specifications

- Vertical line on the left side (2px, `--color-stone` at 20%).
- Each event: dot on the line (12px diameter) + content card to the right.
  - Completed: filled dot (`--color-charcoal`), with a subtle green check overlay.
  - Active: pulsing dot (animation), `--color-charcoal` ring.
  - Future: hollow dot (1.5px border, `--color-stone`).
- Connector line: solid between completed, dashed between future.
- Date/time displayed above title in `ui-xs` (`--color-stone`).
- Spacing: 24px between events.

#### 3.18.3 Examples

```tsx
<Timeline
  events={[
    { id: "1", title: "Order Placed", description: "Your story has been received.", date: "Jul 10", time: "14:32", state: "completed" },
    { id: "2", title: "Formula Blending", description: "Rasa is creating your blend.", date: "Jul 11", time: "09:15", state: "active" },
    { id: "3", title: "Quality Check", date: "Jul 12", state: "future" },
    { id: "4", title: "Shipped", date: "Jul 13", state: "future" },
  ]}
/>
```

---

## 4. Organisms

### 4.1 NavigationBar

The primary site navigation, adapting for screen size and user authentication state.

#### 4.1.1 Props Interface

```typescript
interface NavigationBarProps {
  variant: 'public' | 'authenticated' | 'admin';
  transparent?: boolean;
  onSearchToggle?: () => void;
  onCartToggle?: () => void;
  cartItemCount?: number;
  notificationCount?: number;
  user?: {
    name: string;
    avatar?: string;
    initials: string;
    email: string;
  };
  onLogout?: () => void;
  className?: string;
  dataTestid?: string;
}
```

#### 4.1.2 Variants

**Public:**
- Logo (left), nav links (center), CTA buttons (right).
- Nav links: "Our Craft", "How AI Works", "Journal", "FAQ".
- CTA: "Start Your Story" (primary button), "Sign In" (text link).
- Transparent background on hero pages, solid `--color-cream` on scroll.

**Authenticated:**
- Logo (left), nav links (center), user menu (right).
- Nav links: "My Dashboard", "My Stories", "Orders", "Journal".
- User menu: avatar + dropdown (Profile, My Formulas, Settings, Sign Out).
- Cart icon with item count badge.
- Notification bell icon with count badge.

**Admin:**
- Logo (left), breadcrumb (center-left), quick actions (right).
- Nav links hidden (use sidebar instead).
- Quick actions: "New Formula" (button), settings gear icon.

#### 4.1.3 Scroll Behavior

- On pages where `transparent={true}`: background is transparent initially.
- On scroll > 50px: transition to solid `--color-cream` with `backdrop-filter: blur(12px)`.
- Transition: `all 300ms ease`.
- Box shadow appears on solid state: `0 1px 3px rgba(29,29,27,0.05)`.

#### 4.1.4 Mobile Behavior

- Hamburger icon replaces nav links on breakpoint `< lg`.
- Clicking hamburger opens a slide-in panel from the right.
- Panel is full-height, `width: min(320px, 80vw)`.
- Nav links stack vertically in the panel.
- CTA/avatar shown at the bottom of the panel.
- Backdrop overlay behind the panel (click to close).

#### 4.1.5 Accessibility

- `nav` with `aria-label="Main navigation"`.
- Hamburger button: `aria-expanded` toggles.
- Mobile panel: `role="dialog"`, focus trap when open.

---

### 4.2 HeroSection

The primary landing area for marketing pages.

#### 4.2.1 Props Interface

```typescript
interface HeroSectionProps {
  variant?: 'fullscreen' | 'full-width' | 'split';
  title: string;
  subtitle?: string;
  description?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  backgroundImage?: string;
  overlayOpacity?: number;  // 0-1
  textPosition?: 'center' | 'bottom-left';
  scrollIndicator?: boolean;
  parallax?: boolean;
  children?: React.ReactNode;
  className?: string;
  dataTestid?: string;
}
```

#### 4.2.2 Variants

**Fullscreen:**
- `min-height: 100vh`.
- Background image covers full viewport with overlay.
- Content centered vertically and horizontally.
- Scroll indicator chevron at bottom center.

**Full-width:**
- `min-height: 70vh` (or 80vh on desktop).
- Background image covers full width with overlay.
- Text at bottom-left with padding.
- No scroll indicator.

**Split:**
- Left half: text content (centered vertically).
- Right half: image or animation.
- 50/50 on desktop, stacked on mobile.

#### 4.2.3 Parallax

- When `parallax={true}`: background image moves at a slower rate than the foreground on scroll.
- Implemented via CSS `transform: translateY()` on scroll, or using `useScroll` from Framer Motion.
- Disabled on mobile (performance) and when `prefers-reduced-motion` is set.

#### 4.2.4 Examples

```tsx
<HeroSection
  variant="fullscreen"
  title="Discover the Scent of Your Story"
  subtitle="Historia Perfumery"
  description="Tell Rasa your story, and let AI craft a perfume that captures your essence."
  ctaPrimary={{ label: "Begin Your Journey", href: "/story/new" }}
  ctaSecondary={{ label: "Learn How It Works", href: "/how-it-works" }}
  backgroundImage="/images/hero-bg.jpg"
  scrollIndicator
  parallax
/>
```

---

### 4.3 FormulaPyramid

The visual representation of a perfume's fragrance pyramid (top, heart, base notes).

#### 4.3.1 Props Interface

```typescript
interface FormulaPyramidProps {
  notes: {
    top: NoteGroup;
    heart: NoteGroup;
    base: NoteGroup;
  };
  interactive?: boolean;
  animated?: boolean;
  className?: string;
  dataTestid?: string;
}

interface NoteGroup {
  name: string;
  notes: Note[];
  concentration: number; // 0-100
  color: string;
}

interface Note {
  name: string;
  description?: string;
  percentage: number;
  natural?: boolean;
}
```

#### 4.3.2 Visual Layout

**Desktop (horizontal bars):**
```
  Top Notes     ████████████████████░░░░  45%
  Heart Notes   ████████████████████████  65%
  Base Notes    ████████████████░░░░░░░░  35%
```

- Each row: label (left), horizontal bar (center), percentage (right).
- Bar colors derived from note group:
  - Top: `#D4B896` (warm amber)
  - Heart: `#B8A88A` (muted gold)
  - Base: `#7A7368` (stone)
- Bar height: 28px, border-radius: 4px.
- Bar fill animation: width animates from 0 to target over 1s (staggered: top 0ms, heart 200ms, base 400ms).

**Mobile (vertical):**
- Same concept but stacked vertically with full-width bars.
- Labels above bars instead of beside them.

#### 4.3.3 Interactive Mode

- Hovering over a note group highlights it and shows a tooltip with note details.
- Clicking a note group expands to show individual notes with their percentages.
- Individual notes displayed as small pills/badges within the expanded area.
- `interactive={true}` enables these hover/click behaviors.

#### 4.3.4 Accessibility

- Each bar is a `<button>` with `aria-label="Top Notes: 45% concentration. Click to view details."`.
- Expanded state: `aria-expanded="true"`.
- Individual notes list is `aria-live="polite"`.

#### 4.3.5 Examples

```tsx
<FormulaPyramid
  notes={{
    top: {
      name: "Top Notes",
      concentration: 45,
      color: "#D4B896",
      notes: [
        { name: "Bergamot", percentage: 25, description: "Bright, citrusy Italian bergamot" },
        { name: "Pink Pepper", percentage: 15, description: "Spicy, vibrant" },
        { name: "Neroli", percentage: 5, description: "Floral, honeyed" },
      ],
    },
    heart: {
      name: "Heart Notes",
      concentration: 65,
      color: "#B8A88A",
      notes: [
        { name: "Rose Absolute", percentage: 35, description: "Deep, velvety Bulgarian rose" },
        { name: "Jasmine", percentage: 20, description: "Rich, intoxicating" },
        { name: "Iris", percentage: 10, description: "Powdery, elegant" },
      ],
    },
    base: {
      name: "Base Notes",
      concentration: 35,
      color: "#7A7368",
      notes: [
        { name: "Cedarwood", percentage: 15, description: "Warm, woody" },
        { name: "Amber", percentage: 12, description: "Resinous, golden" },
        { name: "Musk", percentage: 8, description: "Soft, sensual" },
      ],
    },
  }}
  interactive
  animated
/>
```

---

### 4.4 ConversationView

The core AI conversation interface where users interact with Rasa.

#### 4.4.1 Props Interface

```typescript
interface ConversationViewProps {
  messages: Message[];
  isTyping?: boolean;
  onSendMessage: (text: string) => void;
  onSuggestionClick?: (suggestion: string) => void;
  suggestions?: string[];
  isLoading?: boolean;
  error?: string;
  onRetry?: () => void;
  maxLength?: number;
  className?: string;
  dataTestid?: string;
}

interface Message {
  id: string;
  role: 'rasa' | 'user';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
  metadata?: {
    emotion?: string;
    phase?: string;
    noteSuggestion?: Note[];
  };
}
```

#### 4.4.2 Layout

```
┌──────────────────────────────────┐
│  Header: Rasa avatar + name       │
├──────────────────────────────────┤
│  ┌─ Messages ───────────────────┐ │
│  │                              │ │
│  │  Rasa: Hello, I'm Rasa...    │ │
│  │  User: I want a perfume...   │ │
│  │  Rasa: Tell me more...       │ │
│  │  (typing indicator...)       │ │
│  │                              │ │
│  └──────────────────────────────┘ │
├──────────────────────────────────┤
│  [Suggestion chip] [Suggestion]  │
│  ┌──────────────────────────┐    │
│  │ Type your message... │ 📎│    │
│  └──────────────────────────┘    │
│         [Send]                   │
└──────────────────────────────────┘
```

#### 4.4.3 Message Display

**Rasa messages (left-aligned):**
- Avatar (Rasa's icon: an abstract floral/spiral symbol) top-left.
- Bubble: `--color-warm-stone` background, `--color-charcoal` text, `border-radius: 16px 16px 16px 4px`.
- Streaming text: characters appear one by one at ~30 chars/second.
- Typing indicator: three bouncing dots.
- Timestamp: `ui-xs`, `--color-stone`, bottom-right of bubble.

**User messages (right-aligned):**
- No avatar.
- Bubble: `--color-charcoal` background, `--color-cream` text, `border-radius: 16px 16px 4px 16px`.
- Timestamp: same as Rasa.

#### 4.4.4 Input Area

- Text input (controlled, character-limited).
- Send button: disabled when input is empty.
- Attach button (future: image upload for mood boards).
- Character count when approaching limit.
- Enter sends, Shift+Enter inserts newline.

#### 4.4.5 Suggestion Chips

- Horizontal scrollable row of pill buttons.
- Appear after Rasa messages with follow-up options.
- Clicking a chip sends that text as the user message.
- Keyboard: `ArrowLeft`/`ArrowRight` navigates chips, `Enter` selects.

#### 4.4.6 Auto-scroll

- Messages container auto-scrolls to the bottom on new messages.
- If user has scrolled up to read history, auto-scroll pauses.
- A "Scroll to bottom" button appears when user is scrolled up.

#### 4.4.7 Emotion-Free Communication

- Emoji input is blocked (filtered from input).
- Rasa never uses emojis in responses.
- All communication is text-only, maintaining a sophisticated tone.

#### 4.4.8 Conversation Phases

The conversation progresses through defined phases indicated by Rasa's metadata:

| Phase | Description | Message Count |
|---|---|---|
| `greeting` | Introduction, welcome | 1-2 |
| `story-invitation` | Ask user to share their story | 1-2 |
| `active-listening` | User shares, Rasa responds with empathy | 3-5 |
| `emotion-extraction` | Rasa identifies key emotions | 2-3 |
| `note-suggestion` | Rasa proposes note categories | 2-4 |
| `formula-drafting` | Rasa presents the AI-generated formula | 1-2 |
| `refinement` | User requests adjustments | 2-5 |
| `finalization` | Rasa presents the final formula | 1-2 |
| `closing` | Summary, next steps | 1-2 |

---

### 4.5 CheckoutForm

A multi-step checkout form with address, payment, and order review.

#### 4.5.1 Props Interface

```typescript
interface CheckoutFormProps {
  onComplete: (order: OrderData) => void;
  onStepChange?: (step: number) => void;
  initialData?: Partial<CheckoutData>;
  isProcessing?: boolean;
  error?: string;
  className?: string;
  dataTestid?: string;
}

interface CheckoutData {
  details: OrderDetails;
  shipping: ShippingAddress;
  payment: PaymentInfo;
  gift?: GiftOptions;
}

interface OrderDetails {
  formulaId: string;
  bottleSize: '30ml' | '50ml' | '100ml';
  quantity: number;
  engraving?: string;
  giftWrapping?: boolean;
}

interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
}

interface PaymentInfo {
  method: 'qris' | 'virtual-account' | 'credit-card' | 'e-wallet' | 'bank-transfer';
  // Method-specific fields
}

interface GiftOptions {
  recipientName: string;
  message: string;
  wrapType: 'standard' | 'premium';
  deliveryDate?: Date;
}
```

#### 4.5.2 Steps

**Step 1: Order Details**
- Formula name and story preview (read-only, from session).
- Bottle size selector (30ml / 50ml / 100ml) with pricing.
- Quantity selector (1-5).
- Engraving text input (max 30 characters, preview on bottle icon).
- Gift options expandable section:
  - Gift wrapping toggle.
  - Recipient name.
  - Personal message (max 200 characters).
  - Delivery date picker.

**Step 2: Shipping Address**
- Full name, phone, address fields.
- Country + province dropdowns (Indonesia-focused, with international option).
- Auto-fill from saved addresses if user is authenticated.
- Save address toggle for future purchases.

**Step 3: Payment**
- Payment method selection (Midtrans/Xendit integration).
  - QRIS: Generate QR code image.
  - Virtual Account: Show bank + VA number.
  - Credit Card: Card number, expiry, CVV (hosted field or iframe for PCI compliance).
  - E-Wallet: Redirect URL to GoPay/OVO/DANA/LinkAja.
  - Bank Transfer: Show account details.
- Order summary sidebar (sticky).

**Step 4: Review & Confirm**
- Full order summary: formula, size, quantity, engraving, gift details.
- Shipping address.
- Payment method.
- Total price breakdown (subtotal, shipping, tax, total).
- "Place Order" button (confirm with loading state).
- Terms acceptance checkbox.

#### 4.5.3 Validation

- Each step validates inline on field blur.
- Step navigation is blocked until the current step validates.
- Card fields use Stripe Elements or Midtrans iframe (no card data touches the server).
- Phone numbers validated for Indonesian format (`+62` or `08` prefix required for domestic).

#### 4.5.4 Accessibility

- Step indicator: `aria-label="Step {n} of 4: {step name}"`.
- Error messages: `aria-live="polite"`.
- Payment method selection: `role="radiogroup"`.

---

### 4.6 OrderTimeline

A vertical animated timeline for tracking order fulfillment status.

#### 4.6.1 Props Interface

```typescript
interface OrderTimelineProps {
  status: OrderStatus;
  events: OrderEvent[];
  estimatedDelivery?: string;
  className?: string;
  dataTestid?: string;
}

type OrderStatus =
  | 'pending'
  | 'story-reviewed'
  | 'formula-blending'
  | 'formula-approved'
  | 'ingredient-sourcing'
  | 'maceration'
  | 'quality-control'
  | 'bottling'
  | 'labeling'
  | 'packaging'
  | 'shipped'
  | 'delivered';

interface OrderEvent {
  status: OrderStatus;
  timestamp: string;
  description?: string;
  location?: string;
}
```

#### 4.6.2 Status Steps

| # | Status | Icon | Estimated Duration |
|---|---|---|---|
| 1 | Story Reviewed | Document text | 1-2 hours |
| 2 | Formula Blending | Flask | 24-48 hours |
| 3 | Formula Approved | Checkmark | Instant |
| 4 | Ingredient Sourcing | Leaf | 2-5 days |
| 5 | Maceration | Hourglass | 14-21 days |
| 6 | Quality Control | Shield | 1-2 days |
| 7 | Bottling | Bottle | 1 day |
| 8 | Labeling | Tag | 1 day |
| 9 | Packaging | Box | 1 day |
| 10 | Shipped | Truck | 3-7 days |
| 11 | Delivered | Home | - |

#### 4.6.3 Behavior

- Vertical timeline (see 3.18 Timeline) with status-specific icons.
- Current step: pulsing animation, `--color-charcoal` dot.
- Completed steps: green check overlay on dot.
- Future steps: hollow gray dots.
- Estimated delivery date shown as a callout card below the timeline.
- Clicking a completed step expands detail (timestamp, description, location if applicable).

#### 4.6.4 Accessibility

- `aria-label="Order tracking timeline"`.
- Current status: `aria-current="step"`.
- Expandable details: `aria-expanded`.

---

### 4.7 DashboardGrid

The main content area of the customer dashboard.

#### 4.7.1 Props Interface

```typescript
interface DashboardGridProps {
  user: User;
  stats: DashboardStats;
  recentStories: StorySummary[];
  activeOrders: OrderSummary[];
  quickActions: QuickAction[];
  isNewUser?: boolean;
  onAction: (action: string) => void;
  className?: string;
  dataTestid?: string;
}

interface DashboardStats {
  totalStories: number;
  completedFormulas: number;
  activeOrders: number;
  deliveredOrders: number;
  membershipTier?: 'classic' | 'atelier';
  rewardsPoints?: number;
}

interface StorySummary {
  id: string;
  title: string;
  status: 'draft' | 'completed' | 'ordered';
  date: string;
}

interface OrderSummary {
  id: string;
  formulaName: string;
  status: OrderStatus;
  date: string;
  eta?: string;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
}
```

#### 4.7.2 Layout

```
┌─ Welcome Banner ──────────────────────────┐
│  "Welcome back, Alexandra!"                │
│  "Your custom Midnight Rose is in blending"│
│  [View Order]                              │
└────────────────────────────────────────────┘

┌─ Stat Card ─┐ ┌─ Stat Card ───┐ ┌─ Stat Card ───┐
│ Stories: 12  │ │ Formulas: 8  │ │ Orders: 3     │
└──────────────┘ └───────────────┘ └───────────────┘

┌─ Recent Stories ────────────┐ ┌─ Quick Actions ────┐
│ Forest Walk  • Jul 10        │ │ [New Story]        │
│ Midnight Rose • Jul 5        │ │ [Reorder]          │
│ Ocean Breeze • Jun 28        │ │ [Gift Card]        │
│ [View All]                   │ │ [Refer Friend]     │
└──────────────────────────────┘ └────────────────────┘

┌─ Active Orders ────────────────────────────┐
│ Order #1234 — Midnight Rose                │
│ Status: Maceration (14 days remaining)     │
│ [Track Order]                              │
│                                            │
│ Order #1230 — Forest Walk                  │
│ Status: Shipped (est. Jul 15)              │
│ [Track Order]                              │
└────────────────────────────────────────────┘
```

#### 4.7.3 Welcome Banner

- **New user:** "Welcome to Historia! Start your first story to create your signature scent."
- **Returning user:** Personalized greeting with context (e.g., "Your Forest Walk is in maceration — 14 days to go!").
- Dismissible with X button (stores `hasDismissedWelcome` in localStorage).
- Background: subtle gradient using brand colors.

#### 4.7.4 Grid Responsiveness

- Desktop: 12-column grid. Banner: full width. Stats: 4 cols each. Stories: 7 cols. Quick actions: 5 cols. Orders: full width.
- Tablet (md): Stats: 6 cols each (2 rows). Stories + Quick actions: 6 cols each.
- Mobile (sm): All sections stack vertically, full width.

---

## 5. Templates

### 5.1 PageLayout

Standard page layout for marketing and content pages.

```
┌────────────────────────────────────────┐
│  NavigationBar (variant="public")       │
├────────────────────────────────────────┤
│                                        │
│  {children}                            │
│                                        │
├────────────────────────────────────────┤
│  Footer                                │
│  - Logo, tagline                       │
│  - Link columns (Craft, Journal, etc.) │
│  - Social icons                        │
│  - Newsletter signup                   │
│  - Legal links, copyright              │
└────────────────────────────────────────┘
```

Props: `children: React.ReactNode`.

---

### 5.2 DashboardLayout

Customer dashboard layout with sidebar.

```
┌────────────────────────────────────────┐
│  NavigationBar (variant="authenticated")│
├──────────┬─────────────────────────────┤
│ Sidebar  │  Main Content               │
│ - Logo   │  {children}                 │
│ - Nav:   │                             │
│   Home   │                             │
│  Stories │                             │
│  Orders  │                             │
│ Wishlist │                             │
│ Profile  │                             │
│ Settings │                             │
│          │                             │
│ - Logout │                             │
└──────────┴─────────────────────────────┘
```

- Sidebar: `width: 240px`, sticky, scrolls independently.
- Collapsible to icon-only on tablet (`width: 64px`), hidden on mobile (slide-in overlay).
- Main content: `flex: 1`, max-width 1200px, centered.
- Breadcrumb at top of main content.

---

### 5.3 AdminLayout

Admin panel layout.

```
┌────────────────────────────────────────┐
│ Topbar                                 │
│ Logo | Breadcrumb | Search | AdminMenu │
├──────────┬─────────────────────────────┤
│ Sidebar  │  Main Content               │
│ Overview │  {children}                 │
│ Orders   │                             │
│ Formulas │                             │
│ Products │                             │
│ Articles │                             │
│ Comments │                             │
│ Users    │                             │
│ Media    │                             │
│ Settings │                             │
└──────────┴─────────────────────────────┘
```

- Topbar: fixed height 56px, `z-index: 20`.
- Sidebar: `width: 260px`, scrollable, sticky.
- Main content: padding 24px-32px, max-width 1440px.

---

### 5.4 AuthLayout

Centered card layout for authentication pages.

```
┌────────────────────────────────────────┐
│                                        │
│        ┌──────────────────────┐        │
│        │                      │        │
│        │   Logo               │        │
│        │   {children}         │        │
│        │                      │        │
│        └──────────────────────┘        │
│                                        │
└────────────────────────────────────────┘
```

- Background: `--color-cream` or a subtle pattern/gradient.
- Card: centered, `width: min(440px, 90vw)`, background white, shadow `lg`, padding 40px.
- Logo centered at top of card.
- No navigation bar (to minimize distractions during auth flow).
- Links to other auth pages (e.g., "Don't have an account? Sign up") below the card.

---

### 5.5 StoryLayout

Minimal layout for the AI conversation experience, with no distractions.

```
┌────────────────────────────────────────┐
│  Minimal Header: Logo + X (close)      │
├────────────────────────────────────────┤
│                                        │
│  ConversationView (full-height)        │
│                                        │
└────────────────────────────────────────┘
```

- No footer, no sidebar, no nav links.
- Minimal header: only logo (link to dashboard) and X/close button (confirm exit).
- Background: `--color-cream`.
- Designed to immerse the user in the conversation with Rasa.

---

## 6. Usage Guidelines

### 6.1 Import Patterns

```typescript
// Atoms
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Typography } from '@/components/ui/typography';
import { Image } from '@/components/ui/image';
import { Skeleton } from '@/components/ui/skeleton';

// Molecules
import { Card } from '@/components/molecules/card';
import { FormField } from '@/components/molecules/form-field';
import { SearchBar } from '@/components/molecules/search-bar';
import { Toast } from '@/components/molecules/toast';

// Organisms
import { NavigationBar } from '@/components/organisms/navigation-bar';
import { HeroSection } from '@/components/organisms/hero-section';
import { ConversationView } from '@/components/organisms/conversation-view';
```

### 6.2 Props Interface Conventions

1. Always export the props interface for consumer use.
2. Use `interface` over `type` for component props.
3. Mark all optional props with `?`.
4. Provide sensible defaults via destructuring.
5. Use `React.ReactNode` for children and content slots.
6. Include `className?: string` for style customization.
7. Include `dataTestid?: string` for testing.

```typescript
// Good
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  dataTestid?: string;
}

export function Button({ variant = 'primary', size = 'md', children, className, dataTestid }: ButtonProps) {
  // ...
}
```

### 6.3 Compound Components Pattern

For complex molecules (e.g., Table, DropdownMenu), use the compound components pattern to provide flexibility:

```typescript
// Usage
<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {data.map(item => (
      <Table.Row key={item.id}>
        <Table.Cell>{item.name}</Table.Cell>
        <Table.Cell><Badge>{item.status}</Badge></Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table>
```

### 6.4 `forwardRef`

All interactive atoms (Button, Input) must forward refs to allow parent-controlled focus:

```typescript
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button ref={ref} className={buttonVariants({ variant, size })} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
```

### 6.5 TypeScript Generics

Use generics for components that work with arbitrary data types:

```typescript
// Table accepts generic row type
interface TableProps<T extends Record<string, any>> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: keyof T;
}

export function Table<T extends Record<string, any>>({ columns, data, rowKey }: TableProps<T>) {
  // ...
}

// Usage — TypeScript infers the type
<Table
  columns={[...]}
  data={formulas}  // Formula[]
  rowKey="id"
/>
```

### 6.6 Styling Strategy

- All components use Tailwind CSS with `twMerge` (via `clsx` or `tailwind-merge`) for class merging.
- Variant classes are managed through `cva` (class-variance-authority).
- Component-level styles are co-located in the component file (no separate CSS files for atoms/molecules).
- Organisms may have a co-located `.css` file if they require complex animations or third-party overrides.
- All custom properties (design tokens) are consumed via Tailwind's `theme()` function or inline CSS variables.

### 6.7 Testing Data Attributes

- Every component accepts `dataTestid?: string`.
- The value is applied as `data-testid={dataTestid}` on the outermost element.
- In tests, prefer querying by `data-testid` only for dynamic elements (list items, generated content). Use `getByRole` and `getByLabelText` for static elements.

### 6.8 Performance Considerations

- Lazy load organisms and templates using `next/dynamic` with `ssr: true` (default) for above-the-fold content and `ssr: false` for below-the-fold.
- Memoize large computed props with `useMemo`.
- Use `React.memo` on heavy molecules (Table, Card) that receive stable props.
- Avoid inline function definitions in render for components that re-render frequently.
- Use `next/image` with proper `priority` and `lazy` attributes for optimal Core Web Vitals.

---

> **Document Maintainers:** Frontend Engineering Team  
> **Review Cadence:** Monthly, aligned with sprint reviews  
> **Change Process:** Submit PR with updated component props and visual specs. Must be approved by lead engineer and lead designer.

---

*End of Component Library Document*
