# HISTORIA PERFUMERY — Testing Strategy

> **Version:** 1.0.0  
> **Last Updated:** 2026-07-13  
> **Status:** Living Document

---

## Table of Contents

1. [Testing Philosophy](#1-testing-philosophy)
2. [Test Tools](#2-test-tools)
3. [Unit Testing](#3-unit-testing)
4. [Component Testing](#4-component-testing)
5. [Integration Testing](#5-integration-testing)
6. [E2E Testing](#6-e2e-testing)
7. [Visual Regression](#7-visual-regression)
8. [Performance Testing](#8-performance-testing)
9. [Accessibility Testing](#9-accessibility-testing)
10. [API Testing](#10-api-testing)
11. [Security Testing](#11-security-testing)
12. [CI/CD Pipeline](#12-cicd-pipeline)
13. [QA Checklist](#13-qa-checklist)

---

## 1. Testing Philosophy

### 1.1 Core Principles

**Shift Left** — Testing occurs as early as possible in the development lifecycle. Developers write tests before or alongside implementation. A failing test is a bug found before it reaches staging. Cost of fixing bugs increases exponentially the later they are found, and we target detection at the commit stage.

**Test at Every Level** — Every change must be verified at the appropriate level of the testing pyramid. A unit test cannot catch integration issues; an E2E test is too slow and brittle for unit-level logic. Each level has its place and must be respected.

**Automated as Default** — All tests are automated unless explicitly justified. Manual testing is reserved for exploratory testing, visual design review, and edge cases that cannot be reliably automated. If a test can be written, it must be written.

**Deterministic** — Tests must produce the same result every time they are run. Flaky tests are treated as P1 bugs. Any test that fails intermittently must be quarantined and fixed immediately.

**Fast Feedback** — Unit tests complete in &lt; 30s for the full suite. Component tests &lt; 2 min. Integration tests &lt; 5 min. E2E tests &lt; 10 min (parallel). The entire CI pipeline must complete in &lt; 15 minutes.

### 1.2 Testing Pyramid

```
            /\
           /  \          E2E (10%)
          /    \     Integration (20%)
         /______\
        /        \    Unit + Component (70%)
       /__________\
```

| Level | Target % | Scope | Speed | Confidence |
|---|---|---|---|---|
| Unit | 70% | Individual functions, utilities, hooks | Instant | Low (isolated) |
| Component | (included in 70%) | Individual components, all variants | Fast | Medium |
| Integration | 20% | API endpoints, DB queries, service flows | Moderate | High |
| E2E | 10% | Critical user journeys | Slow | Highest |

### 1.3 Test-Driven Development (Recommended)

For critical business logic (formula generation algorithm, emotion mapping, price calculation), follow TDD:

1. Write a failing test that describes the expected behavior.
2. Write the minimal code to make the test pass.
3. Refactor while keeping tests green.

This ensures all domain logic has comprehensive test coverage from the start.

### 1.4 Coverage Targets

| Category | Target | Hard Gate |
|---|---|---|
| Domain logic | 95%+ | 90% |
| Utilities | 90%+ | 85% |
| Hooks | 85%+ | 80% |
| Components | 80%+ | 75% |
| API endpoints | 90%+ | 85% |
| Overall codebase | 80%+ | 75% |

Coverage is measured by line coverage. Branches and functions are also tracked but not gated (used as improvement signals).

---

## 2. Test Tools

### 2.1 Tool Stack

| Tool | Version | Purpose | Configuration File |
|---|---|---|---|
| Vitest | v1.x | Unit and component test runner | vitest.config.ts |
| React Testing Library | v14.x | Component rendering and interaction | n/a (Vitest plugin) |
| Playwright | v1.x | E2E and cross-browser testing | playwright.config.ts |
| Storybook | v8.x | Component visual isolation | .storybook/main.ts |
| Chromatic | SaaS | Visual regression diffing | GitHub Action |
| k6 | v0.52+ | Load and stress testing | k6/scripts/*.js |
| Lighthouse CI | v12.x | Performance, accessibility, SEO auditing | .lighthouserc.js |
| axe-core | v4.x | Automated accessibility testing | @axe-core/playwright |
| Supertest | v7.x | HTTP assertion for API integration tests | n/a (Vitest plugin) |
| Testcontainers | v10.x | Disposable test databases | testcontainers.config.ts |
| Faker.js | v9.x | Realistic test data generation | n/a |
| MSW | v2.x | API mocking for component tests | src/mocks/handlers.ts |
| c8/Istanbul | v9.x | Code coverage collection | vitest.config.ts |

### 2.2 Vitest Configuration

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'src/**/*.spec.{ts,tsx}'],
    exclude: ['src/**/*.e2e.test.ts', 'src/**/*.visual.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.ts',
        'src/**/*.spec.ts',
        'src/**/*.stories.tsx',
        'src/types/**',
        'src/lib/constants.ts',
        'src/lib/generated/**',
      ],
      thresholds: {
        lines: 75,
        functions: 75,
        branches: 70,
        statements: 75,
      },
    },
    testTimeout: 10000,
    hookTimeout: 15000,
    retry: 0,
    maxConcurrency: 10,
    pool: 'forks',
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

### 2.3 Setup File

```typescript
// test/setup.ts
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => { cleanup(); });

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(), replace: vi.fn(), back: vi.fn(),
    forward: vi.fn(), refresh: vi.fn(), prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('next/image', () => ({
  default: (props: any) => {
    const { src, alt, ...rest } = props;
    return <img src={src} alt={alt} {...rest} />;
  },
}));

class MockIntersectionObserver {
  observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn();
}
Object.defineProperty(window, 'IntersectionObserver', {
  writable: true, configurable: true, value: MockIntersectionObserver,
});

class MockResizeObserver {
  observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn();
}
Object.defineProperty(window, 'ResizeObserver', {
  writable: true, configurable: true, value: MockResizeObserver,
});
```

---

## 3. Unit Testing

### 3.1 Domain Logic Tests

The most critical tests in the codebase. Domain logic is pure, side-effect-free, and highly testable.

#### 3.1.1 Formula Validation

```typescript
// src/lib/formula/validation.test.ts
import { describe, it, expect } from 'vitest';
import { validateFormula, validateNotePercentage, validateFormulaConstraints } from './validation';

describe('validateFormula', () => {
  it('should return valid for a complete formula with balanced notes', () => {
    const formula = createValidFormula();
    const result = validateFormula(formula);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should reject a formula with no top notes', () => {
    const formula = createValidFormula();
    formula.topNotes = [];
    const result = validateFormula(formula);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({ field: 'topNotes', code: 'EMPTY_GROUP' })
    );
  });

  it('should reject a formula where total percentage does not equal 100', () => {
    const formula = createValidFormula();
    formula.topNotes[0].percentage = 50;
    const result = validateFormula(formula);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({ code: 'INVALID_TOTAL_PERCENTAGE' })
    );
  });

  it('should reject a formula exceeding max ingredient count (20)', () => {
    const formula = createValidFormula();
    const result = validateFormula(formula);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({ code: 'MAX_INGREDIENTS_EXCEEDED' })
    );
  });

  it('should reject a note with percentage below minimum threshold (1%)', () => {
    const formula = createValidFormula();
    formula.baseNotes[0].percentage = 0.5;
    const result = validateFormula(formula);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({ code: 'NOTE_PERCENTAGE_BELOW_MINIMUM' })
    );
  });

  it('should reject a formula with duplicate ingredients', () => {
    const formula = createValidFormula();
    formula.topNotes.push({ ...formula.topNotes[0], percentage: 5 });
    const result = validateFormula(formula);
    expect(result.valid).toBe(false);
    expect(result.errors).toContainEqual(
      expect.objectContaining({ code: 'DUPLICATE_INGREDIENT' })
    );
  });
});

describe('validateNotePercentage', () => {
  it('should accept percentages between 1 and 100', () => {
    expect(validateNotePercentage(1)).toBe(true);
    expect(validateNotePercentage(50)).toBe(true);
    expect(validateNotePercentage(100)).toBe(true);
  });

  it('should reject percentages below 1', () => {
    expect(validateNotePercentage(0)).toBe(false);
    expect(validateNotePercentage(-5)).toBe(false);
    expect(validateNotePercentage(0.5)).toBe(false);
  });

  it('should reject percentages above 100', () => {
    expect(validateNotePercentage(101)).toBe(false);
    expect(validateNotePercentage(150)).toBe(false);
  });
});
```

#### 3.1.2 Emotion Mapping Algorithm

```typescript
// src/lib/emotion/mapping.test.ts
import { describe, it, expect } from 'vitest';
import { mapEmotionsToNotes, extractEmotionsFromText, calculateEmotionIntensity } from './mapping';

describe('extractEmotionsFromText', () => {
  it('should extract joy emotions from text containing happiness keywords', () => {
    const text = 'I feel so joyful and delighted when I remember that sunny afternoon.';
    const emotions = extractEmotionsFromText(text);
    expect(emotions).toContainEqual(
      expect.objectContaining({ emotion: 'joy', confidence: expect.any(Number) })
    );
  });

  it('should extract melancholy from somber text', () => {
    const text = 'I miss those quiet rainy days, the gentle melancholy of autumn leaves falling.';
    const emotions = extractEmotionsFromText(text);
    expect(emotions).toContainEqual(
      expect.objectContaining({ emotion: 'melancholy' })
    );
  });

  it('should return empty array for neutral text', () => {
    const text = 'The table is brown and the chair is next to the window.';
    const emotions = extractEmotionsFromText(text);
    expect(emotions).toHaveLength(0);
  });

  it('should handle empty string', () => {
    expect(extractEmotionsFromText('')).toEqual([]);
  });

  it('should detect multiple emotions with varying confidence scores', () => {
    const text = 'I am both excited and a little anxious about this new chapter.';
    const emotions = extractEmotionsFromText(text);
    expect(emotions.length).toBeGreaterThanOrEqual(2);
    const confidenceScores = emotions.map(e => e.confidence);
    confidenceScores.forEach(score => {
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(1);
    });
  });

  it('should detect intensity modifiers (very, deeply, slightly)', () => {
    const veryHappy = extractEmotionsFromText('I am very happy');
    const slightlyHappy = extractEmotionsFromText('I am slightly happy');
    const veryHappyIntensity = veryHappy.find(e => e.emotion === 'joy')?.intensity || 0;
    const slightlyHappyIntensity = slightlyHappy.find(e => e.emotion === 'joy')?.intensity || 0;
    expect(veryHappyIntensity).toBeGreaterThan(slightlyHappyIntensity);
  });
});

describe('mapEmotionsToNotes', () => {
  it('should map joy to citrus and floral top notes', () => {
    const notes = mapEmotionsToNotes(['joy']);
    expect(notes.top).toContainEqual(
      expect.objectContaining({ category: 'citrus' })
    );
  });

  it('should map melancholy to woody and earthy base notes', () => {
    const notes = mapEmotionsToNotes(['melancholy']);
    expect(notes.base).toContainEqual(
      expect.objectContaining({ category: 'woody' })
    );
  });

  it('should combine note suggestions for multiple emotions', () => {
    const notes = mapEmotionsToNotes(['joy', 'melancholy']);
    expect(notes.top.length).toBeGreaterThanOrEqual(2);
    expect(notes.base.length).toBeGreaterThanOrEqual(2);
  });

  it('should not return duplicate notes when emotions overlap', () => {
    const notes = mapEmotionsToNotes(['joy', 'excitement']);
    const allNoteIds = [...notes.top, ...notes.heart, ...notes.base].map(n => n.id);
    const uniqueNoteIds = new Set(allNoteIds);
    expect(allNoteIds.length).toBe(uniqueNoteIds.size);
  });

  it('should handle unknown emotions gracefully', () => {
    const notes = mapEmotionsToNotes(['unknown_emotion_xyz']);
    expect(notes).toBeDefined();
    expect(notes.top).toBeDefined();
    expect(notes.top.length).toBeGreaterThanOrEqual(1);
  });
});
```

#### 3.1.3 Price Calculation

```typescript
// src/lib/pricing/calculator.test.ts
import { describe, it, expect } from 'vitest';
import { calculatePrice, calculateShipping, applyDiscount, formatPrice } from './calculator';

describe('calculatePrice', () => {
  const basePrice = 150;

  it('should calculate base price for 50ml', () => {
    const result = calculatePrice({ size: '50ml', quantity: 1 });
    expect(result.subtotal).toBe(basePrice);
  });

  it('should apply size multiplier for 30ml (0.75x)', () => {
    const result = calculatePrice({ size: '30ml', quantity: 1 });
    expect(result.subtotal).toBe(basePrice * 0.75);
  });

  it('should apply size multiplier for 100ml (1.5x)', () => {
    const result = calculatePrice({ size: '100ml', quantity: 1 });
    expect(result.subtotal).toBe(basePrice * 1.5);
  });

  it('should multiply by quantity', () => {
    const result = calculatePrice({ size: '50ml', quantity: 3 });
    expect(result.subtotal).toBe(basePrice * 3);
  });

  it('should add engraving surcharge when present', () => {
    const result = calculatePrice({ size: '50ml', quantity: 1, engraving: 'Alexandra' });
    expect(result.subtotal).toBe(basePrice + 15);
  });

  it('should reject quantity less than 1', () => {
    expect(() => calculatePrice({ size: '50ml', quantity: 0 })).toThrow();
    expect(() => calculatePrice({ size: '50ml', quantity: -1 })).toThrow();
  });

  it('should reject invalid bottle size', () => {
    expect(() => calculatePrice({ size: '200ml', quantity: 1 } as any)).toThrow();
  });

  it('should calculate PPN tax correctly (11%)', () => {
    const result = calculatePrice({ size: '50ml', quantity: 1 });
    expect(result.tax).toBeCloseTo(result.subtotal * 0.11, 2);
    expect(result.taxLabel).toBe('PPN 11%');
  });

  it('should calculate shipping cost for JNE REG', () => {
    const result = calculatePrice({ size: '50ml', quantity: 1, shipping: 'jne_reg', destination: 'Jakarta' });
    expect(result.shipping).toBeGreaterThan(0);
    expect(result.shippingMethod).toBe('JNE REG');
  });

  it('should calculate shipping cost for J&T Express', () => {
    const result = calculatePrice({ size: '50ml', quantity: 1, shipping: 'jnt_express', destination: 'Bandung' });
    expect(result.shipping).toBeGreaterThan(0);
    expect(result.shippingMethod).toBe('J&T Express');
  });

  it('should calculate shipping cost for Sicepat BEST', () => {
    const result = calculatePrice({ size: '50ml', quantity: 1, shipping: 'sicepat_best', destination: 'Surabaya' });
    expect(result.shipping).toBeGreaterThan(0);
    expect(result.shippingMethod).toBe('SiCepat BEST');
  });
});

describe('formatPrice', () => {
  it('should format price in IDR for Indonesian locale', () => {
    expect(formatPrice(150000, 'id-ID', 'IDR')).toContain('Rp');
  });

  it('should format price in IDR with thousands separator', () => {
    expect(formatPrice(1500000, 'id-ID', 'IDR')).toBe('Rp1.500.000');
  });

  it('should format price in IDR with decimal', () => {
    expect(formatPrice(150000.5, 'id-ID', 'IDR')).toBe('Rp150.000,50');
  });

  it('should format price in USD for US locale', () => {
    expect(formatPrice(150, 'en-US', 'USD')).toContain('$');
  });

  it('should format zero correctly', () => {
    expect(formatPrice(0, 'en-US', 'USD')).toBe('$0.00');
  });

  it('should format IDR zero correctly', () => {
    expect(formatPrice(0, 'id-ID', 'IDR')).toBe('Rp0');
  });
});
```

### 3.2 Utility Tests

```typescript
// src/lib/utils/formatting.test.ts
import { describe, it, expect } from 'vitest';
import { truncateText, slugify, formatDate, validateEmail, validatePhoneIndonesia } from './formatting';

describe('truncateText', () => {
  it('should truncate text longer than max length', () => {
    expect(truncateText('Hello world this is a long text', 10)).toBe('Hello worl...');
  });

  it('should not truncate text shorter than max length', () => {
    expect(truncateText('Hello', 10)).toBe('Hello');
  });

  it('should handle empty string', () => {
    expect(truncateText('', 10)).toBe('');
  });

  it('should handle custom ellipsis', () => {
    expect(truncateText('Hello world', 5, ' [more]')).toBe('Hello [more]');
  });
});

describe('slugify', () => {
  it('should convert text to URL-friendly slug', () => {
    expect(slugify('How AI Creates Your Perfume')).toBe('how-ai-creates-your-perfume');
  });

  it('should handle special characters', () => {
    expect(slugify('Café & Crème — No. 1')).toBe('cafe-creme-no-1');
  });

  it('should collapse multiple hyphens', () => {
    expect(slugify('Hello   World')).toBe('hello-world');
  });
});

describe('validateEmail', () => {
  it('should accept valid email addresses', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('test+label@domain.co.id')).toBe(true);
  });

  it('should reject invalid email addresses', () => {
    expect(validateEmail('not-an-email')).toBe(false);
    expect(validateEmail('@domain.com')).toBe(false);
    expect(validateEmail('')).toBe(false);
  });
});

describe('validatePhoneIndonesia', () => {
  it('should accept valid Indonesian phone numbers', () => {
    expect(validatePhoneIndonesia('08123456789')).toBe(true);
    expect(validatePhoneIndonesia('+628123456789')).toBe(true);
    expect(validatePhoneIndonesia('6281234567890')).toBe(true);
  });

  it('should reject invalid phone numbers', () => {
    expect(validatePhoneIndonesia('12345')).toBe(false);
    expect(validatePhoneIndonesia('')).toBe(false);
    expect(validatePhoneIndonesia('08123')).toBe(false);
  });

  it('should reject non-Indonesian prefixes', () => {
    expect(validatePhoneIndonesia('+6512345678')).toBe(false);
  });
});
```

### 3.3 Hook Tests

```typescript
// src/hooks/useDebounce.test.ts
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 500));
    expect(result.current).toBe('hello');
  });

  it('should debounce value changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'hello', delay: 500 } }
    );
    rerender({ value: 'world', delay: 500 });
    expect(result.current).toBe('hello');
    act(() => { vi.advanceTimersByTime(500); });
    expect(result.current).toBe('world');
  });

  it('should cancel previous debounce on rapid changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'a', delay: 300 } }
    );
    rerender({ value: 'ab', delay: 300 });
    act(() => { vi.advanceTimersByTime(200); });
    rerender({ value: 'abc', delay: 300 });
    act(() => { vi.advanceTimersByTime(200); });
    expect(result.current).toBe('a');
    act(() => { vi.advanceTimersByTime(100); });
    expect(result.current).toBe('abc');
  });
});
```

### 3.4 Type Guard Tests

```typescript
// src/lib/type-guards.test.ts
import { describe, it, expect } from 'vitest';
import { isFormula, isOrder, isUser } from './type-guards';

describe('isFormula', () => {
  it('should return true for valid formula objects', () => {
    expect(isFormula({ id: '123', name: 'Test', topNotes: [], heartNotes: [], baseNotes: [], userId: 'u1' })).toBe(true);
  });

  it('should return false for null', () => { expect(isFormula(null)).toBe(false); });
  it('should return false for objects missing required fields', () => {
    expect(isFormula({ id: '123' })).toBe(false);
  });
  it('should return false for non-objects', () => {
    expect(isFormula('string')).toBe(false);
    expect(isFormula(undefined)).toBe(false);
  });
});
```

---

## 4. Component Testing

### 4.1 Component Test Structure

Every component test should follow this structure:

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Button', () => {
  // 1. Render tests
  describe('rendering', () => {
    it('should render with default props', () => { /* ... */ });
    it('should render all variants', () => { /* ... */ });
  });

  // 2. State tests
  describe('states', () => {
    it('should show disabled state', () => { /* ... */ });
    it('should show loading state', () => { /* ... */ });
  });

  // 3. Interaction tests
  describe('interactions', () => {
    it('should call onClick when clicked', () => { /* ... */ });
    it('should support keyboard activation', () => { /* ... */ });
  });

  // 4. Accessibility tests
  describe('accessibility', () => {
    it('should have correct ARIA attributes', () => { /* ... */ });
    it('should be focusable', () => { /* ... */ });
  });

  // 5. Edge cases
  describe('edge cases', () => {
    it('should handle long text without overflow', () => { /* ... */ });
    it('should render without children', () => { /* ... */ });
  });
});
```

### 4.2 Button Component Tests

```typescript
// src/components/ui/button.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

describe('Button', () => {
  describe('rendering', () => {
    it('should render children text', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('should render primary variant by default', () => {
      render(<Button>Primary</Button>);
      const button = screen.getByRole('button');
      expect(button.className).toContain('primary');
    });

    it('should render all variants without error', () => {
      const variants = ['primary', 'secondary', 'ghost', 'danger', 'text', 'pill'] as const;
      variants.forEach(variant => {
        const { unmount } = render(<Button variant={variant}>{variant}</Button>);
        expect(screen.getByRole('button')).toBeInTheDocument();
        unmount();
      });
    });

    it('should render all sizes without error', () => {
      const sizes = ['xs', 'sm', 'md', 'lg'] as const;
      sizes.forEach(size => {
        const { unmount } = render(<Button size={size}>{size}</Button>);
        expect(screen.getByRole('button').className).toContain(size);
        unmount();
      });
    });

    it('should render as an anchor when href is provided', () => {
      render(<Button href="/test">Link</Button>);
      expect(screen.getByRole('link', { name: /link/i })).toHaveAttribute('href', '/test');
    });

    it('should apply fullWidth class when fullWidth prop is true', () => {
      render(<Button fullWidth>Full</Button>);
      expect(screen.getByRole('button').className).toContain('w-full');
    });
  });

  describe('states', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Button disabled>Disabled</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should not call onClick when disabled', async () => {
      const handleClick = vi.fn();
      render(<Button disabled onClick={handleClick}>Click</Button>);
      await userEvent.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('should show loading spinner and hide children when loading', () => {
      render(<Button loading loadingText="Saving...">Save</Button>);
      expect(screen.queryByText('Save')).not.toBeInTheDocument();
      expect(screen.getByText('Saving...')).toBeInTheDocument();
    });

    it('should be disabled when loading', () => {
      render(<Button loading>Save</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
    });
  });

  describe('interactions', () => {
    it('should call onClick when clicked', async () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click</Button>);
      await userEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should call onClick when Enter key is pressed', async () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click</Button>);
      const button = screen.getByRole('button');
      button.focus();
      await userEvent.keyboard('{Enter}');
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('accessibility', () => {
    it('should have role="button"', () => {
      render(<Button>Accessible</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('should pass custom ariaLabel', () => {
      render(<Button ariaLabel="Close dialog">X</Button>);
      expect(screen.getByRole('button', { name: /close dialog/i })).toBeInTheDocument();
    });

    it('should forward ref to the button element', () => {
      const ref = { current: null as any };
      render(<Button ref={ref}>Ref</Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });
  });
});
```

### 4.3 Input Component Tests

```typescript
// src/components/ui/input.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './input';

describe('Input', () => {
  describe('rendering', () => {
    it('should render with placeholder', () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
    });

    it('should render with label', () => {
      render(<Input label="Email" name="email" />);
      expect(screen.getByLabelText('Email')).toBeInTheDocument();
    });

    it('should render all input types', () => {
      const types = ['text', 'email', 'password', 'search', 'tel', 'number', 'date', 'url'] as const;
      types.forEach(type => {
        const { unmount } = render(<Input type={type} label={type} name={type} />);
        expect(screen.getByLabelText(type)).toHaveAttribute('type', type);
        unmount();
      });
    });

    it('should render left icon', () => {
      render(<Input leftIcon={<span data-testid="left-icon" />} label="Test" name="test" />);
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    });

    it('should render right icon', () => {
      render(<Input rightIcon={<span data-testid="right-icon" />} label="Test" name="test" />);
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });
  });

  describe('states', () => {
    it('should show error message', () => {
      render(<Input label="Email" name="email" error="Invalid email" />);
      expect(screen.getByText('Invalid email')).toBeInTheDocument();
    });

    it('should show helper text', () => {
      render(<Input label="Name" name="name" helperText="Enter your full name" />);
      expect(screen.getByText('Enter your full name')).toBeInTheDocument();
    });

    it('should be disabled', () => {
      render(<Input label="Disabled" name="disabled" disabled />);
      expect(screen.getByLabelText('Disabled')).toBeDisabled();
    });

    it('should show character count', () => {
      render(<Input label="Bio" name="bio" maxLength={160} showCharCount value="Hello" />);
      expect(screen.getByText(/^5\/160$/)).toBeInTheDocument();
    });

    it('should show clear button when clearable and value present', () => {
      render(<Input label="Search" name="search" clearable value="test" onChange={() => {}} />);
      expect(screen.getByLabelText('Clear input')).toBeInTheDocument();
    });
  });

  describe('interactions', () => {
    it('should call onChange when typing', async () => {
      const handleChange = vi.fn();
      render(<Input label="Name" name="name" onChange={handleChange} />);
      await userEvent.type(screen.getByLabelText('Name'), 'a');
      expect(handleChange).toHaveBeenCalled();
    });

    it('should toggle password visibility', async () => {
      render(<Input type="password" label="Password" name="password" />);
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
      await userEvent.click(screen.getByLabelText(/show password/i));
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
    });
  });

  describe('accessibility', () => {
    it('should have label connected to input via htmlFor', () => {
      render(<Input label="Email" name="email" />);
      expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email');
    });

    it('should have aria-invalid when error is present', () => {
      render(<Input label="Email" name="email" error="Required" />);
      expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
    });
  });
});
```

### 4.4 Modal Component Tests

```typescript
// src/components/molecules/modal.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './modal';

describe('Modal', () => {
  beforeEach(() => {
    const modalRoot = document.createElement('div');
    modalRoot.setAttribute('id', 'modal-root');
    document.body.appendChild(modalRoot);
  });

  afterEach(() => { document.body.innerHTML = ''; });

  it('should not render when isOpen is false', () => {
    render(<Modal isOpen={false} onClose={() => {}}>Content</Modal>);
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('should render when isOpen is true', () => {
    render(<Modal isOpen={true} onClose={() => {}}>Content</Modal>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('should call onClose when close button clicked', async () => {
    const handleClose = vi.fn();
    render(<Modal isOpen={true} onClose={handleClose} showCloseButton>Content</Modal>);
    await userEvent.click(screen.getByLabelText(/close/i));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when Escape key pressed', async () => {
    const handleClose = vi.fn();
    render(<Modal isOpen={true} onClose={handleClose} closeOnEscape>Content</Modal>);
    await userEvent.keyboard('{Escape}');
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('should render title and description', () => {
    render(<Modal isOpen={true} onClose={() => {}} title="Confirm" description="Are you sure?">Content</Modal>);
    expect(screen.getByText('Confirm')).toBeInTheDocument();
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  describe('accessibility', () => {
    it('should have role="dialog" and aria-modal="true"', () => {
      render(<Modal isOpen={true} onClose={() => {}}>Content</Modal>);
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
    });

    it('should have aria-labelledby pointing to title', () => {
      render(<Modal isOpen={true} onClose={() => {}} title="Delete Item">Content</Modal>);
      const dialog = screen.getByRole('dialog');
      const titleId = dialog.getAttribute('aria-labelledby');
      expect(document.getElementById(titleId!)).toHaveTextContent('Delete Item');
    });
  });
});
```

### 4.5 Responsive Behavior Tests

```typescript
// src/components/molecules/card.responsive.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from './card';

describe('Card responsiveness', () => {
  const setViewport = (width: number) => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true, configurable: true, value: width,
    });
    window.dispatchEvent(new Event('resize'));
  };

  it('should render formula variant with left image on desktop (1440px)', () => {
    setViewport(1440);
    render(<Card variant="formula" image={{ src: '/test.jpg', alt: 'Formula', position: 'left' }}>Content</Card>);
    // Desktop should use flex-row
    const card = screen.getByText('Content').closest('[class*="flex-row"]');
    expect(card).toBeTruthy();
  });

  it('should stack formula variant vertically on mobile (375px)', () => {
    setViewport(375);
    render(<Card variant="formula" image={{ src: '/test.jpg', alt: 'Formula', position: 'left' }}>Content</Card>);
    const card = screen.getByText('Content').closest('[class*="flex-col"]');
    expect(card).toBeTruthy();
  });
});
```

---

## 5. Integration Testing

### 5.1 API Integration Tests

```typescript
// test/api/formulas.test.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { createTestApp } from './helpers/createTestApp';
import { setupTestDatabase, teardownTestDatabase } from './helpers/testDatabase';
import { seedTestData } from './helpers/seedTestData';

let app: any;
let testDb: any;
let authToken: string;
let testUserId: string;

beforeAll(async () => {
  testDb = await setupTestDatabase();
  app = createTestApp(testDb);
  const seeds = await seedTestData(testDb);
  testUserId = seeds.user.id;
  authToken = seeds.authToken;
}, 60000);

afterAll(async () => {
  await teardownTestDatabase(testDb);
});

describe('POST /api/formulas', () => {
  it('should create a formula for authenticated user', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        name: 'Forest Walk',
        storyId: 'story-123',
        topNotes: [{ ingredientId: 'ing-1', percentage: 30 }],
        heartNotes: [{ ingredientId: 'ing-2', percentage: 40 }],
        baseNotes: [{ ingredientId: 'ing-3', percentage: 30 }],
      });

    expect(response.status).toBe(201);
    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.name).toBe('Forest Walk');
    expect(response.body.data.userId).toBe(testUserId);
  });

  it('should reject unauthenticated request', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .send({ name: 'Test' });
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('should reject invalid formula data', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: '' });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('should reject duplicate formula names for same user', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: 'Unique Name', storyId: 'story-456', topNotes: [], heartNotes: [], baseNotes: [] });
    expect(response.status).toBe(201);

    const duplicate = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: 'Unique Name', storyId: 'story-789', topNotes: [], heartNotes: [], baseNotes: [] });
    expect(duplicate.status).toBe(409);
  });
});

describe('GET /api/formulas', () => {
  it('should return paginated formulas', async () => {
    const response = await request(app)
      .get('/api/formulas?page=1&limit=10')
      .set('Authorization', `Bearer ${authToken}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
    expect(response.body).toHaveProperty('pagination');
    expect(response.body.pagination).toHaveProperty('page', 1);
    expect(response.body.pagination).toHaveProperty('limit', 10);
    expect(response.body.pagination).toHaveProperty('total');
    expect(response.body.pagination).toHaveProperty('totalPages');
  });

  it('should return empty array for user with no formulas', async () => {
    const newUser = await seedTestData(testDb, { createFormula: false });
    const response = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${newUser.authToken}`);
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  it('should support filtering by status', async () => {
    const response = await request(app)
      .get('/api/formulas?status=completed')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(200);
    response.body.data.forEach((formula: any) => {
      expect(formula.status).toBe('completed');
    });
  });
});

describe('GET /api/formulas/:id', () => {
  it('should return formula by ID', async () => {
    const createRes = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: 'Test Formula', storyId: 'story-123', topNotes: [], heartNotes: [], baseNotes: [] });
    const formulaId = createRes.body.data.id;

    const response = await request(app)
      .get(`/api/formulas/${formulaId}`)
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(formulaId);
  });

  it('should return 404 for non-existent formula', async () => {
    const response = await request(app)
      .get('/api/formulas/non-existent-id')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(404);
  });

  it('should return 403 for formula owned by another user', async () => {
    const otherUser = await seedTestData(testDb, { createFormula: true });
    const response = await request(app)
      .get(`/api/formulas/${otherUser.formula.id}`)
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(403);
  });
});

describe('Authentication Flow', () => {
  it('should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ email: 'newuser@example.com', password: 'StrongPass123!', name: 'New User' });
    expect(response.status).toBe(201);
    expect(response.body.data).toHaveProperty('token');
    expect(response.body.data.user.email).toBe('newuser@example.com');
  });

  it('should login with correct credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'testuser@example.com', password: 'TestPass123!' });
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveProperty('token');
    expect(response.body.data).toHaveProperty('refreshToken');
  });

  it('should reject login with wrong password', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'testuser@example.com', password: 'WrongPassword!' });
    expect(response.status).toBe(401);
  });

  it('should refresh token', async () => {
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'testuser@example.com', password: 'TestPass123!' });
    const refreshToken = loginRes.body.data.refreshToken;

    const response = await request(app)
      .post('/api/auth/refresh')
      .send({ refreshToken });
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveProperty('token');
  });

  it('should logout and invalidate token', async () => {
    const response = await request(app)
      .post('/api/auth/logout')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(200);

    const protectedRes = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`);
    expect(protectedRes.status).toBe(401);
  });
});

describe('Error Responses', () => {
  it('should return consistent error format', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ invalidField: true });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toHaveProperty('code');
    expect(response.body.error).toHaveProperty('message');
    expect(response.body.error).toHaveProperty('details');
    expect(response.body.error.details).toBeInstanceOf(Array);
  });

  it('should return 404 for non-existent route', async () => {
    const response = await request(app).get('/api/non-existent-route');
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBeDefined();
    expect(response.body.error.message).toBeDefined();
  });
});

describe('Rate Limiting', () => {
  it('should return 429 after too many requests', async () => {
    const requests = Array(101).fill(null).map(() =>
      request(app).get('/api/formulas').set('Authorization', `Bearer ${authToken}`)
    );
    const responses = await Promise.all(requests);
    expect(responses.some(r => r.status === 429)).toBe(true);
  });

  it('should include rate limit headers', async () => {
    const response = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.headers).toHaveProperty('x-ratelimit-limit');
    expect(response.headers).toHaveProperty('x-ratelimit-remaining');
    expect(response.headers).toHaveProperty('x-ratelimit-reset');
  });
});
```

### 5.2 Database Integration Tests

```typescript
// test/db/migrations.test.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { setupTestDatabase, teardownTestDatabase } from '../helpers/testDatabase';

let testDb: any;

beforeAll(async () => { testDb = await setupTestDatabase(); }, 60000);
afterAll(async () => { await teardownTestDatabase(testDb); });

describe('Database Migrations', () => {
  it('should have all expected tables', async () => {
    const tables = await testDb.query(
      `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`
    );
    const tableNames = tables.rows.map((r: any) => r.table_name);
    expect(tableNames).toContain('users');
    expect(tableNames).toContain('formulas');
    expect(tableNames).toContain('ingredients');
    expect(tableNames).toContain('orders');
    expect(tableNames).toContain('conversations');
    expect(tableNames).toContain('stories');
    expect(tableNames).toContain('payments');
    expect(tableNames).toContain('products');
    expect(tableNames).toContain('collections');
  });

  it('should have correct column types for formulas table', async () => {
    const columns = await testDb.query(`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns WHERE table_name = 'formulas'
    `);
    const columnMap = columns.rows.reduce((acc: any, col: any) => {
      acc[col.column_name] = col; return acc;
    }, {});
    expect(columnMap.id.data_type).toBe('uuid');
    expect(columnMap.name.data_type).toBe('character varying');
    expect(columnMap.user_id.data_type).toBe('uuid');
  });

  it('should have proper foreign key constraints', async () => {
    const constraints = await testDb.query(`
      SELECT tc.constraint_name, tc.table_name, kcu.column_name,
        ccu.table_name AS foreign_table_name, ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints tc
      JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY'
    `);
    const fkMap = constraints.rows.map((r: any) =>
      `${r.table_name}.${r.column_name} -> ${r.foreign_table_name}.${r.foreign_column_name}`
    );
    expect(fkMap).toContain('formulas.user_id -> users.id');
    expect(fkMap).toContain('orders.user_id -> users.id');
  });
});

describe('Query Performance', () => {
  it('should list formulas for a user within 50ms', async () => {
    const start = Date.now();
    await testDb.query('SELECT * FROM formulas WHERE user_id = $1 LIMIT 20', ['test-user-id']);
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(50);
  });

  it('should use index for user_id queries', async () => {
    const result = await testDb.query(
      `EXPLAIN SELECT * FROM formulas WHERE user_id = 'test-user-id'`
    );
    const plan = JSON.stringify(result.rows);
    expect(plan).toContain('Index Scan');
    expect(plan).not.toContain('Seq Scan');
  });
});
```

### 5.3 Service Integration Tests

```typescript
// test/services/conversation.test.ts
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { ConversationService } from '@/services/conversation';
import { setupTestDatabase, teardownTestDatabase } from '../helpers/testDatabase';

let testDb: any;
let conversationService: ConversationService;

beforeAll(async () => {
  testDb = await setupTestDatabase();
  vi.mock('@/services/llm', () => ({
    generateResponse: vi.fn().mockResolvedValue('I understand. Tell me more about that memory.'),
    extractEmotions: vi.fn().mockResolvedValue(['nostalgia', 'warmth']),
  }));
  conversationService = new ConversationService(testDb);
}, 60000);

afterAll(async () => {
  vi.restoreAllMocks();
  await teardownTestDatabase(testDb);
});

describe('ConversationService', () => {
  it('should start a new conversation', async () => {
    const conversation = await conversationService.startConversation('user-1');
    expect(conversation).toHaveProperty('id');
    expect(conversation).toHaveProperty('phase', 'greeting');
    expect(conversation.messages[0].role).toBe('rasa');
  });

  it('should process a user message and return Rasa response', async () => {
    const conversation = await conversationService.startConversation('user-1');
    const response = await conversationService.sendMessage(
      conversation.id, 'I love walking through forests in autumn'
    );
    expect(response).toHaveProperty('message');
    expect(response.message.role).toBe('rasa');
    expect(response.message.content).toBeTruthy();
    expect(response).toHaveProperty('phase');
  });

  it('should auto-save conversation after each message', async () => {
    const conversation = await conversationService.startConversation('user-1');
    await conversationService.sendMessage(conversation.id, 'Test message');
    const saved = await conversationService.getConversation(conversation.id);
    expect(saved.messages.length).toBeGreaterThanOrEqual(2);
  });

  it('should allow resuming a conversation', async () => {
    const conversation = await conversationService.startConversation('user-1');
    await conversationService.sendMessage(conversation.id, 'I love forests');
    const resumed = await conversationService.resumeConversation(conversation.id);
    expect(resumed.id).toBe(conversation.id);
    expect(resumed.messages.length).toBeGreaterThanOrEqual(2);
  });

  it('should prevent message sending on completed conversation', async () => {
    const conversation = await conversationService.startConversation('user-1');
    await testDb.query('UPDATE conversations SET phase = $1 WHERE id = $2', ['closing', conversation.id]);
    await expect(
      conversationService.sendMessage(conversation.id, 'Another message')
    ).rejects.toThrow();
  });

  it('should respect message length limits', async () => {
    const conversation = await conversationService.startConversation('user-1');
    const longMessage = 'a'.repeat(5001);
    await expect(
      conversationService.sendMessage(conversation.id, longMessage)
    ).rejects.toThrow();
  });
});

describe('Checkout Flow Integration', () => {
  it('should complete full checkout flow', async () => {
    vi.mock('@/services/payment', () => ({
      processPayment: vi.fn().mockResolvedValue({
        success: true, transactionId: 'trx-123', status: 'settlement',
      }),
    }));

    const { CheckoutService } = await import('@/services/checkout');
    const checkout = new CheckoutService(testDb);

    const order = await checkout.createOrder({
      userId: 'user-1', formulaId: 'formula-1', bottleSize: '50ml', quantity: 1,
      shippingAddress: {
        fullName: 'Test User', phone: '08123456789', addressLine1: 'Jl. Test 123',
        city: 'Jakarta', province: 'DKI Jakarta', postalCode: '12345', country: 'Indonesia',
      },
      paymentMethod: 'qris',
    });
    expect(order).toHaveProperty('id');
    expect(order.status).toBe('pending');

    const payment = await checkout.processPayment(order.id, { method: 'qris' });
    expect(payment.success).toBe(true);
  });

  it('should handle payment failure gracefully', async () => {
    vi.mock('@/services/payment', () => ({
      processPayment: vi.fn().mockRejectedValue(new Error('Payment declined')),
    }));

    const { CheckoutService } = await import('@/services/checkout');
    const checkout = new CheckoutService(testDb);

    const order = await checkout.createOrder({ /* minimal order data */ });
    await expect(
      checkout.processPayment(order.id, { method: 'credit-card', cardToken: 'tok-invalid' })
    ).rejects.toThrow('Payment declined');
  });
});

describe('Order Fulfillment Flow', () => {
  it('should progress through order statuses', async () => {
    const { OrderService } = await import('@/services/order');
    const orderService = new OrderService(testDb);
    const order = await orderService.createOrder({ /* minimal data */ });

    const statuses = [
      'pending', 'confirmed', 'story_reviewed', 'formula_blending',
      'formula_approved', 'ingredient_sourcing', 'maceration',
      'quality_control', 'bottling', 'labeling', 'packaging', 'shipped', 'delivered',
    ];

    for (const status of statuses) {
      if (status === 'pending') continue;
      await orderService.updateStatus(order.id, status as any);
      const updated = await orderService.getOrder(order.id);
      expect(updated.status).toBe(status);
    }
  });

  it('should not allow invalid status transitions', async () => {
    const { OrderService } = await import('@/services/order');
    const orderService = new OrderService(testDb);
    const order = await orderService.createOrder({ /* minimal data */ });
    await expect(orderService.updateStatus(order.id, 'delivered')).rejects.toThrow();
  });
});
```

---

## 6. E2E Testing

### 6.1 Critical User Journeys

```typescript
// e2e/first-time-visitor.spec.ts
import { test, expect } from '@playwright/test';

test.describe('First-time visitor: story creation → formula approval → checkout → order success', () => {
  test('should complete the full journey as a new user', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Temukan Aroma Ceritamu');

    await page.getByRole('button', { name: /mulai perjalanan/i }).click();
    await expect(page).toHaveURL(/\/story\/new/);
    await expect(page.getByText(/halo, aku rasa/i)).toBeVisible({ timeout: 10000 });

    await page.getByPlaceholder(/ketik pesan/i).fill('Aku suka berjalan di hutan musim gugur');
    await page.getByRole('button', { name: /kirim/i }).click();
    await expect(page.getByTestId('rasa-message').last()).toBeVisible({ timeout: 15000 });

    const messages = [
      'Aroma tanah basah dan daun gugur membuatku merasa damai',
      'Aku ingat mengumpulkan daun warna-warni dengan nenekku',
      'Dia mengajarkanku menghargai hal-hal kecil yang indah dalam hidup',
    ];
    for (const message of messages) {
      await page.getByPlaceholder(/ketik pesan/i).fill(message);
      await page.getByRole('button', { name: /kirim/i }).click();
      await page.waitForTimeout(5000);
    }

    await expect(page.getByText(/formula khususmu/i)).toBeVisible({ timeout: 30000 });
    await expect(page.getByTestId('formula-pyramid')).toBeVisible();
    await page.getByRole('button', { name: /setuju|lanjutkan/i }).click();
    await expect(page).toHaveURL(/\/checkout/);

    await page.getByLabel(/nama lengkap/i).fill('Alexandra Chen');
    await page.getByLabel(/telepon/i).fill('08123456789');
    await page.getByLabel(/alamat/i).fill('Jl. Sudirman 123');
    await page.getByLabel(/kota/i).fill('Jakarta');
    await page.getByRole('radio', { name: /qris/i }).click();
    await page.getByRole('button', { name: /pesan sekarang/i }).click();
    await expect(page.getByText(/pesanan dikonfirmasi/i)).toBeVisible({ timeout: 20000 });
  });

  test('should persist conversation on page reload', async ({ page }) => {
    await page.goto('/story/new');
    await page.getByPlaceholder(/ketik pesan/i).fill('Aku suka lautan');
    await page.getByRole('button', { name: /kirim/i }).click();
    await page.waitForTimeout(3000);
    await page.reload();
    await expect(page.getByText('Aku suka lautan')).toBeVisible();
  });
});
```

```typescript
// e2e/registered-user.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Registered user: login → reorder flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
    await page.getByLabel(/email/i).fill('testuser@example.com');
    await page.getByLabel(/kata sandi/i).fill('TestPass123!');
    await page.getByRole('button', { name: /masuk/i }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('should view dashboard and reorder a previous formula', async ({ page }) => {
    await expect(page.getByText(/selamat datang/i)).toBeVisible();
    await expect(page.getByTestId('stat-stories')).toBeVisible();
    await page.getByRole('link', { name: /pesanan/i }).click();
    await expect(page).toHaveURL(/\/orders/);
    const reorderButton = page.getByRole('button', { name: /reorder/i }).first();
    if (await reorderButton.isVisible()) {
      await reorderButton.click();
      await expect(page).toHaveURL(/\/checkout/);
    }
  });

  test('should logout successfully', async ({ page }) => {
    await page.getByTestId('user-menu-trigger').click();
    await page.getByRole('menuitem', { name: /sign out/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
```

```typescript
// e2e/admin.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Admin: login → content creation → publish', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin/login');
    await page.getByLabel(/email/i).fill('admin@historia.com');
    await page.getByLabel(/password/i).fill('AdminPass123!');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/admin/);
  });

  test('should create and publish a journal article', async ({ page }) => {
    await page.getByRole('link', { name: /articles/i }).click();
    await page.getByRole('button', { name: /new article/i }).click();
    await page.getByLabel(/title/i).fill('The Art of Maceration: Why Great Perfumes Need Time');
    await page.getByLabel(/content/i).fill('Maceration is the process where perfume ingredients...');
    await page.getByLabel(/category/i).click();
    await page.getByRole('option', { name: /craftsmanship/i }).click();
    await page.getByRole('button', { name: /save draft/i }).click();
    await expect(page.getByText(/draft saved/i)).toBeVisible();
    await page.getByRole('button', { name: /publish/i }).click();
    await expect(page.getByText(/published/i)).toBeVisible();
    await page.goto('/journal');
    await expect(page.getByText('The Art of Maceration')).toBeVisible();
  });

  test('should view and manage orders', async ({ page }) => {
    await page.getByRole('link', { name: /orders/i }).click();
    await expect(page.getByTestId('orders-table')).toBeVisible();
    await page.getByRole('button', { name: /update status/i }).click();
    await page.getByRole('option', { name: /quality control/i }).click();
    await expect(page.getByText(/status updated/i)).toBeVisible();
  });
});
```

```typescript
// e2e/mobile-journey.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Mobile: full journey on mobile viewport', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('should navigate landing page on mobile', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByTestId('hamburger-menu')).toBeVisible();
  });

  test('should open mobile navigation', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('hamburger-menu').click();
    await expect(page.getByTestId('mobile-nav-panel')).toBeVisible();
    await page.getByTestId('mobile-nav-backdrop').click();
    await expect(page.getByTestId('mobile-nav-panel')).not.toBeVisible();
  });

  test('should complete conversation on mobile', async ({ page }) => {
    await page.goto('/story/new');
    await expect(page.getByText(/hello/i)).toBeVisible({ timeout: 10000 });
    await page.getByPlaceholder(/type your message/i).fill('I love nature');
    await page.getByRole('button', { name: /send/i }).click();
    await page.waitForTimeout(3000);
    await expect(page.getByTestId('rasa-message').last()).toBeVisible();
  });
});
```

### 6.2 Cross-Browser Configuration

```typescript
// playwright.config.ts projects
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'Mobile Chrome', use: { ...devices['Pixel 7'] } },
  { name: 'Mobile Safari', use: { ...devices['iPhone 15'] } },
],
```

---

## 7. Visual Regression

### 7.1 Storybook Integration

```typescript
// src/components/ui/button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: { layout: 'centered', backgrounds: { default: 'cream' } },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger', 'text', 'pill'] },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary', children: 'Primary Button' } };
export const Secondary: Story = { args: { variant: 'secondary', children: 'Secondary Button' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Delete' } };
export const Disabled: Story = { args: { variant: 'primary', children: 'Disabled', disabled: true } };
export const Loading: Story = { args: { variant: 'primary', children: 'Save', loading: true, loadingText: 'Saving...' } };

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Button size="xs">XS</Button>
      <Button size="sm">SM</Button>
      <Button size="md">MD</Button>
      <Button size="lg">LG</Button>
    </div>
  ),
};
```

### 7.2 Chromatic Workflow

- Every PR triggers a Chromatic build via GitHub Action.
- Storybook is built and published to Chromatic for visual diff.
- Changes are compared against the baseline (main branch).
- Reviewers see visual diffs inline in the PR with:
  - Side-by-side before/after
  - Highlighted changed areas (red for removed, green for added)
  - Pixel-level diff percentage
- Approve: new baseline set. Reject: developer fixes and re-pushes.
- Viewport-specific screenshots: 375px, 768px, 1440px.
- Chromatic TurboSnap enabled — only re-tests changed components.

### 7.3 Chromatic GitHub Action

```yaml
# .github/workflows/chromatic.yml
name: Chromatic
on:
  pull_request:
    branches: [main, develop]
    paths: ['src/components/**', 'src/**/*.stories.tsx']
jobs:
  chromatic:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npm run build-storybook
      - uses: chromaui/action@v1
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
          token: ${{ secrets.GITHUB_TOKEN }}
          onlyChanged: true
```

---

## 8. Performance Testing

### 8.1 Lighthouse CI

```yaml
# .lighthouserc.js
module.exports = {
  ci: {
    collect: {
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/story/new',
        'http://localhost:3000/formulas/test-formula',
        'http://localhost:3000/checkout',
        'http://localhost:3000/dashboard',
      ],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
      },
    },
    upload: { target: 'temporary-public-storage' },
  },
};
```

### 8.2 k6 Load Tests

```javascript
// k6/scripts/conversation-endpoint.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },
    { duration: '3m', target: 100 },
    { duration: '1m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95) < 5000'],
    http_req_failed: ['rate < 0.01'],
  },
};

export default function () {
  const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

  const loginRes = http.post(`${BASE_URL}/api/auth/login`, JSON.stringify({
    email: `testuser${Math.floor(Math.random() * 100)}@example.com`,
    password: 'TestPass123!',
  }), { headers: { 'Content-Type': 'application/json' } });

  check(loginRes, { 'login successful': (r) => r.status === 200 });
  if (loginRes.status !== 200) { sleep(1); return; }

  const token = loginRes.json('data.token');
  const authHeaders = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };

  const convRes = http.post(`${BASE_URL}/api/conversations`, {}, { headers: authHeaders });
  check(convRes, { 'conversation created': (r) => r.status === 201 });
  if (convRes.status !== 201) { sleep(1); return; }

  const conversationId = convRes.json('data.id');
  const sendRes = http.post(
    `${BASE_URL}/api/conversations/${conversationId}/messages`,
    JSON.stringify({ content: 'I love walking through forests in autumn' }),
    { headers: authHeaders }
  );
  check(sendRes, { 'message sent': (r) => r.status === 200 });
  sleep(3);
}
```

```javascript
// k6/scripts/checkout-flow.js
export const options = {
  stages: [
    { duration: '30s', target: 25 },
    { duration: '1m', target: 50 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95) < 3000'],
    http_req_failed: ['rate < 0.02'],
  },
};

export default function () {
  const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
  const loginRes = http.post(`${BASE_URL}/api/auth/login`, JSON.stringify({
    email: `loaduser${__VU}@example.com`, password: 'LoadTest123!',
  }), { headers: { 'Content-Type': 'application/json' } });
  if (loginRes.status !== 200) return;

  const token = loginRes.json('data.token');
  const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };

  const orderRes = http.post(`${BASE_URL}/api/orders`, JSON.stringify({
    formulaId: 'test-formula-id', bottleSize: '50ml', quantity: 1,
    shippingAddress: {
      fullName: 'Load Test User', phone: '08123456789',
      addressLine1: 'Jl. Test 123', city: 'Jakarta',
      province: 'DKI Jakarta', postalCode: '12345', country: 'Indonesia',
    },
    paymentMethod: 'qris',
  }), { headers });
  check(orderRes, { 'order created': (r) => r.status === 201 });
  sleep(2);
}
```

### 8.3 Core Web Vitals Targets

| Metric | Target | Alert |
|---|---|---|
| LCP | &lt; 2.5s | &gt; 3.5s (P2) |
| FID | &lt; 100ms | &gt; 200ms (P2) |
| CLS | &lt; 0.1 | &gt; 0.25 (P2) |
| INP | &lt; 200ms | &gt; 400ms (P2) |
| TTFB | &lt; 800ms | &gt; 1500ms (P3) |

Custom metrics: formula generation time (p95 &lt; 8s), checkout completion rate, conversation duration.

---

## 9. Accessibility Testing

### 9.1 Component-Level axe Tests

```typescript
// src/components/ui/button.a11y.test.tsx
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Button } from './button';

expect.extend(toHaveNoViolations);

describe('Button accessibility', () => {
  it('should have no violations in default state', async () => {
    const { container } = render(<Button>Click me</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no violations in disabled state', async () => {
    const { container } = render(<Button disabled>Disabled</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no violations in loading state', async () => {
    const { container } = render(<Button loading loadingText="Loading...">Save</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no violations with icon variant', async () => {
    const { container } = render(
      <Button variant="icon" ariaLabel="Search"><svg aria-hidden="true" width="20" height="20"><circle cx="10" cy="10" r="10" /></svg></Button>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### 9.2 Page-Level axe Tests (E2E)

```typescript
// e2e/accessibility.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility scan', () => {
  const pages = [
    { url: '/', name: 'Landing page' },
    { url: '/how-it-works', name: 'How AI Works' },
    { url: '/journal', name: 'Journal' },
    { url: '/auth/login', name: 'Login' },
    { url: '/story/new', name: 'New story' },
    { url: '/dashboard', name: 'Dashboard' },
    { url: '/checkout', name: 'Checkout' },
  ];

  for (const { url, name } of pages) {
    test(`${name} (${url}) should have no serious violations`, async ({ page }) => {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const serious = results.violations.filter(
        v => v.impact === 'critical' || v.impact === 'serious'
      );
      expect(serious).toEqual([]);
    });
  }
});
```

### 9.3 Manual Audit Checklist

| Check | Method | Pass Criteria |
|---|---|---|
| Keyboard navigation | Tab through every page | All elements reachable, visible focus |
| Skip to content | First tab stop | Visible on focus |
| Heading hierarchy | Manual | Logical h1-h6, no skipping |
| Color contrast | axe/manual | 4.5:1 normal, 3:1 large |
| Form labels | Screen reader | Every input labeled |
| Focus management | Modal open/close | Trapped in modal, restored on close |
| Reduced motion | prefers-reduced-motion | Animations disabled |
| Screen reader | NVDA/VoiceOver | Full journey complete |

---

## 10. API Testing

### 10.1 Contract Testing

```typescript
// test/api/contracts.test.ts
import { describe, it, expect } from 'vitest';
import { z } from 'zod';

const FormulaSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  userId: z.string().uuid(),
  topNotes: z.array(z.object({
    ingredientId: z.string().uuid(), ingredientName: z.string(), percentage: z.number().min(1).max(100),
  })),
  heartNotes: z.array(z.object({
    ingredientId: z.string().uuid(), ingredientName: z.string(), percentage: z.number().min(1).max(100),
  })),
  baseNotes: z.array(z.object({
    ingredientId: z.string().uuid(), ingredientName: z.string(), percentage: z.number().min(1).max(100),
  })),
  status: z.enum(['draft', 'completed', 'archived']),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const PaginationSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
  total: z.number().int().min(0),
  totalPages: z.number().int().min(0),
});

const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({ success: z.boolean(), data: dataSchema });

const ApiErrorSchema = z.object({
  success: z.literal(false),
  error: z.object({ code: z.string(), message: z.string(), details: z.array(z.any()).optional() }),
});

describe('API Response Contracts', () => {
  it('GET /api/formulas should match paginated list schema', async () => {
    const response = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`);
    const schema = ApiResponseSchema(
      z.object({ data: z.array(FormulaSchema), pagination: PaginationSchema })
    );
    expect(schema.safeParse(response.body).success).toBe(true);
  });

  it('error responses should match error schema', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({});
    expect(ApiErrorSchema.safeParse(response.body).success).toBe(true);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});

describe('Pagination Correctness', () => {
  it('should respect page and limit parameters', async () => {
    const response = await request(app)
      .get('/api/formulas?page=2&limit=5')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.body.pagination.page).toBe(2);
    expect(response.body.pagination.limit).toBe(5);
    expect(response.body.data.length).toBeLessThanOrEqual(5);
  });

  it('should cap limit at 100', async () => {
    const response = await request(app)
      .get('/api/formulas?limit=500')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.body.pagination.limit).toBe(100);
  });
});
```

### 10.2 Idempotency Testing

```typescript
describe('Idempotency', () => {
  it('should return same order for duplicate POST with idempotency key', async () => {
    const idempotencyKey = 'unique-key-123';
    const first = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${authToken}`)
      .set('Idempotency-Key', idempotencyKey)
      .send(validOrderPayload);
    expect(first.status).toBe(201);

    const second = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${authToken}`)
      .set('Idempotency-Key', idempotencyKey)
      .send(validOrderPayload);
    expect(second.status).toBe(200);
    expect(second.body.data.id).toBe(first.body.data.id);
  });

  it('should reject invalid idempotency key format', async () => {
    const response = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${authToken}`)
      .set('Idempotency-Key', '')
      .send(validOrderPayload);
    expect(response.status).toBe(400);
  });
});
```

---

## 11. Security Testing

### 11.1 Authentication & Authorization Tests

```typescript
// test/security/auth.test.ts
import { describe, it, expect } from 'vitest';
import request from 'supertest';

describe('Token Security', () => {
  it('should reject expired access tokens', async () => {
    const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE1MTYyMzkwMjJ9.test';
    const response = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${expiredToken}`);
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('TOKEN_EXPIRED');
  });

  it('should reject tampered tokens', async () => {
    const tamperedToken = authToken.slice(0, -5) + 'XXXXX';
    const response = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${tamperedToken}`);
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('INVALID_TOKEN');
  });

  it('should reject tokens with wrong signature algorithm', async () => {
    const noneAlgToken = 'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiIxMjM0NTY3ODkwIn0.';
    const response = await request(app)
      .get('/api/formulas')
      .set('Authorization', `Bearer ${noneAlgToken}`);
    expect(response.status).toBe(401);
  });
});

describe('Role-Based Access Control', () => {
  it('should allow admin to access admin endpoints', async () => {
    const response = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(response.status).toBe(200);
  });

  it('should deny regular user access to admin endpoints', async () => {
    const response = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('should enforce resource ownership', async () => {
    const response = await request(app)
      .get(`/api/formulas/${otherUserFormulaId}`)
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(403);
  });
});

describe('CORS Headers', () => {
  it('should allow authorized origins', async () => {
    const response = await request(app)
      .options('/api/formulas')
      .set('Origin', 'https://historiaperfumery.com');
    expect(response.headers['access-control-allow-origin']).toBe('https://historiaperfumery.com');
  });

  it('should reject unauthorized origins', async () => {
    const response = await request(app)
      .options('/api/formulas')
      .set('Origin', 'https://evil.com');
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
  });
});
```

### 11.2 Injection & XSS Tests

```typescript
describe('SQL Injection', () => {
  it('should sanitize SQL injection in search', async () => {
    const response = await request(app)
      .get('/api/formulas?search=1%27%20OR%20%271%27%3D%271')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(200);
    expect(response.body.data).toBeDefined();
  });

  it('should reject SQL injection in parameter', async () => {
    const response = await request(app)
      .get('/api/formulas/1%3BDROP%20TABLE%20users')
      .set('Authorization', `Bearer ${authToken}`);
    expect(response.status).toBe(404);
  });
});

describe('XSS Prevention', () => {
  it('should sanitize HTML in user input', async () => {
    const response = await request(app)
      .post('/api/formulas')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ ...validFormulaPayload, name: '<script>alert("xss")</script>Formula' });
    expect(response.status).toBe(201);
    expect(response.body.data.name).not.toContain('<script>');
  });

  it('should sanitize HTML in story content', async () => {
    const response = await request(app)
      .post('/api/stories')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ title: 'Test', content: 'Hello <img src=x onerror=alert(1)> world' });
    expect(response.status).toBe(201);
    expect(response.body.data.content).not.toContain('onerror');
  });
});

describe('Rate Limit Bypass Attempts', () => {
  it('should rate limit by IP address', async () => {
    const requests = Array(101).fill(null).map(() => request(app).get('/public/formulas'));
    const responses = await Promise.all(requests);
    expect(responses.some(r => r.status === 429)).toBe(true);
  });

  it('should rate limit by user ID for authenticated endpoints', async () => {
    const requests = Array(201).fill(null).map(() =>
      request(app).get('/api/formulas').set('Authorization', `Bearer ${authToken}`)
    );
    const responses = await Promise.all(requests);
    expect(responses.filter(r => r.status === 429).length).toBeGreaterThan(0);
  });
});
```

---

## 12. CI/CD Pipeline

### 12.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [main, develop, 'feature/**', 'fix/**']
  pull_request:
    branches: [main, develop]

env:
  NODE_VERSION: '20'
  DATABASE_URL: postgresql://postgres:postgres@localhost:5432/historia_test
  REDIS_URL: redis://localhost:6379

jobs:
  lint:
    name: Lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npx eslint . --max-warnings 0

  typecheck:
    name: TypeScript Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npx tsc --noEmit

  unit:
    name: Unit & Component Tests
    runs-on: ubuntu-latest
    needs: [lint, typecheck]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npx vitest run --reporter=verbose --coverage
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: coverage-report, path: coverage/ }

  build:
    name: Build
    runs-on: ubuntu-latest
    needs: [unit]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npm run build

  integration:
    name: Integration Tests
    runs-on: ubuntu-latest
    needs: [build]
    services:
      postgres:
        image: postgres:16-alpine
        env: { POSTGRES_USER: postgres, POSTGRES_PASSWORD: postgres, POSTGRES_DB: historia_test }
        ports: ['5432:5432']
        options: --health-cmd pg_isready --health-interval 10s --health-timeout 5s --health-retries 5
      redis:
        image: redis:7-alpine
        ports: ['6379:6379']
        options: --health-cmd "redis-cli ping" --health-interval 10s --health-timeout 5s --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npx drizzle-kit push
        env: { DATABASE_URL: '${{ env.DATABASE_URL }}' }
      - run: npx vitest run --config vitest.integration.config.ts
        env: { DATABASE_URL: '${{ env.DATABASE_URL }}', REDIS_URL: '${{ env.REDIS_URL }}' }

  e2e:
    name: E2E Tests (${{ matrix.shard }}/4)
    runs-on: ubuntu-latest
    needs: [build]
    strategy:
      fail-fast: false
      matrix: { shard: [1, 2, 3, 4] }
    services:
      postgres:
        image: postgres:16-alpine
        env: { POSTGRES_USER: postgres, POSTGRES_PASSWORD: postgres, POSTGRES_DB: historia_test }
        ports: ['5432:5432']
        options: --health-cmd pg_isready --health-interval 10s --health-timeout 5s --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npx playwright test --shard=${{ matrix.shard }}/4
        env: { DATABASE_URL: '${{ env.DATABASE_URL }}', PLAYWRIGHT_BASE_URL: http://localhost:3000 }
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: playwright-report-${{ matrix.shard }}, path: playwright-report/ }

  lighthouse:
    name: Lighthouse CI
    runs-on: ubuntu-latest
    needs: [build]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ env.NODE_VERSION }}', cache: 'npm' }
      - run: npm ci
      - run: npx lhci autorun
        env: { LHCI_GITHUB_APP_TOKEN: '${{ secrets.LHCI_GITHUB_TOKEN }}' }

  deploy-production:
    name: Deploy Production
    runs-on: ubuntu-latest
    needs: [integration, e2e, lighthouse]
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    environment: { name: production, url: https://historiaperfumery.com }
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: '${{ secrets.VERCEL_TOKEN }}'
          vercel-org-id: '${{ secrets.VERCEL_ORG_ID }}'
          vercel-project-id: '${{ secrets.VERCEL_PROJECT_ID }}'
          vercel-args: --prod
          github-token: '${{ secrets.GITHUB_TOKEN }}'
```

### 12.2 Pipeline Performance Targets

| Stage | Target Duration | Parallelization |
|---|---|---|
| Lint | &lt; 1 min | N/A |
| TypeCheck | &lt; 2 min | N/A |
| Unit Tests | &lt; 2 min | 10 concurrent |
| Build | &lt; 3 min | N/A |
| Integration | &lt; 5 min | N/A |
| E2E | &lt; 8 min | 4 shards |
| Visual Regression | &lt; 3 min | N/A |
| Lighthouse | &lt; 2 min | N/A |
| **Total** | **&lt; 15 min** | |

### 12.3 Flaky Test Management

1. **Detection:** Analyze test results for flakiness (pass/fail without code change).
2. **Quarantine:** Move flaky tests to `e2e/flaky/`, exclude from main CI.
3. **Triage:** P1 ticket created. Root cause identified within 48 hours.
4. **Resolution:** Test must pass 10 consecutive CI runs before returning to main suite.
5. **Reporting:** Weekly report shows flaky rate (target: &lt; 0.5%).

---

## 13. QA Checklist

### 13.1 Per-Feature QA Checklist

```
[ ] COMPONENT VARIANTS
    [ ] All visual variants render correctly
    [ ] All size variants render correctly
    [ ] Responsive at 3 breakpoints (sm, md, lg)

[ ] STATES
    [ ] Default state renders
    [ ] Hover state visually correct
    [ ] Active state visually correct
    [ ] Focus state visible indicator
    [ ] Disabled state (no interaction)
    [ ] Loading state (spinner visible)
    [ ] Error state (message displayed)
    [ ] Empty state (meaningful message)

[ ] FUNCTIONALITY
    [ ] Primary action works
    [ ] Keyboard navigation (Tab, Enter, Space, Escape, arrows)
    [ ] Form validation works
    [ ] Animations render correctly
    [ ] Loading states show before data

[ ] ACCESSIBILITY
    [ ] Keyboard: all interactive elements reachable
    [ ] Screen reader: announces correctly
    [ ] ARIA: correct roles, states, properties
    [ ] Focus management: logical order
    [ ] Color contrast: 4.5:1 minimum
    [ ] Reduced motion: animations disabled
    [ ] Touch targets: 44x44px minimum

[ ] RESPONSIVE
    [ ] Desktop (1440px+): correct layout
    [ ] Tablet (768px): correct adaptation
    [ ] Mobile (375px): stacks correctly
    [ ] No overflow at any breakpoint

[ ] BOUNDARIES
    [ ] Minimum input values handled
    [ ] Maximum input values handled
    [ ] Very long text truncates gracefully
    [ ] Special characters handled correctly
    [ ] Empty data states render meaningfully

[ ] ANALYTICS
    [ ] Correct event fires on action
    [ ] Page view event fires on mount

[ ] API INTEGRATION
    [ ] Success: data displays correctly
    [ ] Error: user-friendly message shown
    [ ] Loading state shown during fetch
    [ ] Timeout handled gracefully

[ ] CROSS-BROWSER
    [ ] Chrome: passes
    [ ] Firefox: passes
    [ ] Safari: passes
    [ ] Mobile Chrome: passes
    [ ] Mobile Safari: passes
```

## 14. Localization & Indonesian Market Testing

### 14.1 Locale-Specific Unit Tests

```typescript
// src/lib/utils/localization.test.ts
import { describe, it, expect } from 'vitest';
import { formatDateID, formatCurrencyID, formatPhoneID, validatePostalCodeID } from './localization';

describe('formatDateID', () => {
  it('should format date in DD/MM/YYYY', () => {
    expect(formatDateID(new Date(2026, 0, 15))).toBe('15/01/2026');
  });

  it('should format date with single-digit day/month', () => {
    expect(formatDateID(new Date(2026, 2, 5))).toBe('05/03/2026');
  });

  it('should handle date-only input string', () => {
    expect(formatDateID('2026-07-13')).toBe('13/07/2026');
  });

  it('should format with Indonesian month name', () => {
    expect(formatDateID(new Date(2026, 4, 20), { month: 'long' })).toBe('20 Mei 2026');
  });
});

describe('formatCurrencyID', () => {
  it('should format IDR with Rp prefix and thousand separator', () => {
    expect(formatCurrencyID(150000)).toBe('Rp150.000');
  });

  it('should format millions correctly', () => {
    expect(formatCurrencyID(2500000)).toBe('Rp2.500.000');
  });

  it('should format with decimals', () => {
    expect(formatCurrencyID(150000.5)).toBe('Rp150.000,50');
  });

  it('should format zero', () => {
    expect(formatCurrencyID(0)).toBe('Rp0');
  });
});

describe('validatePostalCodeID', () => {
  it('should accept valid 5-digit postal codes', () => {
    expect(validatePostalCodeID('12345')).toBe(true);
    expect(validatePostalCodeID('50123')).toBe(true);
  });

  it('should reject non-5-digit codes', () => {
    expect(validatePostalCodeID('1234')).toBe(false);
    expect(validatePostalCodeID('123456')).toBe(false);
    expect(validatePostalCodeID('')).toBe(false);
  });
});
```

### 14.2 Payment Gateway Integration Tests (Midtrans / Xendit)

```typescript
// test/services/payment-indonesia.test.ts
import { describe, it, expect, vi } from 'vitest';

describe('Midtrans Payment Gateway', () => {
  it('should create QRIS transaction', async () => {
    const result = await paymentService.createTransaction({
      method: 'qris',
      orderId: 'ORD-001',
      amount: 150000,
    });
    expect(result.qrCodeUrl).toBeTruthy();
    expect(result.transactionId).toMatch(/^TRX-/);
    expect(result.status).toBe('pending');
  });

  it('should create Virtual Account (BCA/Mandiri/BNI/BRI)', async () => {
    const banks = ['bca', 'mandiri', 'bni', 'bri'];
    for (const bank of banks) {
      const result = await paymentService.createTransaction({
        method: 'virtual_account',
        bank,
        orderId: 'ORD-002',
        amount: 250000,
      });
      expect(result.vaNumber).toBeTruthy();
      expect(result.bank).toBe(bank);
    }
  });

  it('should handle Midtrans transaction notification', async () => {
    const notification = {
      transaction_status: 'settlement',
      order_id: 'ORD-001',
      gross_amount: '150000.00',
    };
    const result = await paymentService.handleNotification(notification);
    expect(result.orderStatus).toBe('paid');
    expect(result.paymentStatus).toBe('settlement');
  });

  it('should handle expired transaction', async () => {
    await expect(
      paymentService.createTransaction({
        method: 'qris',
        orderId: 'ORD-003',
        amount: 100000,
        expiryMinutes: 0,
      })
    ).rejects.toThrow(/expired|waktu habis/i);
  });
});

describe('Xendit Payment Gateway', () => {
  it('should create invoice with available payment methods', async () => {
    const result = await paymentService.createXenditInvoice({
      orderId: 'ORD-004',
      amount: 300000,
      paymentMethods: ['QRIS', 'BCA_VA', 'MANDIRI_VA', 'BNI_VA', 'BRI_VA'],
    });
    expect(result.invoiceUrl).toBeTruthy();
    expect(result.status).toBe('pending');
  });

  it('should handle Xendit callback', async () => {
    const result = await paymentService.handleXenditCallback({
      id: 'inv-001',
      status: 'PAID',
      paid_amount: 300000,
    });
    expect(result.success).toBe(true);
  });
});
```

### 14.3 Shipping Integration Tests (RajaOngkir / Biteship)

```typescript
// test/services/shipping-indonesia.test.ts
import { describe, it, expect } from 'vitest';

describe('RajaOngkar Shipping', () => {
  it('should return JNE REG shipping cost', async () => {
    const cost = await shippingService.getCost({
      courier: 'jne',
      service: 'reg',
      origin: 'Jakarta',
      destination: 'Bandung',
      weight: 500,
    });
    expect(cost).toBeGreaterThan(0);
    expect(typeof cost).toBe('number');
  });

  it('should return J&T Express shipping cost', async () => {
    const cost = await shippingService.getCost({
      courier: 'jnt',
      service: 'express',
      origin: 'Jakarta',
      destination: 'Surabaya',
      weight: 1000,
    });
    expect(cost).toBeGreaterThan(0);
  });

  it('should return SiCepat BEST shipping cost', async () => {
    const cost = await shippingService.getCost({
      courier: 'sicepat',
      service: 'best',
      origin: 'Jakarta',
      destination: 'Yogyakarta',
      weight: 250,
    });
    expect(cost).toBeGreaterThan(0);
  });
});
```

### 14.4 WhatsApp Notification Tests

```typescript
// test/services/whatsapp.test.ts
import { describe, it, expect, vi } from 'vitest';

describe('WhatsApp Notification', () => {
  it('should send order confirmation via WhatsApp', async () => {
    const result = await whatsappService.sendOrderConfirmation({
      phone: '+628123456789',
      orderNumber: 'ORD-001',
      customerName: 'Alexandra',
    });
    expect(result.success).toBe(true);
    expect(result.messageId).toBeTruthy();
  });

  it('should send shipping update via WhatsApp', async () => {
    const result = await whatsappService.sendShippingUpdate({
      phone: '+628123456789',
      orderNumber: 'ORD-001',
      courier: 'JNE',
      trackingNumber: 'JP1234567890',
    });
    expect(result.success).toBe(true);
  });

  it('should handle invalid phone numbers', async () => {
    await expect(
      whatsappService.sendOrderConfirmation({
        phone: '12345',
        orderNumber: 'ORD-002',
      })
    ).rejects.toThrow(/invalid phone/i);
  });
});
```

### 14.5 Localization QA Additions

Add to QA checklist for Indonesian-market features:

```
[ ] LOCALIZATION (id-ID)
    [ ] All UI text in Indonesian
    [ ] Currency formatted as Rp (e.g., Rp150.000)
    [ ] Date format DD/MM/YYYY
    [ ] Decimal comma, thousand period (Rp1.500.000,50)
    [ ] Phone format Indonesian (08xx or +628xx)
    [ ] Address fields support Indonesian provinces/cities
    [ ] Postal code 5-digit validation
    [ ] Payment methods: QRIS, Virtual Account, Kartu Kredit, E-Wallet
    [ ] Shipping: JNE, J&T, SiCepat, GoSend, GrabExpress
    [ ] PPN 11% tax calculation
    [ ] lang="id" on all pages
    [ ] Diacritics render correctly in headings and body

[ ] LEGAL COMPLIANCE (Indonesia)
    [ ] BPOM cosmetic registration number displayed
    [ ] PSE (Penyelenggara Sistem Elektronik) registration
    [ ] UU PDP (Privacy Law) consent checkboxes
    [ ] Indonesian Terms & Conditions available
    [ ] Indonesian Privacy Policy available
    [ ] Cancellation/return policy complies with Indonesian consumer law
```

### 14.6 E2E: Indonesian Payment Flow

```typescript
// e2e/payment-indonesia.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Indonesian payment methods', () => {
  test('should complete checkout with QRIS', async ({ page }) => {
    await page.goto('/checkout');
    await page.getByRole('radio', { name: /qris/i }).click();
    await expect(page.getByTestId('qris-qr-code')).toBeVisible();
    await page.getByRole('button', { name: /konfirmasi pembayaran/i }).click();
    await expect(page.getByText(/menunggu pembayaran/i)).toBeVisible();
  });

  test('should show Virtual Account number for BCA', async ({ page }) => {
    await page.goto('/checkout');
    await page.getByRole('radio', { name: /virtual account/i }).click();
    await page.getByRole('radio', { name: /bca/i }).click();
    await expect(page.getByTestId('va-number')).toBeVisible();
    await expect(page.getByTestId('va-number')).toContainText(/^8\d{9,15}$/);
  });

  test('should display PPN 11% in order summary', async ({ page }) => {
    await page.goto('/checkout');
    await expect(page.getByText(/ppn 11%/i)).toBeVisible();
    const subtotal = await page.getByTestId('subtotal').textContent();
    const tax = await page.getByTestId('tax').textContent();
    expect(tax).toMatch(/^Rp/);
  });
});
```

### 13.2 Release QA Gates

| Gate | Owner | Sign-Off |
|---|---|---|
| All unit tests pass | Dev | |
| All component tests pass | Dev | |
| All integration tests pass | Dev | |
| All E2E tests pass | QA | |
| Localization tests pass | QA | |
| Midtrans/Xendit sandbox tests pass | Dev | |
| RajaOngkir/Biteship API tests pass | Dev | |
| Chromatic visual diff approved | Design | |
| Lighthouse scores met | Dev | |
| axe-core scan clean | QA | |
| Manual keyboard audit clean | QA | |
| Screen reader audit clean | QA | |
| Load test within thresholds | Dev | |
| Security scan passed | Dev | |
| Feature flags verified | Dev | |
| Analytics events verified | Dev | |
| Error monitoring verified | Dev | |

---

> **Document Maintainers:** QA Engineering Team  
> **Review Cadence:** Bi-weekly, aligned with sprint reviews  
> **Change Process:** Submit PR with updated test specs. Must be approved by lead QA engineer.

---

*End of Testing Strategy Document*
