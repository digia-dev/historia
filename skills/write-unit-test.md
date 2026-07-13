---
name: write-unit-test
description: Use when writing unit tests. Covers Vitest, React Testing Library, user-centric queries, business logic tests, domain value objects.
---

# Write Unit Test

## Purpose
Create unit tests with Vitest per docs/19. React components via RTL (user-centric queries), business logic (use cases, domain services), value objects (MoneyIDR, IndonesianAddress), utility functions.

## Targets
- Frontend: all components, hooks, stores, utilities
- Backend: all domain entities, value objects, use cases, middleware
- Coverage: ≥ 80% lines, ≥ 70% branches

## Checklist
- [ ] RTL: `getByRole`, `getByLabelText`, `getByText` — never test IDs
- [ ] User events: `@testing-library/user-event` for realistic interactions
- [ ] Business logic: pure function tests with edge cases
- [ ] MoneyIDR: positive, zero, negative amounts; formatting
- [ ] IndonesianAddress: toString(), partial address, RT/RW empty
- [ ] Zustand stores: state updates, persistence, hydration
- [ ] Next.js: `next-router-mock` for navigation
- [ ] Axios: `msw` for API mocking
- [ ] Vitest config: jsdom environment for components, node for logic
