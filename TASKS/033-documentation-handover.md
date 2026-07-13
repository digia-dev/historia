# [033] - Documentation & Handover

## Overview
Create complete project documentation: API reference (OpenAPI 3.0), architecture decision records (ADRs), developer setup guide, deployment runbook, component storybook, and team knowledge base.

## Objective
Ensure the Historia platform is fully documented for ongoing development, operations, and future team onboarding — with living documentation that stays synchronized with the codebase via automated generation.

## Requirements
- [ ] API documentation: OpenAPI 3.0 specification for all endpoints (frontend + backend), auto-generated from Zod schemas (zod-to-openapi), interactive Swagger UI at /api/docs
- [ ] API doc sections: Authentication, Products, Collections, Orders, Payments, AI Perfumer, Loyalty, Reviews, Admin, Webhooks. Each endpoint: request body, response schema, error codes, authentication required, rate limits
- [ ] Architecture Decision Records (ADRs): 10+ ADRs covering key decisions (monorepo vs multi-repo, Drizzle vs Prisma, hexagonal architecture, Midtrans vs Xendit, AI engine approach, SSR vs CSR strategy, Redis caching, PostgreSQL vs MongoDB, Tailwind vs styled-components, k6 vs Artillery)
- [ ] ADR format: Title, Status (proposed/accepted/deprecated), Context, Decision, Consequences, Alternatives considered
- [ ] Developer setup guide: prerequisites (Node 20, Docker, PostgreSQL 16, Git), clone instructions, environment variables table, docker-compose up, database setup (migrate + seed), running frontend/backend/tests, common issues
- [ ] Environment variable documentation: all env vars across frontend and backend, descriptions, required/optional, example values, where to get them (Supabase URL, Midtrans key, RajaOngkir key, etc.)
- [ ] Deployment runbook: staging deployment steps, production deployment steps, rollback procedure, database migration procedure, scaling instructions, incident response
- [ ] Incident response runbook: severity levels (P1-P4), on-call rotation, escalation matrix, communication templates, postmortem template, runbook per incident type (database outage, payment failure, high error rate, AI engine timeout)
- [ ] Component documentation: Storybook deployed to Chromatic, all 56 components documented with controls, usage examples, accessibility notes, variant matrix
- [ ] Storybook sections: Introduction (design tokens, typography, color palette), Atoms (all 30), Molecules (all 16), Organisms (all 10), Templates (5), Indonesian screenshots for each component
- [ ] Database schema documentation: entity relationship diagram (Mermaid.js), table descriptions, column types, indexes, RLS policies, partitioning strategy, seed data counts
- [ ] Testing documentation: test architecture overview, running tests (unit, integration, E2E, a11y, visual, load), writing tests guide (naming conventions, patterns), test data factories guide
- [ ] Onboarding guide: 2-week onboarding plan for new developers, reading list (documents to read), setup checklist, first PR guide, pair programming sessions, knowledge check quizzes
- [ ] Code comments: JSDoc on all public functions, complex business logic commented, no redundant comments
- [ ] README: project overview, tech stack, architecture diagram, quick start, project structure, contributing guide, license

## Dependencies
- [ ] All tasks 001-032 must be complete (documentation covers all systems)

## Source Documents
- `C:\Historia\docs\` All documentation files
- All task specifications (001-032)

## Files to Create
- `docs/api/openapi.yaml` - OpenAPI 3.0 specification
- `docs/api/swagger.ts` - Swagger UI setup for development
- `docs/adr/` - Architecture Decision Records directory
- `docs/adr/ADR-001-monorepo-architecture.md` - Monorepo decision
- `docs/adr/ADR-002-database-orm.md` - Drizzle ORM decision
- `docs/adr/ADR-003-hexagonal-architecture.md` - Backend architecture
- `docs/adr/ADR-004-payment-gateway.md` - Midtrans decision
- `docs/adr/ADR-005-ai-engine-approach.md` - Deterministic AI engine
- `docs/adr/ADR-006-caching-strategy.md` - Redis caching
- `docs/adr/ADR-007-ssr-isr-strategy.md` - Rendering strategy
- `docs/adr/ADR-008-design-system-tokens.md` - Token-first design
- `docs/adr/ADR-009-testing-strategy.md` - Testing approach
- `docs/adr/ADR-010-deployment-strategy.md` - Blue-green deployment
- `docs/dev/setup-guide.md` - Developer setup guide
- `docs/dev/env-vars.md` - Environment variables documentation
- `docs/dev/coding-standards.md` - Coding standards and conventions
- `docs/deployment/runbook.md` - Deployment runbook
- `docs/deployment/incident-response.md` - Incident response runbook
- `docs/database/erd.md` - Entity relationship diagram (Mermaid)
- `docs/database/schema-reference.md` - Table-by-table documentation
- `docs/testing/overview.md` - Test architecture overview
- `docs/onboarding/plan.md` - 2-week onboarding plan
- `docs/onboarding/checklist.md` - Onboarding checklist
- `README.md` - Project README with architecture diagram
- `frontend/.storybook/preview.ts` - Storybook with Indonesian locale and design tokens
- `frontend/stories/` - Stories for all components (from task 005)
- `backend/src/infrastructure/documentation/apiDocs.ts` - API doc generation

## Database Changes
None

## API Endpoints
- `GET /api/docs` - Swagger UI
- `GET /api/docs/openapi.json` - OpenAPI spec in JSON

### Frontend Components
None (documentation)

### Backend Services
- ApiDocService: Generates OpenAPI spec from Zod schemas

### Tests Required
- Integration: Verify OpenAPI spec is valid JSON/YAML
- Integration: Verify Swagger UI loads without errors
- Integration: Verify Storybook compiles all stories
- Integration: Verify all ADRs follow required format

### Acceptance Criteria
1. OpenAPI 3.0 spec covers all endpoints with request/response schemas
2. Swagger UI at /api/docs interactive and correct
3. 10+ ADRs covering all major architectural decisions
4. Developer setup guide allows new developer to run project in <30 min
5. Deployment runbook includes all production procedures
6. Incident response runbook covers P1-P4 scenarios
7. Storybook deployed with all 56 components documented
8. Database ERD diagram in Mermaid.js renders correctly
9. Onboarding guide provides 2-week structured plan
10. README includes architecture diagram and tech stack

### Definition of Done
- [ ] API documentation complete
- [ ] ADRs complete
- [ ] Developer guide complete
- [ ] Deployment runbook complete
- [ ] Storybook published
- [ ] Database docs complete
- [ ] Onboarding guide complete
- [ ] Project README updated
