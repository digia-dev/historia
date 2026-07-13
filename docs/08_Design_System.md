# HISTORIA PERFUMERY
## Enterprise Design System â€” Complete Component & Token Architecture

---

> **Creator's Note:** This document defines the complete reusable design system
> for the Historia ecosystem. Every component, every token, every variant, every
> state. This is the single source of truth for designers and engineers.
> Multiple design teams can work simultaneously without inconsistency.

---

## 1. EXECUTIVE SUMMARY

The Historia Design System is a token-based, atomic design methodology
framework built to support a premium luxury digital ecosystem. It spans
website, customer portal, CMS, admin dashboard, AI conversation interface,
and future mobile applications.

**System Principles:**
- Token-first: Every visual property is a token
- Accessibility by default: WCAG 2.1 AA minimum
- Motion has purpose: No decorative animation
- Consistency over creativity: Reuse before create
- All states designed: Every component has every state defined

**System Coverage:**
- Design tokens: 12 categories, 180+ tokens
- Atomic components: 50+ atoms, 30+ molecules, 20+ organisms
- Component states: 13 defined states per component
- Figma library: 14 pages, 4 libraries
- Accessibility: AA compliant, AAA where practical

---

## 2. DESIGN PHILOSOPHY

### Token-First Architecture

Every visual property â€” color, spacing, typography, shadow, animation â€”
is defined as a token. Tokens are the single source of truth. Designers
use tokens, never hard-coded values. Tokens flow from design to code
with exact parity.

### Atomic Design Methodology

```
Atoms      â†’ Button, Input, Icon, Label, Badge
Molecules  â†’ Form Field, Card, Table Row, Search Bar
Organisms  â†’ Navigation, Chat Container, Checkout Form
Templates  â†’ Page Layouts (defined in UX Blueprint)
Pages      â†’ Instances (defined in UI stage)
```

### Consistency Over Creativity

The design system exists to enforce consistency. Creativity belongs in
content, photography, and brand expression â€” not in component variations.
Use existing components before creating new ones.

### All States Are Designed

Every component must define: default, hover, focused, pressed, active,
selected, disabled, loading, error, success, empty, offline, archived.
If a state is not applicable, document why.

---

## 3. DESIGN TOKENS

### 3.1 Color Tokens

```css
/* Background Tokens */
--color-bg-primary:            #F6F2EC
--color-bg-secondary:          #EFE8DE
--color-bg-tertiary:           #E8E1D8
--color-bg-elevated:           #FFFFFF
--color-bg-inverse:            #26231F
--color-bg-overlay:            rgba(29, 29, 27, 0.4)
--color-bg-glass:              rgba(246, 242, 236, 0.15)
--color-bg-glass-border:       rgba(221, 212, 198, 0.3)

/* Text Tokens */
--color-text-primary:          #1D1D1B
--color-text-secondary:        #7A7368
--color-text-tertiary:         #A39A8E
--color-text-inverse:          #F6F2EC
--color-text-disabled:         #C9BFAE
--color-text-on-accent:        #FFFFFF

/* Border Tokens */
--color-border-default:        #DDD4C6
--color-border-hover:          #C9BFAE
--color-border-focus:          #C4A67D
--color-border-selected:       #26231F
--color-border-disabled:       #E8E1D8
--color-border-error:          #B86C6C
--color-border-success:        #8BA888

/* Interactive Tokens */
--color-interactive-primary:       #26231F
--color-interactive-primary-hover: #1A1816
--color-interactive-primary-text:  #F6F2EC
--color-interactive-secondary:     transparent
--color-interactive-secondary-border: #DDD4C6
--color-interactive-ghost:         transparent
--color-interactive-ghost-hover:   #E8E1D8

/* Semantic Tokens */
--color-semantic-success:      #8BA888
--color-semantic-success-bg:   rgba(139, 168, 136, 0.1)
--color-semantic-warning:      #C4A46C
--color-semantic-warning-bg:   rgba(196, 164, 108, 0.1)
--color-semantic-error:        #B86C6C
--color-semantic-error-bg:     rgba(184, 108, 108, 0.1)
--color-semantic-info:         #7A9DB5
--color-semantic-info-bg:      rgba(122, 157, 181, 0.1)

/* Accent Tokens (Use Sparingly - <5% of UI) */
--color-accent-amber:          #C4A67D
--color-accent-clay:           #B8956A
--color-accent-sage:           #8BA888
--color-accent-dusty-rose:     #B86C6C
--color-accent-ochre:          #C4A46C
--color-accent-powder-blue:    #7A9DB5

/* Chart Tokens */
--color-chart-1:               #26231F
--color-chart-2:               #7A7368
--color-chart-3:               #C4A67D
--color-chart-4:               #8BA888
--color-chart-5:               #B8956A
--color-chart-6:               #A39A8E
--color-chart-7:               #DDD4C6

/* Tag & Badge Tokens */
--color-tag-default:           #E8E1D8
--color-tag-success:           rgba(139, 168, 136, 0.15)
--color-tag-warning:           rgba(196, 164, 108, 0.15)
--color-tag-error:             rgba(184, 108, 108, 0.15)
--color-tag-info:              rgba(122, 157, 181, 0.15)
--color-tag-text:              #1D1D1B
```

### 3.2 Typography Tokens

```css
/* Font Families */
--font-family-display:         'IvyPresto Display', 'Canela', 'Cormorant Garamond', Georgia, serif
--font-family-heading:         'IvyPresto', 'Canela', 'Cormorant Garamond', Georgia, serif
--font-family-body:            'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
--font-family-ui:              'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
--font-family-mono:            'JetBrains Mono', 'SF Mono', 'Fira Code', monospace
--font-family-editorial:       'Cormorant Garamond', Georgia, serif

/* Type Scale â€” Display */
--font-size-display-xxl:       96px     /* Hero titles */
--font-size-display-xl:        80px     /* Section hero */
--font-size-display-lg:        64px     /* Page titles */
--font-size-display-md:        48px     /* Major section headers */

/* Type Scale â€” Heading */
--font-size-heading-xl:        40px     /* Section headers */
--font-size-heading-lg:        32px     /* Sub-section headers */
--font-size-heading-md:        28px     /* Card titles */
--font-size-heading-sm:        24px     /* Component headers */
--font-size-heading-xs:        20px     /* Small headers */

/* Type Scale â€” Body */
--font-size-body-xl:           20px     /* Large body / lead text */
--font-size-body-lg:           18px     /* Article body */
--font-size-body-md:           16px     /* Default body */
--font-size-body-sm:           14px     /* Small body / metadata */
--font-size-body-xs:           12px     /* Captions / footnotes */

/* Type Scale â€” UI */
--font-size-ui-lg:             16px     /* Large buttons, inputs */
--font-size-ui-md:             14px     /* Default buttons, navigation */
--font-size-ui-sm:             12px     /* Small labels, badges */
--font-size-ui-xs:             11px     /* Legal, tiny captions */

/* Line Heights */
--line-height-tight:           1.0      /* Display text */
--line-height-compact:         1.15     /* Headings */
--line-height-normal:          1.4      /* UI text */
--line-height-relaxed:         1.6      /* Body text */
--line-height-loose:           1.8      /* Editorial text */

/* Letter Spacing */
--letter-spacing-tight:        -0.02em  /* Display XXL/XL */
--letter-spacing-compact:      -0.01em  /* Display LG */
--letter-spacing-normal:       0         /* Most text */
--letter-spacing-wide:         +0.02em  /* Labels, captions */
--letter-spacing-wider:        +0.05em  /* All-caps, overline */
```

### 3.3 Spacing Tokens

```css
--spacing-2:                    2px      /* Micro adjustments */
--spacing-4:                    4px      /* Tight spacing */
--spacing-8:                    8px      /* Base unit */
--spacing-12:                   12px     /* Element spacing */
--spacing-16:                   16px     /* Body spacing */
--spacing-20:                   20px     /* Slightly larger */
--spacing-24:                   24px     /* Section spacing */
--spacing-32:                   32px     /* Between components */
--spacing-40:                   40px     /* Large component spacing */
--spacing-48:                   48px     /* Section separation */
--spacing-64:                   64px     /* Major sections */
--spacing-80:                   80px     /* Page sections (mobile) */
--spacing-96:                   96px     /* Page sections (desktop) */
--spacing-128:                  128px    /* Hero spacing */
--spacing-160:                  160px    /* Extraordinary spacing */
```

### 3.4 Radius Tokens

```css
--radius-none:                  0px      /* Sharp corners */
--radius-sm:                    2px      /* Subtle rounding */
--radius-md:                    4px      /* Default card rounding */
--radius-lg:                    8px      /* Button rounding */
--radius-xl:                    12px     /* Modal rounding */
--radius-2xl:                   16px     /* Chat bubble rounding */
--radius-full:                   9999px  /* Pill / tag rounding */
```

### 3.5 Border Tokens

```css
--border-width-none:            0px
--border-width-thin:            1px
--border-width-medium:          2px
--border-width-thick:           3px
```

### 3.6 Shadow Tokens

```css
--shadow-none:                  none
--shadow-sm:                    0 2px 8px rgba(38, 35, 31, 0.04)
--shadow-md:                    0 4px 16px rgba(38, 35, 31, 0.06)
--shadow-lg:                    0 8px 32px rgba(38, 35, 31, 0.08)
--shadow-xl:                    0 16px 48px rgba(38, 35, 31, 0.10)
--shadow-2xl:                   0 24px 64px rgba(38, 35, 31, 0.12)
--shadow-button:                0 2px 4px rgba(38, 35, 31, 0.08)
--shadow-button-pressed:        0 1px 2px rgba(38, 35, 31, 0.12)
--shadow-card-hover:            0 8px 24px rgba(38, 35, 31, 0.08)
--shadow-modal:                 0 24px 80px rgba(38, 35, 31, 0.15)
```

### 3.7 Opacity Tokens

```css
--opacity-0:                    0
--opacity-10:                   0.1
--opacity-20:                   0.2
--opacity-40:                   0.4
--opacity-60:                   0.6
--opacity-80:                   0.8
--opacity-100:                  1
```

### 3.8 Blur Tokens

```css
--blur-sm:                      4px      /* Subtle glass */
--blur-md:                      8px      /* Standard glass */
--blur-lg:                      16px     /* Heavy glass */
--blur-xl:                      24px     /* Maximum blur */
```

### 3.9 Animation Tokens

```css
/* Duration */
--duration-instant:             0ms
--duration-faster:              100ms
--duration-fast:                200ms
--duration-normal:              300ms
--duration-slow:                500ms
--duration-slide:               600ms
--duration-reveal:              800ms
--duration-hero:                1200ms
--duration-conversation-pause:  1200ms

/* Easing */
--easing-linear:                linear
--easing-in:                    cubic-bezier(0.4, 0, 1, 1)
--easing-out:                   cubic-bezier(0, 0, 0.2, 1)
--easing-in-out:                cubic-bezier(0.4, 0, 0.2, 1)
--easing-spring:                cubic-bezier(0.34, 1.56, 0.64, 1)
--easing-natural:               cubic-bezier(0.22, 1, 0.36, 1)
--easing-slow-out:              cubic-bezier(0.16, 1, 0.3, 1)

/* Delay */
--delay-none:                   0ms
--delay-xs:                     80ms     /* Stagger offset */
--delay-sm:                     120ms    /* Card stagger */
--delay-md:                     200ms    /* Section stagger */
--delay-lg:                     400ms    /* Page transition */
```

### 3.10 Z-Index Tokens

```css
--z-base:                       0
--z-dropdown:                   100
--z-sticky:                     200
--z-navbar:                     300
--z-drawer:                     400
--z-modal-backdrop:             500
--z-modal:                      600
--z-toast:                      700
--z-tooltip:                    800
--z-loader:                     900
```

### 3.11 Grid Tokens

```css
--grid-columns:                 12
--grid-gutter:                  24px
--grid-margin-desktop:          96px
--grid-margin-tablet:           48px
--grid-margin-mobile:           24px
--container-max:                1600px
--container-content:            1280px
--container-narrow:             720px
--container-editorial:          680px
```

### 3.12 Breakpoint Tokens

```css
--breakpoint-mobile:            480px
--breakpoint-tablet:            768px
--breakpoint-desktop:           1024px
--breakpoint-wide:              1440px
--breakpoint-ultra-wide:        1920px
```

### 3.13 Elevation Tokens

```css
--elevation-0:                  0         /* Flat surface */
--elevation-1:                  1         /* Resting card */
--elevation-2:                  2         /* Hovered card */
--elevation-3:                  3         /* Dropdown, FAB */
--elevation-4:                  4         /* Modal, drawer */
--elevation-5:                  5         /* Toast, tooltip */
```

### 3.14 Icon Tokens

```css
--icon-size-xs:                 16px     /* Inline, badges */
--icon-size-sm:                 20px     /* Small UI elements */
--icon-size-md:                 24px     /* Default icon size */
--icon-size-lg:                 32px     /* Feature icons */
--icon-size-xl:                 48px     /* Hero icons */
--icon-stroke-weight:           1.5px    /* Line icons */
--icon-corner-radius:           1px      /* Corner rounding */


---

## 4. TYPOGRAPHY SYSTEM

### 4.1 Type Scale with All Properties

```
Token                | Font Family | Weight | Size  | Line H | Letter S | Usage
---------------------|-------------|--------|-------|--------|----------|------------------
display-xxl          | IvyPresto   | 300    | 96px  | 1.0    | -0.02em  | Hero titles
display-xl           | IvyPresto   | 300    | 80px  | 1.0    | -0.02em  | Section hero
display-lg           | IvyPresto   | 300    | 64px  | 1.05   | -0.01em  | Page titles
display-md           | IvyPresto   | 300    | 48px  | 1.1    | 0        | Major sections

heading-xl           | IvyPresto   | 400    | 40px  | 1.1    | 0        | Section headers
heading-lg           | IvyPresto   | 400    | 32px  | 1.15   | +0.01em  | Sub-sections
heading-md           | IvyPresto   | 500    | 28px  | 1.2    | +0.01em  | Card titles
heading-sm           | IvyPresto   | 500    | 24px  | 1.25   | +0.02em  | Component headers
heading-xs           | IvyPresto   | 500    | 20px  | 1.3    | +0.02em  | Small headers

body-xl              | Inter       | 300    | 20px  | 1.6    | 0        | Lead text
body-lg              | Inter       | 300    | 18px  | 1.6    | 0        | Article body
body-md              | Inter       | 400    | 16px  | 1.5    | 0        | Default body
body-sm              | Inter       | 400    | 14px  | 1.4    | +0.01em  | Metadata
body-xs              | Inter       | 500    | 12px  | 1.3    | +0.02em  | Captions

ui-lg                | Inter       | 500    | 16px  | 1      | +0.01em  | Large buttons
ui-md                | Inter       | 500    | 14px  | 1      | +0.02em  | Default buttons, nav
ui-sm                | Inter       | 500    | 12px  | 1      | +0.03em  | Small labels, badges
ui-xs                | Inter       | 600    | 11px  | 1.2    | +0.04em  | Legal, tiny caps

label                | Inter       | 500    | 13px  | 1      | +0.02em  | Form labels
caption              | Inter       | 400    | 12px  | 1.3    | 0        | Image captions
overline             | Inter       | 600    | 11px  | 1.2    | +0.08em  | Section overline (all caps)

button-primary       | Inter       | 500    | 15px  | 1      | +0.02em  | Primary button
button-secondary     | Inter       | 400    | 14px  | 1      | +0.02em  | Secondary button
button-ghost         | Inter       | 400    | 14px  | 1      | +0.01em  | Ghost button
link                 | Inter       | 400    | 16px  | 1      | 0        | Inline links

quote                | Cormorant   | 300i   | 24px  | 1.5    | +0.01em  | Pull quotes
editorial-title      | IvyPresto   | 300    | 40px  | 1.1    | -0.01em  | Journal article titles
editorial-body       | Cormorant   | 400    | 18px  | 1.6    | 0        | Journal article body

mono                 | JetBrains   | 400    | 14px  | 1.4    | +0.01em  | Code, data displays
```

### 4.2 Typography Usage Rules

1. **Display & Heading** â€” IvyPresto. Never use for body text. Display weights
   are Light (300), headings are Regular (400) or Medium (500).

2. **Body** â€” Inter. Light (300) for editorial/long-form, Regular (400) for
   UI body text. Never use serif for UI body.

3. **UI Elements** â€” Inter Medium (500). Consistent weight for all interactive
   elements. Never use serif for buttons, labels, navigation.

4. **Editorial** â€” Cormorant Garamond for journal articles and long-form
   reading. Pair with IvyPresto editorial titles.

5. **All-caps** â€” Limited to overline, badges, and legal. Tracking +0.08em
   minimum. Never use all-caps for body text.

6. **Responsive scaling** â€” Hero text scales down on mobile (96px -> 48px).
   Body text remains 16px minimum everywhere.

8. **Indonesian language support** — All UI text uses Indonesian (id-ID).
   Display and heading fonts (IvyPresto) must render Latin diacritics correctly
   (é, è, ê, ë, ü, ñ, ç). Ensure correct kerning for accented characters.
   Use `lang="id"` on all pages. Date format DD/MM/YYYY. Currency Rp with
   Indonesian number formatting (Rp1.000.000,00).

7. **Line length** â€” Body text max-width: 680px (optimal reading). UI text
   no max-width constraint.

---

## 5. COLOR SYSTEM

### 5.1 Complete Color Token Map

```
Category     | Token                     | Hex          | Usage
-------------|---------------------------|--------------|-----------------------------
Background   | bg-primary                | #F6F2EC      | Page backgrounds
Background   | bg-secondary              | #EFE8DE      | Card backgrounds, sections
Background   | bg-tertiary               | #E8E1D8      | Hovered containers, active
Background   | bg-elevated               | #FFFFFF      | Modals, dropdowns, overlays
Background   | bg-inverse                | #26231F      | Dark sections, hero overlays
Background   | bg-overlay                | rgba(29,29,27,0.4) | Modal backdrops
Background   | bg-glass                  | rgba(246,242,236,0.15) | Frosted glass
Background   | bg-glass-border           | rgba(221,212,198,0.3) | Glass panel borders

Text         | text-primary              | #1D1D1B      | Headings, body, main content
Text         | text-secondary            | #7A7368      | Labels, captions, metadata
Text         | text-tertiary             | #A39A8E      | Placeholders, disabled text
Text         | text-inverse              | #F6F2EC      | Text on dark backgrounds
Text         | text-disabled             | #C9BFAE      | Disabled elements
Text         | text-on-accent            | #FFFFFF      | Text on accent-colored bg

Border       | border-default            | #DDD4C6      | Default borders, dividers
Border       | border-hover              | #C9BFAE      | Hovered borders
Border       | border-focus              | #C4A67D      | Focus rings
Border       | border-selected           | #26231F      | Selected/active borders
Border       | border-disabled           | #E8E1D8      | Disabled borders
Border       | border-error              | #B86C6C      | Error state borders
Border       | border-success            | #8BA888      | Success state borders

Interactive  | interactive-primary          | #26231F   | Primary button bg
Interactive  | interactive-primary-hover    | #1A1816   | Primary button hover
Interactive  | interactive-primary-text     | #F6F2EC   | Primary button text
Interactive  | interactive-secondary       | transparent | Secondary button bg
Interactive  | interactive-secondary-border | #DDD4C6   | Secondary button border
Interactive  | interactive-ghost-hover      | #E8E1D8   | Ghost button hover bg

Semantic     | semantic-success           | #8BA888      | Success indicators
Semantic     | semantic-success-bg        | rgba(139,168,136,0.1) | Success backgrounds
Semantic     | semantic-warning           | #C4A46C      | Warning indicators
Semantic     | semantic-warning-bg        | rgba(196,164,108,0.1) | Warning backgrounds
Semantic     | semantic-error             | #B86C6C      | Error indicators
Semantic     | semantic-error-bg          | rgba(184,108,108,0.1) | Error backgrounds
Semantic     | semantic-info              | #7A9DB5      | Info indicators
Semantic     | semantic-info-bg           | rgba(122,157,181,0.1) | Info backgrounds

Accent       | accent-amber               | #C4A67D      | Highlights, ratings
Accent       | accent-clay                | #B8956A      | Progress, earth tones
Accent       | accent-sage                | #8BA888      | Natural confirmation
Accent       | accent-dusty-rose          | #B86C6C      | Gentle errors
Accent       | accent-ochre               | #C4A46C      | Warm warnings
Accent       | accent-powder-blue         | #7A9DB5      | Calm information
```

### 5.2 Color Usage Rules

1. **Never use pure black (#000000).** Text is always #1D1D1B.
2. **Never use pure white as a background.** bg-primary (#F6F2EC) is the
   foundation. White (#FFFFFF) is only for elevated surfaces (modals, cards).
3. **Accent colors cover <5% of any screen.** They are highlights, not themes.
4. **Gradients are not allowed.** Every color block is solid.
5. **Dark mode will not be offered.** The brand's warmth exists in light.
6. **Text on accent backgrounds** uses color-on-accent (#FFFFFF).
7. **Error states use dusty-rose, not red.** Red is aggressive.
8. **Color is never the only indicator of state.** Always pair with icon/text.


---

## 6. GRID SYSTEM

### 6.1 Breakpoint Definitions

```
Name        | Min Width | Max Width | Columns | Gutter | Margin
------------|-----------|-----------|---------|--------|---------
Mobile      | 0         | 479px     | 4       | 16px   | 16px
Mobile-Large| 480px     | 767px     | 4       | 16px   | 24px
Tablet      | 768px     | 1023px    | 8       | 24px   | 32px
Desktop     | 1024px    | 1439px    | 12      | 24px   | 48px
Wide        | 1440px    | 1919px    | 12      | 24px   | 96px
Ultra-Wide  | 1920px+   | -         | 12      | 24px   | auto (centered, max 1600px)
```

### 6.2 Container Sizes

```
Container Type  | Max Width | Usage
----------------|-----------|-------------------------------
Full            | 100%      | Hero sections, full-bleed images
Content         | 1280px    | Default page content
Narrow          | 720px     | Conversation, formula detail
Editorial       | 680px     | Journal articles, reading
Sidebar         | 320px     | Side panels (CMS, profile)
```

### 6.3 Grid Usage Rules

1. All content aligns to the grid. No pixel pushing.
2. Content starts and ends on grid columns (not in gutters).
3. Hero sections can be full-bleed (ignore container, align text to grid).
4. Cards in a grid span column multiples (3 col, 4 col, 6 col, 12 col).
5. Never span fractional columns (always full column count).
6. On mobile, 4-column grid. Cards span 2 columns or 4 columns.
7. On tablet, 8-column grid. Cards span 4 columns or 8 columns.

---

## 7. COMPONENT LIBRARY â€” ATOMS

### 7.1 Button

```
Atomic Level: Atom
Description: Primary action trigger. 9 variants, 6 states, 3 sizes.

VARIANT TABLE:

Variant      | Container  | Border     | Text        | Hover          | Pressed
-------------|------------|------------|-------------|----------------|----------------
primary      | #26231F    | none       | #F6F2EC     | #1A1816        | scale 0.97
secondary    | transparent| 1px #DDD4C6| #1D1D1B     | bg #E8E1D8     | scale 0.97
ghost        | transparent| none       | #1D1D1B     | bg #E8E1D8     | scale 0.97
outline      | transparent| 1px #1D1D1B| #1D1D1B     | bg #26231F, text #F6F2EC | scale 0.97
icon         | transparent| none       | â€”           | bg #E8E1D8     | scale 0.97
floating     | #26231F    | none       | #F6F2EC     | #1A1816        | scale 0.95
loading      | #26231F    | none       | #F6F2EC     | disabled       | spinner shown
split        | primary + dropdown arrow | â€”       | per variant    | dropdown opens
dropdown     | transparent| none       | #1D1D1B     | bg #E8E1D8     | menu opens

SIZES:
  sm: padding 8px 16px, font ui-sm, height 32px
  md: padding 12px 24px, font button-primary, height 44px
  lg: padding 16px 32px, font ui-lg, height 52px

STATES (all variants):
  default:    As defined in variant table
  hover:      As defined in variant table
  focused:    +2px ring, 4px offset, #C4A67D at 50% opacity
  pressed:    scale(0.97) transform, no text color change
  disabled:   opacity 0.5, cursor not-allowed, no hover
  loading:    Show spinner, disable interaction, text changes to "Memproses..."

PROPS:
  variant: primary | secondary | ghost | outline | icon | floating | loading | split | dropdown
  size: sm | md | lg
  state: default | hover | focused | pressed | disabled | loading
  fullWidth: boolean
  icon: icon name (optional, icon + text, icon only for icon variant)
  loadingText: string (default: "Memproses...")

ACCESSIBILITY:
  - role="button" or <button> element
  - aria-label for icon-only buttons
  - disabled attribute for disabled state
  - Focus visible ring, never remove outline
  - Minimum touch target 44x44px

DO NOT:
  - Use primary button for destructive actions (use secondary + red text)
  - Use more than one primary button per section
  - Disable a button without explaining why (use disabled + tooltip)
  - Use loading state for forms without validation
```

### 7.2 Input

```
Atomic Level: Atom
Description: Text input field. 18 variants, 6 states.

BASE TOKENS:
  height: 44px (md)
  padding: 12px 16px
  border: 1px solid border-default
  border-radius: radius-md (4px)
  background: bg-primary
  text: body-md, color text-primary
  placeholder: text-tertiary

VARIANTS:
  text, textarea, search, password, otp, phone, currency, date,
  time, upload, dropdown, autocomplete, multiselect, checkbox,
  radio, toggle, slider, color-picker, file-upload

STATES (for text input):
  default:    border-default, bg-primary
  hover:      border-hover
  focused:    border-focus, +2px ring #C4A67D 50%
  filled:     border-default (same as default)
  error:      border-error, error message below
  disabled:   bg-secondary, opacity 0.5, cursor not-allowed
  success:    border-success, subtle check icon (optional)

PROPS:
  variant: See variants above
  state: default | hover | focused | error | disabled | success
  label: string (required, visible above input)
  placeholder: string
  helperText: string (below input)
  errorText: string (below input, red)
  required: boolean (adds aria-required + asterisk)
  disabled: boolean
  fullWidth: boolean
  maxLength: number (shows character count)
  icon: icon name (prefix icon, optional)

SPECIAL VARIANTS:

  textarea:
    min-height: 88px (2 lines)
    resize: vertical only, max 6 lines
    character count in bottom right

  search:
    prefix search icon
    clear button appears when content
    autofocus on open

  password:
    toggle visibility icon (eye)
    never show password by default

  otp:
    6 individual digit inputs
    auto-advance on input
    paste support (6 digits)

  phone:
    prefix country code selector
    auto-format as user types

  currency:
    prefix currency symbol
    numeric keyboard on mobile
    auto-format with commas

  dropdown:
    chevron icon right
    options panel below (molecule)
    searchable if >8 options

  toggle:
    pill shape, 44x24px
    smooth slide animation 0.2s
    on: bg interactive-primary
    off: bg border-default

  checkbox:
    square 20x20px, radius 2px
    checked: bg interactive-primary
    indeterminate: horizontal line
    label right-aligned

  radio:
    circle 20x20px
    selected: filled center 10px
    label right-aligned
```

### 7.3 Badge

```
Atomic Level: Atom
Description: Status indicator. 4 variants, 3 sizes.

VARIANTS:
  default: bg tag-default, text text-primary
  success: bg tag-success, text semantic-success
  warning: bg tag-warning, text semantic-warning
  error:   bg tag-error, text semantic-error
  info:    bg tag-info, text semantic-info

SIZES:
  sm: font ui-xs, padding 2px 8px, height 18px
  md: font ui-sm, padding 4px 12px, height 22px
  lg: font ui-md, padding 6px 16px, height 28px

SHAPE: pill shape (radius-full)

PROPS:
  variant: default | success | warning | error | info
  size: sm | md | lg
  dot: boolean (adds colored dot before text)
  removable: boolean (adds close button, triggers onRemove)
```

### 7.4 Tag

```
Atomic Level: Atom
Description: Filterable label. 4 variants, 2 sizes.

VARIANTS: Same as Badge
SIZES: sm, md (same as Badge)

DIFFERENCE FROM BADGE:
  Tags are interactive (clickable, removable)
  Tags are used for filtering, categorization
  Tags have hover state (darken slightly)

PROPS:
  variant: default | success | warning | error | info
  size: sm | md
  removable: boolean (shows X icon)
  selected: boolean (fills background)
  onRemove: callback
  onClick: callback
```

### 7.5 Avatar

```
Atomic Level: Atom
Description: User representation. 3 sizes, 3 types.

TYPES:
  image: Photo with cover-fit, radius-full
  initials: User initials (2 chars max), auto-color from name hash
  anonymous: Default silhouette icon

SIZES:
  sm: 32x32px, font ui-sm
  md: 40x40px, font ui-md
  lg: 48x48px, font body-lg
  xl: 64x64px, font heading-sm (profile page)

PROPS:
  type: image | initials | anonymous
  size: sm | md | lg | xl
  src: string (for image type)
  name: string (for initials type)
  status: online | away | offline (shows status dot, optional)
  onClick: callback
```

### 7.6 Divider

```
Atomic Level: Atom
Description: Visual separator. 2 variants.

VARIANTS:
  horizontal: 1px solid border-default, width 80% max, centered
  vertical: 1px solid border-default, height 24px, centered

PROPS:
  variant: horizontal | vertical
  label: string (optional, center label for horizontal)
  spacing: sm | md | lg (top/bottom margin)
```

### 7.7 Spinner

```
Atomic Level: Atom
Description: Loading indicator. 3 sizes.

SIZES:
  sm: 16x16px, stroke 2px
  md: 24x24px, stroke 2.5px
  lg: 32x32px, stroke 3px

ANIMATION:
  rotate 360 degrees, duration 1.5s, easing linear
  color: interactive-primary

PROPS:
  size: sm | md | lg
  color: token (optional, defaults to interactive-primary)
  label: string (screen reader text, defaults to "Memuat...")
```

### 7.8 Skeleton

```
Atomic Level: Atom
Description: Content placeholder during loading. 5 layouts.

LAYOUTS:
  text: 3 lines, last line 60% width, height 16px each, gap 12px
  card: Rectangle 240x320px (image area) + 2 text lines
  circle: Circle 48x48px (avatar skeleton)
  table: Header row + 4 body rows, each 40px height
  custom: Any custom layout via width/height props

ANIMATION:
  Pulse: bg-secondary -> bg-tertiary -> bg-secondary
  Duration: 2s cycle, ease-in-out

PROPS:
  variant: text | card | circle | table | custom
  width: string (CSS width, for custom)
  height: string (CSS height, for custom)
  count: number (repeats skeleton N times, for lists)
  borderRadius: token (optional)


---

## 8. COMPONENT LIBRARY â€” MOLECULES

### 8.1 Card

```
Atomic Level: Molecule
Description: Content container. 11 variants.

BASE TOKENS:
  bg: bg-primary (cards), bg-elevated (elevated cards)
  border: 1px border-default (optional)
  radius: radius-md (4px)
  padding: 24px (desktop), 16px (mobile)
  shadow: shadow-sm
  hover-shadow: shadow-card-hover

VARIANTS:

  formula-card:
    - Image area (top 60%, bottle silhouette or render)
    - Name (heading-md)
    - Mood + season tags
    - Dominant notes preview (3 text chips)
    - Hover: scale 1.015, shadow deepens, "View" CTA appears
    - Click: navigate to formula detail

  story-card:
    - Story name (heading-sm)
    - Date + mood (body-sm, text-secondary)
    - Preview text (1 line, truncated)
    - Actions: View, Share
    - Hover: subtle background shift

  product-card:
    - Bottle image (large, centered)
    - Product name (heading-sm)
    - Price (body-lg, weight 500)
    - Size options (small chips)
    - CTA: Add to Cart
    - Hover: scale 1.015

  journal-card:
    - Featured image (16:9 ratio)
    - Category tag (top-left overlay)
    - Title (heading-sm)
    - Excerpt (body-sm, 2 lines)
    - Author + date (body-xs)
    - Hover: image scale 1.03

  analytics-card:
    - Metric label (body-sm, text-secondary)
    - Metric value (heading-xl)
    - Change indicator (up/down arrow + percentage)
    - Mini sparkline chart (optional)
    - No hover effect

  dashboard-card:
    - Icon (top-left)
    - Title (heading-sm)
    - Content (custom children)
    - Actions (optional)
    - Hover: subtle shadow increase

  order-card:
    - Order number (body-sm)
    - Formula name (heading-sm)
    - Status badge (right)
    - Progress bar (thin, below)
    - Estimated date (body-xs)
    - Click: navigate to order detail

  customer-card (CMS):
    - Avatar (left)
    - Name (heading-sm)
    - Email (body-sm)
    - Order count + total spent
    - Status badge
    - Last order date
    - Click: navigate to customer detail

  glass-card:
    - bg: bg-glass
    - border: bg-glass-border
    - backdrop-filter: blur(8px)
    - Used for overlays, hero text containers
    - No hover effect

  editorial-card:
    - Full-bleed image background
    - Text overlay (title, description, CTA)
    - Gradient overlay for readability
    - Used for featured journal articles

  empty-card:
    - Centered illustration (line art)
    - Message (body-lg, text-secondary)
    - CTA button (optional)
    - Used for empty states

PROPS (shared):
  variant: See variants above
  onClick: callback
  href: string (optional, for link cards)
  elevated: boolean (adds shadow-md)
  padding: sm | md | lg (overrides default)
```

### 8.2 Form Field

```
Atomic Level: Molecule
Description: Label + Input + Error/Helper. Complete form field component.

STRUCTURE:
  [Label] (required: label + *)
  [Input component] (see Input atom)
  [Helper text] (optional, text-tertiary)
  [Error text] (optional, semantic-error, shown when state=error)
  [Character count] (optional, bottom right, text-tertiary)

STATES:
  default: Label dark, input default, helper shown if any
  focused: Label unchanged, input focused
  filled: Label unchanged, input filled
  error: Label unchanged, input error, error text visible
  disabled: Label disabled color, input disabled, helper disabled
  success: Label unchanged, input success, subtle check

SPACING:
  Label to input: 8px
  Input to helper/error: 4px
  Field to next field: 24px
```

### 8.3 Search Bar

```
Atomic Level: Molecule
Description: Search input with results dropdown.

STRUCTURE:
  [Search icon] [Input] [Clear button (when content)]

STATES:
  collapsed: Icon only (header)
  expanded: Full input (after click or Cmd+K)
  typing: Results dropdown appears below
  has-results: Results list (grouped by category)
  no-results: "Hasil tidak ditemukan" + suggestions
  loading: Skeleton results (3 lines)

BEHAVIOR:
  - Click icon or Cmd+K: expands input, auto-focuses
  - Escape: collapses without selecting
  - Click outside: collapses with selection if any
  - Enter: selects first result
  - Arrow keys: navigate results
  - Results debounced 300ms
```

### 8.4 Breadcrumb

```
Atomic Level: Molecule
Description: Navigation trail. Shows current location.

STRUCTURE:
  Home > Section > Subsection > Current Page

STYLE:
  Separator: ">" in text-tertiary
  Links: text-secondary, hover text-primary
  Current: text-primary, no link
  Font: ui-sm

USAGE:
  CMS only (customer-facing pages use back buttons instead)
  Max depth: 4 levels
  Truncate with ellipsis at >4 levels
```

### 8.5 Tabs

```
Atomic Level: Molecule
Description: Content switcher. 3 variants.

VARIANTS:
  underline: Active tab has bottom border (2px, interactive-primary)
    - Inactive: text-secondary
    - Active: text-primary + border
    - Hover: text-primary
  
  pills: Active tab has filled background
    - Inactive: bg transparent, text-secondary
    - Active: bg interactive-primary, text-inverse
  
  segmented: All tabs in a contained group
    - Container: 1px border-default, radius-md
    - Active: bg interactive-primary, text-inverse
    - Inactive: bg transparent, text-secondary

PROPS:
  variant: underline | pills | segmented
  tabs: array of {id, label, icon?, disabled?}
  activeTab: string
  onChange: callback
  fullWidth: boolean (distribute tabs evenly)
```

### 8.6 Accordion

```
Atomic Level: Molecule
Description: Expandable content section.

STRUCTURE:
  [Header] [Chevron icon (rotates on expand)]
  [Content panel (animated height)]

STATES:
  collapsed: Header visible, content hidden, chevron down
  expanded: Header visible, content visible, chevron up
  disabled: Header visible, no interaction

ANIMATION:
  Content height: 0 -> auto, duration 0.3s, easing natural
  Chevron rotation: 0 -> 180deg, duration 0.2s, easing out

PROPS:
  title: string
  defaultOpen: boolean
  disabled: boolean
  children: ReactNode
  onToggle: callback

USAGE RULES:
  - Only one accordion open per group (accordion group)
  - Multiple groups allowed per page
  - No nested accordions
```

### 8.7 Toast

```
Atomic Level: Molecule
Description: Temporary notification. 4 types.

STRUCTURE:
  [Type icon] [Message text] [Action button (optional)] [Close button]

TYPES:
  success: bg semantic-success, icon checkmark, text white
  error: bg semantic-error, icon x, text white
  warning: bg semantic-warning, icon warning, text white
  info: bg interactive-primary, icon info, text inverse

POSITION:
  Desktop: top-right, 24px from edges
  Mobile: top-center, 16px from edges

STACK: Max 3 visible. New toasts push older ones down.

LIFECYCLE:
  Enter: slide in from top, 0.4s, easing natural
  Visible: 4 seconds (default), 6 seconds (error)
  Exit: slide up + fade, 0.3s
  Dismiss: click close button or swipe right

PROPS:
  type: success | error | warning | info
  message: string
  action: {label: string, onClick: callback} (optional)
  duration: number (ms, default 4000)
  onDismiss: callback
```

### 8.8 Modal

```
Atomic Level: Molecule
Description: Dialog overlay. 3 variants.

VARIANTS:
  center: Centered modal, 480px max width
    - Header: title + close button
    - Content: scrollable (max 80vh)
    - Footer: action buttons (optional)
    - Close: X button, Escape key, click outside
  
  fullscreen: Full screen overlay
    - Header: back button + title + actions
    - Content: full height (minus header)
    - Close: back button, Escape key
  
  side-panel: Slides in from right
    - Width: 480px (desktop), full (mobile)
    - Header: title + close button
    - Content: scrollable full height
    - Close: X button, Escape key

ANIMATION:
  center:
    - Backdrop: fade in 0.2s
    - Modal: scale 0.95->1 + fade, 0.3s, easing natural
  
  fullscreen:
    - Backdrop: fade in 0.2s
    - Content: fade in 0.3s
  
  side-panel:
    - Backdrop: fade in 0.2s
    - Panel: slide from right, 0.3s, easing natural

PROPS:
  variant: center | fullscreen | side-panel
  open: boolean
  title: string
  onClose: callback
  actions: array of Button props (footer)
  closeOnClickOutside: boolean (default false for destructive)
  closeOnEscape: boolean (default true)

ACCESSIBILITY:
  - Focus trap: Tab cycles within modal
  - First focusable element auto-focused
  - aria-modal="true"
  - role="dialog"
  - aria-labelledby (title)
  - Restore focus on close
```

---

## 9. COMPONENT LIBRARY â€” ORGANISMS

### 9.1 Navigation (Header)

```
Atomic Level: Organism
Description: Top navigation bar. 3 variants.

VARIANTS:
  public: Transparent -> solid on scroll
    - Logo (left)
    - Start Your Story CTA (right)
    - Menu icon (right, opens drawer)
    - Height: 72px
    - Transition: bg transparent -> bg-primary at 100px scroll
  
  authenticated: Solid background, sticky
    - Logo (left)
    - Search icon, Collection, Stories, Orders (center)
    - Cart icon with badge, Profile avatar (right)
    - Height: 72px
    - Sticky on scroll
  
  cms: Solid black background (inverse)
    - Logo (left)
    - Search bar (center, always visible)
    - Quick actions (right)
    - Profile (right)
    - Height: 64px
    - Sticky on scroll

RESPONSIVE:
  Desktop: Full nav visible
  Tablet: Collapse center links into hamburger
  Mobile: Bottom navigation (authenticated), hamburger (public)
```

### 9.2 Sidebar

```
Atomic Level: Organism
Description: Vertical navigation panel. 2 variants.

VARIANTS:
  customer: Dashboard sidebar
    - Width: 280px
    - Items: Dashboard, My Stories, Collection, Orders, Wishlist, Referrals, Membership, Settings
    - Icons + Labels
    - Active: bg-tertiary, text-primary
    - Inactive: text-secondary, hover text-primary
  
  cms: Admin sidebar
    - Width: 260px
    - Items: Dashboard, Orders, Formulas, Production, Inventory, Ingredients, Customers, Journal, Pages, Campaigns, Reports, Settings
    - Icons + Labels
    - Collapsible to icon-only (64px)
    - Active: bg-tertiary, text-primary
    - Section headers (uppercase, tiny)

RESPONSIVE:
  Desktop: Always visible
  Tablet: Collapsible (hamburger toggle), overlays content
  Mobile: Hidden, replaced by bottom navigation
```

### 9.3 Chat Container

```
Atomic Level: Organism
Description: AI conversation interface. Complete chat experience.

STRUCTURE:
  [Top bar: Back, Progress, Save & Exit]
  [Message list (scrollable)]
    [Rasa bubble: Left, bg-elevated, radius-2xl (16px)]
    [User bubble: Right, bg-tertiary, radius-2xl]
    [Typing indicator: Rasa position, 3 dots, slow pulse]
  [Suggestion chips: Horizontal scrollable row]
  [Input area: Text input + send button]

MESSAGE BUBBLE STYLE:
  Rasa:
    - Max width: 560px
    - bg: bg-elevated
    - Border: 1px border-default
    - Radius: 16px (top-left 4px for Rasa)
    - Text: body-md
    - Bottom margin: 16px
  
  User:
    - Max width: 560px
    - bg: bg-tertiary
    - Radius: 16px (top-right 4px for User)
    - Text: body-md
    - Bottom margin: 16px
  
  Timestamp:
    - Below each bubble
    - text-secondary, body-xs
    - 4px below bubble

TYPING INDICATOR:
  - 3 dots
  - Each dot: 8px, circle
  - Animation: sequential opacity, 1.5s cycle
  - Dot 1: 0s, Dot 2: 0.3s, Dot 3: 0.6s
  - bg: text-secondary

INPUT AREA:
  - Height: 56px (expands to 120px max)
  - bg: bg-elevated
  - Border: 1px border-default
  - Radius: radius-lg (8px)
  - Text: body-md
  - Send: Enter key (not button)
  - New line: Shift+Enter

SUGGESTION CHIPS:
  - Horizontal scrollable row
  - Each chip: bg-elevated, border-default, radius-full
  - Text: body-sm, text-secondary
  - Hover: border-hover, text-primary
  - Click: sends as user message
  - Limit: 6 visible, more on scroll

AUTO-SCROLL:
  - New messages: smooth scroll to bottom (0.3s)
  - User scrolled up: pause auto-scroll
  - Resume on new message from user or "Jump to bottom" button
```

### 9.4 Formula Display

```
Atomic Level: Organism
Description: Complete formula presentation. Used on formula result page.

STRUCTURE:
  [Bottle render (centered, slow rotation)]
  [Formula name (display-md, centered)]
  [Story explanation (body-lg, centered, text-secondary, max-width 560px)]
  [Notes pyramid]
    [Top notes section]
      [Note 1] [Percentage bar] [30%]
      [Note 2] [Percentage bar] [25%]
    [Heart notes section]
      [Note 1] [Percentage bar] [20%]
    [Base notes section]
      [Note 1] [Percentage bar] [15%]
  [Character traits]
    [Warmth     â—â—â—â—â—â—‹â—‹â—‹â—‹â—‹]
    [Intensity  â—â—â—â—‹â—‹â—‹â—‹â—‹â—‹â—‹]
    [Longevity  â—â—â—â—â—â—â—‹â—‹â—‹â—‹]
    [Projection â—â—â—â—â—‹â—‹â—‹â—‹â—‹â—‹]
  [Tags: Mood, Season, Occasion, Gender]
  [Actions: Customize, Save, Share, New Story]

NOTES PYRAMID:
  - Each section has a label (TOP NOTES, HEART NOTES, BASE NOTES)
  - Each note: Name (body-lg) + percentage bar (horizontal) + percentage
  - Bar: height 8px, radius 4px, bg-secondary, fill interactive-primary
  - Click note name: opens ingredient card (side panel)

CHARACTER TRAITS:
  - 4 traits
  - Each: Label (body-sm) + 10 dots (filled/empty)
  - Filled: bg interactive-primary
  - Empty: bg border-default

REVEAL ANIMATION:
  1. Name types out (0.5s per char)
  2. Bottle fades + translates up (1s)
  3. Explanation fades (0.8s)
  4. Notes staggered, top to base (0.3s per line)
  5. Character bars fill left to right (0.5s each)
  6. Tags scale in (0.3s each)
  7. Actions fade in (0.5s)
```

### 9.5 Checkout Form

```
Atomic Level: Organism
Description: Multi-section checkout flow. Single scrollable page.

STRUCTURE:
    [Step indicator (top, 3 steps: Detail, Pengiriman, Pembayaran)]
  [Order Summary (collapsible section)]
  [Shipping Details section]
    [Address form fields]
    [Saved addresses dropdown]
    [Save address checkbox]
  [Shipping Method section]
    [Standard radio + Express radio]
  [Gift Options section]
    [Toggle: Ini hadiah]
    [Recipient fields (conditional)]
  [Voucher section]
    [Input + Apply button]
  [Payment section]
    [Method tabs: QRIS, Virtual Account, Kartu Kredit, E-Wallet]
    [Method-specific content]
  [Order Notes section]
    [Textarea (optional)]
  [Review section]
    [Total breakdown]
    [Terms checkbox]
    [Selesaikan Pesanan button]

STEP INDICATOR:
  - 3 circles with numbers (1, 2, 3)
  - Completed: filled circle + checkmark
  - Current: filled circle + number
  - Future: empty circle + number
  - Connector lines between circles
  - Colors: completed = interactive-primary, current = interactive-primary, future = border-default

BEHAVIOR:
  - Each section is always visible (not hidden steps)
  - User fills in order, no page navigation
  - Progress updates based on filled sections
  - CTA button updates text based on stage
  - Validation on section completion


---

## 10. CMS COMPONENTS

### 10.1 Data Table

```
Atomic Level: Organism
Description: Sortable, filterable data display. Used throughout CMS.

STRUCTURE:
  [Top bar: Title + Action buttons + Search + Filter]
  [Table header: Sticky, column names, sort indicators]
  [Table body: Rows with data]
  [Empty state (if no data)]
  [Pagination (bottom)]

COLUMNS:
  - Sortable: Click header to sort ascending/descending
  - Resizable: Drag column edge to resize (optional)
  - Hideable: Column visibility toggle (optional)

ROWS:
  - Stripe: alternating bg (bg-primary, bg-secondary)
  - Hover: bg-tertiary
  - Click: select row (check appears)
  - Selected: bg-tertiary + border-left interactive-primary

BULK ACTIONS:
  - Appear above table when rows selected
  - Show count: "3 selected"
  - Actions: Approve, Reject, Export, Delete, etc.

PAGINATION:
  - Previous / Next buttons
  - Page numbers (show max 5, with ellipsis)
  - Items per page selector (10, 25, 50, 100)
  - Total count: "Showing 1-10 of 247"

PROPS:
  columns: array of {key, label, sortable, width, render}
  data: array of objects
  selectable: boolean
  bulkActions: array of {label, onClick}
  loading: boolean (show skeleton)
  emptyMessage: string
  onSort: callback
  onRowClick: callback
```

### 10.2 Filter Bar

```
Atomic Level: Molecule
Description: Multi-filter panel for CMS data.

STRUCTURE:
  [Filter chips (show active filters)]
  [+ Add Filter] button
  [Filter dropdown: field, operator, value]
  [Clear all filters] link

FILTER TYPES:
  - Text: input field (contains, equals, starts with)
  - Select: dropdown of options (is, is not, in)
  - Date: date picker (is, before, after, between)
  - Number: range input (equals, greater than, less than, between)
  - Status: multi-select checkboxes

BEHAVIOR:
  - Each added filter shows as a chip
  - Chips are removable (X button)
  - Filters apply immediately (no "Apply" button)
  - Active filter count shown in filter bar
```

### 10.3 Approval Card

```
Atomic Level: Molecule
Description: Formula approval/rejection workflow item.

STRUCTURE:
  [Formula name (heading-sm)]
  [Customer name + date (body-sm, text-secondary)]
  [Status badge (Pending / Approved / Rejected)]
  [Formula preview: Top 3 notes, character highlights]
  [Actions: Approve button (green), Reject button (red)]
  [Rejection reason textarea (shown on reject click)]

BEHAVIOR:
  - Approve: card animates to "Approved" section
  - Reject: textarea appears for reason, then card moves to "Rejected"
  - Undo: available for 5 seconds after action
```

### 10.4 Status Badge (CMS)

```
Atomic Level: Atom (but CMS-specific)
Description: Order/formula status indicator. 8 variants.

VARIANTS:
  pending-review:    bg tag-warning,    text semantic-warning
  in-production:     bg tag-info,       text semantic-info
  quality-check:     bg tag-info,       text semantic-info
  shipped:           bg tag-info,       text semantic-info
  delivered:         bg tag-success,    text semantic-success
  cancelled:         bg tag-error,      text semantic-error
  refunded:          bg tag-default,    text text-secondary
  on-hold:           bg tag-warning,    text semantic-warning

PROPS:
  status: See variants above
  size: sm | md
```

---

## 11. AI COMPONENTS

### 11.1 Chat Bubble

```
Atomic Level: Molecule
Description: Individual message in AI conversation.

VARIANTS:
  rasa: Left-aligned
    - bg: bg-elevated
    - border: 1px border-default
    - radius: 16px (top-left: 4px)
    - text: body-md, text-primary
    - Timestamp: below, body-xs, text-secondary
  
  user: Right-aligned
    - bg: bg-tertiary
    - border: none
    - radius: 16px (top-right: 4px)
    - text: body-md, text-primary
    - Timestamp: below, body-xs, text-secondary

STATES:
  sending: opacity 0.8, no timestamp yet
  sent: full opacity, timestamp shown
  error: border-error, retry icon at bottom
  streaming: text appears character by character (15ms/char)

PROPS:
  variant: rasa | user
  text: string (HTML-safe, supports markdown)
  timestamp: string (ISO date)
  state: sending | sent | error | streaming
  onRetry: callback (for error state)
```

### 11.2 Typing Indicator

```
Atomic Level: Atom
Description: Rasa typing animation.

STRUCTURE:
  [Dot 1] [Dot 2] [Dot 3] (horizontal, 8px spacing)

VISUAL:
  - Size: 8px each
  - bg: text-secondary
  - Radius: 50%
  - Container: same padding as Rasa bubble (for alignment)

ANIMATION:
  - Dot 1: opacity 0.3 -> 1 -> 0.3, 1.5s cycle
  - Dot 2: same, 0.3s delay
  - Dot 3: same, 0.6s delay
  - Easing: ease-in-out
```

### 11.3 Suggestion Chip

```
Atomic Level: Atom
Description: Quick reply suggestion in conversation.

STRUCTURE:
  [Text label]

VISUAL:
  - bg: bg-elevated
  - border: 1px border-default
  - radius: radius-full (pill)
  - padding: 8px 20px
  - text: body-sm, text-secondary
  - height: 36px

STATES:
  default: As above
  hover: border-hover, text-primary, cursor pointer
  pressed: scale 0.97
  disabled: opacity 0.5

PROPS:
  label: string
  onClick: callback
  disabled: boolean
```

### 11.4 Thinking State

```
Atomic Level: Molecule
Description: Rasa processing indicator (between conversation and formula).

STRUCTURE:
  [Rasa avatar/icon (optional)]
  [Message: "Rasa is composing your formula..."]
  [Animated dots/pulse]

VISUAL:
  - Centered in conversation area
  - text: body-lg, text-secondary
  - Duration: 3-5 seconds
  - Transitions to: Formula reveal

ANIMATION:
  - Pulse: scale 1 -> 1.02 -> 1, 2s cycle
  - Text: subtle opacity shift (0.6 -> 1 -> 0.6)
  - Dots: sequential opacity (same as typing indicator)
```

### 11.5 Formula Card (AI)

```
Atomic Level: Molecule
Description: Generated formula preview card (used in conversation result).

STRUCTURE:
  [Formula name (heading-sm)]
  [3 note pills: Top, Heart, Base (one each, representative)]
  [Character words: "Warm", "Balanced", "Long-lasting"]
  [Confidence indicator: "Rasa's confidence: High"]

VISUAL:
  - bg: bg-elevated
  - border: 1px border-default
  - radius: radius-md
  - padding: 16px
  - Hover: shadow-md
```

---

## 12. MOTION SYSTEM

### 12.1 Duration Map

```
Token               | Value   | Usage
--------------------|---------|-------------------------------
instant             | 0ms     | Theme switches, color changes
faster              | 100ms   | Scale press, opacity toggle
fast                | 200ms   | Button hover, focus ring
normal              | 300ms   | Card hover, input transition, toast in/out
slow                | 500ms   | Modal enter, drawer slide
slide               | 600ms   | Page transitions, large reveals
reveal              | 800ms   | Section scroll reveal
hero                | 1200ms  | Hero animation, formula reveal
conversation-pause  | 1200ms  | Rasa natural pause before responding
```

### 12.2 Easing Map

```
Token               | Curve                                    | Usage
--------------------|------------------------------------------|-------------------------------
linear              | linear                                   | Spinners, loading bars
out                 | cubic-bezier(0, 0, 0.2, 1)              | Element exits
in                  | cubic-bezier(0.4, 0, 1, 1)              | Element enters
in-out              | cubic-bezier(0.4, 0, 0.2, 1)            | Standard UI
natural             | cubic-bezier(0.22, 1, 0.36, 1)          | Page reveals, scroll animations
spring              | cubic-bezier(0.34, 1.56, 0.64, 1)       | Micro-interactions (hover scale)
slow-out            | cubic-bezier(0.16, 1, 0.3, 1)           | Hero text, dramatic reveals
```

### 12.3 Animation Patterns

```
HOVER:
  Elements: Cards, buttons, links, images
  Duration: fast (200ms)
  Easing: out
  Transform: scale(1.015) for cards, none for buttons
  Shadow: deepen for cards
  Opacity: 0.7->1 for links

PRESSED:
  Elements: Buttons, cards, clickable elements
  Duration: faster (100ms)
  Easing: in
  Transform: scale(0.97)
  Shadow: reduce

FADE:
  Elements: Images entering viewport, text reveals
  Duration: normal (300ms)
  Easing: natural
  Opacity: 0 -> 1

SCALE:
  Elements: Modal enter, hero elements
  Duration: slow (500ms)
  Easing: natural
  Transform: 0.95 -> 1 (modal), 1.05 -> 1 (hero, parallax)

SLIDE:
  Elements: Drawer, bottom sheet, notification
  Duration: slide (600ms)
  Easing: natural
  Direction: right (drawer), up (sheet), down (notification)

REVEAL:
  Elements: Section scroll reveals
  Duration: reveal (800ms)
  Easing: natural
  Transform: translateY(30px) -> translateY(0)
  Opacity: 0 -> 1

STAGGER:
  Elements: Card grids, list items, formula notes
  Stagger delay: 80ms between items
  Duration: fast (200ms) per item
  Easing: out

PAGE TRANSITION:
  Duration: slide (600ms)
  Easing: natural
  Current page: fade out + slight scale
  New page: fade in + slight scale

REDUCED MOTION:
  - All animations become instant (or fade-only in 100ms)
  - No parallax, no scroll reveals
  - No hover transforms
  - Page transitions: instant
  - Conversation streaming: show full response at once
```

---

## 13. RESPONSIVE RULES

### 13.1 Breakpoint Behavior

```
ULTRA-WIDE (1920px+):
  - Content max-width: 1600px, centered
  - Larger hero text (display-xxl 96px max)
  - 12-column grid with generous margins

WIDE (1440-1919px):
  - Content max-width: 1280px, centered
  - Standard hero text
  - 12-column grid with 96px margins

DESKTOP (1024-1439px):
  - Content max-width: 100% - 96px margins
  - Reduced hero text (display-xl 72px max)
  - 12-column grid with 48px margins

TABLET (768-1023px):
  - Content max-width: 100% - 48px margins
  - Tablet hero text (display-lg 56px max)
  - 8-column grid
  - Sidebar collapses to overlay

MOBILE (<768px):
  - Content max-width: 100% - 24px margins
  - Mobile hero text (display-lg 40px max)
  - 4-column grid
  - Bottom navigation
  - Single column layouts
  - Full-width cards
```

### 13.2 Component Responsive Rules

```
BUTTONS:
  Desktop: sm/md/lg sizes as defined
  Mobile: md minimum (44px touch target)
  Full-width on mobile when part of form

CARDS:
  Desktop: 3-4 column grid
  Tablet: 2 column grid
  Mobile: 1 column, full width

TABLES:
  Desktop: Full table with all columns
  Tablet: Key columns only, expandable rows
  Mobile: Card layout (one row = one card)

NAVIGATION:
  Desktop: Top nav + sidebar
  Tablet: Top nav + hamburger sidebar
  Mobile: Bottom nav (5 tabs), hamburger for secondary

MODALS:
  Desktop: 480px centered
  Tablet: 480px centered or full-width
  Mobile: Full screen drawer or bottom sheet
```

---

## 14. ACCESSIBILITY

### 14.1 General Requirements

- WCAG 2.1 Level AA minimum
- All components tested with keyboard navigation
- Screen reader announcements for dynamic content
- Focus indicators visible on all interactive elements
- Color contrast meets 4.5:1 (text) and 3:1 (large text, UI)

### 14.2 Focus Management

```
All interactive elements:
  - Visible focus ring (2px, color border-focus, offset 4px)
  - Never use :focus { outline: none } without replacement
  - Focus visible on click AND keyboard navigation

Focus order:
  - Matches visual reading order (left to right, top to bottom)
  - Modals: focus trap within modal
  - Sidebar: skip to main content link

Skip navigation:
  - First focusable element on page
  - "Skip to main content" link
  - Visible on focus, hidden otherwise
```

### 14.3 Screen Reader

```
Landmarks:
  <header role="banner">
  <nav role="navigation" aria-label="Primary">
  <main role="main">
  <aside role="complementary">
  <footer role="contentinfo">

Dynamic content:
  - aria-live="polite" for conversation updates
  - aria-live="assertive" for errors, confirmations
  - role="alert" for toast notifications
  - role="dialog" + aria-modal="true" for modals

Images:
  - alt text for all meaningful images
  - alt="" for decorative images
  - aria-label for icon-only buttons

Forms:
  - <label> for every input (not placeholder)
  - aria-describedby for error messages
  - aria-required for required fields
  - role="status" for character count
```

### 14.4 Reduced Motion

```
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }

  .hero-animation, .reveal, .parallax {
    animation: none;
    opacity: 1;
    transform: none;
  }

  .conversation-streaming {
    /* Show full response at once */
    opacity: 1;
  }
}
```


---

## 15. ATOMIC DESIGN METHODOLOGY

### 15.1 Hierarchy

```
Level      | Definition                    | Examples
-----------|-------------------------------|---------------------------
ATOMS      | Smallest UI elements           | Button, Input, Icon, Badge, Spinner, Label
MOLECULES  | Groups of atoms together      | Form Field, Card, Search Bar, Tabs, Toast, Modal
ORGANISMS  | Complex UI sections           | Navigation, Chat Container, Checkout Form,
           |                               | Formula Display, Data Table
TEMPLATES  | Page-level layout structures  | Public Layout, Dashboard Layout, CMS Layout,
           |                               | Conversation Layout
PAGES      | Specific instances of templates| Landing Page, Story Page, Formula Page,
           |                               | Dashboard Page, CMS Orders Page
```

### 15.2 Rules

1. **Atoms cannot contain other components.** They are the smallest unit.
2. **Molecules can contain atoms and other molecules** (but minimally).
3. **Organisms can contain atoms, molecules, and other organisms.**
4. **Templates define layout only** (grid, sections, spacing).
5. **Pages are template instances** with real content and data.
6. **Components can only use components from their own level or below.**
   An organism can use an atom. An atom cannot use a molecule.

---

## 16. NAMING CONVENTION

### 16.1 Component Naming

```
Pattern: [ComponentName].[Variant].[State].[Size]

Examples:
  Button.Primary.Default.MD
  Button.Secondary.Hover.SM
  Input.Text.Error.MD
  Card.Formula.Default.LG
  Badge.Success.Default.SM
  Toast.Success.Default
  Modal.Center.Default
  ChatBubble.Rasa.Default
  DataTable.Default.Loading

File/Folder naming (kebab-case):
  /components/atoms/button
  /components/atoms/button/Button.Primary.Default.MD.tsx
  /components/atoms/button/Button.styles.ts
  /components/atoms/button/Button.types.ts
  /components/atoms/button/Button.test.tsx
```

### 16.2 Token Naming

```
Pattern: [category]-[subcategory]-[property]

Examples:
  color-bg-primary
  color-text-secondary
  spacing-lg
  typography-heading-xl
  shadow-card-hover
  animation-duration-normal
  animation-easing-natural
  radius-lg
  border-width-thin
  breakpoint-desktop
  z-modal

CSS Custom Properties:
  --color-bg-primary: #F6F2EC;
  --spacing-lg: 32px;
  --typography-heading-xl: ...;
```

### 16.3 Figma Naming

```
Pages:
  01 - Cover & Getting Started
  02 - Design Tokens
  03 - Typography
  04 - Color
  05 - Icons
  06 - Components - Atoms
  07 - Components - Molecules
  08 - Components - Organisms
  09 - Patterns
  10 - CMS Components
  11 - AI Components
  12 - Mobile
  13 - Motion
  14 - Accessibility

Libraries:
  Core: Colors, typography, spacing, radius, shadows (global variables)
  Components: All component variants (component library)
  Icons: Complete icon set (component library)
  Patterns: Common page patterns (component library)

Component names in Figma:
  Button/Primary/Default
  Button/Primary/Hover
  Button/Primary/Pressed
  Input/Text/Default
  Input/Text/Error
  Card/Formula/Default
  Card/Story/Default
```

### 16.4 Variant Naming

```
Property variants follow this order in the naming:
  1. Component name
  2. Variant (type/style)
  3. State (interaction)
  4. Size

Example: Button.Secondary.Hover.LG
  Component: Button
  Variant: Secondary
  State: Hover
  Size: LG

States order (when applicable):
  Default -> Hover -> Focused -> Pressed -> Active -> Selected -> Disabled -> Loading -> Error -> Success

Size order:
  XS -> SM -> MD -> LG -> XL
```

---

## 17. FIGMA LIBRARY STRUCTURE

### 17.1 Page Structure

```
Page 01 - Cover & Getting Started:
  - Cover page with branding
  - Design system overview
  - Version history
  - Contact / maintainers
  - Usage guidelines summary

Page 02 - Design Tokens:
  - Color palette (all tokens displayed as swatches)
  - Typography scale (all text styles)
  - Spacing (visual spacing scale)
  - Shadows (visual samples)
  - Border radii (visual samples)

Page 03 - Typography:
  - Complete type scale
  - Font pairings (IvyPresto + Inter examples)
  - Usage examples (correct vs incorrect)
  - Line length guide

Page 04 - Color:
  - Full color palette
  - Color usage rules
  - Accessibility contrast examples
  - Don't-do examples

Page 05 - Icons:
  - Complete icon set (grid view)
  - Icon usage rules
  - Icon sizing guide

Page 06 - Components - Atoms:
  - Button (all 9 variants x 6 states x 3 sizes)
  - Input (all 18 variants x 6 states)
  - Badge (5 variants x 3 sizes)
  - Tag (5 variants x 2 sizes)
  - Avatar (3 types x 4 sizes)
  - Divider (2 variants)
  - Spinner (3 sizes)
  - Skeleton (5 layouts)

Page 07 - Components - Molecules:
  - Card (11 variants)
  - Form Field (all states)
  - Search Bar (all states)
  - Breadcrumb
  - Tabs (3 variants)
  - Accordion
  - Toast (4 types)
  - Modal (3 variants)
  - Tooltip
  - Pagination

Page 08 - Components - Organisms:
  - Navigation (3 variants)
  - Sidebar (2 variants)
  - Chat Container (all states)
  - Formula Display
  - Checkout Form
  - Data Table

Page 09 - Patterns:
  - Page layouts (public, dashboard, CMS)
  - Empty states (7 patterns)
  - Loading states (skeleton examples)
  - Error states (examples)
  - Form layouts
  - Grid examples

Page 10 - CMS Components:
  - Data Table (detailed)
  - Filter Bar
  - Approval Card
  - Status Badge (8 states)
  - CMS Dashboard widgets
  - Kanban board

Page 11 - AI Components:
  - Chat Bubble (2 variants, 4 states)
  - Typing Indicator
  - Suggestion Chip
  - Thinking State
  - Formula Card (AI)

Page 12 - Mobile:
  - Bottom navigation
  - Mobile layouts (all page types)
  - Touch target guide
  - Gesture patterns

Page 13 - Motion:
  - Duration table
  - Easing curve visualizations
  - Animation examples (as prototypes)
  - Reduced motion guidelines

Page 14 - Accessibility:
  - Focus indicator examples
  - Color contrast checker
  - Keyboard navigation map
  - Screen reader guide
```

### 17.2 Component Properties (Figma)

```
Each component uses Figma component properties:

BUTTON example:
  Properties:
    - Variant: "Primary" | "Secondary" | "Ghost" | "Outline" | "Icon" | "Floating" | "Loading" | "Split" | "Dropdown"
    - State: "Default" | "Hover" | "Focused" | "Pressed" | "Disabled" | "Loading"
    - Size: "SM" | "MD" | "LG"
    - Icon: boolean (show/hide icon)
    - Full Width: boolean
    - Text: string (instance swap)

INPUT example:
  Properties:
    - Variant: "Text" | "Textarea" | "Search" | "Password" | "OTP" | etc.
    - State: "Default" | "Hover" | "Focused" | "Filled" | "Error" | "Disabled" | "Success"
    - Required: boolean
    - Disabled: boolean
    - Label: string
    - Placeholder: string
    - Helper Text: string
    - Error Text: string
    - Character Count: boolean
```

---

## 18. FUTURE SCALABILITY

### 18.1 Extending the System

```
Adding new components:
  1. Check if existing component can be extended (variant/prop)
  2. If not, create new atom first (smallest unit)
  3. Compose atom into molecules, then organisms
  4. Add to Figma library + component documentation
  5. Update token system if new visual properties needed

Adding new variants:
  1. Confirm the variant is needed (not a one-off)
  2. Add to component variant list
  3. Define all states for the new variant
  4. Add to Figma as component variant
  5. Update component documentation

Adding new tokens:
  1. Confirm the token is reusable (not a one-off)
  2. Add to the appropriate token category
  3. Update all components using the token
  4. Add to Figma variables
  5. Update token documentation
```

### 18.2 Versioning Strategy

```
Major version (1.0 -> 2.0):
  - Breaking changes (component API changes, token removals)
  - Requires migration guide
  - Coordinated release across all teams

Minor version (1.0 -> 1.1):
  - New components, new variants, new tokens
  - Backward compatible
  - Can be adopted incrementally

Patch version (1.0 -> 1.0.1):
  - Bug fixes, accessibility improvements
  - No visual changes
  - Can be adopted immediately

Version documentation:
  - CHANGELOG.md in design system repository
  - Figma library version notes
  - Migration guides for major versions
```

### 18.3 Governance Model

```
Design System Team:
  - 1 Design System Lead (owns the system)
  - 1 UI Designer (component implementation)
  - 1 Frontend Engineer (code implementation)
  - 1 Accessibility Specialist (review)

Contribution Process:
  1. Proposal: Anyone can propose a new component/variant
  2. Review: Design System Team reviews for need + consistency
  3. Design: UI Designer creates in Figma
  4. Code: Frontend Engineer implements
  5. Review: Accessibility + QA review
  6. Release: Added to system with version update
  7. Documentation: Usage guide updated

Review Cadence:
  - Weekly: Design System Team sync
  - Monthly: Stakeholder review (new components)
  - Quarterly: Full system audit (consistency, accessibility, usage)
```

---

## 19. DESIGN GOVERNANCE

### 19.1 Quality Standards

```
Every component must pass:
  1. Visual consistency check (follows brand guidelines)
  2. Token usage check (no hard-coded values)
  3. Accessibility check (WCAG 2.1 AA)
  4. State completeness (all states defined)
  5. Responsive behavior (all breakpoints)
  6. Motion check (animations follow motion system)
  7. Documentation check (usage + do/don't examples)
```

### 19.2 Do's and Don'ts (System-Level)

```
DO:
  - Use existing components before creating new ones
  - Extend components via variants before creating new components
  - Use design tokens for every visual property
  - Define all states for every component
  - Test accessibility on every component
  - Document usage guidelines with examples
  - Keep Figma and code in sync

DON'T:
  - Create one-off components for specific pages
  - Use hard-coded values (colors, spacing, fonts)
  - Skip states ("we'll add error state later")
  - Build for one screen size only
  - Ignore accessibility requirements
  - Override component styles per page
  - Add components without team review
```

### 19.3 Audit Checklist

```
Quarterly audit covers:
  [ ] All components render correctly at all breakpoints
  [ ] All states are functional (no missing states)
  [ ] All tokens are up to date (no deprecated tokens in use)
  [ ] All components pass color contrast (4.5:1)
  [ ] All components are keyboard navigable
  [ ] All components have screen reader support
  [ ] No hard-coded values in designs or code
  [ ] Figma library matches production code
  [ ] Documentation is current
  [ ] No deprecated components in active use
```

---

## 20. DELIVERY CHECKLIST

Before any component is considered complete:

- [ ] Component exists at the correct atomic level
- [ ] All variants defined
- [ ] All states defined (default, hover, focused, pressed, disabled, loading, error, success)
- [ ] All sizes defined (where applicable)
- [ ] Design tokens used for all visual properties
- [ ] Figma component created with properties
- [ ] Responsive behavior defined
- [ ] Accessibility requirements met
- [ ] Motion/animation defined
- [ ] Usage guidelines written
- [ ] Do's and don'ts documented
- [ ] Code implementation complete
- [ ] QA reviewed
- [ ] Accessibility reviewed
- [ ] Documentation published

---

**Document prepared by Oracle Create**
**Enterprise Design System â€” Version 1.0**
**Date: July 2026**
**Next: UI Screens (High-Fidelity Visual Design)**
**Next: Component Code Implementation**
**Next: Figma Library Population**
