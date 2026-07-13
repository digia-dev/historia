# HISTORIA PERFUMERY — Project Rules & Development Standards

---

## Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Files (components) | kebab-case.tsx | `button.tsx`, `user-avatar.tsx` |
| Files (utilities) | kebab-case.ts | `format-currency.ts`, `api-client.ts` |
| Components | PascalCase | `Button`, `UserAvatar`, `FormulaPyramid` |
| Functions | camelCase | `getUserById`, `formatCurrency` |
| Types/Interfaces | PascalCase with prefix | `TUser`, `IUserRepository`, `IStoryRepository` |
| Constants | UPPER_SNAKE_CASE | `MAX_LOGIN_ATTEMPTS`, `PAYMENT_TIMEOUT` |
| CSS classes | Tailwind utility classes only | No custom CSS except animations |
| Database tables | snake_case | `users`, `order_items`, `formula_versions` |
| API routes | kebab-case | `/api/v1/stories`, `/api/v1/orders` |
| Git branches | type/xxx | `feature/xxx`, `fix/xxx`, `chore/xxx` |

### Component File Structure

```
components/
  ui/           # Atoms — button.tsx, input.tsx, badge.tsx, icon.tsx
  molecules/    # card.tsx, form-field.tsx, search-bar.tsx, accordion.tsx
  organisms/    # navigation-bar.tsx, hero-section.tsx, checkout-form.tsx
  templates/    # page-layout.tsx, dashboard-layout.tsx, admin-layout.tsx
```

Props interfaces: `{ComponentName}Props` (e.g. `ButtonProps`), exported from component file or co-located `types.ts`.

---

## Folder Structure

### Frontend (`frontend/`)

```
frontend/
  src/
    app/                  # Next.js App Router pages
      (public)/           # Public routes — /, /jurnal, /tentang-kami, /faq, /kontak
      (auth)/             # Auth routes — /masuk, /daftar, /lupa-password
      (dashboard)/        # Dashboard routes — /dashboard, /dashboard/cerita, /dashboard/pesanan
      (admin)/            # Admin routes — /admin/cms
    components/
      ui/                 # Atoms — button, input, badge, icon, typography
      forms/              # Form-specific components
      layout/             # Navigation, footer, sidebar
      features/           # Feature-specific organisms
    lib/                  # Utilities, API client, hooks
      api/                # API client functions
      hooks/              # Custom React hooks
      i18n/               # Currency, date, phone formatting (id-ID)
    types/                # TypeScript type definitions
    i18n/                 # Locale files (id, en)
  public/
    images/
    fonts/
```

### Backend (`backend/`)

```
backend/
  src/
    presentation/         # Controllers, middleware, routes
    application/          # Use cases, DTOs, ports, validators
    domain/               # Entities, value objects, domain services
    infrastructure/       # Repositories, external APIs (Midtrans, RajaOngkir, Twilio), DB
  migrations/
```

### Shared (`shared/`)

```
shared/
  types/                  # Shared TypeScript types (TUser, TFormula, TOrder)
  schemas/                # Zod validation schemas (shared between frontend + backend)
```

---

## Git Rules

### Conventional Commits

| Type | Usage |
|------|-------|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `chore:` | Maintenance, tooling, dependencies |
| `refactor:` | Code restructuring (no behavior change) |
| `test:` | Adding/modifying tests |
| `docs:` | Documentation changes |

### Workflow

1. Branch from `main` using format: `feature/xxx`, `fix/xxx`, `chore/xxx`
2. Squash merge to `main` via PR
3. Linear history — no merge commits on `main`
4. PR requires at least 1 senior engineer approval
5. All CI checks must pass before merge

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

### Rules

- **No `any`** — Every value must have a defined type
- **No `ts-ignore`** — Except documented in rare cases with justification
- **Prefer interfaces over type aliases** for object shapes (use `type` for unions, intersections, tuples)
- **All API responses validated through Zod** at the boundary
- **No `@ts-nocheck`** in committed code

---

## Test Requirements

### Testing Pyramid

| Level | Target % | Tools |
|-------|----------|-------|
| Unit + Component | 70% | Vitest, React Testing Library |
| Integration | 20% | Supertest, Testcontainers |
| E2E | 10% | Playwright |

### Coverage Targets

| Category | Target | Hard Gate |
|----------|--------|-----------|
| Domain logic | 95%+ | 90% |
| Utilities | 90%+ | 85% |
| Hooks | 85%+ | 80% |
| Components | 80%+ | 75% |
| API endpoints | 90%+ | 85% |
| Overall codebase | 80%+ | 75% |

### Rules

- Every new feature includes tests
- Component tests for every variant and state
- E2E tests for every critical user journey (onboarding, conversation, checkout, gift purchase)
- Localization tests for id-ID locale (currency Rp, date DD/MM/YYYY, +62 phone)
- Flaky tests treated as P1 bugs

---

## Accessibility (WCAG 2.1 AA)

| Requirement | Standard |
|-------------|----------|
| All images | `alt` text required |
| All forms | Associated labels (using `label` element or `aria-label`) |
| All interactive elements | Visible focus styles |
| Color contrast | Minimum 4.5:1 for normal text, 3:1 for large text |
| ARIA labels | Where semantic HTML is insufficient |
| Keyboard navigation | All interactive elements reachable and operable via keyboard |
| Reduced motion | Support `prefers-reduced-motion` — disable/reduce animations |
| Screen reader | Proper heading hierarchy, landmarks, live regions for dynamic content |
| Skip navigation | First focusable element on each page |

---

## Performance

| Metric | Target |
|--------|--------|
| FCP (First Contentful Paint) | < 1.5s |
| LCP (Largest Contentful Paint) | < 2.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| INP (Interaction to Next Paint) | < 200ms |
| JS per page route (initial load) | < 200 KB |

### Principles

- **Server Components by default** — Client Components only as leaf nodes where interactivity is required
- **Lazy load** below-fold images and third-party scripts
- **Stream everything** — AI conversation, dashboard data, product lists via Suspense boundaries
- **Design token parity** — Every CSS value maps to a design token; no magic numbers
- **Offline resilience** — Cart, conversation draft, form data persist to localStorage
- **Bundle budget** — Third-party code lazy-loaded; tree-shaking via named imports

---

## Security

| Area | Standard |
|------|----------|
| Input validation | All endpoints validate input via Zod schemas |
| Rate limiting | By endpoint tier (Public 30/m, Auth 10/m, User 60/m, AI 20/m, Payment 30/m, Admin 200/m) |
| Authentication | JWT access tokens (15 min), refresh tokens (7 days) |
| Token storage | HTTP-only secure cookies for refresh tokens |
| CORS | Whitelist allowed origins |
| SQL injection | Prevention via parameterized queries (Drizzle ORM) |
| XSS | Prevention via React's built-in escaping |
| CSRF | Protection for all state-changing endpoints |
| Security headers | Helmet middleware |
| Error handling | Global error handler; no stack traces in production |
| Audit logging | All admin actions logged to audit_logs table |
| Data protection | UU PDP compliance — consent, right to erasure, data portability |
| PII | No logging of passwords, tokens, or personal data |

### Security Middleware Stack (Backend Request Lifecycle)

1. Language Detection — Read `Accept-Language` header, set locale context
2. Rate Limiter — Check Redis sliding window
3. Regulatory Compliance — UU PDP consent check, data handling audit
4. Auth Middleware — Verify JWT, attach user to request
5. Validation Middleware — Parse + validate body/params/query via Zod
6. Controller → Use Case → Domain → Repository → Response
7. Logging Middleware — Log request duration, status, user
