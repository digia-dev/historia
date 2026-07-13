# HISTORIA PERFUMERY
## High-Fidelity UI Specifications — Public Pages (Pasar Indonesia)

---

> **Creator's Note:** This document defines every visual detail of every public-facing
> page for the Indonesian market. All UI text defaults to Bahasa Indonesia with an
> English language toggle. Another designer or developer can implement these pages
> without asking structural or visual questions.

---

## 1. LANDING PAGE (/)

### 1.1 Purpose
First impression. Communicate brand essence in 5 seconds. Emotionally compel the user to begin their story. The page must feel like entering a gallery opening, not a retail store.

### 1.2 User Goal
Understand what Historia is (story-first perfume), feel the emotional quality of the brand, and feel safe/curious enough to click "Start Your Story."

### 1.3 Layout Architecture

```
DESKTOP (1440px+):
  Container: max-width 1600px, centered
  Grid: 12 columns, 24px gutter, 96px margin

  Section Flow (top to bottom):
  1. HERO            — Full viewport, full-bleed background image
  2. CRAFT           — 12-col full, editorial split (6+6)
  3. HOW IT WORKS    — 12-col, centered narrative, 3-step visual
  4. AI PERFUMER     — 10-col centered + full-bleed image break
  5. FEATURED FORMULA — 12-col grid, 4-card row
  6. TESTIMONIALS    — 10-col centered, carousel/slider
  7. JOURNAL         — 12-col grid, 3-card row
  8. COLLECTIONS     — 12-col grid, 2x2 editorial grid
  9. FOOTER          — Full width, 4-column grid

TABLET (768-1023px):
  Container: 100% - 48px margins
  Grid: 8 columns, 24px gutter, 24px margin
  Sections: same flow, reduced spacing (64px instead of 96px)
  Cards: 2 columns instead of 3-4

MOBILE (<768px):
  Container: 100% - 24px margins
  Grid: 4 columns, 16px gutter, 12px margin
  Sections: stacked single column
  Full-width images
  Reduced hero text (48px max)
  Sticky bottom CTA on scroll
```

### 1.4 Section 1: Hero

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|               Ceritamu.                                           |
|               Wangimu.                                            |
|               Karya Kami.                                         |
|                                                                   |
|               AI perfumer yang mendengarkan kenanganmu.            |
|                                                                   |
|               [Mulai Ceritamu]  Jelajahi Historia >                |
|                                                                   |
|                         (scroll indicator)                         |
+------------------------------------------------------------------+

BACKGROUND IMAGE:
  Content: Luxury perfume atelier. Morning light streams through a
    large window (camera left). A wooden workbench with 3-4 glass
    bottles (amber and clear). Stone mortar and pestle. Dried herbs
    hanging. No people. The composition follows the rule of thirds -
    workbench in lower third, window light in upper left.
  
  Color grade: Warm, slightly desaturated. Temperature +8, Tint +2.
    Shadows lifted (+15). Highlights softened (-10). Slight film
    grain (+10). The overall feeling is "morning in an Italian
    apothecary."
  
  Aspect ratio: 16:9 minimum. Image should be high-resolution enough
    to cover full viewport at 2x on retina displays (5760x3240px).
  
  Overlay: Subtle vignette (top and bottom, 10% opacity) for text
    readability. Bottom gradient: black to transparent, 20% to 0%, 
    over 240px.

  Responsive: Image cropped center on desktop, shifted to show
    workbench on tablet, tightly cropped on mobile (showing bottles
    and mortar primarily). Separate mobile image asset recommended.

TYPOGRAPHY:
  Line 1: "Your Story."
    font: display-xxl (96px desktop, 64px tablet, 48px mobile)
    weight: 300 (Light)
    color: text-inverse (#F6F2EC) with drop shadow for readability
    tracking: -0.02em
    line-height: 1.0
    margin-bottom: 8px
  
  Line 2: "Your Scent."
    Same as Line 1
  
  Line 3: "Our Craft."
    Same as Line 1
  
  Subtitle:
    font: body-xl (20px desktop, 18px tablet, 16px mobile)
    weight: 300 (Light)
    color: text-inverse at 80% opacity
    tracking: 0
    line-height: 1.4
    margin-top: 24px
    max-width: 480px
    text-align: center
    margin-left: auto
    margin-right: auto

BUTTONS:
  Primary CTA "Mulai Ceritamu":
    variant: button-primary, size: LG
    Extra: box-shadow for readability on image
    margin-top: 40px
  
  Secondary CTA "Discover Historia":
    variant: button-ghost
    color: text-inverse
    hover: bg rgba(255,255,255,0.1)
    margin-left: 16px

LAYOUT:
  Desktop: Text block centered both horizontally and vertically
    Hero height: 100vh (or 900px minimum)
    Text center: top 45% (starts at 45% from top, not 50%)
    Gives room for scroll indicator below
  
  Tablet: Same centered layout, reduced font size
    Hero height: 100vh (or 700px minimum)
  
  Mobile: Same centered layout, further reduced
    Hero height: 100vh (or 600px minimum)
    Text starts at 35% from top (leaves room for CTA)

ANIMATION:
  Page load sequence:
    1. Background image fades in (1.2s, easing natural)
     2. "Ceritamu." types out or fades up + in (0.8s, stagger 0.3s)
     3. "Wangimu." fades up + in (0.8s, delay 0.5s)
     4. "Karya Kami." fades up + in (0.8s, delay 0.8s)
    5. Subtitle fades in (0.5s, delay 1.2s)
    6. Buttons fade in (0.5s, delay 1.5s)
    7. Scroll indicator fades in (0.5s, delay 2s)
  
  Hover: Primary CTA — bg darkens from #26231F to #1A1816 (0.2s)
    Secondary CTA — underline appears center-out (0.3s)
  
  Parallax: Background image moves at 50% of scroll speed (max 40px)
    Creates a slow, cinematic depth effect.

ACCESSIBILITY:
  - Background image has role="img" with aria-label describing the scene
  - Text has sufficient contrast against image (test at all breakpoints)
  - Focus ring visible on both buttons (amber ring)
  - Skip navigation link as first focusable element
  - Reduced motion: disable all animations, show all content at once

SCROLL INDICATOR:
  Position: Absolute, bottom 40px, centered horizontally
  Design: Small chevron icon (24x24px), text-secondary color
  Animation: Bounce up and down (translateY 0 -> 8px), 2s cycle
  Opacity: 0.6, hover: 1.0
  Cursor: pointer (scrolls to next section on click)
  Hidden on mobile (scroll is natural gesture)
```

### 1.5 Section 2: Craftsmanship Preview

```
+------------------------------------------------------------------+
|                                                                   |
|  +---------------------------+  +--------------------------------+|
|  |                           |  |  Handcrafted                   ||
|  |     [Image: hands         |  |  Every bottle is blended       ||
|  |      blending oils]       |  |  by hand using traditional      ||
|  |                           |  |  perfumery techniques.          ||
|  |                           |  |  Natural ingredients.           ||
|  |                           |  |  No shortcuts.                  ||
|  |                           |  |                                ||
|  |                           |  |  Personalized                   ||
|  |                           |  |  Your story becomes your        ||
|  |                           |  |  formula. No two bottles        ||
|  |                           |  |  are the same.                  ||
|  |                           |  |                                ||
|  |                           |  |  Timeless                       ||
|  |                           |  |  Designed to last. Both the     ||
|  |                           |  |  scent and the memory.          ||
|  |                           |  |                                ||
|  |                           |  |  [Learn More >]                 ||
|  |                           |  +--------------------------------+|
|  +---------------------------+                                     |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom (desktop)
  Section padding: 64px top, 64px bottom (tablet)
  Section padding: 48px top, 48px bottom (mobile)

LAYOUT:
  Desktop: 6 + 6 column split (image left, text right)
    Image column: col 1-6 (span 6 columns)
    Text column: col 7-12 (span 6 columns)
    Vertical centering between image and text
  
  Tablet: 8 columns, image + text stacked
    Image: 8 columns, height 400px
    Text: 8 columns, padding-top 32px
  
  Mobile: Stacked full width
    Image: 4 columns, height 280px
    Text: 4 columns, padding-top 24px

IMAGE:
  Content: Close-up of human hands (no face) blending oils in a
    glass beaker. Warm morning light. Focus on the liquid and hands,
    background soft (shallow depth of field). The hands should be
    well-groomed, neutral skin tone. The beaker shows amber liquid.
    Wooden surface below.
  
  Style: Warm, editorial. Slightly desaturated. Natural texture.
    No studio lighting — looks like a candid moment in the atelier.
  
  Aspect ratio: 3:4 (portrait) on desktop, 16:9 on mobile
  Alt text: "Hands blending perfume oils in a glass beaker"

TEXT:
  Title: Not present (the three value props act as titles)
  
  Value props (3 items):
    Each: heading-md (28px) on label, body-md (16px) on description
    "Handcrafted" — heading-md, 300 weight, color text-primary
    Description — body-md, 400 weight, color text-secondary
    Spacing between items: 32px
  
  Link: "Learn More >" — links to /craftsmanship
    font: body-md, interactive-primary, hover underscore
    margin-top: 16px

ANIMATION:
  On scroll enter (when section reaches 85% viewport):
    1. Image fades in + translates right (800ms, easing natural)
    2. Text items stagger in (each 500ms, 120ms delay)
  On hover:
    Image: slight scale (1.02) — subtle, 400ms
    Link: underscore appears center-out (300ms)
```

### 1.6 Section 3: How It Works

```
+------------------------------------------------------------------+
|                                                                   |
|               The Story Process                                    |
|                                                                   |
|                                                                   |
|      [1]              [2]              [3]              [4]        |
|   Tell Your        AI Listens      Formula          Your Bottle   |
|   Story            & Learns        is Created      Arrives        |
|                                                                   |
|   Share a memory   Rasa understands  A unique       Hand-blended  |
|   with Rasa.       the emotion in    formula is     and delivered |
|   A conversation.  your words and    born from      to your door. |
|   Not a form.      translates them.  your story.                  |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom
  Title to grid: 48px

LAYOUT:
  Desktop: 12 columns, 4 items of 3 columns each (col 1-3, 4-6, 7-9, 10-12)
  Tablet: 8 columns, 4 items of 2 columns each
  Mobile: 4 columns, stacked single column

TITLE:
  text: "Proses Cerita" — display-lg (64px), 300 weight, centered
  color: text-primary
  margin-bottom: 48px

STEPS (4 items):
  Number: display-xl (80px), 200 weight (thin), color border-default
    This creates a subtle, ghostly number behind the step content
  
  Title: heading-sm (24px), 500 weight, text-primary
    margin-top: 16px
  
  Description: body-md (16px), 400 weight, text-secondary
    margin-top: 8px
    max-width: 240px (centered if text is center-aligned)
  
  Layout: Each step is centered within its column
    Number centered above, title centered, description centered

CONNECTOR:
  Between steps 1-2, 2-3, 3-4: A thin line (1px, border-default)
    centered between columns, 40px width, hidden on mobile

ANIMATION:
  Title: fades in + slight translate up (800ms)
  Steps: stagger in from bottom (each 500ms, 120ms delay)
    Numbers appear first, then titles, then descriptions
  Number: subtle floating animation on scroll (20px movement, slow)
```

### 1.7 Section 4: AI Perfumer

```
+------------------------------------------------------------------+
|                                                                   |
|               How AI Creates Perfume                               |
|                                                                   |
|               Rasa is not an algorithm. She is a digital           |
|               perfumer who listens to your story and              |
|               translates emotions into fragrance notes.           |
|               No data collection. No profiling. Just a            |
|               conversation that becomes a formula.                |
|                                                                   |
|               [Start Your Story]                                  |
|                                                                   |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |             [Full-width atmospheric image:                     | |
|  |              Glass distillation equipment, warm light,         | |
|  |              steam rising, amber liquid]                       | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 0 bottom (image goes to edge)

LAYOUT:
  Desktop: Text block — 10 columns centered (col 2-11)
    Image — full bleed (full width, no container constraint)
    Text above, image below
  
  Tablet: Text block — 8 columns
    Image — full bleed
  
  Mobile: Text block — 4 columns
    Image — full bleed

TITLE:
  text: "How AI Creates Perfume" — display-lg (64px), 300 weight
  color: text-primary
  text-align: center
  margin-bottom: 24px

DESCRIPTION:
  text: Paragraph as shown above
  font: body-lg (18px), 300 weight
  color: text-secondary
  text-align: center
  max-width: 640px
  margin: 0 auto 32px

IMAGE:
  Content: Glass chemistry equipment — distillation flask, beakers,
    condensing coil. Amber liquid inside. Steam or vapor rising.
    Morning light from left, creating warm highlights on the glass.
    Composition: centered, symmetrical, the equipment as a sculpture.
    Dark background (the equipment is backlit).
  
  Style: Warm, scientific yet beautiful. Like a museum display of
    scientific instruments. High contrast. Glass should glow.
  
  Aspect ratio: 2.35:1 (cinematic widescreen) on desktop
    16:9 on tablet, 4:3 on mobile
  Alt text: "Glass distillation equipment in the perfumery atelier"

ANIMATION:
  Text: reveals on scroll (fade + translate, 800ms)
  Image: parallax on scroll (moves at 30% speed, max 60px)
  No hover effects on image (it's atmospheric, not interactive)
```

### 1.8 Section 5: Featured Formula

```
+------------------------------------------------------------------+
|                                                                   |
|               Featured Formula                                    |
|                                                                   |
|  +----------+  +----------+  +----------+  +----------+          |
|  | [Bottle] |  | [Bottle] |  | [Bottle] |  | [Bottle] |          |
|  |          |  |          |  |          |  |          |          |
|  | Morning  |  | Evening  |  | Forest   |  | Ocean    |          |
|  | Light    |  | Silence  |  | Walk     |  | Memory   |          |
|  |          |  |          |  |          |  |          |          |
|  | Peaceful |  | Calm     |  | Earthy   |  | Fresh    |          |
|  | Spring   |  | Winter   |  | Autumn   |  | Summer   |          |
|  |          |  |          |  |          |  |          |          |
|  +----------+  +----------+  +----------+  +----------+          |
|                                                                   |
|  [View All Formulas >]                                            |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 12 columns, 4 cards of 3 columns each
    Card: col 1-3, 4-6, 7-9, 10-12
  
  Tablet: 8 columns, 2 cards of 4 columns each (2 rows)
  
  Mobile: 4 columns, 1 card per row (4 rows)

TITLE:
  text: "Formula Unggulan" — display-md (48px), 300 weight
  color: text-primary
  margin-bottom: 48px

CARDS (4 items):
  Card component: formula-card (from Design System)
  
  Structure:
    - Image area: top 60% of card, bottle render or bottle photo
      on warm background (stone, wood, or paper texture)
      Each bottle has a distinct color accent to differentiate
      (warm amber, cool blue, forest green, ocean teal)
    
    - Name: heading-sm (24px), 500 weight
      margin-top: 16px
    
    - Mood tag: badge, default variant, sm size
      color: text-secondary
    
    - Season tag: badge, default variant, sm size
      color: text-secondary
  
  Card dimensions: 1:1.3 ratio (width : height)
    Image area: 60% of card height
    Content area: 40% of card height
  
  Hover: scale 1.015, shadow deepens (shadow-card-hover)
    "View Formula" button appears at bottom of image area
    (fade in, 0.3s, white bg with 90% opacity text overlay)

LINK:
  text: "View All Formulas >"
  font: body-md, interactive-primary
  margin-top: 32px
  text-align: center (below the card grid)
  hover: underscore animation

ANIMATION:
  Title: fade in + translate up (800ms)
  Cards: stagger in from bottom (each 500ms, 100ms delay)
  Hover: card scale 1.015 + shadow (300ms, easing out)
```

### 1.9 Section 6: Testimonials

```
+------------------------------------------------------------------+
|                                                                   |
|               What Our Storytellers Say                           |
|                                                                   |
|               "I never knew my memory had a scent until            |
|                Rasa showed me. It's like holding a piece           |
|                of my past in a bottle."                           |
|                                                                   |
|               — Maya, Jakarta                                     |
|                                                                   |
|               ○ ○ ○ ○ ○ (dot indicators)                         |
|               < [prev]    [next] >                                 |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom
  Background: bg-secondary (#EFE8DE) — subtle visual break

LAYOUT:
  Desktop: 8 columns centered (col 3-10)
    Single testimonial at a time (carousel)
    Navigation arrows on sides (col 1 and col 12, absolute positioned)
  
  Tablet: 8 columns, same centered layout
    Arrows at bottom instead of sides
  
  Mobile: 4 columns
    Arrows at bottom

TITLE:
  text: "Kata Mereka" — heading-xl (40px), 300 weight
  color: text-primary
  text-align: center
  margin-bottom: 48px

TESTIMONIAL:
  Quote icon: Large opening quotation mark (display-xxl, 96px)
    color: border-default (very subtle, decorative)
    positioned top-left of quote text, absolute or negative margin
  
  Quote text: body-xl (20px), 300 weight, italic
    color: text-primary
    text-align: center
    max-width: 600px
    margin: 0 auto
    line-height: 1.6
  
  Attribution: body-md (16px), 400 weight
    color: text-secondary
    text-align: center
    margin-top: 24px
    "— Name, Location"

CAROUSEL:
  Type: Single testimonial visible, swipe/click to advance
  Dots: 3-5 dots below testimonial, centered
    Active dot: 8px circle, bg interactive-primary
    Inactive dot: 8px circle, bg border-default
    Spacing: 8px between dots
  
  Navigation: Left/right arrows (icon buttons)
    Desktop: positioned at sides of testimonial (absolute)
    Tablet/Mobile: below dots, centered
  
  Transition: Current fades out (300ms), new fades in (500ms)
    or slide (600ms) — slide preferred for mobile touch

ANIMATION:
  Title: fade in (500ms)
  Testimonials: cross-fade transition between items (500ms)
  Dots: active dot fills with color (200ms)
  Arrows: hover bg change (200ms)
```

### 1.10 Section 7: Journal Preview

```
+------------------------------------------------------------------+
|                                                                   |
|               From the Journal                                    |
|                                                                   |
|  +------------+  +------------+  +------------+                   |
|  | [Image]    |  | [Image]    |  | [Image]    |                   |
|  |            |  |            |  |            |                   |
|  | Category   |  | Category   |  | Category   |                   |
|  |            |  |            |  |            |                   |
|  | Article    |  | Article    |  | Article    |                   |
|  | Title      |  | Title      |  | Title      |                   |
|  |            |  |            |  |            |                   |
|  | May 15     |  | May 12     |  | May 8      |                   |
|  | 5 min read |  | 4 min read |  | 6 min read |                   |
|  +------------+  +------------+  +------------+                   |
|                                                                   |
|  [View All Articles >]                                            |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 12 columns, 3 cards of 4 columns each
  Tablet: 8 columns, 2 cards of 4 columns (2 rows on tablet)
  Mobile: 4 columns, single column stack

TITLE:
  text: "Dari Jurnal" — display-md (48px), 300 weight
  color: text-primary
  margin-bottom: 48px

CARDS: journal-card (from Design System)
  Image area: 16:9 ratio
    Style: Warm editorial photography (ingredients, atelier, nature)
    No text on image
    
  Category tag: badge, positioned top-left of image (absolute)
    variant: default, size: sm
    
  Title: heading-sm (24px), 500 weight
    margin-top: 12px
  
  Meta: body-sm (14px), text-secondary
    "May 15 · 5 min read"
    margin-top: 8px
  
  Hover: image scales 1.03 (300ms), shadow deepens on card

LINK:
  text: "View All Articles >"
  font: body-md, interactive-primary
  margin-top: 32px
  text-align: center

ANIMATION:
  Title: fade in + translate (800ms)
  Cards: stagger from bottom (500ms each, 120ms delay)
  Image zoom on hover (300ms)
```

### 1.11 Section 8: Collections Preview (Optional Section)

```
+------------------------------------------------------------------+
|                                                                   |
|               Explore Collections                                 |
|                                                                   |
|  +----------------------------+  +-----------------------------+ |
|  |                            |  |                             | |
|  |    [Large image:           |  |   [Large image:             | |
|  |     Limited Edition        |  |    Seasonal Collection      | |
|  |     bottle on stone]       |  |    bottles on wood]         | |
|  |                            |  |                             | |
|  |    Limited Editions         |  |   Seasonal                  | |
|  |    Hand numbered.          |  |   Inspired by the time      | |
|  |    Unrepeatable.          |  |   of year.                   | |
|  |                            |  |                             | |
|  +----------------------------+  +-----------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 12 columns, 2 items of 6 columns each
  Tablet: 8 columns, 2 items of 4 columns each
  Mobile: 4 columns, stacked

Each item is a linked card with:
  - Background image (collection hero shot)
  - Overlay gradient (bottom to top, dark to transparent, 50% height)
  - Title (heading-md, 28px, white)
  - Description (body-sm, white at 80% opacity)
  - Full card is clickable

Hover: image scale 1.03 (500ms), overlay darkens slightly
```

### 1.12 Responsive Behavior Summary (Landing Page)

```
MOBILE SPECIFIC:
  - Hero: Reduced font (display-lg 48px max), stacked CTA buttons (not inline)
  - Sticky bottom CTA "Start Your Story" appears after hero scroll (fixed bar)
  - All sections: padding 48px top/bottom
  - All cards: single column, full width
  - Images: 16:9 or 4:3 ratio (not portrait)
  - Testimonials: no side arrows, swipeable
  - Journal: single column, cards stack
  - Collections: single column, full width images
  - Navigation: hamburger menu (right), no visible links

TABLET SPECIFIC:
  - Hero: Reduced font (display-xl 64px max)
  - Section padding: 64px top/bottom
  - Cards: 2 columns (not 3-4)
  - Craft section: stacked (not side-by-side)
  - How It Works: 2x2 grid
  - Navigation: compact (links may be hidden behind hamburger)
```

### 1.13 Performance Recommendations

```
IMAGES:
  - Hero background: WebP format, 2 sizes (1920px, 1024px)
    Lazy load below-fold images
    Use <picture> element with AVIF fallback
  
  - Card images: WebP, 600px width, srcset for responsive
  
  - Bottle renders: SVG preferred (scales infinitely, small file size)
    PNG fallback for complex renders

LOADING:
  - Critical CSS inlined (above-fold styles)
  - Font-display: swap for all typefaces
  - Preload hero image (priority high)
  - Lazy load below-fold sections with Intersection Observer
  
  - Skeleton loading: For hero, show bg-color #F6F2EC while image loads
    For cards, show skeleton cards (see Design System)

ANIMATION:
  - Use CSS transforms and opacity only (GPU accelerated)
  - Avoid animating width, height, or top/left
  - Prefer requestAnimationFrame for JS animations (GSAP)
  - Respect prefers-reduced-motion
```

### 1.14 Loading State

```
On initial page load:
  1. Background color #F6F2EC appears immediately (no white flash)
  2. Hero image loads (highest priority)
  3. Fonts load (font-display: swap, fallback to Georgia for serif,
     Arial for sans-serif)
  4. When hero image loads: fade in transition (500ms)
  5. Hero text animates in (staggered, see animation section)
  6. Below-fold sections load progressively (Intersection Observer)

Skeleton (if content is slow to load):
  - Hero: bg-primary, no skeleton needed (the bg IS the skeleton)
  - Cards: skeleton card components with pulse animation
  - Images: progressive JPEG/WebP (loads blurry then sharpens)
  - Text: skeleton text lines (3 lines, last 60% width)
```

### 1.15 Empty / Error State

The landing page has minimal empty/error states since it's static content.
Edge cases:
  - Hero image fails to load: Show bg-color #F6F2EC with text only
    (no broken image icon)
  - Journal section fails: Hide the section (graceful degradation)
  - Testimonials fail: Hide the section
  - Featured formula fails: Hide the section
  - All other content is static text, no loading needed

---

## 2. ABOUT PAGE (/about)

### 2.1 Purpose
Communicate the human story behind Historia. Why it exists, who created it, and what it believes. This is not a corporate "About Us" page — it is a narrative experience that deepens the emotional connection. The page should feel like reading a beautifully designed book chapter.

### 2.2 User Goal
Understand the brand's origin and philosophy. Feel trust in the craftsmanship. Feel emotionally connected to the people behind Historia. Leave with a clear sense of "these are my kind of people."

### 2.3 Layout Architecture

```
DESKTOP (1440px+):
  Container: max-width 1600px, content 1280px, centered
  Grid: 12 columns, 24px gutter, 96px margin

  Section Flow:
  1. HERO            — Editorial split layout (6+6), story + portrait
  2. PHILOSOPHY      — 8-col centered, manifesto text
  3. TIMELINE        — Full-width, vertical timeline with milestones
  4. STUDIO GALLERY  — 12-col editorial photo grid (masonry)
  5. AWARDS          — 12-col grid, press logo bar
  6. STUDIO VALUES   — 12-col, 3-column value cards
  7. CTA             — 8-col centered, "Start Your Story"

TABLET (768-1023px):
  Grid: 8 columns, 48px margins, 24px gutter
  Sections: same flow, reduced spacing (64px)
  Hero: stacked (image above text)
  Timeline: simplified

MOBILE (<768px):
  Grid: 4 columns, 24px margins, 16px gutter
  Sections: stacked single column
  Section padding: 48px
  Hero: full-width image, compact text
  Gallery: single column
```

### 2.4 Section 1: Hero — Brand Story

```
+------------------------------------------------------------------+
|                                                                   |
|  +---------------------------+  +-------------------------------+ |
|  |                           |  |  The Story                    | |
|  |    [Portrait image:       |  |  of a Scent                  | |
|  |     Founder in atelier,   |  |                               | |
|  |     soft window light,    |  |  Historia was born from a     | |
|  |     candid moment,        |  |  simple belief: that every    | |
|  |     no posed smile]       |  |  person carries a unique       | |
|  |                           |  |  scent story waiting to be    | |
|  |                           |  |  told.                        | |
|  |                           |  |                               | |
|  |                           |  |  Founded in 2024 by Elias     | |
|  |                           |  |  Voss and Maya Chen,          | |
|  |                           |  |  Historia bridges ancient     | |
|  |                           |  |  perfumery tradition with     | |
|  |                           |  |  modern AI to create           | |
|  |                           |  |  perfumes that capture         | |
|  |                           |  |  personal memory.              | |
|  |                           |  |                               | |
|  +---------------------------+  +-------------------------------+  |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom (desktop)
  Section padding: 64px top, 64px bottom (tablet)
  Section padding: 48px top, 48px bottom (mobile)

LAYOUT:
  Desktop: 6 + 6 column split
    Image: col 1-6 (span 6 columns)
    Text: col 7-12 (span 6 columns), vertical center alignment
    No title bar — the section title "The Story of a Scent" is the
      first text element, integrated into the layout
  
  Tablet: 8 columns, stacked
    Image: 8 columns, height 400px
    Text: 8 columns, padding-top 32px
  
  Mobile: 4 columns, stacked
    Image: 4 columns, height 280px
    Text: 4 columns, padding-top 24px

IMAGE:
  Content: Portrait of founder(s) in the atelier. Not a studio
    headshot. Candid, natural light, warm tones. The subject is
    doing something — smelling a blotter, arranging bottles,
    writing in a notebook. Shallow depth of field (background
    softly blurred into the atelier). No direct eye contact with
    camera. This creates an honest, unposed feeling.
  
  Style: Editorial documentary. Warm color grade (temp +5, tint +2).
    Shadows lifted. Light film grain. The image should look like
    it belongs in a premium magazine editorial.
  
  Aspect ratio: 3:4 (portrait) on desktop, 16:9 on mobile
  Alt text: "Founder in the Historia atelier, working with perfume materials"

TEXT:
  Title: "The Story of a Scent" — display-lg (64px), 300 weight
    font-family: display
    color: text-primary
    line-height: 1.0
    tracking: -0.01em
    margin-bottom: 24px
  
  Body paragraph: body-lg (18px), 300 weight
    font-family: body
    color: text-secondary
    line-height: 1.6
    max-width: 440px
  
  CTA: "Meet the Founders" link — body-md, interactive-primary
    margin-top: 24px
    hover: underscore animation

ANIMATION:
  Page load:
    1. Image fades in + slight scale (1.02 to 1.0, 1.2s, easing natural)
    2. Title fades up + in (800ms, delay 300ms)
    3. Body text fades in (500ms, delay 500ms)
    4. Link fades in (500ms, delay 700ms)
  
  Scroll: Image has subtle parallax (30% speed, max 30px)
  Hover: Link underscore appears center-out (300ms)
```

### 2.5 Section 2: Philosophy / Manifesto

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|                    We believe perfume                              |
|                    is not what you wear.                           |
|                    It is what you remember.                        |
|                                                                   |
|                    In a world of mass production, we chose         |
|                    the slow path. One story at a time.            |
|                    One bottle at a time. One memory at            |
|                    a time.                                        |
|                                                                   |
|                    Technology, for us, is not efficiency.          |
|                    It is intimacy. AI that listens.               |
|                    Algorithms that translate emotion.              |
|                    Craft that makes it real.                       |
|                                                                   |
|                    — Historia                                                      |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 128px top, 128px bottom (desktop)
  Section padding: 96px top, 96px bottom (tablet)
  Section padding: 64px top, 64px bottom (mobile)
  Background: bg-secondary (#EFE8DE)

LAYOUT:
  Desktop: 8 columns centered (col 3-10)
    Text block centered horizontally and vertically
  
  Tablet: 8 columns, same layout
    
  Mobile: 4 columns, reduced font sizes

TYPOGRAPHY:
  Main statement: display-md (48px), 300 weight
    font-family: editorial (Cormorant Garamond)
    color: text-primary
    text-align: center
    line-height: 1.2
    max-width: 640px
    margin: 0 auto 48px
  
  Body block: body-lg (18px), 300 weight
    font-family: body
    color: text-secondary
    text-align: center
    line-height: 1.8
    max-width: 520px
    margin: 0 auto
  
  Attribution: body-md (16px), 500 weight
    font-family: body
    color: text-primary
    text-align: center
    margin-top: 48px
    tracking: 0.05em (all-caps style if uppercase)

DECORATION:
  A thin horizontal rule (1px, border-default, 60px wide)
    centered above and below the body block
  
  Small decorative element: A subtle floral or ampersand ornament
    (24x24px SVG, color border-default, centered)
    positioned between the main statement and body block

ANIMATION:
  On scroll enter (when section reaches 85% viewport):
    1. Main statement fades up (800ms, easing natural)
    2. Decorative element fades in (500ms, delay 200ms)
    3. Body text fades up (800ms, delay 400ms)
    4. Attribution fades in (500ms, delay 600ms)
    5. Horizontal rules expand from center (600ms each)
```

### 2.6 Section 3: Timeline

```
+------------------------------------------------------------------+
|                                                                   |
|               Our Journey                                         |
|                                                                   |
|                                                                   |
|    2024                                                                |
|    ● Founded                                                      |
|    Historia is founded by Elias Voss and Maya Chen in             |
|    Florence, Italy. Two perfumers, one computer scientist.       |
|    ───────────────────────────────────────────────────────        |
|                                                                   |
|    2025                                                                |
|    ● First Formula                                                |
|    After 18 months of research, the first AI-generated            |
|    perfume formula is successfully blended. "Morning Light"      |
|    is born.                                                        |
|    ───────────────────────────────────────────────────────        |
|                                                                   |
|    2026                                                                |
|    ● Public Launch                                           |
|    Historia opens its doors. The world's first AI perfumer        |
|    is available to everyone.                                       |
|    ───────────────────────────────────────────────────────        |
|                                                                   |
|    2026                                                                |
|    ● 10,000 Stories                                               |
|    Historia reaches 10,000 unique perfume stories created.         |
|    Each one a memory, captured in a bottle.                       |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom (desktop)
  Section padding: 64px top, 64px bottom (tablet)
  Section padding: 48px top, 48px bottom (mobile)

LAYOUT:
  Desktop: 8 columns centered (col 3-10)
    Vertical timeline with items alternating left/right
    OR single column centered (preferred for readability)
  
  Tablet: 8 columns, single column centered timeline
    
  Mobile: 4 columns, single column, reduced spacing

TITLE:
  text: "Our Journey" — display-md (48px), 300 weight
  font-family: heading
  color: text-primary
  text-align: center
  margin-bottom: 64px

TIMELINE ITEMS (3-4 milestones):
  Year label: body-sm (14px), 500 weight
    color: text-tertiary
    tracking: 0.1em (all-caps)
    margin-bottom: 8px
  
  Event title: heading-sm (24px), 500 weight
    font-family: heading
    color: text-primary
    margin-bottom: 8px
  
  Description: body-md (16px), 400 weight
    font-family: body
    color: text-secondary
    line-height: 1.6
    max-width: 480px
  
  Separator: horizontal rule (1px, border-default)
    margin: 40px 0 (last item has no separator)
  
  Dot: 8px circle, bg interactive-primary
    positioned to the left of the timeline (absolute)
    acts as a visual anchor for each milestone

TIMELINE LINE:
  A vertical line (1px, border-default) running down the left side
    of the timeline items, connecting the dots
    Hidden on mobile (dots remain)

ANIMATION:
  Title: fade in + translate up (800ms)
  Timeline items: stagger in from left (each 600ms, 200ms delay)
    Each item: dot pulse animation on entry (scale 0→1, 400ms)
  Separators: expand from center (600ms)
```

### 2.7 Section 4: Studio Gallery

```
+------------------------------------------------------------------+
|                                                                   |
|               The Atelier                                         |
|                                                                   |
|  +--------+ +--------+ +--------+ +--------+ +--------+          |
|  | [img1] | | [img2] | | [img3] | | [img4] | | [img5] |          |
|  | tall   | | wide   | | tall   | | wide   | | tall   |          |
|  +--------+ +--------+ +--------+ +--------+ +--------+          |
|                                                                   |
|  +--------+ +--------+ +--------+ +--------+ +--------+          |
|  | [img6] | | [img7] | | [img8] | | [img9] | | [img10]|          |
|  | wide   | | tall   | | wide   | | tall   | | wide   |          |
|  +--------+ +--------+ +--------+ +--------+ +--------+          |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom (desktop)
  Section padding: 64px top, 64px bottom (tablet)
  Section padding: 48px top, 48px bottom (mobile)

LAYOUT:
  Desktop: 12 columns, masonry-style grid
    Images arranged in 2 rows of 5 columns each
    Tall images: 2 columns wide, 2 rows tall (span 2 cols, 2 rows)
    Wide images: 3 columns wide, 1 row tall
    This creates an organic, editorial photo grid feel
    
    Row 1: Tall(2) | Wide(3) | Tall(2) | Wide(3) | Tall(2)
    Row 2: Wide(3) | Tall(2) | Wide(3) | Tall(2) | Wide(3)
  
  Tablet: 8 columns
    Reduced grid: 2 columns wide for tall, 4 columns for wide
  
  Mobile: 4 columns
    Single column stack, images at 4:3 or 16:9 ratio

IMAGES (10 total):
  All images follow the atelier photography direction:
  
  1. Overview of the perfumery studio — workbenches, shelves of bottles
  2. Close-up of raw ingredients — amber crystals, dried petals, resins
  3. Distillation equipment — glass, copper, steam
  4. Hands arranging dried flowers on a wooden surface
  5. Bottles on a windowsill, morning light streaming through
  6. Ingredients in glass jars, labeled in handwriting
  7. Mortar and pestle with ground ingredients
  8. Perfume organ — hundreds of scent vials arranged in a circle
  9. Finished bottles on a wooden display shelf
  10. A single bottle on a stone surface, dramatic side light
  
  All images: warm color grade, lifted shadows, slight grain
  No people in focus (or people as abstract silhouettes)

ASPECT RATIOS:
  Tall: 2:3 (portrait)
  Wide: 3:2 (landscape)
  Mobile fallback: 4:3 for all images

ANIMATION:
  Gallery items: stagger in with fade + scale (0.95→1.0)
    Each item: 500ms, 100ms delay between items
  Hover: subtle scale (1.02) with shadow increase (300ms)
  Click: opens lightbox (see lightbox component in Design System)

LIGHTBOX:
  Background: bg-overlay (rgba 29,29,27, 0.9)
  Image: centered, max 90vw / 85vh
  Close button: top-right corner, white, 40x40px
  Navigation: left/right arrows at image edges
  Caption: bottom-center, white text, body-sm
  Transition: fade (500ms)
```

### 2.8 Section 5: Awards & Press

```
+------------------------------------------------------------------+
|                                                                   |
|               Recognitions                                        |
|                                                                   |
|  [VOGUE]  [ELLE]  [GQ]  [WALLPAPER*]  [MONOCLE]  [FT]           |
|                                                                   |
|  "The most beautiful intersection of technology and               |
|   perfumery we have seen." — Vogue                               |
|                                                                   |
|  "Historia redefines what personalized luxury means."            |
|   — Wallpaper*                                                     |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom (desktop)
  Section padding: 64px top, 64px bottom (tablet)
  Section padding: 48px top, 48px bottom (mobile)
  Background: bg-primary (#F6F2EC)

LAYOUT:
  Desktop: 12 columns
    Logos: centered row of logos (each ~120px wide, grayscale)
    Quote: 8 columns centered (col 3-10), below logos
  
  Tablet: 8 columns
    Logos: wrapped to 2 rows, 3-4 per row
    Quote: 8 columns
  
  Mobile: 4 columns
    Logos: 2 per row, scaled down
    Quote: full width

TITLE:
  text: "Recognitions" — display-md (48px), 300 weight
  font-family: heading
  color: text-primary
  text-align: center
  margin-bottom: 48px

PRESS LOGOS:
  Format: Grayscale SVGs (or PNG with 60% opacity treatment)
    All logos rendered at consistent visual weight (not brand colors)
    Hover: full opacity, slight scale 1.05 (300ms)
  
  Layout: flex row, centered, gap 48px between logos
    max 6-8 logos per row
  
  Alt text: "Vogue", "Elle", etc. (publication names)

PRESS QUOTES:
  Single rotating quote (like testimonials carousel)
    OR multiple quotes visible at once (preferred)
  
  Each: body-xl (20px), 300 weight, italic
    font-family: editorial (Cormorant Garamond)
    color: text-primary
    text-align: center
    max-width: 480px
    margin: 0 auto 16px
  
  Attribution: body-sm (14px), 500 weight
    color: text-secondary
    text-align: center
    tracking: 0.05em

ANIMATION:
  Title: fade in (500ms)
  Logos: stagger in from bottom (each 400ms, 80ms delay)
  Quotes: fade up + in (800ms, delay 400ms)
  Logo hover: opacity 1.0, scale 1.05 (300ms)
```

### 2.9 Section 6: Studio Values

```
+------------------------------------------------------------------+
|                                                                   |
|               What We Stand For                                   |
|                                                                   |
|  +----------------+  +----------------+  +----------------+      |
|  |                |  |                |  |                |      |
|  |  Craft         |  |  Intimacy      |  |  Sustainability|      |
|  |                |  |                |  |                |      |
|  | Every bottle is|  | Every perfume  |  | We source      |      |
|  | hand-blended   |  | begins with a  |  | ethically,     |      |
|  | by master      |  | conversation.  |  | use minimal    |      |
|  | perfumers.     |  | Not a form.    |  | packaging,     |      |
|  | No automation  |  | Not a survey.  |  | and offset     |      |
|  | in the craft.  |  | Just a story.  |  | our carbon.    |      |
|  |                |  |                |  |                |      |
|  +----------------+  +----------------+  +----------------+      |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom (desktop)
  Section padding: 64px top, 64px bottom (tablet)
  Section padding: 48px top, 48px bottom (mobile)

LAYOUT:
  Desktop: 12 columns, 3 cards of 4 columns each
    Card 1: col 1-4 | Card 2: col 5-8 | Card 3: col 9-12
  
  Tablet: 8 columns
    2 cards per row (4 cols each), third card centered below
  
  Mobile: 4 columns, stacked

TITLE:
  text: "What We Stand For" — display-md (48px), 300 weight
  color: text-primary
  text-align: center
  margin-bottom: 48px

VALUE CARDS (3):
  Card component: value-card (from Design System)
  
  Icon: 48x48px SVG icon above title
    color: interactive-primary
    margin-bottom: 16px
  
  Title: heading-md (28px), 300 weight
    font-family: heading
    color: text-primary
    margin-bottom: 12px
    text-align: center
  
  Description: body-md (16px), 400 weight
    font-family: body
    color: text-secondary
    text-align: center
    line-height: 1.6
  
  Card container: no background (transparent), no border
    Just padding: 32px around content
    
  Hover: no visual change (intentional — these are statements,
    not interactive cards)

ANIMATION:
  Title: fade in (500ms)
  Cards: stagger in from bottom (each 500ms, 150ms delay)
```

### 2.10 Section 7: CTA — Start Your Story

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|               Ready to Discover Your Scent?                        |
|                                                                   |
|               Your memory is waiting to be captured.              |
|               Your perfect scent is one conversation away.         |
|                                                                   |
|               [Start Your Story]                                   |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 128px top, 128px bottom (desktop)
  Section padding: 96px top, 96px bottom (tablet)
  Section padding: 64px top, 64px bottom (mobile)
  Background: bg-secondary (#EFE8DE)

LAYOUT:
  Desktop: 8 columns centered (col 3-10)
  Tablet: 8 columns
  Mobile: 4 columns

TITLE:
  text: "Ready to Discover Your Scent?" — display-md (48px), 300 weight
  font-family: heading
  color: text-primary
  text-align: center
  margin-bottom: 16px

DESCRIPTION:
  text: "Your memory is waiting to be captured. Your perfect scent is one conversation away."
  font: body-lg (18px), 300 weight
  color: text-secondary
  text-align: center
  max-width: 400px
  margin: 0 auto 32px

BUTTON:
  variant: button-primary, size: LG
  centered below text
  hover: bg darkens (#1A1816), 200ms

ANIMATION:
  Section enter: fade up (800ms)
  Button: subtle pulse every 4 seconds (scale 1.0→1.02→1.0, 1.5s)
    to draw attention (disabled if prefers-reduced-motion)
```

### 2.11 Responsive Behavior Summary (About Page)

```
TABLET SPECIFIC:
  - Hero: stacked layout (image above text)
  - Philosophy: reduced font (display-md 36px)
  - Timeline: simplified (dots left, content right, no alternating)
  - Gallery: 2-3 columns instead of 5
  - Press logos: wrapped to 2 rows
  - Values: 2 columns, third centered below

MOBILE SPECIFIC:
  - Hero: compact (display-lg 36px), image 16:9
  - Philosophy: body text adjusted to body-md
  - Timeline: no connecting line, just dots and content
  - Gallery: single column, swipeable
  - Press logos: 2 per row, smaller
  - Values: single column
  - CTA: full-width button

CONTAINER WIDTHS:
  Desktop: max-width 1600px, content 1280px
  Tablet: 100% - 96px (48px each side)
  Mobile: 100% - 48px (24px each side)
```

### 2.12 Performance & States

```
PERFORMANCE:
  - Hero image: WebP, 2 sizes (1200px, 800px)
    Preloaded (priority high)
  - Gallery images: WebP, lazy loaded with IntersectionObserver
    Progressive loading (blur-up placeholder)
  - Press logos: SVG preferred (vector, small file size)
  - Animations: CSS transforms + opacity only
  - Critical CSS inlined

LOADING STATE:
  - Page bg #F6F2EC appears immediately
  - Hero section: image loads first (fade in 500ms)
    Text appears after image (800ms stagger)
  - Below-fold: sections appear as user scrolls
  - Gallery: blurred placeholder (10px Gaussian blur, 20px size)
    transitions to sharp image on load (1s fade)

EMPTY / ERROR STATE:
  - Hero image fails: bg-secondary color with text only
  - Gallery images fail: individual items show bg-tertiary
    with camera icon (outline, 40x40px, text-tertiary)
  - Press logos fail: hide individual logo (no broken image)
  - All text content is static — no loading/empty concerns
  - Timeline data is hardcoded — no API dependency
```

### 2.13 SEO

```
PAGE TITLE: "About — Historia Perfumery"
META DESCRIPTION: "Discover the story behind Historia Perfumery. Founded in Florence, 
  where ancient perfumery tradition meets modern AI to create perfumes that capture 
  personal memory."

OPEN GRAPH:
  og:title: "About — Historia Perfumery"
  og:description: "The story behind the world's first AI perfumer."
  og:image: /images/og-about.jpg (hero image, 1200x630px)
  og:type: website

STRUCTURED DATA:
  @type: Organization
  name: Historia Perfumery
  foundingDate: 2024
  founders: ["Elias Voss", "Maya Chen"]
  description: "AI-powered luxury perfumery that creates custom perfumes from personal stories."
```

---

## 3. OUR CRAFT PAGE (/craftsmanship)

### 3.1 Purpose
Demonstrate the artistry, quality, and tradition behind every Historia perfume. This page must instill trust and justify the luxury positioning. The user should feel that every detail matters, that nothing is mass-produced, and that the price is earned.

### 3.2 User Goal
Understand the craftsmanship process. Feel confident that the perfume will be high quality. Appreciate the human skill behind the AI technology. Feel the romance of traditional perfumery.

### 3.3 Layout Architecture

```
DESKTOP:
  Container: max-width 1600px, content 1280px
  Grid: 12 columns

  Section Flow:
  1. HERO        — Full-bleed image with overlaid title
  2. INGREDIENTS — Editorial grid of ingredient stories
  3. PROCESS     — Vertical narrative with full-bleed image breaks
  4. PHILOSOPHY  — Center-aligned manifesto (editorial type)
  5. QUALITY     — Grid of quality standards
  6. CTA         — "Start Your Story"

TABLET: 8 columns, reduced spacing
MOBILE: 4 columns, stacked
```

### 3.4 Section 1: Hero

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|                                                                   |
|                                                                   |
|                    Our Craft                                       |
|                                                                   |
|                    Where tradition meets technology.               |
|                                                                   |
|                                                                   |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

BACKGROUND IMAGE:
  Full-bleed, full viewport height (100vh or 700px min)
  Content: Extreme close-up of perfume ingredients — amber crystals,
    dried rose petals, vanilla pods scattered on a dark wooden surface.
    Macro photography, shallow depth of field. Warm side lighting
    creating dramatic shadows and highlights on the textured surface.
  
  Style: Dark, dramatic, tactile. High contrast. The texture of each
    ingredient should be visibly distinct — you can almost feel them.
  Overlay: Dark gradient (top/bottom, 30% opacity for readability)

TYPOGRAPHY:
  Title: "Our Craft" — display-xxl (96px), 200 weight (thin)
    font-family: display
    color: text-inverse
    text-align: center
    tracking: -0.02em
    line-height: 1.0
  
  Subtitle: body-xl (20px), 300 weight
    color: text-inverse at 80% opacity
    text-align: center
    margin-top: 16px

LAYOUT:
  Text centered both horizontally and vertically (top 50%)
  Hero: 100vh desktop, 80vh tablet, 70vh mobile

ANIMATION:
  Image: slow zoom in (1.05 to 1.0, 3s) on page load
  Title: fade up + in (1.2s, delay 300ms)
  Subtitle: fade in (800ms, delay 600ms)
  Scroll indicator: same as landing page (bottom 40px)
```

### 3.5 Section 2: Ingredients

```
+------------------------------------------------------------------+
|                                                                   |
|               Sourced from the World's Best                       |
|                                                                   |
|  +----------+  +----------+  +----------+                         |
|  | [Image]  |  | [Image]  |  | [Image]  |                         |
|  |          |  |          |  |          |                         |
|  | Tunisian |  | Indian   |  | French   |                         |
|  | Neroli   |  | Sandal-  |  | Lavender |                         |
|  |          |  | wood     |  |          |                         |
|  | Hand-    |  | 50-year  |  | Grown in |                         |
|  | picked   |  | aged     |  | Provence |                         |
|  | petals   |  | wood     |  | fields   |                         |
|  +----------+  +----------+  +----------+                         |
|                                                                   |
|  +----------+  +----------+  +----------+                         |
|  | [Image]  |  | [Image]  |  | [Image]  |                         |
|  |          |  |          |  |          |                         |
|  | Italian  |  | Moroccan |  | Madagas- |                         |
|  | Bergamot |  | Rose     |  | can      |                         |
|  |          |  |          |  | Vanilla   |                         |
|  | Calabrian|  | Damask   |  | Bourbon  |                         |
|  | citrus   |  | rose     |  | vanilla  |                         |
|  +----------+  +----------+  +----------+                         |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 12 columns, 2 rows of 3 cards, each card 4 columns
    Card row 1: cols 1-4, 5-8, 9-12
    Card row 2: cols 1-4, 5-8, 9-12
  
  Tablet: 2 columns (3 rows), 4 cols each
  
  Mobile: single column

TITLE:
  text: "Sourced from the World's Best" — display-md (48px), 300 weight
  text-align: center
  margin-bottom: 48px

INGREDIENT CARDS (6):
  Image: close-up macro of the ingredient
    3:4 portrait ratio
    Warm, dramatic lighting
    Texture is visible and tactile
  
  Ingredient name: heading-sm (24px), 500 weight
    margin-top: 16px
  
  Origin/Badge: body-sm (14px), text-secondary
    margin-top: 4px
  
  Description: body-sm (14px), text-secondary
    margin-top: 8px
    max-width 240px

  Hover: image scale 1.03 (400ms), no other interaction
```

### 3.6 Section 3: Process — Vertical Narrative

```
+------------------------------------------------------------------+
|                                                                   |
|               The Making of a Perfume                              |
|                                                                   |
|  1. Selection                                                      |
|     Each ingredient is hand-selected by our master perfumers.      |
|     Only the finest harvests. Only the purest extractions.         |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |  [Full-width image: hands sorting through rose petals]       | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  2. Blending                                                      |
|     The formula is brought to life. Oils are measured by drop,    |
|     not by machine. The perfumer's nose is the final judge.       |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |  [Full-width image: amber liquid dripping into glass vial]   | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  3. Maturation                                                    |
|     Each blend rests for 4-6 weeks. The scent evolves,            |
|     deepens, matures. Patience is an ingredient.                  |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |  [Full-width image: bottles aging on dark shelves]           | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  4. Bottling                                                      |
|     By hand. Each bottle is filled, labeled, and sealed            |
|     by a single artisan. Every bottle is inspected.                |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |  [Full-width image: hands carefully filling a bottle]        | |
|  +--------------------------------------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 8 columns centered (col 3-10)
    Each step: number + title + description
    Full-bleed image break between each step
    Image goes edge-to-edge (full width, no container constraint)
  
  Tablet: 8 columns, same layout
  
  Mobile: 4 columns, reduced font sizes

TITLE:
  text: "The Making of a Perfume" — display-md (48px), 300 weight
  text-align: center
  margin-bottom: 64px

STEPS (4):
  Number: display-xl (80px), 200 weight (thin)
    color: border-default (ghostly number)
    float: left or inline-block
    margin-right: 24px
  
  Title: heading-lg (32px), 300 weight
    font-family: heading
    margin-bottom: 8px
  
  Description: body-lg (18px), 300 weight
    color: text-secondary
    line-height: 1.6
    max-width: 520px
  
  Image: full bleed, 16:9 or 2.35:1 aspect ratio
    Atmospheric, warm, editorial photography
    No text on image
    Alt text describes the process step

ANIMATION:
  Steps: stagger in on scroll (each 800ms, 200ms delay)
    Number appears first, then title, then text
  Images: parallax (30% speed), fade in on scroll
```

### 3.7 Section 4: Philosophy (Editorial)

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|               "Perfume is not about smelling good.                 |
|                It is about feeling something."                     |
|                                                                   |
|               — Our Master Perfumer                               |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 128px top, 128px bottom
  Background: bg-secondary (#EFE8DE)

LAYOUT:
  Desktop: 8 columns centered
  Tablet: 8 columns
  Mobile: 4 columns

QUOTE:
  display-md (48px), 300 weight, italic
    font-family: editorial (Cormorant Garamond)
    color: text-primary
    text-align: center
    line-height: 1.3
    max-width: 640px
    margin: 0 auto 24px
  
  Attribution: body-md (16px), 500 weight
    color: text-secondary
    text-align: center
    tracking: 0.05em

ANIMATION:
  Fade up + in (1s, easing natural)
  Decorative rule expands from center before quote appears
```

### 3.8 Section 5: Quality Standards

```
+------------------------------------------------------------------+
|                                                                   |
|               Our Standards                                       |
|                                                                   |
|  +----------+  +----------+  +----------+  +----------+          |
|  |          |  |          |  |          |  |          |          |
|  | 100%     |  | 4-6      |  | Hand-    |  | No       |          |
|  | Natural  |  | Weeks    |  | Blended  |  | Animal   |          |
|  | Oils     |  | Maturation|  | by      |  | Testing  |          |
|  |          |  |          |  | Masters  |  |          |          |
|  |          |  |          |  |          |  |          |          |
|  | Every    |  | Each     |  | Every    |  | 100%     |          |
|  | oil is   |  | formula  |  | bottle   |  | cruelty- |          |
|  | pure,    |  | rests    |  | is mixed |  | free     |          |
|  | undiluted|  | to mature|  | by hand  |  | certified|          |
|  +----------+  +----------+  +----------+  +----------+          |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 12 columns, 4 cards of 3 columns each
  Tablet: 2 columns (2 rows), 4 cols each
  Mobile: Single column

TITLE:
  text: "Our Standards" — display-md (48px), 300 weight
  text-align: center
  margin-bottom: 48px

STANDARD CARDS (4):
  Number/Icon: Large number or icon (48x48px icon or display-lg number)
    color: interactive-primary
  
  Title: heading-sm (24px), 500 weight
    margin-top: 12px
  
  Description: body-sm (14px), text-secondary
    margin-top: 4px

  Card style: clean, no background, just content centered
```

### 3.9 Section 6: Craftsmanship CTA

Same pattern as About page CTA section. Text:
  "Experience the Craft" | "Your story. Our craft. One bottle." | [Start Your Story]

---

## 4. HOW AI WORKS PAGE (/how-ai-works)

### 4.1 Purpose
Explain the AI perfumer (Rasa) in human terms. Demystify the technology without boring the user. This page must build trust in the AI while maintaining the brand's warm, human-centered feeling. The AI should feel like a skilled artisan, not a chatbot.

### 4.2 User Goal
Understand what Rasa does. Trust the AI to create a perfume. Feel excited about the process. Know that a human is involved at every critical step.

### 4.3 Layout Architecture

```
DESKTOP:
  Container: max-width 1600px, content 1280px
  Grid: 12 columns

  Section Flow:
  1. HERO         — Split: Rasa introduction (AI name visual)
  2. HOW IT WORKS — Visual process flow (vertical storytelling)
  3. TRANSPARENCY — What AI does / doesn't do
  4. HUMAN TOUCH  — Human perfumer collaboration
  5. PRIVACY      — Data handling, no profiling
  6. CTA          — "Meet Rasa"
```

### 4.4 Section 1: Hero

```
+------------------------------------------------------------------+
|                                                                   |
|  +---------------------------+  +-------------------------------+ |
|  |                           |  |  Meet Rasa                    | |
|  |    [Subtle "R"            |  |                               | |
|  |     calligraphy mark      |  |  Rasa is not an algorithm.    | |
|  |     on warm paper         |  |  She is a digital perfumer.   | |
|  |     texture background]   |  |  A guide who listens to your  | |
|  |                           |  |  story and translates emotion | |
|  |                           |  |  into fragrance.              | |
|  |                           |  |                               | |
|  |                           |  |  No data collection.           | |
|  |                           |  |  No profiling.                 | |
|  |                           |  |  Just a conversation that      | |
|  |                           |  |  becomes a formula.            | |
|  |                           |  |                               | |
|  |                           |  |  [Meet Rasa]                   | |
|  +---------------------------+  +-------------------------------+  |
|                                                                   |
+------------------------------------------------------------------+

LAYOUT: 5 + 7 or 6 + 6 split
  Left: The "R" icon — large, artistic, subtle. Just a cursive letter
    "R" rendered at 240px, color border-default (barely visible),
    centered on a bg-tertiary background with paper texture.
    This is NOT an avatar — it's a typographic art piece.
  
  Right: Introduction text

RASA MARK:
  A single cursive "R" (custom SVG calligraphy) at 240px font size
    Color: border-default (#DDD4C6) — very subtle
    Background: bg-tertiary (#E8E1D8) with subtle paper grain
      (CSS noise texture, 5% opacity)
    Aspect ratio: 1:1 square, 400x400px
  
  Purpose: The "R" is barely there. It's a whisper, not a logo.
    It represents Rasa's personality — present but not intrusive.

TEXT:
  Title: "Meet Rasa" — display-lg (64px), 300 weight
  Body: body-lg (18px), 300 weight, text-secondary
  List of bullet points or short sentences (no bullets, just lines)
  CTA: button-primary "Meet Rasa" (links to /stories/new)
```

### 4.5 Section 2: Visual Process Flow

```
+------------------------------------------------------------------+
|                                                                   |
|               How It Works                                        |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |  Step 1: Your Story                                           | |
|  |  ┌──────────────────────────────────────────────────────────┐  | |
|  |  │  Begin a conversation with Rasa. Tell her about a       │  | |
|  |  │  memory. A place. A person. A feeling. There is no       │  | |
|  |  │  form to fill — just a natural conversation.             │  | |
|  |  └──────────────────────────────────────────────────────────┘  | |
|  |                                                               | |
|  |    [Chat interface mockup: speech bubbles, warm colors]       | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  ⬇ (downward arrow or connecting line)                            |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |  Step 2: Emotion Analysis                                     | |
|  |  ┌──────────────────────────────────────────────────────────┐  | |
|  |  │  Rasa analyzes your words for emotional themes, tone,    │  | |
|  |  │  and sensory language. She identifies the feeling behind │  | |
|  |  │  your memory — not keywords, but emotions.               │  | |
|  |  └──────────────────────────────────────────────────────────┘  | |
|  |                                                               | |
|  |    [Visualization: abstract emotion map, warm colors,         | |
|  |     connected dots forming a pattern]                         | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  ⬇                                                                |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |  Step 3: Formula Generation                                   | |
|  |  ┌──────────────────────────────────────────────────────────┐  | |
|  |  │  Rasa creates a unique perfume formula based on your     │  | |
|  |  │  emotional profile. She selects notes, balances           │  | |
|  |  │  concentrations, and writes the story of your scent.     │  | |
|  |  └──────────────────────────────────────────────────────────┘  | |
|  |                                                               | |
|  |    [Perfume pyramid visualization: top, heart, base notes]    | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  ⬇                                                                |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |  Step 4: Human Crafting                                       | |
|  |  ┌──────────────────────────────────────────────────────────┐  | |
|  |  │  Our master perfumers receive your formula. They blend   │  | |
|  |  │  it by hand, adjust by nose, and prepare your bottle.    │  | |
|  |  └──────────────────────────────────────────────────────────┘  | |
|  |                                                               | |
|  |    [Image: perfumer's hands at work]                         | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
|  ⬇                                                                |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |  Step 5: Your Bottle                                          | |
|  |  ┌──────────────────────────────────────────────────────────┐  | |
|  |  │  Your personalized perfume arrives in a hand-labeled     │  | |
|  |  │  bottle. The formula is yours. The story is yours.        │  | |
|  |  │  Scent is yours to keep.                                 │  | |
|  |  └──────────────────────────────────────────────────────────┘  | |
|  |                                                               | |
|  |    [Bottle mockup / lifestyle shot]                          | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom

LAYOUT:
  Desktop: 10 columns centered (col 2-11)
    Vertical flow (steps stack top to bottom)
    Each step: text panel + visual/illustration
  
  Tablet: 8 columns
    
  Mobile: 4 columns, reduced spacing

TITLE:
  text: "How It Works" — display-md (48px), 300 weight
  text-align: center
  margin-bottom: 64px

STEPS (5):
  Each step card has:
    - Step number: display-lg (64px), 200 weight, color border-default
      positioned on the left or as a large background number
    - Title: heading-lg (32px), 300 weight, margin-bottom 12px
    - Description: body-md (16px), 400 weight, text-secondary
      max-width 520px, line-height 1.6
    - Visual: illustration or image (not a screenshot — warm, designed)
      16:9 ratio, subtle border radius if needed
  
  Spacing between steps: 80px

VISUAL STYLES:
  Step 1: Chat mockup — warm bubbles on bg-secondary, soft rounded
    corners. No actual screenshots — illustrated bubbles.
  
  Step 2: Abstract emotion visualization — connected nodes,
    warm color dots, thin lines. Like a constellation of emotions.
  
  Step 3: Perfume pyramid — three horizontal bars (top/heart/base)
    with note names. Warm and minimal.
  
  Step 4: Editorial photograph — human hands, warm light.
  
  Step 5: Bottle illustration or photograph — lifestyle, warm.

CONNECTING ARROWS:
  Between each step: a downward arrow (icon, 32px, border-default)
    centered between steps. Floats gently up and down (translateY 0→-8px)
    3s cycle, infinite, subtle.

ANIMATION:
  Section enter: steps animate in as user scrolls (IntersectionObserver)
    Each step fades up + in (800ms)
    Step numbers pulse on entry (scale 1→1.05→1, 600ms)
  Arrows: continuous floating animation
```

### 4.6 Section 3: AI Transparency

```
+------------------------------------------------------------------+
|                                                                   |
|               What Rasa Does — And Doesn't Do                     |
|                                                                   |
|  +----------------------------+  +------------------------------+ |
|  | ✓ Does                     |  | ✗ Does Not Do                | |
|  |                            |  |                              | |
|  | • Listen to your story     |  | • Collect your personal data | |
|  | • Analyze emotions         |  | • Profile you                | |
|  | • Select fragrance notes   |  | • Share your story           | |
|  | • Balance concentrations   |  | • Replace human perfumers    | |
|  | • Write your scent story   |  | • Use synthetic shortcuts    | |
|  | • Learn your preferences   |  | • Store beyond your session  | |
|  |   (with permission)        |  |   (unless you save)          | |
|  +----------------------------+  +------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom
  Background: bg-secondary (#EFE8DE)

LAYOUT:
  Desktop: 10 columns centered (col 2-11), split into 5+5
  Tablet: 8 columns, stacked
  Mobile: 4 columns, stacked

TITLE:
  text: "What Rasa Does — And Doesn't Do" — heading-xl (40px), 300 weight

TWO COLUMNS:
  Each column has:
    Header: heading-md (28px), 500 weight
    List: body-md (16px), 400 weight, text-secondary
    Items: each with checkmark (✓) or cross (✗) icon
      color: semantic-success for ✓, semantic-error for ✗
    Spacing between items: 12px
    No bullet points — just the icon + text
```

### 4.7 Section 4: Human + AI Collaboration

```
+------------------------------------------------------------------+
|                                                                   |
|  +---------------------------+  +-------------------------------+ |
|  |                           |  | The Human Touch               | |
|  |    [Image: Perfumer       |  |                               | |
|  |     working with          |  | AI creates the formula.        | |
|  |     distillation          |  | Humans create the perfume.    | |
|  |     equipment, warm       |  |                               | |
|  |     light, candid]        |  | Rasa generates the blueprint,  | |
|  |                           |  | but our master perfumers       | |
|  |                           |  | bring it to life. They          | |
|  |                           |  | adjust, refine, and approve     | |
|  |                           |  | every formula before it         | |
|  |                           |  | becomes a perfume.              | |
|  |                           |  |                               | |
|  |                           |  | AI is the composer.            | |
|  |                           |  | The perfumer is the orchestra. | |
|  |                           |  |                               | |
|  +---------------------------+  +-------------------------------+  |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom
  Layout: 6+6 split, image left, text right

IMAGE: Editorial photograph of a master perfumer in the atelier
  Warm, natural light, candid moment
  No direct eye contact

TEXT:
  Title: "The Human Touch" — display-md (48px), 300 weight
  Body: body-lg (18px), 300 weight, text-secondary, line-height 1.6
  Closing line: heading-sm (24px), 500 weight, italic, margin-top 24px
```

### 4.8 Section 5: Privacy Promise

```
+------------------------------------------------------------------+
|                                                                   |
|               Your Story Is Yours                                 |
|                                                                   |
|               We believe privacy is not a feature.                |
|               It is a right.                                      |
|                                                                   |
|               • Your conversation is encrypted end-to-end         |
|               • Your story is never shared with third parties     |
|               • You can delete your story at any time             |
|               • Your formula belongs to you, not us               |
|               • No advertising. No data selling. No tracking      |
|                                                                   |
|               [Learn About Our Privacy >]                         |
|                                                                   |
+------------------------------------------------------------------+

SPACING:
  Section padding: 96px top, 96px bottom
  Layout: 8 columns centered (col 3-10)

TITLE: "Your Story Is Yours" — display-md (48px), 300 weight
SUBTITLE: body-lg (18px), italic, text-secondary, centered
LIST: body-md (16px), text-secondary, centered, max-width 480px
  Each item has a small decorative checkmark (amber accent color)
  Spacing: 12px between items
LINK: body-md, interactive-primary, centered, margin-top 32px
```

---

## 5. FAQ PAGE (/faq)

### 5.1 Purpose
Answer common questions in an editorial, non-corporate way. The FAQ should feel like a conversation with the brand, not a support page. Every answer should reinforce the brand values.

### 5.2 Layout

```
DESKTOP: 12 columns, search bar + categories + accordion items
  Search bar: 8 columns centered
  Categories: row of tags/filters
  Questions: 8 columns centered, expandable accordion

Sections:
  1. HERO      — Small hero with "Frequently Asked Questions"
  2. SEARCH    — Search bar to filter questions
  3. CATEGORIES — Filter tags
  4. QUESTIONS — Accordion list
  5. CTA       — "Still have questions? [Contact Us]"
```

### 5.3 Hero

Small hero, 400px height, bg-secondary.
Title: "Frequently Asked Questions" — display-lg (64px), centered
Subtitle: "Everything you need to know about Historia" — body-lg, centered

### 5.4 Search Bar

```
DESKTOP: 6 columns centered (col 4-9)
  Input with search icon (magnifying glass, left inset)
  Placeholder: "Search questions..."
  Real-time filtering (debounced 300ms)
  Clear button appears when text is entered

STATES:
  Default: border border-default, bg bg-primary
  Focused: border border-focus (#C4A67D), no glow
  Filled: text present
  Empty: show "No results found" below if no matches
```

### 5.5 Category Tags

```
Row of filter tags below search:
  [All] [Orders & Shipping] [The Perfume] [Rasa & AI] [Returns] [Sustainability]

  Active: tag-primary variant
  Inactive: tag-default variant
  Click: filter questions by category
```

### 5.6 Questions (Accordion)

```
Each accordion item:
  +--------------------------------------------------------------+
  | Question text here?                              [chevron v]  |
  +--------------------------------------------------------------+
  |                                                               |
  | Answer text here. Warm, conversational, thorough.              |
  | Uses body text, possibly with links.                          |
  |                                                               |
  +--------------------------------------------------------------+

STATES:
  Closed: show question, chevron down, border-bottom
  Open: show question + answer, chevron up, border-bottom
  
ANIMATION: expand/collapse (300ms, height transition)
  Content fades in (200ms delay after expand starts)

SAMPLE QUESTIONS:
  "How does the AI create my perfume?"
  "How long does it take to receive my order?"
  "Can I reorder the same perfume?"
  "What if I don't like the scent?"
  "Is my story private?"
  "How long does a bottle last?"
  "What ingredients do you use?"
  "Do you test on animals?"
  "Can I gift a Historia perfume?"
  "What sizes are available?"

CATEGORIES FOR EACH:
  Orders & Shipping: delivery, reorder, returns
  The Perfume: ingredients, longevity, sizes, gifting
  Rasa & AI: how AI works, privacy, story usage
  Returns: return policy, satisfaction guarantee
  Sustainability: ingredients sourcing, packaging, carbon

ACCORDION DESIGN:
  Padding: 24px top/bottom per item
  Border: 1px border-default between items (only at bottom of each)
  Font: body-lg (18px), 500 weight for question
    body-md (16px), 400 weight for answer, text-secondary
  Chevron: 24x24px icon, rotate 180° on open (300ms)
  Hover: bg-secondary (#EFE8DE) background change (200ms)
```

### 5.7 CTA Section

"Still have questions?" — heading-xl (40px)
"We'd love to hear from you." — body-lg
[Contact Us] — button-primary

---

## 6. CONTACT PAGE (/contact)

### 6.1 Purpose
Provide multiple ways to reach Historia. The page should feel like reaching out to a person, not a company. Warm, personal, responsive.

### 6.2 Layout

```
DESKTOP: 12 columns

Section Flow:
  1. HERO      — Small hero
  2. METHODS   — 3-column contact methods
  3. FORM      — Contact form (6 columns) + Info (6 columns)
  4. MAP/STUDIO — Studio location
```

### 6.3 Hero

400px height, bg-tertiary
Title: "Get in Touch" — display-lg (64px)
Subtitle: "We'd love to hear from you." — body-lg

### 6.4 Contact Methods (3 columns)

```
  +----------------+  +----------------+  +----------------+
  |                |  |                |  |                |
  |  [Chat icon]   |  |  [Email icon]  |  |  [WhatsApp icon]|
  |                |  |                |  |                |
  |  Chat with Us  |  |  Email Us      |  |  WhatsApp       |
  |                |  |                |  |                |
  |  Start a        |  |  hello@        |  |  +62 8XX XXXX   |
  |  conversation   |  |  historia.com  |  |  XXXX           |
  |  with Rasa      |  |                |  |                |
  |                |  |  Response:      |  |  Response:      |
  |  [Start Chat]   |  |  24-48 hours   |  |  Instant during |
  |                |  |                |  |  business hours |
  +----------------+  +----------------+  +----------------+

  Cards: 4 columns each on desktop
  Each has: icon (48x48px), title (heading-sm), detail (body-md),
    secondary detail (body-sm, text-secondary), CTA link
```

### 6.5 Contact Form + Info

```
Desktop: 6 + 6 split
  Form (left 6 columns):
    - Name (input)
    - Email (input)
    - Subject (select or input)
    - Message (textarea, 6 rows)
    - [Send Message] button
    
    Form design per Design System:
      Labels above inputs
      Inline validation on blur
      Submit button: button-primary, full width if mobile
  
  Info (right 6 columns):
    - Studio address (Florence, Italy or Jakarta)
    - Studio hours
    - Social media links (Instagram, Twitter, etc.)
    - Press inquiries link
    
    Editorial typography for the info text
    Warm, inviting language

MOBILE: stacked, form above info
```

### 6.6 Map / Studio

```
Simple map image (not interactive Google Maps — editorial style)
  or a handwritten-style map illustration
  Warm tones, minimalist
  Address overlay at bottom-left

  Alt text: "Map showing Historia studio location in Florence, Italy"
```

---

## 7. JOURNAL INDEX PAGE (/journal)

### 7.1 Purpose
Magazine-quality editorial index. The journal is the brand's content hub — articles about perfume, ingredients, stories, and the art of fragrance. Feels like a premium print magazine.

### 7.2 Layout

```
DESKTOP: 12 columns
  Section Flow:
  1. HERO          — Featured article (hero card, 12 columns)
  2. CATEGORIES    — Category filter tags
  3. ARTICLES GRID — 3-column magazine grid
  4. LOAD MORE     — "Load More" button or infinite scroll
  5. NEWSLETTER    — Newsletter signup section
```

### 7.3 Hero — Featured Article

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|                                                                   |
|                                                                   |
|                    [Image: full-width, editorial, warm tone]       |
|                                                                   |
|                    Category · May 15, 2026 · 5 min read          |
|                                                                   |
|                    The Art of Layering: How to Wear               |
|                    Your Historia Perfume                          |
|                                                                   |
|                    A guide to creating your signature scent        |
|                    through the art of fragrance layering.          |
|                                                                   |
|                    [Read Article >]                                |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

  Full-width hero card (12 columns)
  Background image: full bleed, aspect ratio 2.35:1 (cinematic)
  Text overlay at bottom-left or bottom-center
  Dark gradient overlay for readability (black 0→30%, 50% height from bottom)
  
  Category: badge (tag-default, sm)
  Date + read time: body-sm, white at 70% opacity
  Title: heading-xl (40px) or display-md (48px), white, max-width 640px
  Excerpt: body-md (16px), white at 80% opacity, max-width 480px
  Link: body-md, white, underscore on hover
```

### 7.4 Category Filters

```
Row of filter tags below hero:
  [All] [Perfume Tips] [Ingredients] [Behind the Scenes] [Stories] [Wellness]

  Active: tag-primary
  Inactive: tag-default
  Click: filter articles, smooth scroll to grid
  Active state persists until another category is clicked
```

### 7.5 Articles Grid

```
3 columns on desktop, 2 on tablet, 1 on mobile

Each article card (journal-card):
  +----------------------------+
  |                            |
  |  [Image: 16:9 editorial]   |
  |                            |
  |  Category · Date · Read    |
  |  time                      |
  |                            |
  |  Article Title (heading-sm,|
  |  24px, 500 weight)         |
  |                            |
  |  Brief excerpt (body-sm,   |
  |  14px, text-secondary)     |
  |                            |
  +----------------------------+

  Card design per Design System journal-card molecule:
    - Border radius: none (sharp corners)
    - Hover: image scale 1.03 (400ms), shadow increase
    - Category: badge-sm, tag-default, positioned absolute on image
    - Title: 2 lines max, ellipsis overflow
    - Excerpt: 2 lines max, ellipsis overflow

  Animation: stagger in on scroll (500ms each, 100ms delay)
```

### 7.6 Load More / Pagination

```
[Load More Articles] — button-secondary, centered
  Click: loads next page (6 articles)
  Loading state: button shows spinner, disabled
  No more articles: button hidden, show "You've reached the end"
  
  Alternative: infinite scroll with "Load More" as fallback
    Infinite scroll preferred on mobile
    
    When loading: show skeleton cards (3 on desktop, 2 tablet, 1 mobile)
      Skeleton has pulse animation, same dimensions as cards
```

### 7.7 Newsletter Section

```
+------------------------------------------------------------------+
|                                                                   |
|               Stay in Touch                                        |
|                                                                   |
|               Get stories, tips, and new formula announcements     |
|               delivered to your inbox. No spam. Ever.             |
|                                                                   |
|               [email input]  [Subscribe]                          |
|                                                                   |
|               We respect your privacy. Unsubscribe anytime.        |
|                                                                   |
+------------------------------------------------------------------+

  Section padding: 96px top/bottom, bg-secondary
  8 columns centered (col 3-10)
  
  Title: heading-xl (40px), 300 weight, centered
  Description: body-md (16px), text-secondary, centered
  
  Form: input + button inline (desktop), stacked (mobile)
    Input: 60% width, button 40% width (desktop)
    Input: full width, button full width below (mobile)
    Input placeholder: "Your email address"
    Button: button-primary
  
  States:
    Default: as above
    Success: "Thank you! Check your inbox for a welcome note."
    Error: "Please enter a valid email address."
    Loading: button shows spinner, input disabled
  
  Privacy note: body-xs (12px), text-tertiary, centered, margin-top 12px
```

---

## 8. ARTICLE DETAIL PAGE (/journal/{slug})

### 8.1 Purpose
Premium reading experience. The article should feel like reading a beautifully designed magazine spread. Typography-driven, minimal distractions, generous whitespace.

### 8.2 Layout

```
  Section Flow:
  1. ARTICLE HEADER — Title, author, date, category, hero image
  2. ARTICLE BODY   — Rich text with pull quotes, images, subheads
  3. SHARE          — Share buttons
  4. RELATED        — Related articles grid
  5. NEWSLETTER     — Newsletter signup
  6. FOOTER
```

### 8.3 Article Header

```
+------------------------------------------------------------------+
|                                                                   |
|  Category · May 15, 2026 · 5 min read · By [Author Name]        |
|                                                                   |
|  The Art of Layering: How to Wear                                |
|  Your Historia Perfume                                           |
|                                                                   |
|  A guide to creating your signature scent through the art of     |
|  fragrance layering. From complementary notes to application     |
|  techniques, here's everything you need to know.                 |
|                                                                   |
|  +--------------------------------------------------------------+ |
|  |                                                               | |
|  |  [Hero image: 2.35:1 cinematic, editorial photography]        | |
|  |                                                               | |
|  +--------------------------------------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

LAYOUT: 8 columns centered (col 3-10) for text
  Hero image: full bleed (full width, no container constraint)
  16:9 or 2.35:1 aspect ratio

META: body-sm (14px), text-secondary, centered
  Tags: Category badge + dot separator + date + dot separator + read time
TITLE: display-lg (64px) or display-md (48px), 300 weight, centered
  max-width: 720px, margin: 0 auto
EXCERPT: body-lg (18px), 300 weight, text-secondary, centered, line-height 1.6
  max-width: 600px, margin: 0 auto 48px

  Animation: text fades in staggered (title → meta → excerpt → image)
```

### 8.4 Article Body

```
  Content width: 8 columns centered (col 3-10) for text
  Images: full bleed (12 columns) with caption
  
  TYPOGRAPHY:
    Body text: body-lg (18px), 400 weight (or 300 for editorial feel)
      font-family: editorial (Cormorant Garamond) for long-form
      OR body (Inter) for shorter articles
      line-height: 1.8 (loose, for readability)
      color: text-primary
      max-width: 640px
      
    Subheadings: heading-md (28px), 500 weight, margin-top: 48px
      font-family: heading
    
    Pull quotes: heading-lg (32px) or heading-xl (40px), 300 weight, italic
      font-family: editorial
      color: text-primary
      border-left: 3px solid border-default
      padding-left: 24px
      margin: 48px 0
      max-width: 560px
    
    Blockquotes: same as pull quotes but with attribution
    
    Links: interactive-primary, underscore on hover
    
    Lists: body-lg, text-secondary, line-height 1.6
      Bullet style: — (em dash) or small circle
    
    Images: full-bleed (to container edge), then centered
      Caption: body-sm (14px), text-tertiary, centered, margin-top 8px
    
    HR: thin rule (1px, border-default, 60px wide), centered
      margin: 48px auto

  SPACING PARAGRAPHS:
    Between paragraphs: 24px (not double-spaced — generous but tight)
    Between sections: 48px

  DROP CAP (optional):
    First letter of first paragraph: display-xxl (96px), 300 weight
      color: interactive-primary
      float: left
      line-height: 0.8
      margin-right: 8px
      Only on full-length editorial articles (>1000 words)
```

### 8.5 Share Section

```
  Share this article:
    [Copy Link] [X/Twitter] [Facebook] [WhatsApp] [Email]
  
  Icons + labels (or just icons for minimalism):
    40x40px icon buttons, border-default border, rounded
  
  Copy Link: shows "Copied!" tooltip for 2s on click
  Hover: bg-secondary background change (200ms)
```

### 8.6 Related Articles

```
  Title: "Related Articles" — heading-xl (40px), centered
  
  3-column grid (same as journal index cards)
  Filtered by category (same category as current article)
  Exclude current article
  
  MAX 3 related articles, no "Load More"
```

---

## 9. COLLECTIONS PAGE (/collections)

### 9.1 Purpose
Showcase available perfume collections in an editorial gallery format. This is a discovery page — not a product listing. The goal is to make the user fall in love with a collection concept.

### 9.2 Layout

```
DESKTOP: 12 columns

Section Flow:
  1. HERO          — Full-bleed hero
  2. COLLECTIONS   — Editorial grid of collections
     Limited Editions, Seasonal, Gift Collection, Signature
  3. CTA           — "Create Your Own"
```

### 9.3 Hero

```
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|                    Our Collections                                 |
|                                                                   |
|                    Curated stories. Timeless scents.               |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

  Full-viewport hero (100vh or 600px min)
  Background: bg-tertiary or atmospheric image of bottles on shelves
  Text centered, display-lg (64px) title, body-lg subtitle
```

### 9.4 Collection Grid

```
Each collection is a large editorial card:

+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|                                                                   |
|              [Background image: collection hero shot]              |
|                                                                   |
|              ┌─────────────────────────────────┐                  |
|              │                                 │                  |
|              │  Limited Editions               │                  |
|              │  Hand-numbered. Unrepeatable.   │                  |
|              │  [Explore >]                     │                  |
|              │                                 │                  |
|              └─────────────────────────────────┘                  |
|                                                                   |
|                                                                   |
+------------------------------------------------------------------+

  Desktop: 2 rows of 2 collections (each spans 6 columns)
    OR 1 row of 2 for featured collections + 2 smaller below
  
  Each collection card:
    - Full background image (16:9 or 3:4 ratio)
    - Overlay gradient (bottom-to-top, dark 0→40%)
    - Text card overlay at bottom: title (heading-xl, white),
      description (body-md, white at 80% opacity),
      link (body-md, white, underscore)
    - Full card is clickable
    - Hover: image scale 1.03 (500ms), overlay darkens slightly (60%→70%)

  Tablet: single column, 2 rows
  Mobile: single column, 4 rows

COLLECTION EXAMPLES:
  1. Limited Editions — "Hand-numbered. Unrepeatable." — 3-5 exclusive formulas
  2. Seasonal Collection — "Inspired by the time of year." — Rotating seasonal scents
  3. Gift Collection — "For the ones you love." — Curated gift sets
  4. The Signature Collection — "Our most loved formulas." — Bestsellers
```

---

## 10. PRODUCT DETAIL PAGE / COLLECTION DETAIL (/collections/{slug})

### 10.1 Purpose
A product page that doesn't feel like a product page. Editorial, sensory, and emotional. The user should feel the perfume before they smell it. Commerce is secondary to storytelling.

### 10.2 Layout

```
DESKTOP: 12 columns

Section Flow:
  1. PRODUCT HERO   — Bottle image (left) + Description (right)
  2. THE STORY      — Narrative about the collection
  3. NOTES          — Perfume pyramid (top/heart/base)
  4. GALLERY        — Editorial image grid
  5. DETAILS        — Size, price, ingredients
  6. CTA            — "Start Your Story" or "Add to Cart"
  7. REVIEWS        — Customer reviews (optional)
  8. FAQ            — Product-specific FAQ
```

### 10.3 Product Hero

```
+------------------------------------------------------------------+
|                                                                   |
|  +---------------------------+  +-------------------------------+ |
|  |                           |  |  Limited Edition              | |
|  |    [Bottle photograph:    |  |  Morning Light                | |
|  |     centered on warm      |  |                               | |
|  |     surface, soft         |  |  Rp 850.000                   | |
|  |     studio lighting,      |  |                               | |
|  |     bottle at 60% scale]  |  |  A serene floral scent for    | |
|  |                           |  |  those who find peace in     | |
|  |                           |  |  spring mornings. Top notes   | |
|  |                           |  |  of bergamot and pear, heart  | |
|  |                           |  |  of white jasmine, base of    | |
|  |                           |  |  warm musk.                   | |
|  |                           |  |                               | |
|  |                           |  |  [Add to Cart]  [Start Your   | |
|  |                           |  |                   Story]      | |
|  |                           |  |                               | |
|  +---------------------------+  +-------------------------------+  |
|                                                                   |
+------------------------------------------------------------------+

  Desktop: 6 + 6 split (image left, text right)
  
  Image: 
    Product photography — bottle centered on natural surface (stone,
    wood, or paper). Soft window light from left. Shallow depth of
    field (background softly blurred). The bottle SHOULD look like
    a product shot, but warm and editorial, not commercial.
    
    Multiple angles: secondary images below (thumbs or dots)
    Zoom on hover: shows 2x detail (lens-style zoom)
    
  Text:
    Category label: badge (tag-default, sm)
    Name: display-md (48px) or heading-xl (40px), 300 weight
    Price: heading-lg (32px), 500 weight, margin-bottom 24px
    Description: body-md (16px), text-secondary, line-height 1.6
    
    Buttons:
      [Add to Cart] — button-primary
      [Start Your Story] — button-ghost (for the AI journey)
      Or combined: Add to Cart is primary, Start Your Story is secondary
```

### 10.4 The Story

```
  The emotional narrative behind the perfume:
  Title: "The Story" — heading-xl (40px), 300 weight
  Body: editorial typography, body-lg (18px), 300 weight
    Text-secondary, line-height 1.8
    max-width: 640px, centered in 8 columns
```

### 10.5 Perfume Notes (Pyramid)

```
  Title: "Fragrance Notes" — heading-xl (40px), centered
  
  Top Notes     ████████████████████████████  60%  Bergamot, Pear
  Heart Notes   ████████████████████████████  30%  White Jasmine
  Base Notes    ████████████████████████████  10%  Warm Musk, Sandalwood
  
  Visual: horizontal stacked bar chart OR three vertical bars
    Width proportional to concentration (60/30/10)
    Colors: top (light amber), heart (warm rose), base (deep amber)
    Labels at top, note names at bottom
  
  Interactive hover: highlight each note layer (scale 1.02, 200ms)
    Show note description on hover (tooltip or inline)
  
  Mobile: same layout, stacked (each bar full width)
```

### 10.6 Gallery

```
  2-4 editorial lifestyle images:
    - Bottle in a natural setting (on a tree stump, in a field of flowers)
    - Ingredients used in the perfume (spread on a table)
    - Someone wearing the perfume (abstract — close up of skin/fabric)
    - Atelier detail (bottles being prepared)
  
  2-column grid (desktop), 1 column (mobile)
  Lightbox on click (same as About page gallery)
```

### 10.7 Details

```
  Size options:
    [30ml — Rp 450.000] [50ml — Rp 650.000] [100ml — Rp 850.000]
    Selected state: border-selected, bg-elevated
    Unselected: border-default
  
  Ingredients: body-sm (14px), text-secondary
  
  Additional info:
    - Alcohol-free option available
    - Vegan & cruelty-free
    - Handmade in Italy
    - Estimated delivery: 2-3 weeks (handcrafted to order)
```

---

## 11. FOOTER

### 11.1 Purpose
A luxury brand footer that provides navigation, builds trust, and captures newsletter signups. Not an afterthought — the footer should feel like the closing of a beautifully designed book.

### 11.2 Layout

```
DESKTOP: 12 columns, 4-column grid

  +------------+  +------------+  +------------+  +------------+
  |            |  |            |  |            |  |            |
  |  HISTORIA  |  |  DISCOVER  |  |  SUPPORT   |  |  STAY      |
  |            |  |            |  |            |  |  CONNECTED |
  |  Your      |  |  About     |  |  FAQ       |  |            |
  |  Story.    |  |  Our Craft |  |  Contact   |  |  [Email    |
  |  Your      |  |  How AI    |  |  Shipping  |  |   input]   |
  |  Scent.    |  |  Works     |  |  Returns   |  |  [Subscribe|
  |  Our       |  |  Journal   |  |  Privacy   |  |   btn]    |
  |  Craft.    |  |  Collections| |  Terms     |  |            |
  |            |  |  Press     |  |            |  |  Social    |
  |            |  |            |  |            |  |  links     |
  +------------+  +------------+  +------------+  +------------+
  
  Bottom bar:
    © 2026 Historia Perfumery. All rights reserved.
    Made with care in Florence, Italy.

SPACING:
  Section padding: 80px top, 48px bottom
  Background: bg-primary (#F6F2EC)
  Top border: 1px border-default

COLUMN 1 — Brand:
  Logo or wordmark (typographic, 24px, 500 weight)
  Tagline: body-xs (12px), text-secondary, margin-top 8px
  No links — this is the brand statement

COLUMN 2 — Discover:
  Header: body-sm (14px), 500 weight, tracking 0.05em (all-caps)
  Links: body-sm (14px), text-secondary
    hover: text-primary (200ms)
  Spacing between links: 8px

COLUMN 3 — Support:
  Same style as Discover column
  Links: FAQ, Contact, Shipping & Returns, Privacy Policy, Terms

COLUMN 4 — Newsletter:
  Header: body-sm (14px), 500 weight, tracking 0.05em (all-caps)
  Description: body-xs (12px), text-secondary, margin-bottom 12px
  
  Form: email input + subscribe button
    Desktop: input + button inline (input 70%, button 30%)
    Mobile: stacked
  
  States:
    Default: as described
    Success: "Welcome to Historia." message replaces form
    Error: "Please enter a valid email." below input, subtle
    Loading: button spinner, input disabled
  
  Social icons: row of 4-5 icon links below form
    Instagram, X/Twitter, Facebook, Pinterest, YouTube (or subset)
    Icons: 24x24px, color text-secondary, hover text-primary
  
  Privacy: body-xs (12px), text-tertiary, margin-top 8px

BOTTOM BAR:
  Padding: 24px top, 24px bottom
  Border-top: 1px border-default
  body-xs (12px), text-tertiary
  Centered or split (copyright left, "Made in Florence" right)
```

### 11.3 Responsive Footer

```
TABLET: 2 columns (2 per row)
  Row 1: Brand + Discover
  Row 2: Support + Newsletter (Newsletter spans full width)

MOBILE: Single column stack
  Brand → Discover → Support → Newsletter
  Newsletter at bottom (most important action)
  All sections collapsed by default with accordion expand
  Bottom bar: centered text, stacked if needed
```

---

## APPENDIX A: COMPLETE ANIMATION REFERENCE

```
PAGE LOAD SEQUENCE (Landing Page):
  hero-image:        fadeIn (1.2s, delay 0ms, ease natural)
  hero-title-1:      fadeUpIn (0.8s, delay 0ms, ease natural)
  hero-title-2:      fadeUpIn (0.8s, delay 300ms, ease natural)
  hero-title-3:      fadeUpIn (0.8s, delay 600ms, ease natural)
  hero-subtitle:     fadeIn (0.5s, delay 1.2s, ease out)
  hero-button:       fadeIn (0.5s, delay 1.5s, ease out)
  hero-indicator:    fadeIn (0.5s, delay 2s, ease out)

SCROLL TRIGGERED (all pages):
  Section titles:    fadeUpIn (0.8s, ease natural)
    Trigger: 85% viewport intersection
  Card grids:        staggerInBottom (0.5s each, 120ms delay, ease out)
  Gallery items:     staggerInBottom (0.5s each, 100ms delay, ease out)
  Timeline items:    staggerInLeft (0.6s each, 200ms delay, ease natural)
  Process steps:     staggerFadeUp (0.8s each, 200ms delay, ease natural)
  Pull quotes:       fadeIn (0.8s, ease natural)

HOVER INTERACTIONS:
  Cards:             scale 1.015-1.03, shadow increase (0.3s, ease out)
  Buttons:           bg color change (0.2s, ease out)
  Links:             underscore center-out (0.3s, ease natural)
  Images (gallery):  scale 1.02 (0.4s, ease out)
  Tags:              bg color change (0.2s, ease out)

CONTINUOUS:
  Scroll indicator:  bounce translateY 0↔8px (2s cycle, ease in-out)
  CTA button pulse:  scale 1.0↔1.02 (4s cycle, 1.5s duration, ease out)
  Connecting arrows:  float translateY 0↔-8px (3s cycle, ease in-out)

TRANSITIONS:
  Carousel:          cross-fade (0.5s) or slide (0.6s)
  Accordion:         height expand (0.3s, ease out)
  Lightbox:          fade in (0.5s, ease out)
  Share tooltip:     fade in (0.2s), hold 2s, fade out (0.2s)

FORM STATES:
  Input focus:       border color change (0.2s, ease out)
  Validation error:  shake (0.3s) + color change
  Submit loading:    spinner rotation (1s, linear, infinite)

REDUCED MOTION:
  Respect prefers-reduced-motion:
    - Disable all parallax
    - Disable all stagger
    - Disable carousel slide (use instant swap)
    - Disable button pulse
    - Show all hero content at once (no stagger)
    - Use fade in only (no movement)
```

---

## APPENDIX B: SHARED RESPONSIVE RULES

```
CONTAINER BEHAVIOR:
  Desktop (>1024px): max-width 1600px, padding 0 96px
    Inner content max-width: 1280px
  Tablet (768-1023px): max-width 100%, padding 0 48px
  Mobile (<768px): max-width 100%, padding 0 24px

SECTION PADDING:
  Desktop: 96px top, 96px bottom
  Tablet: 64px top, 64px bottom
  Mobile: 48px top, 48px bottom

SPECIAL SECTIONS (Philosophy, Manifesto, Quote):
  Desktop: 128px top, 128px bottom
  Tablet: 96px top, 96px bottom
  Mobile: 64px top, 64px bottom

FULL-BLEED ELEMENTS:
  Images that span full width ignore container padding
  Must stretch edge-to-edge of viewport
  On tablet/mobile: still full-bleed

CARD GRID RESPONSIVE:
  Desktop 12-col: as specified per section
  Tablet 8-col: 2 columns unless specified
  Mobile 4-col: single column

TYPOGRAPHY RESPONSIVE:
  display-xxl (96px): → 64px tablet → 48px mobile
  display-xl (80px): → 56px tablet → 40px mobile
  display-lg (64px): → 48px tablet → 36px mobile
  display-md (48px): → 36px tablet → 28px mobile
  heading-xl (40px): → 32px tablet → 24px mobile
  heading-lg (32px): → 28px tablet → 22px mobile
  heading-md (28px): → 24px tablet → 20px mobile
  heading-sm (24px): → 20px tablet → 18px mobile

IMAGES:
  All images: alt text required
  Decorative images: alt=""
  Lazy load: all below-fold images
  Preload: hero images (priority high)
  Format: WebP with JPEG fallback, AVIF where supported
  Quality: 85% for photos, lossless for illustrations
```

---

## APPENDIX C: IMPLEMENTATION GUIDELINES

```
TECH STACK RECOMMENDATION:
  Framework: Next.js 14+ (App Router)
  Styling: Tailwind CSS with CSS custom properties for tokens
  Animation: CSS transitions/animations preferred
    GSAP for complex scroll-triggered sequences
    Framer Motion for page transitions (optional)
  Images: Next/Image with sharp for optimization
  Fonts: next/font for Google Fonts (Inter, Cormorant Garamond)
    Self-host: IvyPresto (paid font, WOFF2)
  Icons: SVG sprite or Lucide React
  Form: React Hook Form + Zod validation
  Carousel: Embla Carousel (lightweight, performant)
  Accordion: Custom component (simple state management)
  Lightbox: Custom component (no dependency needed)
  Intersection Observer: Custom hook (useInView)

STATE MANAGEMENT:
  Page state: URL search params (filters, pagination)
  Form state: React Hook Form
  UI state: React context or Zustand (minimal)
  No global state library for public pages

PERFORMANCE BUDGET:
  First Contentful Paint: <1.5s
  Largest Contentful Paint: <2.5s
  Cumulative Layout Shift: <0.05
  First Input Delay: <50ms
  Total page weight: <1.5MB (images optimized)
  Lighthouse score: 95+ all categories

SEO:
  Every page: unique title tag, meta description
  OG tags: title, description, image, type
  Structured data: Organization, Article, FAQ, Product
  Sitemap: dynamic generation
  Canonical URLs: self-referencing
  Robots.txt: allow all public pages

ACCESSIBILITY:
  All interactive elements: keyboard navigable
  Focus indicators: 2px amber border on focus-visible
  Skip navigation link: first tabbable element
  Alt text: all images (decorative: alt="")
  ARIA labels: buttons with icon only
  Color contrast: WCAG 2.1 AA minimum (4.5:1 text, 3:1 large)
  Reduced motion: respect OS preference
  Screen reader: proper heading hierarchy (h1 → h2 → h3)
```

---

## APPENDIX D: EDGE CASES & STATES

```
NAVIGATION:
  Hash links: smooth scroll to section (except prefers-reduced-motion)
  Back button: preserves scroll position
  Browser refresh: preserves filter state (URL params)

IMAGES:
  Broken image: show bg-tertiary + icon placeholder
  Slow load: show blur-up placeholder (10px blurred version)
  No image provided (CMS): hide image area entirely

FORMS:
  Double submit: button disabled after click
  Network error: show inline error banner, preserve input values
  Rate limiting: show "Please wait X seconds" message
  Autofill: trigger validation after autofill completes

CARDS:
  No title (CMS): use fallback "Untitled"
  Long title: 2 lines max with ellipsis
  No image: show gradient placeholder with category initial

ACCORDION:
  Multiple open: allowed (no auto-close)
  Long answer: scroll within accordion (max 400px) or full height
  Hash anchor: open accordion item if hash matches

CAROUSEL:
  Single item: hide navigation arrows
  Touch: swipe support on mobile
  Keyboard: left/right arrow keys
  Auto-play: paused on hover/focus

PAGINATION:
  No results: show "No articles found" with category reset option
  Filter change: reset to page 1
  Loading: skeleton cards with pulse animation
  Error: show retry button

NEWSLETTER:
  Already subscribed: show "You're already subscribed! Check your inbox."
  Invalid email: "Please enter a valid email address."
  Network error: "Something went wrong. Please try again."
  Success: "Welcome to Historia. Check your inbox for a welcome gift."

PRODUCT PAGE:
  Out of stock: show "Currently unavailable — join waitlist" instead of cart
  Multiple variants: size selector, price changes on selection
  No reviews: hide review section (not "Be the first to review")

ARTICLE:
  No author: hide author line
  No image: show gradient header
  Long content: show reading progress bar (top of page)
  Short content: center vertically within viewport
```

---

> **END OF PUBLIC PAGES UI SPECIFICATION**
> 
> This document defines every visual detail for 11 public pages of Historia Perfumery,
> including Landing Page, About, Craftsmanship, How AI Works, FAQ, Contact, Journal
> Index, Article Detail, Collections, Product Detail, and Footer. Each section is
> specified at production level for pixel-perfect implementation.
