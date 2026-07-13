# [001] — Project Scaffolding

## Overview
Bootstrap the Historia Perfumery project as two independent applications — `frontend/` (Next.js 14 App Router, deploys to Vercel) and `backend/` (Express + TypeScript, deploys to AWS/GCP Jakarta). They share `shared/` types and schemas, a root `docker-compose.yml` for local services, and a root `.github/` for CI.

## Objective
Establish a production-ready foundation with strict TypeScript, consistent tooling, and folder structures that follow atomic design (frontend — docs/14) and hexagonal architecture (backend — docs/15).

## Requirements
- [x] Create `frontend/` — Next.js 14 App Router with TypeScript strict, Tailwind CSS, App Router, src-dir
- [x] Create `backend/` — Express + TypeScript with clean architecture layers (`src/presentation/`, `src/application/`, `src/domain/`, `src/infrastructure/`)
- [x] Create `shared/` — Shared types (`shared/types/`), Zod schemas (`shared/schemas/`), error classes (`shared/errors/`)
- [x] Configure Tailwind CSS in `frontend/` with 180+ custom design tokens (colors, typography, spacing, shadows, keyframes)
- [x] Set up `Dockerfile.api` — multi-stage build for backend (Node 20 LTS alpine → distroless)
- [x] Set up `docker-compose.yml` at root — postgres:16-alpine + redis:7-alpine
- [x] Configure GitHub Actions CI at `.github/workflows/ci.yml` — parallel lint, typecheck, test, build for frontend + backend
- [x] Create folder structure per docs/14:
  - `frontend/src/app/` — route groups: `(public)`, `(auth)`, `(dashboard)`, `(admin)`
  - `frontend/src/components/` — `ui/` (atoms), `forms/`, `layout/`, `features/`
  - `frontend/src/lib/` — `api/`, `hooks/`, `i18n/`, `stores/`, `utils/`
- [x] Create folder structure per docs/15:
  - `backend/src/domain/` — `entities/`, `value-objects/`, `domain-services/`
  - `backend/src/application/` — `use-cases/`, `ports/`, `dto/`
  - `backend/src/infrastructure/` — `external/`, `database/schema/`
  - `backend/src/presentation/` — `routes/`, `controllers/`, `middleware/`, `validators/`
  - `backend/src/config/`
- [x] Set up ESLint + Prettier at root (shared config), `frontend/` extends `next/core-web-vitals`
- [x] Configure environment variable templates: `frontend/.env.local`, `backend/.env.development`, `backend/.env.production`
- [x] Set up commit conventions (conventional commits) with commitlint + husky hooks

### Frontend files implemented
- [x] Root layout (`layout.tsx`) — html lang=id, Inter + Cormorant fonts via next/font, metadata (id_ID locale)
- [x] Global CSS (`globals.css`) — base resets, selection, focus-visible, container-page utility
- [x] Route group layouts: `(marketing)/`, `(auth)/`, `(app)/`
- [x] Landing page (`(marketing)/page.tsx`), Dashboard page (`(app)/dashboard/page.tsx`), Login page (`(auth)/login/page.tsx`)
- [x] Lib: `cn()` utility, `formatIDR()`, `formatDate()`, Axios API client with refresh interceptor, Zustand cart store with persist

### Backend source files implemented
- [x] Entry point (`index.ts`) — Express app with helmet, CORS, JSON parser, error handler middleware
- [x] Config (`config/env.ts`) — Zod-validated environment variables
- [x] Health route (`presentation/routes/health.routes.ts`)
- [x] Middleware: `auth.ts` (JWT verify) + `error-handler.ts` (AppError/ZodError handling)
- [x] Domain entities: `User`, `Order`, `RasaSession`, `Product`, `AuditLog`
- [x] Domain value objects: `MoneyIDR`, `IndonesianAddress`
- [x] Application ports: `IUserRepository`, `IOrderRepository`, `IRasaSessionRepository`
- [x] Infrastructure: Drizzle schema (4 tables), migration script, Midtrans payment service, RajaOngkir shipping service, Twilio WhatsApp service
- [x] Health test (`__tests__/health.test.ts`)

### Shared files implemented
- [x] `types/index.ts` — Locale, UserRole, PaymentMethod, ShippingCarrier, OrderStatus, RasaPhase, API types
- [x] `schemas/index.ts` — indonesianPhoneSchema, emailSchema, passwordSchema, rupiahSchema, indonesianAddressSchema
- [x] `errors/index.ts` — AppError, ValidationError, AuthError, ForbiddenError, NotFoundError, ComplianceError, ConsentRequiredError, DataPortabilityError, PaymentError

## Dependencies
- [x] None (foundational task)

## Source Documents
- `docs/14_Frontend_Architecture.md`
- `docs/15_Backend_Architecture.md`
- `docs/20_Production_Implementation.md`
- `docs/08_Design_System.md`

## Database Changes
None (deferred to task 003)

## API Endpoints
- `GET /api/v1/health` — Backend health check (returns `{ status: "ok", timestamp, uptime }`)

## Definition of Done
- [x] All files created with correct structure per docs/14 and docs/15
- [ ] `npm run dev` works for both frontend and backend
- [ ] `npm run build` passes for both projects
- [ ] Docker images build and run
- [ ] CI pipeline passes on first push
- [x] ESLint + Prettier enforce consistent code style
- [x] Commit conventions enforced via commitlint + husky
