---
name: implement-animation
description: Use when adding Framer Motion animations. Covers luxury motion tokens, reduced motion, staggered reveals, page transitions, scroll-triggered.
---

# Implement Animation

## Purpose
Add Framer Motion animations following docs/17 luxury motion guidelines. Staggered reveals, page transitions, scroll-triggered animations, micro-interactions.

## Tokens
- Duration: fast 200ms, normal 300ms, slow 500ms
- Easings: ease-out (cubic-bezier(0.16, 1, 0.3, 1)), ease-spring (spring damping 20 stiffness 100), ease-natural (cubic-bezier(0.22, 1, 0.36, 1))

## Checklist
- [ ] `useReducedMotion()` respected — skip or simplify animations
- [ ] `prefers-reduced-motion` media query respected
- [ ] Stagger children with 200ms delay between tiers
- [ ] Page transitions use `layout` and `AnimatePresence`
- [ ] Scroll-triggered with `whileInView` + viewport margin
- [ ] Micro-interactions: `whileHover`, `whileTap` with scale 1.015/0.97
- [ ] No animation on initial render (unless intro)
