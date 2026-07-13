# HISTORIA PERFUMERY — Motion & Animation Guideline

> **Version:** 1.0.0  
> **Last Updated:** July 2026  
> **Author:** Design Systems & Frontend Team  
> **Status:** Production-Ready

---

> **Creator's Note:** Motion at Historia is not decoration. It is communication. Every animation, every transition, every micro-interaction exists to serve a single purpose: to slow the user down and make them feel. We are building a luxury experience in a world that has optimized for speed. Our animations must be deliberate, unhurried, and purposeful. If a motion does not convey meaning — direction, hierarchy, narrative, feedback — remove it. At Historia, restraint is the ultimate luxury. This document defines every motion in the system, from page transitions to pixel-level micro-interactions. Follow it without deviation.

---

## TABLE OF CONTENTS

1. [MOTION PHILOSOPHY](#1-motion-philosophy)
2. [DESIGN TOKENS](#2-design-tokens)
3. [PAGE TRANSITIONS](#3-page-transitions)
4. [SCROLL-TRIGGERED ANIMATIONS](#4-scroll-triggered-animations)
5. [HOVER INTERACTIONS](#5-hover-interactions)
6. [MICRO-INTERACTIONS](#6-micro-interactions)
7. [COMPONENT TRANSITIONS](#7-component-transitions)
8. [FORM ANIMATIONS](#8-form-animations)
9. [RASA AI CONVERSATION ANIMATIONS](#9-rasa-ai-conversation-animations)
10. [NARRATIVE SEQUENCES](#10-narrative-sequences)
11. [LOADING STATES](#11-loading-states)
12. [REDUCED MOTION](#12-reduced-motion)
13. [PERFORMANCE](#13-performance)
14. [IMPLEMENTATION](#14-implementation)

---

## 1. MOTION PHILOSOPHY

### 1.1 The Slow Luxury Principle

Historia is a luxury brand. Luxury is defined not by what you add, but by what you remove. In the context of motion, this means:

- **All durations are 20-50% longer than standard UI.** A standard hover effect might be 150ms. Historia's is 200-300ms. A standard page transition might be 200ms. Historia's is 500-800ms. This slowness is intentional — it communicates care, calm, and confidence.
- **Motion has a job.** Every animation answers a question: Where did this come from? Where is it going? What matters here? What happened?
- **Direction communicates hierarchy.** Content enters from the direction of its origin. Detail panels emerge from their trigger. New content slides in from below. Navigation enters from above.
- **Never decorative.** No spinning logos. No bouncing elements that don't communicate information. No parallax just because we can.
- **Natural over mechanical.** Easing curves mimic physical world behavior. Objects decelerate naturally. Springs overshoot subtly and settle. Nothing moves at a constant velocity.

### 1.2 The Rhythm of Historia

```
Fast (100-200ms)    ← Functional feedback: button press, input focus, toggle state
Normal (300-500ms)  ← Component transitions: accordions, modals, tooltips
Slow (500-800ms)    ← Page transitions, scroll reveals, hover scale changes
Hero (800-1200ms)   ← First load, hero animations, formula reveals
Pause (1200ms+)     ← Conversation beats, narrative sequences, emotional moments
```

This rhythm creates a heartbeat for the interface. Fast feedback for interactions (I clicked, something happened). Slow reveals for content discovery (I scrolled, something emerged). Hero moments for narrative impact (I arrived, something meaningful is happening).

### 1.3 Motion Hierarchy

```
                      ┌───────────────────────┐
                      │  HERO MOTIONS (1.2s)   │
                      │  Page load sequences    │
                      │  Formula reveals        │
                      │  Success celebrations   │
                      └───────────┬───────────┘
                                  │
                      ┌───────────▼───────────┐
                      │  NAVIGATION (500-800ms)│
                      │  Route transitions     │
                      │  Section scroll reveals│
                      │  Gallery entrances     │
                      └───────────┬───────────┘
                                  │
                      ┌───────────▼───────────┐
                      │  COMPONENT (200-500ms) │
                      │  Modals, dropdowns     │
                      │  Accordions, tabs      │
                      │  Hover states          │
                      └───────────┬───────────┘
                                  │
                      ┌───────────▼───────────┐
                      │  MICRO (100-300ms)     │
                      │  Button feedback       │
                      │  Input focus           │
                      │  Toggle states         │
                      │  Tooltips              │
                      └───────────────────────┘
```

### 1.4 The Historia Motion Principles

1. **Direction reveals origin** — Content animates from where it came. If a detail panel opens from a card, it scales up from the card's position. If a toast appears, it enters from the top where system notifications live.
2. **Stagger creates narrative** — Elements never enter all at once. They enter in sequence, creating a reading order. The eye follows the stagger.
3. **Easing expresses character** — Historia uses natural, organic easings. Nothing is linear. Everything breathes. The easing curve IS the brand's personality — gentle, warm, unhurried.
4. **Fade is the canvas** — When in doubt, fade. Opacity transitions are the safest, most performant, most elegant default. Save transforms and springs for moments that need emphasis.
5. **Motion amplifies meaning** — A successful order gets a celebration. A form error gets a gentle shake. A hover gets a subtle lift. The motion tells you what happened before you consciously register it.
6. **Rest is the default state** — Most of the time, everything is still. Motion is an event. Over-animation creates noise. Historia values silence.

---

## 2. DESIGN TOKENS

### 2.1 Duration Tokens

```css
/* Duration Tokens — Historia Motion System */
--duration-instant:             0ms;     /* No animation (admin pages, data updates) */
--duration-faster:             100ms;    /* Button press feedback, toggle */
--duration-fast:               200ms;    /* Hover states, input focus, tooltip */
--duration-normal:             300ms;    /* Modals, accordions, dropdowns, toasts */
--duration-slow:               500ms;    /* Page transitions, card hover, carousel */
--duration-slide:              600ms;    /* Carousel slide, drawer open */
--duration-reveal:             800ms;    /* Scroll-triggered reveals, section entrances */
--duration-hero:              1200ms;    /* Page load hero, formula reveal */
--duration-conversation-pause: 1200ms;   /* Beat between Rasa messages */
```

### 2.2 Easing Tokens

```css
/* Easing Tokens */
--ease-linear:                  cubic-bezier(0.000, 0.000, 1.000, 1.000);
--ease-in:                      cubic-bezier(0.400, 0.000, 1.000, 1.000);
--ease-out:                     cubic-bezier(0.000, 0.000, 0.580, 1.000);
--ease-in-out:                  cubic-bezier(0.420, 0.000, 0.580, 1.000);
--ease-spring:                  cubic-bezier(0.175, 0.885, 0.320, 1.275);
--ease-natural:                 cubic-bezier(0.250, 0.020, 0.200, 1.000);
--ease-slow-out:                cubic-bezier(0.000, 0.000, 0.150, 1.000);
```

**Easing Usage Map:**

| Easing | Where to Use | Why |
|--------|-------------|-----|
| `linear` | Continuous loops (spinner rotation, pulse) | Perceptually uniform motion |
| `ease-in` | Elements leaving the screen | Accelerating out = decisive exit |
| `ease-out` | Elements entering the screen, hover states | Decelerating in = natural arrival |
| `ease-in-out` | Transitions with both enter and exit | Neutral, calm bidirectional motion |
| `ease-spring` | Checkmarks, modals, heart fills | Playful emphasis, overshoot feels alive |
| `ease-natural` | Page transitions, scroll reveals | The signature Historia ease — slow start, gentle middle, slow end |
| `ease-slow-out` | Hero reveals, formula displays | Extremely gradual settling, luxurious feel |

### 2.3 Delay Tokens

```css
/* Delay Tokens */
--delay-none:                  0ms;
--delay-micro:                 50ms;
--delay-xs:                    80ms;
--delay-sm:                   100ms;
--delay-md:                   200ms;
--delay-lg:                   300ms;
--delay-xl:                   500ms;
--delay-section:              800ms;
```

### 2.4 Distance Tokens

```css
/* Translation Distances */
--translate-micro:             4px;
--translate-xs:                8px;
--translate-sm:               12px;
--translate-md:               24px;
--translate-lg:               48px;
--translate-xl:               96px;
--translate-full:            100vh;     /* For full-page entrances */
```

### 2.5 Scale Tokens

```css
/* Scale Factors */
--scale-subtle:                1.015;    /* Card hover */
--scale-medium:                1.030;    /* Gallery hover */
--scale-noticeable:            1.050;    /* Button hover (ghost variant) */
--scale-modal-enter:           0.950;     /* Modal initial state */
--scale-image-enter:           1.050;     /* Lightbox image initial state */
```

### 2.6 CSS Custom Properties — Complete Set

```css
:root {
  /* Duration */
  --duration-instant:             0ms;
  --duration-faster:             100ms;
  --duration-fast:               200ms;
  --duration-normal:             300ms;
  --duration-slow:               500ms;
  --duration-slide:              600ms;
  --duration-reveal:             800ms;
  --duration-hero:              1200ms;
  --duration-conversation-pause: 1200ms;

  /* Easing */
  --ease-linear:                  cubic-bezier(0.000, 0.000, 1.000, 1.000);
  --ease-in:                      cubic-bezier(0.400, 0.000, 1.000, 1.000);
  --ease-out:                     cubic-bezier(0.000, 0.000, 0.580, 1.000);
  --ease-in-out:                  cubic-bezier(0.420, 0.000, 0.580, 1.000);
  --ease-spring:                  cubic-bezier(0.175, 0.885, 0.320, 1.275);
  --ease-natural:                 cubic-bezier(0.250, 0.020, 0.200, 1.000);
  --ease-slow-out:                cubic-bezier(0.000, 0.000, 0.150, 1.000);

  /* Delay */
  --delay-none:                  0ms;
  --delay-micro:                 50ms;
  --delay-xs:                    80ms;
  --delay-sm:                   100ms;
  --delay-md:                   200ms;
  --delay-lg:                   300ms;
  --delay-xl:                   500ms;
  --delay-section:              800ms;

  /* Distance */
  --translate-micro:             4px;
  --translate-xs:                8px;
  --translate-sm:               12px;
  --translate-md:               24px;
  --translate-lg:               48px;
  --translate-xl:               96px;
  --translate-full:            100vh;

  /* Scale */
  --scale-subtle:                1.015;
  --scale-medium:                1.030;
  --scale-noticeable:            1.050;
  --scale-modal-enter:           0.950;
  --scale-image-enter:           1.050;
}
```

---

## 3. PAGE TRANSITIONS

### 3.1 Route Transition Map

| Transition Type | Routes | Duration | Easing | Notes |
|-----------------|--------|----------|--------|-------|
| Fade | Public pages (/, /about, /faq, /journal, /products) | 500ms | `natural` | Cross-fade between pages. Previous page fades out (opacity 1→0, 300ms), next page fades in (opacity 0→1, 500ms, 200ms delay). |
| Slide | Dashboard pages (/dashboard/*) | 300ms | `ease-out` | Page slides in from right (translateX 24px→0, fade 0→1). Previous page slides out to left (translateX 0→-12px, fade 1→0.7). |
| Instant | Admin pages (/admin/*) | 0ms | — | No transition. Immediate content swap. Admin users value speed over experience. |
| Slide Up | Auth pages (/login, /register) | 400ms | `ease-out` | Content fades up from below (translateY 24px→0, opacity 0→1). Background stays static. |

### 3.2 Page Load Sequence

When a user first arrives or navigates to a new page, elements enter in a choreographed sequence:

```
Timeline:
0ms       ─── Route transition begins (fade/slide)
            │
200ms     ─── Previous page fully hidden
            │
200-500ms ─── Hero image / hero video fades in (opacity 0→1, 1200ms)
            │    Uses --ease-natural
            │    Background color may transition from --color-bg-primary to appropriate hero bg
            │
500ms     ─── Hero title lines stagger in (each line: 800ms)
            │    Line 1: translateY 24px→0, opacity 0→1, delay 0ms
            │    Line 2: translateY 24px→0, opacity 0→1, delay 300ms
            │    Line 3: translateY 24px→0, opacity 0→1, delay 600ms
            │
1300ms    ─── Hero subtitle (fade in: 600ms, delay 1200ms)
            │
1600ms    ─── Hero CTA buttons (fade in: 500ms, delay 1500ms)
            │
1800ms    ─── Scroll indicator (fade in: 500ms, delay 2000ms)
            │    Starts bounce animation after appearing
```

### 3.3 Layout Animation Rules

- **Shared layout animations** (using Framer Motion `layout` prop): When elements reflow (e.g., filter changes, sort changes), they animate smoothly to their new positions using `--duration-normal` and `--ease-natural`.
- **AnimatePresence**: Every component that mounts/unmounts must use `AnimatePresence` to animate its exit. No component should disappear instantly.
- **List reordering**: When list order changes, items animate to their new positions using Framer Motion's `layout` prop. The `layoutDependency` prop ensures animations only trigger when data actually changes.

### 3.4 Route Transition Implementation (Framer Motion)

```typescript
// page-transition.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const transitionConfig = {
  public: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.5, ease: [0.250, 0.020, 0.200, 1.000] },
  },
  dashboard: {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0.7, x: -12 },
    transition: { duration: 0.3, ease: [0.000, 0.000, 0.580, 1.000] },
  },
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const routeGroup = getRouteGroup(pathname);
  const config = transitionConfig[routeGroup] || transitionConfig.public;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={config.initial}
        animate={config.animate}
        exit={config.exit}
        transition={config.transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

---

## 4. SCROLL-TRIGGERED ANIMATIONS

### 4.1 Scroll Trigger Configuration

All scroll-triggered animations use the IntersectionObserver API with the following defaults:

```typescript
const scrollTriggerDefaults = {
  threshold: 0.15,           // Trigger when 15% of element is visible
  rootMargin: '0px 0px -85px 0px',  // 85px before element enters viewport
  triggerOnce: true,          // Animate only the first time
};
```

### 4.2 Section Entrance Animations

| Component | Animation | Duration | Stagger Delay | Easing | Notes |
|-----------|-----------|----------|---------------|--------|-------|
| Section title (h2) | fadeUpIn | 800ms | 0ms | `natural` | Title floats up from below. translateY 24px→0, opacity 0→1 |
| Section subtitle (p) | fadeUpIn | 800ms | 200ms | `natural` | Same as title, delayed |
| Card grid | staggerInBottom | 500ms each | 120ms | `ease-out` | Cards enter from below, one by one |
| Gallery items | staggerInBottom | 500ms each | 100ms | `ease-out` | Gallery tiles staggered |
| Timeline items | staggerInLeft | 600ms each | 200ms | `ease-out` | Timeline entries enter from left |
| Process steps | staggerFadeUp | 800ms each | 200ms | `natural` | Step indicators float up |
| Pull quotes | fadeIn | 800ms | 300ms | `natural` | Simple crossfade |
| Stat numbers | countUp | 1500ms | 400ms | `ease-out` | Numbers count from 0 to target |
| Full-width image | revealIn | 1000ms | 0ms | `ease-natural` | Clip-path or scale reveal |
| Feature list | staggerInLeft | 600ms each | 150ms | `ease-out` | Bullet points with icons |

### 4.3 Animation Definitions

```css
/* fadeUpIn: Element fades in while moving up slightly */
@keyframes fadeUpIn {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* fadeIn: Element fades in without movement */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* staggerInBottom: Element enters from below */
@keyframes staggerInBottom {
  from {
    opacity: 0;
    transform: translateY(48px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* staggerInLeft: Element enters from the left */
@keyframes staggerInLeft {
  from {
    opacity: 0;
    transform: translateX(-24px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* revealIn: Content revealed via clip-path */
@keyframes revealIn {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
```

### 4.4 Stagger Implementation (Framer Motion)

```typescript
// stagger-reveal.tsx
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface StaggerRevealProps {
  children: React.ReactNode[];
  duration?: number;
  staggerDelay?: number;
  animation?: 'fadeUpIn' | 'staggerInBottom' | 'staggerInLeft';
}

const animationVariants = {
  fadeUpIn: {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: i * 0.12,
        ease: [0.250, 0.020, 0.200, 1.000],
      },
    }),
  },
  staggerInBottom: {
    hidden: { opacity: 0, y: 48 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: i * 0.12,
        ease: [0.000, 0.000, 0.580, 1.000],
      },
    }),
  },
  staggerInLeft: {
    hidden: { opacity: 0, x: -24 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.2,
        ease: [0.000, 0.000, 0.580, 1.000],
      },
    }),
  },
};

export function StaggerReveal({
  children,
  duration = 0.5,
  staggerDelay = 0.12,
  animation = 'staggerInBottom',
}: StaggerRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    threshold: 0.15,
    rootMargin: '0px 0px -85px 0px',
    once: true,
  });

  return (
    <div ref={ref}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={animationVariants[animation]}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
```

### 4.5 Scroll Indicator (Hero Section)

The scroll indicator appears at the bottom of every hero section:

```
┌─────────────────────┐
│                     │
│      HERO           │
│                     │
│                     │
│    ▼ scroll         │  ← translateY 0↔8px, infinite loop
│    or scroll        │     opacity 0.6→1, cycle 2s
│                     │
└─────────────────────┘
```

```css
@keyframes scrollIndicator {
  0%, 100% {
    transform: translateY(0);
    opacity: 0.6;
  }
  50% {
    transform: translateY(8px);
    opacity: 1;
  }
}

.scroll-indicator {
  animation: scrollIndicator 2s ease-in-out infinite;
}
```

---

## 5. HOVER INTERACTIONS

### 5.1 Hover State Map

| Element | State Change | Duration | Easing | Notes |
|---------|-------------|----------|--------|-------|
| Card (default) | scale 1→1.015, shadow increase | 300ms | `ease-out` | Subtle lift. Shadow goes from elevation-1 to elevation-2. |
| Card (featured) | scale 1→1.03, shadow increase | 400ms | `ease-out` | More pronounced for hero cards. |
| Primary button | background shift | 200ms | `ease-out` | --color-bg-primary-button→darkened variant. No scale. No shadow. Subtlety. |
| Secondary button | border color + text color | 200ms | `ease-out` | --color-border-secondary→--color-accent |
| Ghost button | background fill | 200ms | `ease-out` | transparent→rgba overlay |
| Text link | underscore grow center-out | 300ms | `ease-natural` | SVG or pseudo-element underline animates from center to edges |
| Gallery image | scale 1→1.02 | 400ms | `ease-out` | Subtle zoom. Do NOT scale beyond 1.05 — it breaks the editorial feel. |
| Tag / badge | background color shift | 200ms | `ease-out` | Light tint → slightly stronger tint |
| Navigation item | underline slide in | 300ms | `ease-natural` | From left to right under text |
| Icon button | background fill + icon color | 200ms | `ease-out` | Circular bg expands from center |
| Avatar | ring highlight | 300ms | `ease-out` | 1px→2px ring, opacity increase |

### 5.2 Card Hover Implementation

```css
.card {
  transition:
    transform var(--duration-slow) var(--ease-out),
    box-shadow var(--duration-slow) var(--ease-out);
  will-change: transform;
}

.card:hover {
  transform: scale(var(--scale-subtle));
  box-shadow: 0 12px 32px rgba(29, 29, 27, 0.08);
}
```

### 5.3 Center-Out Underline Implementation

```css
.link-underscore {
  position: relative;
  text-decoration: none;
}

.link-underscore::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 50%;
  width: 0;
  height: 1px;
  background-color: currentColor;
  transition:
    width var(--duration-normal) var(--ease-natural),
    left var(--duration-normal) var(--ease-natural);
}

.link-underscore:hover::after {
  width: 100%;
  left: 0;
}
```

### 5.4 Hover on Touch Devices

On touch devices, hover states behave differently:
- Hover effects are applied on tap (and persist for 1 second after tap)
- No hover effect for cards (tap reveals card action instead)
- All hover effects degrade gracefully (never essential for interaction)

```typescript
function useHoverCapable(): boolean {
  const [isHoverCapable, setIsHoverCapable] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsHoverCapable(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsHoverCapable(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return isHoverCapable;
}
```

---

## 6. MICRO-INTERACTIONS

### 6.1 Micro-Interaction Map

| Interaction | Animation | Duration | Cycle | Notes |
|-------------|-----------|----------|-------|-------|
| Scroll indicator bounce | translateY 0↔8px | 2s | Infinite, paused on scroll | Hero sections only. Pauses when user scrolls. |
| CTA button pulse | scale 1.0↔1.02 | 1.5s | Infinite, 4s cycle | Hero page CTAs only. Subtle breathing. |
| Connecting arrows (process steps) | translateY 0↔-8px | 3s | Infinite | Arrow icons between process steps. Subtle upward float. |
| Conversation typing indicator | three dots bounce | 1.5s | Infinite during typing | Three dots scale up and down in sequence. |
| Checkmark animation | draw path + scale | 600ms + 200ms | Once | SVG path draws (stroke-dashoffset 0), then icon scales 1.05→1 with spring. |
| Like/save toggle | heart fill | 300ms | Once | Heart icon scales 1→1.3→1 with spring, fills with accent color. |
| Copy link | tooltip + icon | 200ms in, 2s hold, 200ms out | On click | "Tersalin!" tooltip fades in, holds for 2s, fades out. |
| Notification dot | scale 0→1 pulse | 300ms + 500ms hold | Once on new notification | Dot pulses, then settles to static. |
| Cart count update | scale 1→1.3→1 | 300ms | Spring | Number badge scales up and settles. |
| Tab switch | indicator slide | 300ms | Once | Active tab underline slides to new position. |

### 6.2 Typing Indicator Animation

```css
/* Three dots bounce for Rasa typing indicator */
@keyframes dotBounce {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.4;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.typing-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-text-secondary);
  animation: dotBounce 1.5s ease-in-out infinite;
}

.typing-dot:nth-child(1) { animation-delay: 0s; }
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }
```

### 6.3 Checkmark Path Drawing

```typescript
// checkmark-animation.tsx
'use client';

import { motion } from 'framer-motion';

export function AnimatedCheckmark() {
  return (
    <motion.svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      initial={{ scale: 0.95 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.2, ease: [0.175, 0.885, 0.320, 1.275] }}
    >
      <motion.circle
        cx="24" cy="24" r="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: [0.250, 0.020, 0.200, 1.000] }}
      />
      <motion.path
        d="M14 24l7 7 13-13"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.3, ease: [0.250, 0.020, 0.200, 1.000] }}
      />
    </motion.svg>
  );
}
```

### 6.4 Heart/Like Toggle

```typescript
'use client';

import { motion } from 'framer-motion';

export function HeartButton({ liked = false }: { liked: boolean }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => {/* toggle state */}}
      className="heart-button"
    >
      <motion.svg
        width="24" height="24"
        viewBox="0 0 24 24"
        animate={liked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.3, ease: [0.175, 0.885, 0.320, 1.275] }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
             2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
             C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
             c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={liked ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </motion.svg>
    </motion.button>
  );
}
```

---

## 7. COMPONENT TRANSITIONS

### 7.1 Transition Map

| Component | Enter | Exit | Duration | Easing | Notes |
|-----------|-------|------|----------|--------|-------|
| Carousel (cross-fade) | opacity 0→1 | opacity 1→0 | 500ms | `natural` | Used for hero carousels, testimonial slides |
| Carousel (slide) | translateX 100%→0 | translateX 0→-100% | 600ms | `ease-out` | Used for product galleries |
| Accordion | max-height 0→full, opacity 0→1 | reverse | 300ms | `ease-out` | Smooth expand/collapse |
| Lightbox | backdrop fade, image scale 1.05→1, translateY 24px→0 | reverse | 300ms + 400ms | `ease-out` + `spring` | Backdrop fades, image scales in |
| Modal (default) | backdrop fade, content scale 0.95→1 + translateY 12px→0 | reverse | 200ms + 300ms | `ease-out` + `spring` | Content springs into position |
| Modal (fullscreen) | translateY 100%→0 | translateY 0→100% | 400ms | `ease-out` / `ease-in` | Slides up from bottom |
| Toast | translateY -24px→0, opacity 0→1, (top of page) | translateY 0→-24px, opacity 1→0 | 300ms in, 200ms out | `ease-out` in, `ease-in` out | Slides in from top |
| Dropdown | opacity 0→1, translateY -8px→0 | opacity 1→0, translateY 0→-8px | 200ms | `ease-out` in, `ease-in` out | Subtle fade + slide |
| Tooltip | opacity 0→1, scale 0.95→1 | opacity 1→0, scale 1→0.95 | 150ms | `ease-out` in, `ease-in` out | Fast, subtle |
| Side drawer | translateX 100%→0 | translateX 0→100% | 400ms | `ease-out` / `ease-in` | Slides from right |
| Tab content | opacity 0→1, translateY 8px→0 | opacity 1→0 | 300ms | `ease-out` | Content cross-fade |
| Skeleton | opacity pulse 0.3↔0.6 | — | 2s cycle | `linear` | Infinite pulse |

### 7.2 Carousel Implementation

```typescript
// carousel.tsx (Embla + Framer Motion)
'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Carousel({ slides }: { slides: React.ReactNode[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 50,  // Embla scroll duration
  });

  return (
    <div className="carousel" ref={emblaRef}>
      <div className="carousel__container">
        {slides.map((slide, i) => (
          <motion.div
            key={i}
            className="carousel__slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.250, 0.020, 0.200, 1.000] }}
          >
            {slide}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
```

### 7.3 Modal Implementation

```typescript
// modal.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const contentVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 12,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.175, 0.885, 0.320, 1.275],  // spring
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 12,
    transition: {
      duration: 0.2,
      ease: [0.400, 0.000, 1.000, 1.000],  // ease-in
    },
  },
};

export function Modal({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-content"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

### 7.4 Accordion Implementation

```typescript
// accordion.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';

export function Accordion({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={false}
      animate={{
        height: isOpen ? 'auto' : 0,
        opacity: isOpen ? 1 : 0,
      }}
      transition={{
        duration: 0.3,
        ease: [0.000, 0.000, 0.580, 1.000],  // ease-out
      }}
      className="accordion-content"
      style={{ overflow: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}
```

---

## 8. FORM ANIMATIONS

### 8.1 Form Animation Map

| Interaction | Animation | Duration | Easing | Notes |
|-------------|-----------|----------|--------|-------|
| Input focus | border color transition | 200ms | `ease-out` | --color-border-input → --color-accent. Smooth color shift. |
| Input blur (valid) | border color transition | 200ms | `ease-out` | Back to default border color. |
| Input blur (invalid) | shake + border color to error | 300ms | `ease-out` | Gentle horizontal shake (±5px, 3 oscillations). Border shifts to error color. |
| Submit loading | spinner rotation | 1s | `linear` | Continuous rotation on button icon. Button text remains visible. |
| Progress bar | width fill | varies (proportional to task) | `ease-out` | Multi-step form progress bar. Width animates smoothly. |
| Auto-save indicator | "Tersimpan" text pulse | 500ms | `ease-out` | Text appears (opacity 0→1), holds 2s, fades out. Green color. |
| Character count | number update | 150ms | `ease-out` | Counter fades up/down on change. |
| Field reveal (conditional) | fade + slide down | 300ms | `ease-out` | When a form field depends on a previous answer, it slides into view. |
| Success state | checkmark draw + message fade | 600ms + 300ms | `spring` | After successful submission. |
| Error summary | shake + glow | 400ms | `ease-out` | Form-level error summary container shakes gently. |

### 8.2 Input Focus Implementation

```css
.form-input {
  border: 1px solid var(--color-border-input);
  transition: border-color var(--duration-fast) var(--ease-out);
  outline: none;
}

.form-input:focus {
  border-color: var(--color-accent);
  /* No box-shadow on focus — too flashy for luxury brand */
}
```

### 8.3 Validation Shake Implementation

```typescript
// validation-shake.tsx
'use client';

import { motion } from 'framer-motion';

const shakeVariants = {
  shake: {
    x: [0, -5, 5, -5, 5, 0],
    transition: {
      duration: 0.3,
      ease: [0.000, 0.000, 0.580, 1.000],
    },
  },
};

export function ValidationWrapper({
  isInvalid,
  children,
}: {
  isInvalid: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      animate={isInvalid ? 'shake' : undefined}
      variants={shakeVariants}
    >
      {children}
    </motion.div>
  );
}
```

### 8.4 Auto-Save Indicator

```typescript
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AutoSaveIndicator({ isSaving }: { isSaving: boolean }) {
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    if (!isSaving) {
      setShowSaved(true);
      const timer = setTimeout(() => setShowSaved(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [isSaving]);

  return (
    <AnimatePresence>
      {isSaving && (
        <motion.span
          key="saving"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs text-text-tertiary"
        >
          Menyimpan...
        </motion.span>
      )}
      {showSaved && !isSaving && (
        <motion.span
          key="saved"
          initial={{ opacity: 0 }}
          animate={{ opacity: [1, 0.6, 1] }}  /* pulse */
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs"
          style={{ color: 'var(--color-success)' }}
        >
          Tersimpan
        </motion.span>
      )}
    </AnimatePresence>
  );
}
```

### 8.5 Multi-Step Progress Bar

```typescript
'use client';

import { motion } from 'framer-motion';

export function ProgressBar({
  currentStep,
  totalSteps,
}: {
  currentStep: number;
  totalSteps: number;
}) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="progress-bar-track">
      <motion.div
        className="progress-bar-fill"
        initial={false}
        animate={{ width: `${progress}%` }}
        transition={{
          duration: 0.5,
          ease: [0.000, 0.000, 0.580, 1.000],  // ease-out
        }}
      />
    </div>
  );
}
```

---

## 9. RASA AI CONVERSATION ANIMATIONS

### 9.1 Conversation Animation Map

| Interaction | Animation | Duration | Easing | Notes |
|-------------|-----------|----------|--------|-------|
| Rasa message appears | slideInLeft + fade | 400ms | `spring` | Message bubble slides in from left with a subtle spring overshoot. |
| User message appears | slideInRight + fade | 400ms | `spring` | Message bubble slides in from right. Slightly faster spring. |
| Typing indicator | three dots bounce | 1.5s cycle | — | Appears before Rasa message. Duration varies (1.2-3s based on content length). |
| Streaming text | character-by-character | 15ms/char | `linear` | Text appears one character at a time in Rasa message bubbles. |
| Formula reveal (name) | typewriter effect | 1s | `steps` | Name appears character by character with a blinking cursor. |
| Formula reveal (pyramid) | bars fill from bottom | 800ms per bar | `ease-out` | Each pyramid layer bar fills from 0% to target % width. |
| Formula reveal (story) | text fade in | 600ms | `natural` | Story paragraph fades in after pyramid completes. |
| Formula reveal (traits) | slide in from right | 400ms each, stagger 150ms | `ease-out` | Trait tags slide in one by one. |
| Continue typing (Rasa) | indicator dots | 800ms | — | When Rasa has more to say, shows brief pause with dots. |
| Conversation scroll | smooth scroll to bottom | 300ms | `ease-out` | Auto-scrolls as new messages appear. |

### 9.2 Message Bubble Implementation

```typescript
// message-bubble.tsx
'use client';

import { motion } from 'framer-motion';

const bubbleVariants = {
  rasa: {
    hidden: { opacity: 0, x: -16 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.175, 0.885, 0.320, 1.275],  // spring
      },
    },
  },
  user: {
    hidden: { opacity: 0, x: 16 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.175, 0.885, 0.320, 1.275],  // spring
      },
    },
  },
};

export function MessageBubble({
  sender,
  children,
}: {
  sender: 'rasa' | 'user';
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`message-bubble message-bubble--${sender}`}
      variants={bubbleVariants[sender]}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
}
```

### 9.3 Streaming Text Implementation

```typescript
// streaming-text.tsx
'use client';

import { useEffect, useState, useRef } from 'react';

interface StreamingTextProps {
  text: string;
  speed?: number;           // ms per character (default: 15)
  onComplete?: () => void;
}

export function StreamingText({
  text,
  speed = 15,
  onComplete,
}: StreamingTextProps) {
  const [displayedLength, setDisplayedLength] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setDisplayedLength((prev) => {
        if (prev >= text.length) {
          clearInterval(intervalRef.current);
          onComplete?.();
          return prev;
        }
        return prev + 1;
      });
    }, speed);

    return () => clearInterval(intervalRef.current);
  }, [text, speed, onComplete]);

  return (
    <span>
      {text.slice(0, displayedLength)}
      {displayedLength < text.length && (
        <span className="streaming-cursor">|</span>
      )}
    </span>
  );
}
```

### 9.4 Formula Reveal Sequence

```
Timeline (total: 4-6 seconds):

0ms       ─── Rasa says: "Saya siap. Biarkan saya meraciknya untuk Anda…"
            │    (with streaming text)
            │
1500ms    ─── Typing indicator (3 dots, ~1.5s duration)
            │    Duration varies: 1.5s for simple formulas, 3s for complex
            │
3000ms    ─── Formula name appears (typewriter, 1s)
            │    "Senja di Pinggir Pantai"
            │    Cursor blinks after name
            │
3800ms    ─── Pyramid reveals (800ms per bar, staggered)
            │    Top note bar:    ████████████████░░░░  35%  ← fills bottom→up, 0→width
            │    Heart note bar:  ████████████████████  40%  ← starts after top completes
            │    Base note bar:   ██████████████░░░░░░  25%  ← starts after heart completes
            │
4600ms    ─── Story text fades in (600ms)
            │    "Aroma ini membawa kembali kenangan musim panas
            │     yang terasa ingin abadi..."
            │
5200ms    ─── Character traits slide in (400ms each, stagger 150ms)
            │    [Nostalgis] [Hangat] [Introspektif]
            │    Each tag slides in from right
```

### 9.5 Conversation Container Animation

```typescript
// conversation-container.tsx
'use client';

import { useEffect, useRef } from 'react';

export function ConversationContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [children]);

  return (
    <div className="conversation-container">
      <div className="conversation-scroll">
        {children}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
```

---

## 10. NARRATIVE SEQUENCES

### 10.1 Landing Page Load Sequence

```
                    LANDING PAGE LOAD
                    ─────────────────

 TIME  │  ELEMENT                        │  ANIMATION
───────┼─────────────────────────────────┼──────────────────────────
 0ms   │  Background image               │  Fade in (1200ms, ease-natural)
       │                                 │  Slight scale 1.02→1 (8000ms, linear) — parallax hint
       │                                 │
 500ms │  Headline "Ceritamu."           │  fadeUpIn (800ms, ease-natural)
       │                                 │  translateY 24px→0, opacity 0→1
       │                                 │
 800ms │  Headline "Aromamu."            │  fadeUpIn (800ms, ease-natural, delay 300ms)
       │                                 │
1100ms │  Headline "Keahlian Kami."      │  fadeUpIn (800ms, ease-natural, delay 600ms)
       │                                 │
1700ms │  Subtitle text                  │  fadeIn (600ms, ease-natural, delay 1200ms)
       │                                 │
2000ms │  Primary CTA "Mulai Ceritamu"   │  fadeIn + translateY (500ms, ease-out, delay 1500ms)
       │                                 │  No scale/movement on button itself — too playful
       │                                 │
2300ms │  Secondary link                 │  fadeIn (500ms, ease-out, delay 1800ms)
       │                                 │
2500ms │  Scroll indicator               │  fadeIn (500ms, ease-out, delay 2000ms)
       │                                 │  Starts bounce cycle after appearing
```

### 10.2 Formula Reveal Sequence

```
                    FORMULA REVEAL (Rasa Conversation)
                    ───────────────────────────────────

 TIME  │  ELEMENT                        │  ANIMATION
───────┼─────────────────────────────────┼──────────────────────────
 0ms   │  Blank canvas placeholder       │  Shows while generating
       │                                 │  Subtle shimmer / skeleton
       │                                 │
1000ms │  Formula name (typewriter)      │  Character-by-character (50ms/char)
       │                                 │  Blinking cursor at end
       │                                 │  Font: editorial-display, warm color
       │                                 │
2000ms │  Pyramid: top note bar          │  Width 0%→target% (800ms, ease-out)
       │  "Bergamot"                     │  Bar fill color from gradient
       │                                 │  Note name fades in beside bar
       │                                 │
2800ms │  Pyramid: heart note bar        │  Width 0%→target% (800ms, ease-out)
       │  "Rose Absolute"                │  Staggered after top bar completes
       │                                 │
3600ms │  Pyramid: base note bars        │  Width 0%→target% (800ms each, ease-out)
       │  "Cendana" + "Tembakau"         │  Base bars appear simultaneously
       │                                 │
4200ms │  Story text                     │  Fade in (600ms, ease-natural)
       │                                 │  Multi-line paragraph, justified
       │                                 │  Font: editorial-body
       │                                 │
4800ms │  Character traits               │  Slide in from right (400ms each, stagger 150ms)
       │  [Nostalgis] [Hangat] [Lembut]  │  ease-out, pill-shaped badges
       │                                 │
5200ms │  Rasa closing line              │  Streaming text (15ms/char)
       │  "Ini adalah kenangan Anda..."  │
```

### 10.3 Order Success Celebration

```
                    ORDER SUCCESS
                    ─────────────

 TIME  │  ELEMENT                        │  ANIMATION
───────┼─────────────────────────────────┼──────────────────────────
 0ms   │  Backdrop transition            │  Fade to white/light overlay (300ms, ease-out)
       │                                 │
 200ms │  Checkmark icon                 │  Circle path draw (400ms, natural)
       │                                 │  Then check path draw (400ms, delay 300ms, natural)
       │                                 │  Then scale 1→1.05→1 (200ms, spring)
       │                                 │
1000ms │  "Pesanan Anda Dikonfirmasi"    │  fadeUpIn (600ms, ease-natural)
       │                                 │  Opened slightly emphasized
       │                                 │
1400ms │  Order number                   │  fadeIn (400ms, ease-out, delay 400ms)
       │                                 │
1800ms │  Bottle image                   │  Scale 1→1.02 + glow (1000ms, ease-natural)
       │                                 │  Subtle box-shadow/glow appears
       │                                 │  Continuous slow rotation begins (30s cycle)
       │                                 │
2400ms │  Timeline preview               │  fadeIn (500ms, ease-out)
       │  "Apa yang terjadi selanjutnya"  │  3 steps (order→craft→deliver)
       │                                 │  Steps fade in with stagger (200ms each)
       │                                 │
2800ms │  "Bagikan momen ini"            │  fadeUpIn (500ms, ease-out)
       │                                 │  Social share buttons appear
       │                                 │
3200ms │  Confetti alternative           │  Warm particles float up (3000ms, ease-out)
       │  (warm, subtle)                 │  Small gold/cream circles
       │                                 │  Not traditional confetti — more like warm embers
       │                                 │  Fade out after 4s
```

### 10.4 Confetti Alternative Implementation

```typescript
// warm-particles.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
}

export function WarmParticles({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (active) {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 8 + 4,
        delay: Math.random() * 2,
        duration: Math.random() * 2 + 2,
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => setParticles([]), 5000);
      return () => clearTimeout(timer);
    }
  }, [active]);

  return (
    <AnimatePresence>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="warm-particle"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{ opacity: 0, y: '100%' }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: ['100%', '-100%'],
            x: [0, p.x > 50 ? -50 : 50],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.250, 0.020, 0.200, 1.000],
          }}
        />
      ))}
    </AnimatePresence>
  );
}
```

### 10.5 Page-to-Page Narrative Flow

When a user flows from one page to another in a narrative sequence (e.g., Landing → Rasa Conversation), the transition should feel continuous, not abrupt:

```
LANDING PAGE                    RASA CONVERSATION
┌────────────────┐              ┌────────────────┐
│                │              │                │
│  Hero          │  ──fade──▶   │  Opening       │
│  (bg image)    │              │  (bg darkens)  │
│                │              │                │
│  Title         │  ──fade──▶   │  Rasa's first  │
│  "Ceritamu"    │              │  message fades │
│                │              │  in            │
│                │              │                │
│  CTA           │  ──click──▶  │  (transition)  │
│  "Mulai       │              │  bg scales 1→  │
│   Ceritamu"   │              │  1.05, fades   │
│                │              │  to darker      │
└────────────────┘              └────────────────┘
```

This creates a sense of "entering" the conversation — like stepping from a lit room into a quiet, intimate space.

### 10.6 Indonesian Cultural Festive Animations

For special occasions relevant to the Indonesian market, the following themed animations are defined:

**Lebaran (Idul Fitri) Theme:**
- Ketupat-shaped decorative particles (warm green and gold)
- "Selamat Idul Fitri" hero banner with gentle fade-up entrance
- Subtle geometric pattern reveals (inspired by Indonesian Islamic art)
- Duration: hero 1500ms, decorative particles 4s cycle
- Active: 7 days before and 3 days after Lebaran

**17 Agustus (Independence Day) Theme:**
- Red and white particle effects (Merah Putih)
- Flag wave animation on hero sections (CSS clip-path wave)
- "Dirgahayu Indonesia" celebration sequence
- Traditional decorative motif reveals (Batik-inspired patterns)
- Active: 1-17 August annually

**Rasa Lebaran Opening:**
```
"Selamat Lebaran! Senang bisa berbincang dengan Anda di hari yang fitri ini.
Ada cerita apa yang ingin diabadikan dalam aroma spesial?"
```
- Animation: gentle fade-in with warm amber glow behind text
- Traditional greeting card aesthetic (simple, elegant)

**Rasa Lebaran Closing:**
```
"Terima kasih telah mempercayakan cerita Anda kepada Rasa.
Mohon maaf lahir dan batin. Semoga aroma ini membawa kebahagiaan."
```
- Animation: slow fade-out with lingering warm particle effect

---

## 11. LOADING STATES

### 11.1 Loading Animation Map

| Component | Animation | Duration | Notes |
|-----------|-----------|----------|-------|
| Skeleton (generic) | Pulse opacity 0.3↔0.6 | 2s cycle, infinite | Used as base for all skeletons |
| Skeleton card | Image placeholder (40% height) + 2-3 text lines (last line 60% width) | 2s cycle | Card-shaped skeleton, gray gradient |
| Skeleton conversation | Message bubbles alternating left-right, 3-5 bubbles | 2s cycle | Left (Rasa) and right (user) bubbles in sequence |
| Skeleton dashboard | 4 stat cards + 5 table rows | 2s cycle | Grid of stat skeletons, then table row skeletons |
| Skeleton product detail | Image (50%) + text block (3 lines + title) | 2s cycle | Split layout skeleton |
| Spinner (buttons) | Rotation 360° | 1s cycle | Infinite while loading |
| Shimmer (images) | Gradient sweep left→right | 1.5s cycle | For image placeholders before load |

### 11.2 Skeleton CSS

```css
@keyframes skeletonPulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

@keyframes skeletonShimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-bg-tertiary) 25%,
    var(--color-bg-secondary) 37%,
    var(--color-bg-tertiary) 63%
  );
  background-size: 200% 100%;
  animation: skeletonShimmer 1.5s ease-in-out infinite;
  border-radius: var(--radius-sm);
}

.skeleton-pulse {
  background-color: var(--color-bg-tertiary);
  animation: skeletonPulse 2s ease-in-out infinite;
  border-radius: var(--radius-sm);
}
```

### 11.3 Skeleton Card Implementation

```typescript
// skeleton-card.tsx
export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      {/* Image placeholder */}
      <div
        className="skeleton"
        style={{
          height: '240px',
          width: '100%',
          marginBottom: '16px',
        }}
      />
      {/* Title line */}
      <div
        className="skeleton"
        style={{
          height: '16px',
          width: '70%',
          marginBottom: '8px',
        }}
      />
      {/* Body lines */}
      <div
        className="skeleton"
        style={{ height: '12px', width: '100%', marginBottom: '4px' }}
      />
      <div
        className="skeleton"
        style={{ height: '12px', width: '60%' }}
      />
    </div>
  );
}
```

### 11.4 Skeleton Conversation

```typescript
// skeleton-conversation.tsx
export function SkeletonConversation() {
  return (
    <div className="conversation-skeleton">
      {[0, 1, 2, 3].map((i) => {
        const isLeft = i % 2 === 0;
        return (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: isLeft ? 'flex-start' : 'flex-end',
              marginBottom: '16px',
            }}
          >
            <div
              className="skeleton-pulse"
              style={{
                width: isLeft ? '60%' : '40%',
                height: '48px',
                borderRadius: '16px',
                borderBottomLeftRadius: isLeft ? '4px' : '16px',
                borderBottomRightRadius: isLeft ? '16px' : '4px',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
```

### 11.5 Loading States Rules

1. Every data-fetching component must have a loading state
2. Loading states must match the layout of the loaded content (no layout shift)
3. Skeleton dimensions must match actual content dimensions (use the same spacing tokens)
4. Loading states should appear within 100ms of navigation start
5. If loading takes > 3 seconds, show a progress indicator or a "Masih memproses…" message
6. Loading states should never flicker (minimum display time: 500ms if content loads faster)

---

## 12. REDUCED MOTION

### 12.1 Philosophy

Historia respects user preferences for reduced motion. This is not optional — it is a fundamental accessibility requirement. When a user enables `prefers-reduced-motion: reduce` in their system settings, all non-essential motion is disabled.

Reduced motion does not mean NO motion. It means motion that does not cause discomfort or trigger vestibular disorders. Essential motion (state changes, feedback) remains, but is simplified.

### 12.2 Reduced Motion Override Map

| Animation | Normal Behavior | Reduced Motion Behavior |
|-----------|----------------|------------------------|
| Parallax (hero background) | Subtle scale + position shift | Disabled entirely. Static background. |
| Stagger animations (scroll reveals) | Elements enter one by one | All elements appear at once (no stagger, no delay). |
| Carousel slide | TranslateX slide (600ms) | Instant swap (0ms, no animation). |
| Pulse (CTA button, scroll indicator) | Continuous scale/opacity loop | Disabled. Static state. |
| Float (arrows, decorative elements) | Continuous translateY loop | Disabled. Static position. |
| Streaming text (Rasa messages) | Character-by-character reveal | Full text appears at once. |
| Hero load sequence | Staggered entrance (2.5s total) | All content appears simultaneously (opacity 0→1, 500ms). |
| Confetti / warm particles | Particle animation | Disabled entirely. |
| Hover scale (card hover) | Scale + shadow transition | Disabled. No hover transformation. |
| Background video autoplay | Video plays on load | Paused. Show static poster image. |
| Gradient shimmer (skeleton) | Sweep animation | Static gradient, no animation. |
| Spinner rotation | Continuous rotate | Static icon, no rotation. |

### 12.3 Implementation

```typescript
// use-reduced-motion.ts
'use client';

import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean | null {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<
    boolean | null
  >(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
}
```

```typescript
// framer-motion reduced motion integration
'use client';

import { MotionConfig } from 'framer-motion';
import { useReducedMotion } from './use-reduced-motion';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig
      reducedMotion={prefersReducedMotion ? 'always' : 'never'}
      transition={prefersReducedMotion ? { duration: 0 } : undefined}
    >
      {children}
    </MotionConfig>
  );
}
```

```css
/* CSS reduced motion — disable all decorative animations */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* Allow essential fade transitions */
  .hero-load,
  .fade-essential {
    animation-duration: 500ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

### 12.4 Testing Reduced Motion

All pages must be tested with reduced motion enabled:

1. **System-level:** Enable `prefers-reduced-motion: reduce` in OS accessibility settings
2. **Browser DevTools:** Chrome DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`
3. **Automated test:** Playwright test that verifies no animations are running when `prefers-reduced-motion: reduce` is set

**Test Checklist:**
- [ ] All parallax effects disabled
- [ ] All stagger animations show content immediately
- [ ] Carousel transitions are instant
- [ ] No pulse/float/bounce animations
- [ ] Streaming text shows full content at once
- [ ] Hero load shows all content simultaneously
- [ ] Hover states have no transform animations (color changes OK)
- [ ] Skeleton loading has no shimmer animation (static only)
- [ ] Spinners are static icons
- [ ] Confetti/warm particles not shown

---

## 13. PERFORMANCE

### 13.1 Performance Principles

1. **CSS transforms and opacity only** — All animations must use `transform` (translate, scale, rotate) and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, or `border-radius`. These trigger layout recalculation and repainting, destroying performance.

2. **GPU composited** — `transform` and `opacity` are GPU-composited properties. They do not trigger layout or paint. The browser's compositor thread handles them independently of the main thread.

3. **`will-change` sparingly** — Use `will-change: transform` only on elements that will animate on scroll (parallax). Overuse of `will-change` increases memory usage. Never apply it to more than 5 elements simultaneously.

4. **`requestAnimationFrame` for JS animations** — All JavaScript-driven animations must use `requestAnimationFrame`, not `setInterval` or `setTimeout`. Framer Motion handles this automatically.

5. **10ms per frame budget** — Every animation must complete its work within 10ms to maintain 60fps. At 120fps displays, the budget is 8ms. Profile and optimize accordingly.

6. **Test on mid-range mobile devices** — The baseline test device is a Moto G Power (2023) or equivalent. If animations run at 60fps on this device, they will run smoothly everywhere.

### 13.2 Performance Budgets

| Metric | Budget | Measurement |
|--------|--------|-------------|
| Frame rate | 60fps (16.7ms per frame) | Chrome DevTools Performance tab |
| Frame budget (animation) | < 10ms per frame | Framer Motion `onUpdate` callback |
| Paint count | 0 paints per animation frame | Layers panel (only compositing) |
| Layout count | 0 layouts per animation frame | Performance tab (no purple bars) |
| JS execution (per animation) | < 5ms | Performance tab |
| First paint (after navigation) | < 300ms | Lighthouse |
| Largest Contentful Paint (LCP) | < 1.5s | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.05 | Lighthouse |

### 13.3 Animation Optimization Checklist

```
┌──────────────────────────────────────────────────────────────┐
│                 ANIMATION PERFORMANCE CHECKLIST                │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ☐  Uses only transform and opacity (no layout triggers)      │
│  ☐  GPU composited (verify in DevTools Layers panel)          │
│  ☐  No will-change overuse (max 5 elements)                   │
│  ☐  No setInterval/setTimeout for animation loops             │
│  ☐  Stagger delays use Framer Motion (not setTimeout)         │
│  ☐  Animation JS executes < 5ms per frame                     │
│  ☐  No paints during animation (check Performance tab)        │
│  ☐  No layouts during animation (check Performance tab)       │
│  ☐  Runs at 60fps on Moto G Power (or equivalent)            │
│  ☐  Reduced motion mode prevents all animation work           │
│  ☐  Images have width/height set (prevents CLS)               │
│  ☐  Font swap handled (no FOIT/FOUT causing reflow)           │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

### 13.4 Optimizing Framer Motion

```typescript
// Always pre-define variants instead of inline animation props
// ❌ Avoid:
<motion.div
  animate={{ opacity: 1, x: 0 }}
  initial={{ opacity: 0, x: 24 }}
/>

// ✅ Preferred:
const variants = {
  visible: { opacity: 1, x: 0 },
  hidden: { opacity: 0, x: 24 },
};

<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
/>
```

```typescript
// Always use layout animations instead of manual position transitions
// ❌ Avoid:
<motion.div
  animate={{
    x: items.filtered ? 0 : 100,
  }}
/>

// ✅ Preferred:
<motion.div layout>
  {children}
</motion.div>
```

```typescript
// Use AnimatePresence with exit animations for unmounting
<AnimatePresence mode="wait">
  {isOpen && (
    <motion.div
      key="modal"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
    />
  )}
</AnimatePresence>
```

### 13.5 Performance Testing Protocol

1. **Chrome DevTools Performance tab:**
   - Record 5 seconds of the animation
   - Verify: no red bars (long tasks), no purple bars (layout), minimal yellow (painting)
   - FPS counter shows 60fps throughout

2. **Chrome DevTools Layers tab:**
   - Verify animated elements have their own compositor layer
   - Layers should be created for `transform`/`opacity` animations automatically

3. **Mid-range mobile device testing (Moto G Power or equivalent):**
   - Test all pages with animations
   - Verify 60fps during scroll-triggered animations
   - Verify 60fps during page transitions

4. **Reduced motion testing:**
   - Enable `prefers-reduced-motion: reduce`
   - Verify no animation work is done (no rAF callbacks, no paints)

---

## 14. IMPLEMENTATION

### 14.1 Technology Stack

| Library | Version | Purpose | Bundle Size |
|---------|---------|---------|-------------|
| Framer Motion | 11.x | Page transitions, layout animations, scroll-triggered, gesture-based | ~35KB (gzipped) |
| CSS `@keyframes` | Native | Continuous loops (pulse, float, typing dots) | 0KB (browser native) |
| CSS transitions | Native | Hover states, focus states, micro-interactions | 0KB (browser native) |
| IntersectionObserver API | Native | Scroll-triggered reveals | 0KB (browser native) |
| `matchMedia` | Native | Reduced motion detection, hover capability | 0KB (browser native) |

### 14.2 File Structure

```
src/
├── components/
│   ├── animations/
│   │   ├── page-transition.tsx         ← Route transition component
│   │   ├── stagger-reveal.tsx          ← Scroll-triggered stagger
│   │   ├── streaming-text.tsx          ← Character-by-character reveal
│   │   ├── message-bubble.tsx          ← Rasa/user message animation
│   │   ├── animated-checkmark.tsx      ← Path draw checkmark
│   │   ├── warm-particles.tsx          ← Confetti alternative
│   │   ├── skeleton-card.tsx           ← Card loading state
│   │   ├── skeleton-conversation.tsx   ← Conversation loading state
│   │   └── skeleton-dashboard.tsx      ← Dashboard loading state
│   ├── providers/
│   │   └── motion-provider.tsx         ← MotionConfig + reduced motion
│   └── hooks/
│       ├── use-reduced-motion.ts       ← prefers-reduced-motion hook
│       ├── use-hover-capable.ts        ← Hover capability detection
│       └── use-scroll-reveal.ts        ← IntersectionObserver hook
├── styles/
│   ├── animations/
│   │   ├── keyframes.css               ← @keyframes definitions
│   │   ├── transitions.css             ← CSS transition utility classes
│   │   ├── scroll-triggered.css        ← Scroll reveal utility classes
│   │   └── skeletons.css               ← Skeleton loading styles
│   └── tokens/
│       └── motion-tokens.css           ← CSS custom properties for motion
```

### 14.3 Framer Motion Configuration

```typescript
// framer-motion-config.ts
import { MotionConfig } from 'framer-motion';

export const defaultTransition = {
  duration: 0.5,
  ease: [0.250, 0.020, 0.200, 1.000],  // --ease-natural
};

export const springTransition = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 30,
};

export const pageTransition = {
  public: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.5, ease: [0.250, 0.020, 0.200, 1.000] },
  },
  dashboard: {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0.7, x: -12 },
    transition: { duration: 0.3, ease: [0.000, 0.000, 0.580, 1.000] },
  },
};

export const staggerConfig = {
  card: {
    duration: 0.5,
    staggerDelay: 0.12,
    animation: 'staggerInBottom' as const,
  },
  gallery: {
    duration: 0.5,
    staggerDelay: 0.1,
    animation: 'staggerInBottom' as const,
  },
  timeline: {
    duration: 0.6,
    staggerDelay: 0.2,
    animation: 'staggerInLeft' as const,
  },
  process: {
    duration: 0.8,
    staggerDelay: 0.2,
    animation: 'staggerFadeUp' as const,
  },
};
```

### 14.4 Keyframes CSS

```css
/* src/styles/animations/keyframes.css */

/* ——— Entrance Animations ——— */

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeUpIn {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes staggerInBottom {
  from {
    opacity: 0;
    transform: translateY(48px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes staggerInLeft {
  from {
    opacity: 0;
    transform: translateX(-24px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* ——— Continuous Animations ——— */

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes skeletonPulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

@keyframes skeletonShimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes dotBounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
}

@keyframes spinnerRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes scrollIndicator {
  0%, 100% { transform: translateY(0); opacity: 0.6; }
  50% { transform: translateY(8px); opacity: 1; }
}

/* ——— Utility Classes ——— */

.animate-fade-in { animation: fadeIn var(--duration-slow) var(--ease-natural); }
.animate-fade-up-in { animation: fadeUpIn var(--duration-reveal) var(--ease-natural); }
.animate-pulse { animation: pulse 2s ease-in-out infinite; }
.animate-float { animation: float 3s ease-in-out infinite; }
.animate-spinner { animation: spinnerRotate 1s linear infinite; }
```

### 14.5 CSS Transition Utility Classes

```css
/* src/styles/animations/transitions.css */

.transition-transform {
  transition-property: transform;
  transition-timing-function: var(--ease-out);
  transition-duration: var(--duration-slow);
}

.transition-opacity {
  transition-property: opacity;
  transition-timing-function: var(--ease-out);
  transition-duration: var(--duration-normal);
}

.transition-colors {
  transition-property: background-color, border-color, color, fill, stroke;
  transition-timing-function: var(--ease-out);
  transition-duration: var(--duration-fast);
}

.transition-shadow {
  transition-property: box-shadow;
  transition-timing-function: var(--ease-out);
  transition-duration: var(--duration-slow);
}

.transition-all-functional {
  transition-property: transform, opacity, box-shadow;
  transition-timing-function: var(--ease-out);
  transition-duration: var(--duration-slow);
}
```

### 14.6 Framer Motion vs CSS Decision Matrix

| Use Case | Solution | Rationale |
|----------|----------|-----------|
| Page transitions | Framer Motion `AnimatePresence` | Route-level orchestration, exit animations, mode="wait" |
| Layout animations | Framer Motion `layout` prop | Automatic FLIP animations when layout shifts |
| Scroll-triggered reveals | Framer Motion `useInView` + variants | Declarative, integrates with exit animations |
| Drag/gesture | Framer Motion `drag` prop | Touch and pointer unified |
| Hover states | CSS `transition` | Simpler, no JS overhead, 0KB |
| Focus states | CSS `transition` | Simpler, no JS overhead, 0KB |
| Continuous loops | CSS `@keyframes` | Browser-optimized, composited, no JS |
| Loading skeletons | CSS `@keyframes` | No JS dependency, immediate on mount |
| Form validation shake | Framer Motion `animate` | Conditional trigger, fine-grained control |
| Reduced motion | Framer Motion `MotionConfig` + CSS media query | Dual-layer ensures full coverage |

---

## APPENDIX A: COMPLETE EASING CURVE REFERENCE

```css
/* Visual reference for each easing curve */

--ease-linear:        cubic-bezier(0.000, 0.000, 1.000, 1.000);
  /* ──────────────────────── */
  /* Constant velocity. Use for: continuous loops (spinner rotation). */

--ease-in:            cubic-bezier(0.400, 0.000, 1.000, 1.000);
  /* ╱                        */
  /* Starts slow, ends fast. Use for: elements leaving the screen. */

--ease-out:           cubic-bezier(0.000, 0.000, 0.580, 1.000);
  /*                  ╲       */
  /* Starts fast, ends slow. Use for: elements entering the screen. */

--ease-in-out:        cubic-bezier(0.420, 0.000, 0.580, 1.000);
  /*             ╱╲           */
  /* Symmetric. Use for: neutral transitions. */

--ease-spring:        cubic-bezier(0.175, 0.885, 0.320, 1.275);
  /*          ╱╲    ╲         */
  /* Overshoots slightly. Use for: checkmarks, hearts, playful moments. */

--ease-natural:       cubic-bezier(0.250, 0.020, 0.200, 1.000);
  /*      ╱            ╲     */
  /* Slow start, slow end. Use for: page transitions, scroll reveals. */

--ease-slow-out:      cubic-bezier(0.000, 0.000, 0.150, 1.000);
  /*                     ╲    */
  /* Extremely slow settle. Use for: hero reveals, opening moments. */
```

## APPENDIX B: ANIMATION TIMING SCALE

```
INSTANT     0ms       Admin page transitions, data syncing
FASTER     100ms      Button press feedback, toggle switch
FAST       200ms      Hover states, input focus, tooltip, dropdown
NORMAL     300ms      Modal enter, accordion, tab switch, validation shake
SLOW       500ms      Page fade, card hover, carousel cross-fade, skeleton
SLIDE      600ms      Carousel slide, gallery item entrance
REVEAL     800ms      Scroll-triggered entrance, process step, formula pyramid bar
HERO      1200ms      Page load hero image, formula reveal sequence
PAUSE     1200ms      Rasa typing indicator, beat between messages
```

## APPENDIX C: ACCESSIBILITY CHECKLIST

- [ ] All animations respect `prefers-reduced-motion: reduce`
- [ ] No information is conveyed through motion alone (motion is decorative or supplemental)
- [ ] Hover states are also available on focus (keyboard users)
- [ ] Tooltips are dismissable and not time-limited
- [ ] Auto-playing animations (scroll indicator, pulse) can be paused
- [ ] No animations flash more than 3 times per second (WCAG 2.3.1)
- [ ] All Framer Motion elements have accessible labels if interactive
- [ ] Skeleton loaders have `aria-busy="true"` and `aria-label="Loading"`
- [ ] Streaming text has `aria-live="polite"` so screen readers announce progressively
- [ ] Reduced motion mode tested on every page
- [ ] Animations don't cause scroll jacking or unexpected movement

---

**Document prepared by Design Systems & Frontend Team — Historia Perfumery**
**Date: July 2026**
**Status: Version 1.0 — Production-Ready**
