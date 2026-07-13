# [026] - Testing Infrastructure & Strategy

## Overview
Set up the complete testing infrastructure: Vitest unit tests, Playwright E2E tests, API integration tests, accessibility audits, and visual regression testing.

## Objective
Establish a comprehensive testing framework with 80%+ code coverage on business logic, E2E coverage for all critical user journeys, automated accessibility audits in CI, and visual regression protection for component library.

## Requirements
- [ ] Vitest configuration: TypeScript support, path aliases, jsdom environment for React tests, coverage thresholds (80% lines, 80% branches)
- [ ] React Testing Library: render, screen, userEvent for component tests, custom render with providers (i18n, auth, query)
- [ ] Unit test structure: test/unit/ mirrors src/ structure, describe/it blocks with clear naming
- [ ] Service/domain tests: pure logic tests without database (mocked repositories)
- [ ] Component tests: render test, interaction test, accessibility test, responsive test per component
- [ ] Hook tests: renderHook, assert state changes, assert side effects
- [ ] Integration tests: API endpoint tests with supertest, database with testcontainers, auth with JWT fixture
- [ ] API test structure: test/integration/api/ with beforeAll/afterAll for database bootstrap
- [ ] E2E Playwright: Chromium, Firefox, WebKit, mobile emulation (iPhone 12, Pixel 5)
- [ ] Critical user journeys E2E: guest browse -> register -> quiz -> checkout -> payment -> order tracking
- [ ] Admin E2E: login -> manage products -> process order -> moderate review
- [ ] Visual regression: Playwright screenshot comparison, threshold 0.1% diff, baseline update workflow
- [ ] Accessibility audit: axe-core integration in E2E tests, assert no violations per page
- [ ] Test data factories: faker.js for realistic Indonesian data (nama, alamat, kota, telepon)
- [ ] Coverage reporting: HTML report, CI badge, LCOV output for Codecov
- [ ] Pre-commit hook: lint-staged (typecheck + test related files)
- [ ] CI pipeline: unit + integration (4min), E2E (8min), accessibility (2min), parallel sharding for E2E
- [ ] Mock server: MSW (Mock Service Worker) for API mocking in frontend tests
- [ ] Test database: testcontainers PostgreSQL 16, migration run before tests, truncate between tests
- [ ] Test documentation: README with test running guide, test naming conventions, mocking patterns

## Dependencies
- [ ] DEP-001: Project scaffolding (test tooling packages)
- [ ] DEP-005: Component library (component tests)
- [ ] DEP-013: Cart/checkout (E2E journeys)
- [ ] DEP-016: API integration layer (MSW mocks for frontend tests)

## Source Documents
- `C:\Historia\docs\19_Testing_Strategy.md` - Complete testing strategy document

## Files to Create
- `frontend/vitest.config.ts` - Vitest configuration with coverage
- `frontend/src/test/setup.ts` - Test environment setup (jsdom, i18n, providers)
- `frontend/src/test/utils.tsx` - Custom render with all providers
- `frontend/src/test/factories/` - Test data factories (user, product, order, etc.)
- `frontend/src/test/mocks/handlers.ts` - MSW handlers for API mocking
- `frontend/src/test/mocks/server.ts` - MSW server instance
- `backend/vitest.config.ts` - Backend vitest configuration
- `backend/src/test/setup.ts` - Backend test setup (database, fixtures)
- `backend/src/test/factories/` - Backend test data factories
- `backend/src/test/utils.ts` - Backend test utilities
- `e2e/playwright.config.ts` - Playwright configuration
- `e2e/fixtures/` - E2E test fixtures (auth state, test data)
- `e2e/journeys/` - Critical user journey tests
- `e2e/admin/` - Admin flow tests
- `e2e/visual/` - Visual regression tests
- `e2e/a11y/` - Accessibility audit tests
- `package.json` - Test scripts (test:unit, test:int, test:e2e, test:coverage, test:a11y)
- `frontend/.lintstagedrc.js` - Pre-commit lint-staged configuration

## Database Changes
- Test database with testcontainers (automated)

## API Endpoints
None (testing infrastructure)

### Frontend Components
None (testing utilities)

### Backend Services
None (testing utilities)

### Tests Required
- Meta-tests: Verify test framework runs and reports correctly
- Integration: Verify testcontainers PostgreSQL starts and migrations run
- Integration: Verify MSW intercepts API requests in frontend tests

### Acceptance Criteria
1. `npm run test:unit` runs all unit tests and reports coverage
2. `npm run test:int` runs integration tests with testcontainers database
3. `npm run test:e2e` runs Playwright tests on Chromium, Firefox, WebKit
4. `npm run test:e2e -- --project=mobile` runs mobile-emulated E2E
5. `npm run test:a11y` runs axe-core audits on all pages (0 violations)
6. `npm run test:visual` runs screenshot comparison
7. Coverage threshold 80% enforced in CI
8. MSW correctly mocks all API endpoints in frontend tests
9. Test data factories generate realistic Indonesian data
10. CI pipeline completes within 15 minutes with parallel sharding

### Definition of Done
- [ ] Test infrastructure complete
- [ ] CI pipeline passing
- [ ] Documentation updated
- [ ] Coverage met
- [ ] QA reviewed
