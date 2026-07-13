# HISTORIA PERFUMERY — Production Implementation & Deployment

> **Version:** 1.0.0  
> **Last Updated:** 2026-07-13  
> **Status:** Living Document

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Phase 0: Foundation (Months 1-2)](#2-phase-0-foundation-months-1-2)
3. [Phase 1: Public Website (Months 2-4)](#3-phase-1-public-website-months-2-4)
4. [Phase 2: AI Perfumer Rasa (Months 3-5)](#4-phase-2-ai-perfumer-rasa-months-3-5)
5. [Phase 3: Customer Portal (Months 4-6)](#5-phase-3-customer-portal-months-4-6)
6. [Phase 4: Commerce & CMS (Months 5-8)](#6-phase-4-commerce--cms-months-5-8)
7. [Phase 5: Launch Prep (Months 7-9)](#7-phase-5-launch-prep-months-7-9)
8. [Phase 6: Growth (Months 9-12)](#8-phase-6-growth-months-9-12)
9. [Deployment Architecture](#9-deployment-architecture)
10. [Environment Strategy](#10-environment-strategy)
11. [Monitoring & Alerting](#11-monitoring--alerting)
12. [Backup & Disaster Recovery](#12-backup--disaster-recovery)
13. [Compliance](#13-compliance)
14. [Launch Checklist](#14-launch-checklist)

---

## 1. Executive Summary

### 1.1 Vision

Historia Perfumery is a luxury AI-powered perfume brand where customers engage in conversation with "Rasa," an AI perfumer, to create custom fragrances based on personal stories. The platform spans a public marketing website, an AI conversation interface, a customer portal, a CMS/admin panel, and a full e-commerce fulfillment pipeline — serving the Indonesian market with full legal, payment, and shipping compliance.

### 1.2 Implementation Phases Overview

| Phase | Timeline | Focus | Key Deliverables |
|---|---|---|---|
| Phase 0 | Months 1-2 | Foundation | Project scaffolding, design system, auth, DB, CI/CD |
| Phase 1 | Months 2-4 | Public Website | Landing, static pages, journal, SEO |
| Phase 2 | Months 3-5 | AI Perfumer Rasa | Conversation UI, LLM integration, formula engine |
| Phase 3 | Months 4-6 | Customer Portal | Dashboard, stories, orders, checkout, profile |
| Phase 4 | Months 5-8 | Commerce & CMS | Midtrans/Xendit payments (QRIS, VA, CC, E-Wallet), JNE/J&T/Sicepat shipping via RajaOngkir/Biteship, WhatsApp notifications, PPN 11% tax, CMS, webhooks |
| Phase 5 | Months 7-9 | Launch Prep | Performance, security, load testing, soft launch |
| Phase 6 | Months 9-12 | Growth | Membership, referral, limited editions, PWA, i18n |

### 1.3 Resource Requirements

| Role | Phase 0 | Phase 1 | Phase 2 | Phase 3 | Phase 4 | Phase 5 | Phase 6 |
|---|---|---|---|---|---|---|---|
| Frontend Engineer | 2 | 2 | 2 | 2 | 1 | 1 | 1 |
| Backend Engineer | 1 | 1 | 2 | 2 | 2 | 1 | 1 |
| Full-Stack Engineer | - | - | 1 | 1 | 2 | 1 | 1 |
| AI/ML Engineer | - | - | 1 | - | - | - | - |
| DevOps Engineer | 1 | - | - | - | 1 | 1 | - |
| UI/UX Designer | 1 | 1 | 1 | 1 | - | - | 1 |
| QA Engineer | - | 1 | 1 | 1 | 1 | 2 | 1 |
| Product Manager | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

### 1.4 Risk Mitigation

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| LLM integration delays | Medium | High | Start Phase 2 AI work early, have fallback rule-based system |
| Payment gateway compliance | Medium | High | Engage Midtrans/Xendit early, sandbox testing from Phase 3 |
| BPOM registration timeline | Medium | High | Begin BPOM cosmetic registration in Phase 0; allow 6-9 months |
| PSE registration delay | Low | Medium | Register as PSE (Penyelenggara Sistem Elektronik) in Phase 2 |
| UU PDP non-compliance | Low | High | Privacy-by-design throughout; legal review in Phase 4 |
| Indonesian cloud latency | Medium | Medium | Use Google Cloud Indonesia (jakarta) or AWS Asia Pacific (Jakarta) region |
| Ingredient database incomplete | Low | Medium | Seed 200+ ingredients in Phase 0, community sourcing plan |
| Performance issues with formula generation | Medium | Medium | Async processing, queue-based generation, timeout limits |
| Scope creep on CMS | High | Medium | Strict feature prioritization, MVP cuts documented |
| Team availability | Medium | High | Cross-training, documentation, knowledge sharing |

---

## 2. Phase 0: Foundation (Months 1-2)

### 2.1 Project Scaffolding

#### 2.1.1 Next.js + TypeScript + Tailwind Setup

```bash
# Initialize Next.js 14 with TypeScript
npx create-next-app@14 . --typescript --tailwind --app --src-dir

# Core dependencies
npm install next@14 react@18 react-dom@18
npm install -D typescript @types/react @types/node
npm install -D tailwindcss postcss autoprefixer

# State management
npm install zustand

# Utility libraries
npm install clsx tailwind-merge class-variance-authority
npm install zod date-fns uuid

# Animation
npm install framer-motion

# Form handling
npm install react-hook-form @hookform/resolvers

# HTTP client
npm install @tanstack/react-query axios

# UI components
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install @radix-ui/react-tooltip @radix-ui/react-accordion
npm install @radix-ui/react-tabs @radix-ui/react-popover
npm install @radix-ui/react-toast @radix-ui/react-switch
npm install embla-carousel-react

# Icons
npm install lucide-react
```

#### 2.1.2 ESLint & Prettier Configuration

```javascript
// .eslintrc.json
{
  "extends": ["next/core-web-vitals", "prettier"],
  "rules": {
    "react/no-unescaped-entities": "off",
    "@next/next/no-img-element": "error",
    "no-console": ["warn", { "allow": ["warn", "error"] }],
    "prefer-const": "error",
    "no-unused-vars": ["error", { "argsIgnorePattern": "^_" }]
  }
}
```

```yaml
# .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "always"
}
```

#### 2.1.3 Folder Structure

```
src/
  app/                    # Next.js 14 App Router pages
    (marketing)/          # Public pages (landing, about, journal)
    (auth)/               # Auth pages (login, register)
    (dashboard)/          # Customer dashboard
    (admin)/              # Admin CMS
    api/                  # API routes
  components/
    ui/                   # Atoms
    molecules/            # Molecules
    organisms/            # Organisms
    templates/            # Page layouts
  lib/
    db/                   # Database client, migrations, seeds
    auth/                 # Auth helpers, middleware
    ai/                   # AI/Rasa integration
    formula/              # Formula engine
    payment/              # Payment gateway integration
    shipping/             # Shipping carrier integration
    utils/                # General utilities
  hooks/                  # Custom React hooks
  stores/                 # Zustand stores
  types/                  # TypeScript type definitions
  styles/                 # Global styles, tokens
  mocks/                  # MSW handlers for testing
```

### 2.2 Design System Implementation

#### 2.2.1 CSS Custom Properties (Design Tokens)

```css
/* src/styles/tokens.css */
:root {
  /* Colors */
  --color-cream: #F6F2EC;
  --color-warm-stone: #EFE8DE;
  --color-charcoal: #1D1D1B;
  --color-stone: #7A7368;

  /* Typography */
  --font-heading: 'IvyPresto', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-accent: 'Cormorant', Georgia, serif;

  /* Spacing (4px grid) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-32: 128px;

  /* Border Radius */
  --radius-none: 0px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(29, 29, 27, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(29, 29, 27, 0.07);
  --shadow-lg: 0 10px 15px -3px rgba(29, 29, 27, 0.08);
  --shadow-xl: 0 20px 25px -5px rgba(29, 29, 27, 0.1);

  /* Z-Index Scale */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal-backdrop: 300;
  --z-modal: 400;
  --z-toast: 500;

  /* Breakpoints (for reference, used in Tailwind config) */
  /* sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px */
}
```

#### 2.2.2 Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F6F2EC',
        'warm-stone': '#EFE8DE',
        charcoal: '#1D1D1B',
        stone: '#7A7368',
      },
      fontFamily: {
        heading: ['IvyPresto', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        accent: ['Cormorant', 'Georgia', 'serif'],
      },
      spacing: {
        18: '72px',
        30: '120px',
      },
      borderRadius: {
        '4xl': '32px',
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'spin-slow': 'spin 2s linear infinite',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
};

export default config;
```

#### 2.2.3 Font Loading

```typescript
// src/app/layout.tsx
import localFont from 'next/font/local';

const ivyPresto = localFont({
  src: '../fonts/IvyPresto.woff2',
  variable: '--font-heading',
  display: 'swap',
});

// Using next/font/google for Inter and Cormorant
import { Inter, Cormorant } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const cormorant = Cormorant({
  subsets: ['latin'],
  variable: '--font-accent',
  display: 'swap',
});
```

#### 2.2.4 Component Inventory (Phase 0)

**Atoms (50+):** Button, Input, Badge, Icon (50+ SVGs), Typography (30+ styles), Image, Spinner, Avatar, Divider, Skeleton.

**Molecules (30+):** Card (7 variants), FormField, SearchBar, Accordion, Carousel, Tabs, Breadcrumb, Pagination, Table, Modal, DropdownMenu, Toast, Tooltip, Toggle, Rating, ProgressBar, Stepper, Timeline.

**Organisms (20+):** NavigationBar (3 variants), HeroSection (3 variants), FormulaPyramid, ConversationView, CheckoutForm (4 steps), OrderTimeline, DashboardGrid.

**Templates (5):** PageLayout, DashboardLayout, AdminLayout, AuthLayout, StoryLayout.

### 2.3 Authentication System

#### 2.3.1 NextAuth.js Configuration

```typescript
// src/lib/auth/config.ts
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import { db } from '@/lib/db';
import { compare } from 'bcryptjs';

export const authOptions: NextAuthOptions = {
  adapter: DrizzleAdapter(db),
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/auth/login',
    newUser: '/story/new',
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await db.query.users.findFirst({
          where: (users, { eq }) => eq(users.email, credentials.email),
        });
        if (!user || !user.passwordHash) return null;
        const isValid = await compare(credentials.password, user.passwordHash);
        if (!isValid) return null;
        return { id: user.id, email: user.email, name: user.name, role: user.role };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || 'user';
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
};
```

#### 2.3.2 API Routes

```typescript
// src/app/api/auth/[...nextauth]/route.ts
export { GET, POST } from '@/lib/auth';
```

#### 2.3.3 Middleware for Protected Routes

```typescript
// src/middleware.ts
import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Admin routes
    if (path.startsWith('/admin') && token?.role !== 'admin') {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    // Dashboard routes
    if (path.startsWith('/dashboard') && !token) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;
        if (path.startsWith('/admin')) return token?.role === 'admin';
        if (path.startsWith('/dashboard')) return !!token;
        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/api/protected/:path*'],
};
```

#### 2.3.4 Login & Register Pages

- **Login page:** `/auth/login` — email/password form, Google OAuth button, forgot password link.
- **Register page:** `/auth/register` — name, email, password, terms acceptance.
- **Forgot password:** `/auth/forgot-password` — email input, sends reset link via email service.
- **Reset password:** `/auth/reset-password` — token validation, new password form.

### 2.4 Database Setup

#### 2.4.1 Drizzle ORM Configuration

```typescript
// src/lib/db/index.ts
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString, { max: 10, ssl: 'require' });

export const db = drizzle(client, { schema });
export { schema };
```

#### 2.4.2 Core Schema

```typescript
// src/lib/db/schema/index.ts
import { pgTable, uuid, varchar, text, timestamp, integer, decimal, jsonb, boolean, pgEnum } from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', ['user', 'admin', 'moderator']);
export const formulaStatusEnum = pgEnum('formula_status', ['draft', 'completed', 'archived']);
export const orderStatusEnum = pgEnum('order_status', [
  'pending', 'confirmed', 'story_reviewed', 'formula_blending',
  'formula_approved', 'ingredient_sourcing', 'maceration',
  'quality_control', 'bottling', 'labeling', 'packaging', 'shipped', 'delivered', 'cancelled',
]);
export const paymentMethodEnum = pgEnum('payment_method', ['qris', 'virtual_account', 'credit_card', 'e_wallet', 'bank_transfer']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'settlement', 'expired', 'failed', 'refund']);
export const conversationPhaseEnum = pgEnum('conversation_phase', [
  'greeting', 'story_invitation', 'active_listening', 'emotion_extraction',
  'note_suggestion', 'formula_drafting', 'refinement', 'finalization', 'closing',
]);
export const bottleSizeEnum = pgEnum('bottle_size', ['30ml', '50ml', '100ml']);
export const membershipTierEnum = pgEnum('membership_tier', ['classic', 'atelier']);

// Users
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  passwordHash: varchar('password_hash', { length: 255 }),
  image: varchar('image', { length: 500 }),
  role: userRoleEnum('role').default('user').notNull(),
  emailVerified: timestamp('email_verified', { withTimezone: true }),
  membershipTier: membershipTierEnum('membership_tier').default('classic'),
  rewardsPoints: integer('rewards_points').default(0),
  referralCode: varchar('referral_code', { length: 20 }).unique(),
  referredBy: uuid('referred_by'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Formulas
export const formulas = pgTable('formulas', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  name: varchar('name', { length: 100 }).notNull(),
  storyId: uuid('story_id'),
  status: formulaStatusEnum('status').default('draft').notNull(),
  topNotes: jsonb('top_notes').notNull().default([]),
  heartNotes: jsonb('heart_notes').notNull().default([]),
  baseNotes: jsonb('base_notes').notNull().default([]),
  emotions: text('emotions').array(),
  storySummary: text('story_summary'),
  traits: text('traits').array(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Ingredients
export const ingredients = pgTable('ingredients', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(),
  subCategory: varchar('sub_category', { length: 50 }),
  description: text('description'),
  scentProfile: text('scent_profile').array(),
  ifraCategory: varchar('ifra_category', { length: 50 }),
  maxUsagePercent: decimal('max_usage_percent', { precision: 5, scale: 2 }),
  natural: boolean('natural').default(true),
  pricePerGram: decimal('price_per_gram', { precision: 10, scale: 2 }),
  inStock: boolean('in_stock').default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

// Orders
export const orders = pgTable('orders', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  formulaId: uuid('formula_id').references(() => formulas.id),
  orderNumber: varchar('order_number', { length: 20 }).notNull().unique(),
  status: orderStatusEnum('status').default('pending').notNull(),
  bottleSize: bottleSizeEnum('bottle_size').notNull(),
  quantity: integer('quantity').notNull().default(1),
  engraving: varchar('engraving', { length: 30 }),
  giftWrapping: boolean('gift_wrapping').default(false),
  giftRecipient: varchar('gift_recipient', { length: 100 }),
  giftMessage: text('gift_message'),
  subtotal: decimal('subtotal', { precision: 12, scale: 2 }).notNull(),
  shipping: decimal('shipping', { precision: 12, scale: 2 }).notNull(),
  tax: decimal('tax', { precision: 12, scale: 2 }).notNull(),
  total: decimal('total', { precision: 12, scale: 2 }).notNull(),
  shippingAddress: jsonb('shipping_address').notNull(),
  trackingNumber: varchar('tracking_number', { length: 100 }),
  estimatedDelivery: timestamp('estimated_delivery', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Payments
export const payments = pgTable('payments', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderId: uuid('order_id').references(() => orders.id).notNull(),
  method: paymentMethodEnum('method').notNull(),
  status: paymentStatusEnum('status').default('pending').notNull(),
  transactionId: varchar('transaction_id', { length: 100 }),
  amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
  gatewayResponse: jsonb('gateway_response'),
  paidAt: timestamp('paid_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

// Conversations
export const conversations = pgTable('conversations', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  phase: conversationPhaseEnum('phase').default('greeting').notNull(),
  messages: jsonb('messages').notNull().default([]),
  metadata: jsonb('metadata'),
  isComplete: boolean('is_complete').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Products (collections, pre-made perfumes)
export const products = pgTable('products', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  price: decimal('price', { precision: 12, scale: 2 }).notNull(),
  images: text('images').array(),
  category: varchar('category', { length: 50 }),
  inStock: boolean('in_stock').default(true),
  stockQuantity: integer('stock_quantity').default(0),
  published: boolean('published').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// Collections
export const collections = pgTable('collections', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  image: varchar('image', { length: 500 }),
  published: boolean('published').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

// Collection-Product junction
export const collectionProducts = pgTable('collection_products', {
  collectionId: uuid('collection_id').references(() => collections.id).notNull(),
  productId: uuid('product_id').references(() => products.id).notNull(),
  order: integer('order').default(0),
});

// Journal articles
export const articles = pgTable('articles', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  content: text('content').notNull(),
  excerpt: text('excerpt'),
  coverImage: varchar('cover_image', { length: 500 }),
  authorId: uuid('author_id').references(() => users.id),
  category: varchar('category', { length: 50 }),
  tags: text('tags').array(),
  published: boolean('published').default(false),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});
```

#### 2.4.3 Migration Commands

```bash
# Generate migration
npx drizzle-kit generate

# Apply migration
npx drizzle-kit push

# View migration status
npx drizzle-kit check
```

#### 2.4.4 Seed Script

```typescript
// src/lib/db/seed.ts
import { db, schema } from './index';

async function seed() {
  // Seed ingredients (200+)
  const ingredients = [
    { name: 'Bergamot', category: 'top', subCategory: 'citrus', scentProfile: ['bright', 'citrusy', 'aromatic'], natural: true, ifraCategory: 'citrus_oils' },
    { name: 'Italian Lemon', category: 'top', subCategory: 'citrus', scentProfile: ['fresh', 'zesty', 'clean'], natural: true, ifraCategory: 'citrus_oils' },
    { name: 'Pink Pepper', category: 'top', subCategory: 'spice', scentProfile: ['spicy', 'vibrant', 'fruity'], natural: true, ifraCategory: 'pepper' },
    { name: 'Neroli', category: 'top', subCategory: 'floral', scentProfile: ['floral', 'honeyed', 'green'], natural: true, ifraCategory: 'floral' },
    { name: 'Rose Absolute', category: 'heart', subCategory: 'floral', scentProfile: ['deep', 'velvety', 'romantic'], natural: true, ifraCategory: 'floral' },
    { name: 'Jasmine Grandiflorum', category: 'heart', subCategory: 'floral', scentProfile: ['rich', 'intoxicating', 'warm'], natural: true, ifraCategory: 'floral' },
    // ... 200+ ingredients
  ];

  for (const ingredient of ingredients) {
    await db.insert(schema.ingredients).values(ingredient).onConflictDoNothing();
  }

  // Seed admin user
  const bcrypt = await import('bcryptjs');
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 12);
  await db.insert(schema.users).values({
    email: 'admin@historiaperfumery.com',
    name: 'Admin',
    passwordHash,
    role: 'admin',
  }).onConflictDoNothing();

  // Seed sample products
  await db.insert(schema.products).values([
    { name: 'Midnight Rose', slug: 'midnight-rose', price: '180', category: 'floral', description: 'A deep, romantic floral...', published: true },
    { name: 'Forest Walk', slug: 'forest-walk', price: '165', category: 'woody', description: 'An earthy, grounding woody scent...', published: true },
  ]).onConflictDoNothing();

  console.log('Seed complete');
}

seed().catch(console.error);
```

### 2.5 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml (minimal Phase 0 version)
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm test
      - run: npm run build
```

---

## 3. Phase 1: Public Website (Months 2-4)

### 3.1 Landing Page

The landing page is the primary marketing surface. It consists of the following sections:

#### 3.1.1 Hero Section
- Full-screen variant with background image (atelier photography).
- Overlay gradient (top-to-bottom, `rgba(29,29,27,0.2)` to `rgba(29,29,27,0.6)`).
- H1: "Discover the Scent of Your Story".
- Subtitle: "Historia Perfumery — AI-Crafted Custom Fragrances".
- CTA buttons: "Begin Your Journey" (primary, `href="/story/new"`), "Learn How It Works" (secondary, `href="/how-it-works"`).
- Scroll indicator chevron at bottom (animated bounce).
- Parallax scroll effect on background image.

#### 3.1.2 Craft Section
- 3-column grid on desktop, stacked on mobile.
- Each column: icon + heading + description.
  - "Artisanal Ingredients" — description about sourcing.
  - "AI Precision" — description about Rasa's algorithm.
  - "Personal Story" — description about the conversation process.
- Staggered fade-in animation on scroll (IntersectionObserver + Framer Motion).

#### 3.1.3 How It Works Section
- 4-step horizontal stepper: "Tell Your Story" → "Rasa Listens" → "Formula Created" → "Your Perfume Ships".
- Each step has an illustration/icon, title, and 1-2 sentence description.
- Connector lines between steps (animated on scroll).

#### 3.1.4 AI Perfumer Preview
- Card with Rasa's visual identity (abstract floral/spiral logo).
- "Meet Rasa" heading.
- Description of Rasa's capabilities.
- CTA: "Start a Conversation" linking to `/story/new`.

#### 3.1.5 Featured Formula
- A featured customer formula (curated from admin panel).
- Formula card with pyramid visualization, name, and story excerpt.
- "Get Inspired" button linking to `/formulas/featured`.

#### 3.1.6 Testimonials Carousel
- 3-5 customer testimonials in carousel format.
- Auto-play (5s), pause on hover.
- Each testimonial: quote, customer name, location.
- Avatar initials fallback.

#### 3.1.7 Journal Preview
- 3 latest journal articles (grid, 3 columns on desktop).
- Each: cover image (16:9), category badge, title, date, excerpt (2 lines).
- "View All Articles" link to `/journal`.

#### 3.1.8 Collections Preview
- 3-4 collection cards (image + name + description).
- Hover: zoom effect on image.
- "Explore Collections" link to `/collections`.

#### 3.1.9 Newsletter Signup
- Section background: `--color-warm-stone`.
- Heading: "Be the First to Know".
- Description: "New collections, limited editions, and stories from our community."
- Email input + submit button.
- Success: thank you message.
- Integrates with Mailchimp / SendGrid API.

#### 3.1.10 Footer
- Logo + tagline.
- 4 link columns:
  - "Company": About, Craftsmanship, Careers, Press.
  - "Journal": Articles by category.
  - "Support": FAQ, Contact, Shipping, Returns.
  - "Legal": Privacy Policy, Terms of Service, Cookie Policy.
- Social icons (Instagram, Pinterest, TikTok, YouTube, LinkedIn).
- Copyright: "© 2026 Historia Perfumery. All rights reserved."
- Newsletter signup inline (simplified).

### 3.2 Static Pages

#### 3.2.1 About Page (`/about`)
- Brand story, mission, values.
- Founder/team section (optional, 3-4 people).
- Timeline of brand milestones.

#### 3.2.2 Craftsmanship Page (`/our-craft`)
- Ingredient sourcing philosophy.
- Maceration process explained.
- Quality control standards.
- Sustainability commitments.

#### 3.2.3 How AI Works Page (`/how-it-works`)
- Detailed explanation of Rasa's 9-phase conversation process.
- Interactive diagram of emotion-to-fragrance mapping.
- Privacy note: how user stories are used and protected.
- FAQ about AI perfumery.

#### 3.2.4 FAQ Page (`/faq`)
- Accordion with 15-20 questions organized by category:
  - Ordering (5 questions)
  - Formula & AI (5 questions)
  - Shipping & Delivery (5 questions)
  - Returns & Refunds (3 questions)
  - Membership (2 questions)
- Search bar to filter FAQs.

#### 3.2.5 Contact Page (`/contact`)
- Contact form: name, email, subject, message.
- Email: `hello@historiaperfumery.com`.
- Social links.
- Response time note: "We aim to respond within 24 hours."

#### 3.2.6 Legal Pages
- Privacy Policy (`/privacy`)
- Terms of Service (`/terms`)
- Cookie Policy (`/cookies`)
- Shipping Policy (`/shipping`)
- Return Policy (`/returns`)

### 3.3 Journal

#### 3.3.1 Journal Index (`/journal`)
- Grid layout: 3 columns desktop, 2 tablet, 1 mobile.
- Category filter tabs (All, Craftsmanship, Ingredients, AI & Technology, Lifestyle, News).
- Search bar for article search.
- Pagination (12 articles per page).
- Featured article card (larger, first position).

#### 3.3.2 Journal Detail (`/journal/[slug]`)
- Cover image (16:9, full width).
- Category badge, title, author, date, reading time.
- Rich content rendering (MDX or serialized HTML).
- Table of contents (scroll-spy based on headings).
- Related articles at bottom (3 cards).
- Social share buttons.
- Structured data (Article schema).

#### 3.3.3 Newsletter Integration
- Inline signup at bottom of each article.
- Popup on exit intent (configurable, with cookie dismissal).

### 3.4 SEO Implementation

#### 3.4.1 Metadata Configuration

```typescript
// src/lib/seo/metadata.ts
import { Metadata } from 'next';

export const defaultMetadata: Metadata = {
  title: {
    default: 'Historia Perfumery — AI-Crafted Custom Fragrances',
    template: '%s | Historia Perfumery',
  },
  description: 'Tell your story. Rasa crafts your signature scent. Luxury AI-powered custom perfumes created from your personal narrative.',
  keywords: ['custom perfume', 'AI fragrance', 'personalized scent', 'luxury perfume', 'bespoke fragrance', 'Rasa', 'Historia Perfumery'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Historia Perfumery',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Historia Perfumery' }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@historiaperfumery',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://historiaperfumery.com',
  },
};
```

#### 3.4.2 Sitemap

```typescript
// src/app/sitemap.ts
import { MetadataRoute } from 'next';
import { db, schema } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await db.select({ slug: schema.articles.slug, updatedAt: schema.articles.updatedAt })
    .from(schema.articles)
    .where(eq(schema.articles.published, true));

  const products = await db.select({ slug: schema.products.slug, updatedAt: schema.products.updatedAt })
    .from(schema.products)
    .where(eq(schema.products.published, true));

  const staticPages = [
    { url: 'https://historiaperfumery.com', lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: 'https://historiaperfumery.com/how-it-works', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: 'https://historiaperfumery.com/our-craft', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: 'https://historiaperfumery.com/journal', lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: 'https://historiaperfumery.com/faq', lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 },
  ];

  return [
    ...staticPages,
    ...articles.map(a => ({
      url: `https://historiaperfumery.com/journal/${a.slug}`,
      lastModified: a.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...products.map(p => ({
      url: `https://historiaperfumery.com/products/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
```

#### 3.4.3 Robots.txt

```typescript
// src/app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/dashboard/', '/auth/'],
    },
    sitemap: 'https://historiaperfumery.com/sitemap.xml',
  };
}
```

#### 3.4.4 Structured Data (JSON-LD)

```typescript
// src/components/organisms/json-ld.tsx
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Historia Perfumery',
    url: 'https://historiaperfumery.com',
    logo: 'https://historiaperfumery.com/logo.png',
    description: 'AI-powered custom perfume creation from personal stories.',
    sameAs: [
      'https://instagram.com/historiaperfumery',
      'https://pinterest.com/historiaperfumery',
      'https://tiktok.com/@historiaperfumery',
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
```

---

## 4. Phase 2: AI Perfumer Rasa (Months 3-5)

### 4.1 Conversation Interface

#### 4.1.1 WebSocket Integration

```typescript
// src/lib/websocket/client.ts
export class ConversationSocket {
  private ws: WebSocket | null = null;
  private url: string;

  constructor(conversationId: string) {
    this.url = `${process.env.NEXT_PUBLIC_WS_URL}/conversations/${conversationId}`;
  }

  connect() {
    this.ws = new WebSocket(this.url);
    this.ws.onopen = () => console.log('WS connected');
    this.ws.onmessage = (event) => this.handleMessage(JSON.parse(event.data));
    this.ws.onerror = (error) => console.error('WS error:', error);
    this.ws.onclose = () => {
      // Reconnect after 3s
      setTimeout(() => this.connect(), 3000);
    };
  }

  send(content: string) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type: 'message', content }));
    }
  }

  private handleMessage(data: any) {
    switch (data.type) {
      case 'token': // Streaming token
        this.onToken?.(data.token);
        break;
      case 'message': // Complete message
        this.onMessage?.(data.message);
        break;
      case 'phase_change':
        this.onPhaseChange?.(data.phase);
        break;
      case 'suggestions':
        this.onSuggestions?.(data.suggestions);
        break;
      case 'error':
        this.onError?.(data.error);
        break;
    }
  }

  disconnect() {
    this.ws?.close();
  }

  // Callbacks
  onToken?: (token: string) => void;
  onMessage?: (message: any) => void;
  onPhaseChange?: (phase: string) => void;
  onSuggestions?: (suggestions: string[]) => void;
  onError?: (error: string) => void;
}
```

#### 4.1.2 Streaming Text Display

```typescript
// src/hooks/useStreamingText.ts
import { useState, useRef, useCallback } from 'react';

export function useStreamingText(onComplete?: () => void) {
  const [displayedText, setDisplayedText] = useState('');
  const bufferRef = useRef('');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startStreaming = useCallback((speed: number = 30) => {
    intervalRef.current = setInterval(() => {
      if (bufferRef.current.length > 0) {
        // Reveal one character at a time
        setDisplayedText(prev => prev + bufferRef.current[0]);
        bufferRef.current = bufferRef.current.slice(1);
      } else {
        if (intervalRef.current) clearInterval(intervalRef.current);
        onComplete?.();
      }
    }, speed);
  }, [onComplete]);

  const addToBuffer = useCallback((text: string) => {
    bufferRef.current += text;
    if (!intervalRef.current) startStreaming();
  }, [startStreaming]);

  const reset = useCallback(() => {
    setDisplayedText('');
    bufferRef.current = '';
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  return { displayedText, addToBuffer, reset };
}
```

### 4.2 Rasa AI Engine

#### 4.2.1 LLM Integration

```typescript
// src/lib/ai/llm.ts
import OpenAI from 'openai';
import { PromptTemplate } from './prompts';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface LLMConfig {
  model: string;
  temperature: number;
  maxTokens: number;
}

export async function generateResponse(
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  config: LLMConfig = { model: 'gpt-4', temperature: 0.7, maxTokens: 500 }
) {
  const response = await client.chat.completions.create({
    model: config.model,
    messages,
    temperature: config.temperature,
    max_tokens: config.maxTokens,
    stream: true,
  });

  return response;
}

export async function extractEmotions(text: string): Promise<EmotionResult[]> {
  const response = await client.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: PromptTemplate.emotionExtraction },
      { role: 'user', content: text },
    ],
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content!).emotions;
}
```

#### 4.2.2 9-Phase State Machine

```typescript
// src/lib/ai/state-machine.ts
export const CONVERSATION_PHASES = [
  'greeting',
  'story_invitation',
  'active_listening',
  'emotion_extraction',
  'note_suggestion',
  'formula_drafting',
  'refinement',
  'finalization',
  'closing',
] as const;

export type ConversationPhase = typeof CONVERSATION_PHASES[number];

interface PhaseTransition {
  from: ConversationPhase;
  to: ConversationPhase;
  condition: (context: PhaseContext) => boolean;
}

interface PhaseContext {
  messageCount: number;
  extractedEmotions: string[];
  currentDraft?: FormulaDraft;
  refinementCount: number;
}

const transitions: PhaseTransition[] = [
  { from: 'greeting', to: 'story_invitation', condition: (ctx) => ctx.messageCount >= 2 },
  { from: 'story_invitation', to: 'active_listening', condition: (ctx) => ctx.messageCount >= 4 },
  { from: 'active_listening', to: 'emotion_extraction', condition: (ctx) => ctx.messageCount >= 6 },
  { from: 'emotion_extraction', to: 'note_suggestion', condition: (ctx) => ctx.extractedEmotions.length >= 2 },
  { from: 'note_suggestion', to: 'formula_drafting', condition: (ctx) => ctx.messageCount >= 10 },
  { from: 'formula_drafting', to: 'refinement', condition: (ctx) => ctx.currentDraft !== undefined },
  { from: 'refinement', to: 'refinement', condition: (ctx) => ctx.refinementCount < 3 },
  { from: 'refinement', to: 'finalization', condition: (ctx) => ctx.refinementCount >= 3 },
  { from: 'finalization', to: 'closing', condition: (ctx) => ctx.messageCount >= 15 },
];

export function getNextPhase(current: ConversationPhase, context: PhaseContext): ConversationPhase {
  const applicable = transitions.find(t => t.from === current && t.condition(context));
  return applicable?.to ?? current;
}
```

#### 4.2.3 Emotion-to-Fragrance Mapping

```typescript
// src/lib/ai/emotion-map.ts
interface EmotionMapping {
  emotions: string[];
  topNotes: NoteCategory[];
  heartNotes: NoteCategory[];
  baseNotes: NoteCategory[];
  traits: string[];
}

interface NoteCategory {
  category: string;
  intensity: 'light' | 'moderate' | 'strong';
  ingredients: string[];
}

const EMOTION_MAP: EmotionMapping[] = [
  {
    emotions: ['joy', 'happiness', 'delight', 'elation'],
    topNotes: [{ category: 'citrus', intensity: 'strong', ingredients: ['bergamot', 'lemon', 'grapefruit'] }],
    heartNotes: [{ category: 'floral', intensity: 'moderate', ingredients: ['rose', 'jasmine', 'ylang-ylang'] }],
    baseNotes: [{ category: 'musk', intensity: 'light', ingredients: ['white musk', 'ambrette'] }],
    traits: ['bright', 'uplifting', 'warm'],
  },
  {
    emotions: ['melancholy', 'nostalgia', 'sadness', 'longing'],
    topNotes: [{ category: 'green', intensity: 'moderate', ingredients: ['galbanum', 'fig leaf', 'violet leaf'] }],
    heartNotes: [{ category: 'floral', intensity: 'moderate', ingredients: ['iris', 'violet', 'lilac'] }],
    baseNotes: [{ category: 'woody', intensity: 'strong', ingredients: ['cedarwood', 'sandalwood', 'cashmeran'] }],
    traits: ['introspective', 'poetic', 'earthy'],
  },
  {
    emotions: ['passion', 'desire', 'love', 'romance'],
    topNotes: [{ category: 'spice', intensity: 'strong', ingredients: ['pink pepper', 'saffron', 'cinnamon'] }],
    heartNotes: [{ category: 'floral', intensity: 'strong', ingredients: ['rose absolute', 'jasmine', 'tuberose'] }],
    baseNotes: [{ category: 'amber', intensity: 'strong', ingredients: ['amber', 'vanilla', 'benzoin'] }],
    traits: ['sensual', 'intense', 'captivating'],
  },
  {
    emotions: ['peace', 'calm', 'serenity', 'tranquility'],
    topNotes: [{ category: 'aquatic', intensity: 'light', ingredients: ['sea salt', 'lily of the valley', 'cucumber'] }],
    heartNotes: [{ category: 'green', intensity: 'light', ingredients: ['green tea', 'bamboo', 'lotus'] }],
    baseNotes: [{ category: 'soft woody', intensity: 'light', ingredients: ['cedar', 'sandalwood', 'musk'] }],
    traits: ['serene', 'balanced', 'pure'],
  },
  {
    emotions: ['adventure', 'excitement', 'energy', 'boldness'],
    topNotes: [{ category: 'aromatic', intensity: 'strong', ingredients: ['bergamot', 'grapefruit', 'ginger'] }],
    heartNotes: [{ category: 'spicy', intensity: 'strong', ingredients: ['black pepper', 'cardamom', 'nutmeg'] }],
    baseNotes: [{ category: 'leather', intensity: 'strong', ingredients: ['leather', 'vetiver', 'patchouli'] }],
    traits: ['dynamic', 'courageous', 'free-spirited'],
  },
  {
    emotions: ['mystery', 'intrigue', 'curiosity', 'wonder'],
    topNotes: [{ category: 'aldehydic', intensity: 'moderate', ingredients: ['aldehydes', 'bergamot', 'petitgrain'] }],
    heartNotes: [{ category: 'oriental', intensity: 'strong', ingredients: ['frankincense', 'myrrh', 'opoponax'] }],
    baseNotes: [{ category: 'dark woody', intensity: 'strong', ingredients: ['oud', 'patchouli', 'labdanum'] }],
    traits: ['enigmatic', 'sophisticated', 'alluring'],
  },
];

export function mapEmotions(emotions: string[]): EmotionMapping {
  const matched = EMOTION_MAP.filter(m =>
    m.emotions.some(e => emotions.includes(e))
  );

  if (matched.length === 0) {
    // Default to balanced mapping
    return EMOTION_MAP[1]; // melancholy/nostalgia as default
  }

  // Merge multiple emotion mappings
  return {
    emotions: matched.flatMap(m => m.emotions),
    topNotes: mergeNoteCategories(matched.map(m => m.topNotes)),
    heartNotes: mergeNoteCategories(matched.map(m => m.heartNotes)),
    baseNotes: mergeNoteCategories(matched.map(m => m.baseNotes)),
    traits: [...new Set(matched.flatMap(m => m.traits))],
  };
}

function mergeNoteCategories(categories: NoteCategory[][]): NoteCategory[] {
  const merged = new Map<string, NoteCategory>();
  for (const group of categories) {
    for (const cat of group) {
      const existing = merged.get(cat.category);
      if (existing) {
        existing.ingredients.push(...cat.ingredients);
        existing.intensity = cat.intensity === 'strong' ? 'strong' : existing.intensity;
      } else {
        merged.set(cat.category, { ...cat, ingredients: [...cat.ingredients] });
      }
    }
  }
  return Array.from(merged.values()).map(cat => ({
    ...cat,
    ingredients: [...new Set(cat.ingredients)],
  }));
}
```

#### 4.2.4 Formula Generation Algorithm

```typescript
// src/lib/formula/generator.ts
import { db, schema } from '@/lib/db';
import { mapEmotions } from '@/lib/ai/emotion-map';
import { and, eq, inArray } from 'drizzle-orm';

interface FormulaRequest {
  emotions: string[];
  preferences?: {
    avoidNotes?: string[];
    preferredBase?: string;
    intensity?: 'light' | 'moderate' | 'strong';
  };
}

export async function generateFormula(request: FormulaRequest) {
  const emotionMapping = mapEmotions(request.emotions);

  // Fetch matching ingredients from database
  const topNoteIngredients = await findIngredientsByCategories(
    emotionMapping.topNotes.map(n => n.category)
  );
  const heartNoteIngredients = await findIngredientsByCategories(
    emotionMapping.heartNotes.map(n => n.category)
  );
  const baseNoteIngredients = await findIngredientsByCategories(
    emotionMapping.baseNotes.map(n => n.category)
  );

  // Apply IFRA constraints
  const constrainedTop = applyIFRAConstraints(topNoteIngredients, 'top');
  const constrainedHeart = applyIFRAConstraints(heartNoteIngredients, 'heart');
  const constrainedBase = applyIFRAConstraints(baseNoteIngredients, 'base');

  // Distribute percentages (guideline: 30% top, 40% heart, 30% base)
  const formula = {
    topNotes: distributePercentages(constrainedTop, 30),
    heartNotes: distributePercentages(constrainedHeart, 40),
    baseNotes: distributePercentages(constrainedBase, 30),
  };

  // Apply preferences
  if (request.preferences?.avoidNotes) {
    filterOutNotes(formula, request.preferences.avoidNotes);
  }

  // Validate the formula
  const validation = validateFormula(formula);
  if (!validation.valid) {
    throw new Error(`Formula validation failed: ${validation.errors.map(e => e.message).join(', ')}`);
  }

  return {
    formula,
    traits: emotionMapping.traits,
    summary: generateSummary(emotionMapping, formula),
  };
}

async function findIngredientsByCategories(categories: string[]) {
  return db.select().from(schema.ingredients)
    .where(and(
      inArray(schema.ingredients.category, categories),
      eq(schema.ingredients.inStock, true)
    ));
}

function applyIFRAConstraints(ingredients: any[], group: string): any[] {
  return ingredients.filter(ing => {
    if (!ing.maxUsagePercent) return true;
    // Group-based max limits per IFRA
    const groupMax = group === 'top' ? 40 : group === 'heart' ? 50 : 60;
    return parseFloat(ing.maxUsagePercent) <= groupMax;
  });
}

function distributePercentages(ingredients: any[], groupPercentage: number): any[] {
  if (ingredients.length === 0) return [];

  // Select 2-4 ingredients per group
  const count = Math.min(ingredients.length, 2 + Math.floor(Math.random() * 3));

  // Prioritize by diversity of scent profiles
  const selected = selectDiverseIngredients(ingredients, count);

  // Distribute percentage among selected ingredients
  let remaining = groupPercentage;
  return selected.map((ing, index) => {
    if (index === selected.length - 1) {
      return { ingredientId: ing.id, ingredientName: ing.name, percentage: remaining };
    }
    const pct = Math.min(
      Math.floor(Math.random() * (remaining - selected.length + index) + 1),
      remaining - (selected.length - index - 1)
    );
    remaining -= pct;
    return { ingredientId: ing.id, ingredientName: ing.name, percentage: pct };
  });
}

function selectDiverseIngredients(ingredients: any[], count: number): any[] {
  // Group by sub-category and pick one from each if possible
  const grouped = new Map<string, any[]>();
  for (const ing of ingredients) {
    const key = ing.subCategory || ing.category;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(ing);
  }

  const selected: any[] = [];
  const keys = [...grouped.keys()].sort(() => Math.random() - 0.5);
  for (const key of keys) {
    if (selected.length >= count) break;
    const group = grouped.get(key)!;
    selected.push(group[Math.floor(Math.random() * group.length)]);
  }

  // Fill remaining with random
  while (selected.length < count && ingredients.length > 0) {
    const pick = ingredients[Math.floor(Math.random() * ingredients.length)];
    if (!selected.find(s => s.id === pick.id)) {
      selected.push(pick);
    }
  }

  return selected;
}
```

#### 4.2.5 Ingredient Database

The ingredient database contains 200+ ingredients seeded in Phase 0. Each ingredient includes:

- **Name:** Common name (e.g., "Bergamot")
- **Category:** top, heart, base
- **Sub-category:** citrus, floral, woody, spice, green, aquatic, oriental, leather, musk, amber, aromatic, aldehydic
- **Description:** 2-3 sentence sensory description
- **Scent profile:** Array of descriptors (bright, warm, spicy, etc.)
- **IFRA category:** For compliance limits
- **Max usage percent:** IFRA-restricted maximum
- **Natural/synthetic:** Boolean flag
- **Price per gram:** For cost calculation
- **Stock status:** Availability flag

### 4.3 Safety & Moderation Layer

```typescript
// src/lib/ai/moderation.ts
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ModerationResult {
  flagged: boolean;
  categories: string[];
  scores: Record<string, number>;
}

export async function moderateContent(content: string): Promise<ModerationResult> {
  const response = await openai.moderations.create({ input: content });
  const result = response.results[0];

  return {
    flagged: result.flagged,
    categories: Object.entries(result.categories)
      .filter(([, flagged]) => flagged)
      .map(([category]) => category),
    scores: result.category_scores as Record<string, number>,
  };
}

export function isContentSafe(result: ModerationResult): boolean {
  if (!result.flagged) return true;
  // Allow very low scores (false positives)
  const threshold = 0.8;
  return Object.values(result.scores).every(score => score < threshold);
}
```

### 4.4 Conversation Persistence

- Auto-save after every message exchange (stored in `conversations` table).
- Auto-save trigger: 2 seconds after last activity (debounced).
- Resume: `GET /api/conversations/:id` returns full message history.
- History: user can view past conversations from dashboard.
- TTL for incomplete conversations: 30 days since last activity.
- Export: user can download their conversation as JSON/Markdown.

---

## 5. Phase 3: Customer Portal (Months 4-6)

### 5.1 Dashboard

#### 5.1.1 Welcome State

**New User:**
- "Welcome to Historia! Let's create your first fragrance."
- CTA card: "Start Your Story" with illustration.
- Quick tips: "Share a memory", "Be descriptive", "Let Rasa guide you".

**Returning User:**
- Personalized greeting with name.
- Contextual status card: "Your [Formula Name] is in maceration (14 days remaining)".
- If no active orders: "Create a new fragrance" CTA.
- Recent activity timeline (last 5 actions).

#### 5.1.2 Dashboard Widgets

- **Stats Bar:** Total stories, completed formulas, active orders, delivered orders.
- **Recent Stories:** Last 5 stories with status badges.
- **Active Orders:** List of in-progress orders with progress bar.
- **Quick Actions:** "New Story", "Reorder", "Gift a Formula", "Refer Friend".
- **Collection Preview:** 3 featured collection products (optional purchase).

### 5.2 Story Management

#### 5.2.1 Story List (`/dashboard/stories`)
- Table view: name, date, status (draft/completed/ordered), actions.
- Search by name.
- Sort by date, status.
- Empty state: "No stories yet. Start your first conversation."

#### 5.2.2 Story Detail (`/dashboard/stories/[id]`)
- Read-only conversation transcript.
- Formula display (pyramid visualization).
- Status: draft → completed → ordered.
- Actions: "Resume Conversation" (if draft), "Order This Formula" (if completed), "View Order" (if ordered).

#### 5.2.3 Resume Conversation
- Loads conversation from `conversations` table.
- Re-renders full message history.
- Rasa re-engages at the current phase.
- If conversation was closed, create a new conversation based on the existing formula draft.

### 5.3 Order Management

#### 5.3.1 Order List (`/dashboard/orders`)
- Card layout: order number, formula name, status, date, total.
- Status badge with color coding.
- Filter by status.
- Sort by date.

#### 5.3.2 Order Detail (`/dashboard/orders/[id]`)
- Order timeline (see OrderTimeline organism).
- Order summary: formula, size, quantity, engraving, gift details.
- Shipping address.
- Payment method + status.
- Tracking information (if shipped) with link to carrier.
- Actions: "Cancel Order" (if within cancellation window), "Contact Support".

#### 5.3.3 Order Timeline Detail

| Status | Duration | Description | Notification |
|---|---|---|---|
| Pending | Instant | Order placed, awaiting confirmation | Email confirmation |
| Confirmed | < 1 hour | Payment verified, order confirmed | Email confirmation |
| Story Reviewed | 1-2 hours | Rasa reviews your story notes | - |
| Formula Blending | 24-48 hours | AI blending your custom formula | - |
| Formula Approved | Instant | Formula finalized and approved | - |
| Ingredient Sourcing | 2-5 days | Sourcing ingredients for your blend | - |
| Maceration | 14-21 days | Ingredients resting and maturing | Weekly update |
| Quality Control | 1-2 days | Expert QC check | - |
| Bottling | 1 day | Hand-bottling your perfume | - |
| Labeling | 1 day | Custom label application | - |
| Packaging | 1 day | Gift packaging | - |
| Shipped | 3-7 days | On its way to you | Tracking email |
| Delivered | - | Package delivered | Delivery confirmation |

### 5.4 Bottle Builder

A 3D visualization tool for customizing the perfume bottle.

#### 5.4.1 Options

| Option | Choices | Price Impact |
|---|---|---|
| Size | 30ml / 50ml / 100ml | Included in base |
| Bottle Color | Clear, Amber, Cobalt, Rose | No extra charge |
| Cap Style | Standard Wood / Gold Metal / Black Matte | +$0 / +$15 / +$10 |
| Label Style | Minimal / Vintage / Modern | No extra charge |
| Engraving | Text (max 30 chars) | +$15 |
| Gift Wrap | Standard / Premium / None | +$0 / +$12 / $0 |

#### 5.4.2 Implementation

- Use `<model-viewer>` web component (Google's `<model-viewer>`) for 3D rendering.
- GLTF/GLB models for each bottle shape.
- Color tinting via CSS `filter` or Three.js material swapping.
- Engraving preview via canvas text overlay on the 3D viewport.
- Live price update as options change.
- Responsive: 3D viewer full width on mobile, 50% on desktop.

### 5.5 Checkout Flow

#### 5.5.1 Multi-Step Checkout

See `CheckoutForm` organism in the component library (Section 4.5).

#### 5.5.2 Address Management

- Auto-fill from saved addresses (stored in `users.addresses` JSONB).
- "Save this address" toggle.
- Address validation (Indonesian 5-digit postal codes via RajaOngkir/Biteship API).
- Province/city/district/subdistrict cascading dropdown (data from RajaOngkir API).
- Indonesian address format: Province → City → District → Subdistrict → RT/RW → Postal code.

#### 5.5.3 Payment Integration

See Section 6.1 for full payment gateway details.

#### 5.5.4 Gift Options

- Expandable section in Step 1.
- Gift recipient name field.
- Personal message (max 200 chars).
- Gift wrap selector (Standard/Premium).
- Delivery date picker (for future-dated delivery).

#### 5.5.5 Order Confirmation

- Order number displayed prominently.
- Formula name + story summary.
- Estimated delivery date.
- "Track Order" button linking to order detail.
- "Create Another" button linking to new story.
- Email confirmation sent.

### 5.6 Profile & Settings

#### 5.6.1 Profile (`/dashboard/settings/profile`)
- Avatar upload (crop, 1:1, max 2MB).
- Name, email (read-only), phone.
- Bio (max 200 chars).
- Save button.

#### 5.6.2 Addresses (`/dashboard/settings/addresses`)
- List of saved addresses.
- Add/edit/delete address.
- Set default address.

#### 5.6.3 Payment Methods (`/dashboard/settings/payments`)
- List of saved payment methods (tokenized, last 4 digits only).
- Add new payment method (redirect to gateway).
- Remove payment method.
- Set default.

#### 5.6.4 Notifications (`/dashboard/settings/notifications`)
- Email notifications: order updates (on/off), marketing (on/off), newsletter (on/off).
- SMS notifications: shipping updates (on/off).

#### 5.6.5 Rewards (`/dashboard/settings/rewards`)
- Points balance.
- Points history (earned/spent).
- How to earn: "Share a story = 50pts", "Refer a friend = 200pts", "Purchase = 1pt per $1".
- Redeem: "50pts = $5 off", "100pts = $12 off".

#### 5.6.6 Referrals (`/dashboard/settings/referrals`)
- Referral code (unique per user).
- Share buttons: WhatsApp, Email, Copy Link.
- Referral history: who signed up, rewards earned.
- Ambassador program info.

#### 5.6.7 Membership (`/dashboard/settings/membership`)
- Current tier display (Classic or Atelier).
- Benefits list for each tier.
- Upgrade CTA (if Classic).
- Atelier benefits: free shipping, early access, exclusive events, 10% off all orders.

### 5.7 Wishlist & Saved Formulas

- Save formula to wishlist from formula detail page.
- View wishlist at `/dashboard/wishlist`.
- Share wishlist (public link with token).
- Add to cart from wishlist.
- Remove from wishlist.

---

## 6. Phase 4: Commerce & CMS (Months 5-8)

### 6.1 Payment Gateway Integration (Midtrans/Xendit)

#### 6.1.1 Supported Payment Methods

| Method | Type | Description |
|---|---|---|
| QRIS | QR Code | QRIS QR code generation, scan & pay |
| Virtual Account | VA | BCA, Mandiri, BNI, BRI, Permata |
| Credit Card | CC | Visa, Mastercard, JCB (via Midtrans) |
| E-Wallet | Wallet | GoPay, OVO, DANA, LinkAja, ShopeePay |
| Bank Transfer | Transfer | Manual transfer, confirmation required |

#### 6.1.2 Midtrans Integration

```typescript
// src/lib/payment/midtrans.ts
import Midtrans from 'midtrans-client';

const snap = new Midtrans.Snap({
  isProduction: process.env.NODE_ENV === 'production',
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
  clientKey: process.env.MIDTRANS_CLIENT_KEY!,
});

interface CreateTransactionParams {
  orderId: string;
  amount: number;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
}

export async function createTransaction(params: CreateTransactionParams) {
  const transaction = await snap.createTransaction({
    transaction_details: {
      order_id: params.orderId,
      gross_amount: params.amount,
    },
    customer_details: {
      first_name: params.customer.name,
      email: params.customer.email,
      phone: params.customer.phone,
    },
    item_details: params.items,
  });

  return {
    token: transaction.token,
    redirectUrl: transaction.redirect_url,
  };
}

export async function checkTransactionStatus(orderId: string) {
  const status = await snap.transaction.status(orderId);
  return {
    transactionId: status.transaction_id,
    status: status.transaction_status,
    settlementTime: status.settlement_time,
    paymentMethod: status.payment_type,
  };
}
```

#### 6.1.3 Webhook Handler

```typescript
// src/app/api/webhooks/payment/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db, schema } from '@/lib/db';
import { eq } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const signature = request.headers.get('x-midtrans-signature');

  // Verify signature
  const isValid = verifyMidtransSignature(body, signature);
  if (!isValid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const { order_id, transaction_status, transaction_id, payment_type } = body;

  // Update order status based on payment status
  const paymentStatus = mapMidtransStatus(transaction_status);
  await db.update(schema.payments)
    .set({
      status: paymentStatus,
      transactionId: transaction_id,
      gatewayResponse: body,
      paidAt: paymentStatus === 'settlement' ? new Date() : undefined,
    })
    .where(eq(schema.payments.orderId, order_id));

  // If payment successful, update order status
  if (paymentStatus === 'settlement') {
    await db.update(schema.orders)
      .set({ status: 'confirmed' })
      .where(eq(schema.orders.id, order_id));

    // Trigger fulfillment pipeline
    await triggerFulfillment(order_id);
  }

  return NextResponse.json({ ok: true });
}

function mapMidtransStatus(status: string): string {
  const map: Record<string, string> = {
    capture: 'settlement',
    settlement: 'settlement',
    pending: 'pending',
    deny: 'failed',
    cancel: 'failed',
    expire: 'expired',
    refund: 'refund',
    partial_refund: 'refund',
  };
  return map[status] || 'pending';
}
```

### 6.2 Order Fulfillment Pipeline

#### 6.2.1 12-Step Lifecycle

The order progresses through 12 statuses (see OrderTimeline in Component Library section 4.6.2).

#### 6.2.2 Production Queue

```typescript
// src/services/fulfillment.ts
import { db, schema } from '@/lib/db';
import { eq } from 'drizzle-orm';

export class FulfillmentService {
  async processOrder(orderId: string) {
    // Update order to production status
    await this.updateStatus(orderId, 'story_reviewed');

    // Trigger formula blending (async)
    await this.queueFormulaBlending(orderId);

    // Schedule maceration completion check
    await this.scheduleMacerationCheck(orderId, 14); // 14 days default
  }

  private async queueFormulaBlending(orderId: string) {
    // Add to background job queue (Bull/BullMQ)
    await bullQueue.add('formula-blending', { orderId }, {
      delay: 1000 * 60 * 60 * 2, // 2 hours delay for story review
    });
  }

  private async scheduleMacerationCheck(orderId: string, days: number) {
    await bullQueue.add('maceration-check', { orderId }, {
      delay: 1000 * 60 * 60 * 24 * days,
    });
  }

  async updateStatus(orderId: string, status: string) {
    const validTransitions: Record<string, string[]> = {
      pending: ['confirmed', 'cancelled'],
      confirmed: ['story_reviewed', 'cancelled'],
      story_reviewed: ['formula_blending'],
      formula_blending: ['formula_approved'],
      formula_approved: ['ingredient_sourcing'],
      ingredient_sourcing: ['maceration'],
      maceration: ['quality_control'],
      quality_control: ['bottling'],
      bottling: ['labeling'],
      labeling: ['packaging'],
      packaging: ['shipped'],
      shipped: ['delivered'],
      delivered: [],
      cancelled: [],
    };

    const order = await db.query.orders.findFirst({
      where: eq(schema.orders.id, orderId),
    });

    if (!order) throw new Error('Order not found');
    if (!validTransitions[order.status]?.includes(status)) {
      throw new Error(`Invalid transition from ${order.status} to ${status}`);
    }

    await db.update(schema.orders)
      .set({ status: status as any, updatedAt: new Date() })
      .where(eq(schema.orders.id, orderId));

    // Send notification
    await this.sendStatusNotification(orderId, status);
  }

  private async sendStatusNotification(orderId: string, status: string) {
    const order = await db.query.orders.findFirst({
      where: eq(schema.orders.id, orderId),
      with: { user: true },
    });

    if (!order) return;

    const templates: Record<string, { subject: string; message: string }> = {
      confirmed: { subject: 'Order Confirmed', message: 'Your order has been confirmed.' },
      shipped: { subject: 'Order Shipped!', message: `Tracking: ${order.trackingNumber}` },
      delivered: { subject: 'Delivered!', message: 'Your perfume has arrived. Enjoy!' },
    };

    const template = templates[status];
    if (template) {
      // Send email via SendGrid/Resend
      await emailService.send({
        to: order.user.email,
        subject: template.subject,
        text: template.message,
      });
    }
  }
}
```

### 6.3 Shipping Integration (JNE/Sicepat)

```typescript
// src/lib/shipping/indonesia.ts
interface ShippingRate {
  courier: string;
  service: string;
  cost: number;
  estimatedDays: string;
}

interface ShippingAddress {
  city: string;
  province: string;
  postalCode: string;
}

export async function getShippingRates(
  destination: ShippingAddress,
  weight: number, // in grams
  courier: string = 'jne:sicepat'
): Promise<ShippingRate[]> {
  // Integrate with RajaOngkir API (primary) or Biteship API (fallback)
  const response = await fetch(`${process.env.RAJAONGKIR_URL}/cost`, {
    method: 'POST',
    headers: {
      key: process.env.RAJAONGKIR_API_KEY!,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      origin: process.env.SHIPPING_ORIGIN_CITY!, // Jakarta
      destination: destination.city,
      weight: weight.toString(),
      courier,
    }),
  });

  const data = await response.json();
  return data.rajaongkir.results.flatMap((result: any) =>
    result.costs.map((cost: any) => ({
      courier: result.code,
      service: cost.service,
      cost: cost.cost[0].value,
      estimatedDays: cost.cost[0].etd,
    }))
  );
}

export async function generateShippingLabel(
  orderId: string,
  courier: string,
  service: string
): Promise<string> {
  // Generate AWB (Air Waybill) and label URL
  const response = await fetch(`${process.env.SHIPPING_API_URL}/waybill`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.SHIPPING_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      order_id: orderId,
      courier,
      service,
      // Shipping details from order
    }),
  });

  const data = await response.json();
  return data.label_url; // URL to printable label PDF
}
```

### 6.4 CMS (Content Management System)

The CMS is accessed at `/admin/` and provides full CRUD for all content types.

#### 6.4.1 CMS Dashboard (`/admin`)
- Stats widgets: total orders, revenue (monthly), active users, pending orders.
- Recent orders list (last 10).
- Quick actions: "New Article", "New Product", "View Orders".

#### 6.4.2 Articles Management (`/admin/articles`)
- Table: title, author, category, status (draft/published), date.
- Create/edit: title, slug (auto-generated), content (rich text editor — TipTap/Plate), cover image upload, category, tags, SEO metadata.
- Publishing: save draft, preview, publish, unpublish.

#### 6.4.3 Products Management (`/admin/products`)
- Table: name, price, stock, status, collection.
- Create/edit: name, slug, description, price, images (gallery), category, stock quantity, IFRA data, published toggle.
- Inventory tracking: stock in/out, low stock alerts.

#### 6.4.4 Collections Management (`/admin/collections`)
- Table: name, slug, product count, status.
- Create/edit: name, description, cover image, products (drag to reorder), published toggle.

#### 6.4.5 Ingredients Management (`/admin/ingredients`)
- Table: name, category, sub-category, in-stock, IFRA category.
- Create/edit: all ingredient fields, stock toggle.
- Bulk import: CSV/JSON upload for large ingredient sets.

#### 6.4.6 Orders Management (`/admin/orders`)
- Table (sortable, filterable): order number, customer, status, total, date.
- Detail view: full order info, timeline, update status dropdown, tracking input.
- Status update with audit log.
- Cancel order with reason.

#### 6.4.7 Users Management (`/admin/users`)
- Table: name, email, role, order count, registration date.
- Detail view: user info, order history, activity log.
- Role management: promote to admin, suspend user.
- Impersonation: login as user (with audit log).

#### 6.4.8 Media Library (`/admin/media`)
- Grid view of all uploaded images.
- Upload (drag & drop, multiple files).
- Image optimization (WebP conversion, resize options).
- Usage tracking (which articles/products use this image).

#### 6.4.9 Analytics (`/admin/analytics`)
- Revenue chart (daily/weekly/monthly).
- Order funnel (visit → story → formula → checkout → purchase).
- Top formulas by popularity.
- User growth chart.
- Export to CSV.

#### 6.4.10 Settings (`/admin/settings`)
- Site name, description, logo, favicon.
- Social media links.
- Shipping settings (origin city, default courier).
- Tax settings (PPN 11% percentage, NPWP number, E-Faktur settings).
- Email settings (SMTP configuration).
- Maintenance mode toggle.

### 6.5 Background Jobs

#### 6.5.1 Job Queue Setup

```typescript
// src/lib/queue/index.ts
import Bull from 'bull';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL!);
const queueOptions = { redis: { host: redis.options.host, port: redis.options.port } };

// Define queues
export const emailQueue = new Bull('email', queueOptions);
export const formulaQueue = new Bull('formula-generation', queueOptions);
export const orderQueue = new Bull('order-processing', queueOptions);
export const reportQueue = new Bull('report-generation', queueOptions);
export const webhookQueue = new Bull('webhook-delivery', queueOptions);

// Processors
emailQueue.process(async (job) => {
  const { to, subject, template, data } = job.data;
  await emailService.send({ to, subject, template, data });
});

orderQueue.process(async (job) => {
  const { orderId, action } = job.data;
  const fulfillment = new FulfillmentService();
  switch (action) {
    case 'process':
      await fulfillment.processOrder(orderId);
      break;
    case 'update-status':
      await fulfillment.updateStatus(orderId, job.data.status);
      break;
  }
});
```

#### 6.5.2 Job Types

| Job | Queue | Priority | Description |
|---|---|---|---|
| Send welcome email | `email` | High | After registration |
| Send order confirmation | `email` | High | After payment |
| Send shipping notification | `email` | High | When shipped |
| Send weekly newsletter | `email` | Low | Batch job |
| Send WhatsApp confirmation | `whatsapp` | High | Order confirmation via WhatsApp |
| Send WhatsApp tracking | `whatsapp` | High | Shipping update via WhatsApp |
| Send WhatsApp maceration update | `whatsapp` | Low | Weekly maceration progress |
| Generate formula | `formula` | High | After story completion |
| Process order | `order` | High | After payment confirmation |
| Maceration check | `order` | Low | 14-21 day delay |
| Generate sales report | `report` | Low | Daily at midnight |
| Generate inventory report | `report` | Low | Weekly |
| Retry webhook delivery | `webhook` | Medium | 3 retries with backoff |

### 6.6 Webhook Handlers

#### 6.6.1 Registered Webhooks

| Event | Source | Destination | Payload |
|---|---|---|---|
| `payment.success` | Midtrans/Xendit | `/api/webhooks/payment` | Transaction ID, status, amount |
| `payment.pending` | Midtrans/Xendit | `/api/webhooks/payment` | Transaction ID, status, pending reason |
| `payment.failed` | Midtrans/Xendit | `/api/webhooks/payment` | Transaction ID, failure reason |
| `shipping.status` | JNE/J&T/Sicepat | `/api/webhooks/shipping` | AWB, status, location |
| `whatsapp.delivery` | WhatsApp | `/api/webhooks/whatsapp` | Message ID, status, timestamp |
| `email.bounce` | SendGrid/Resend | `/api/webhooks/email` | Email, reason, timestamp |

#### 6.6.2 Webhook Security

- Signature verification using HMAC-SHA256 with shared secret.
- IP whitelist for known webhook sources.
- Payload size limit (1MB).
- Rate limit: 10 requests per second per source.
- Retry: 3 attempts with exponential backoff (10s, 60s, 300s).
- Dead letter queue after 3 failures.

---

## 7. Phase 5: Launch Prep (Months 7-9)

### 7.1 Performance Optimization

#### 7.1.1 Lighthouse Score Targets

| Category | Target | Current Baseline |
|---|---|---|
| Performance | 95+ | 85 (estimated) |
| Accessibility | 100 | 95 (estimated) |
| Best Practices | 95+ | 90 (estimated) |
| SEO | 100 | 90 (estimated) |

#### 7.1.2 Optimization Strategy

- **LCP Optimization:**
  - Preload hero image with `priority` on `next/image`.
  - Server-render above-the-fold content.
  - Minimize CSS blocking (inline critical CSS, defer non-critical).
  - Optimize webfont loading (`display: swap`, preload woff2).

- **CLS Optimization:**
  - Explicit aspect ratio on all images.
  - Reserve space for dynamic content (skeleton components).
  - Avoid layout shifts from ads/embeds.
  - Font swap prevents layout shift from FOUT.

- **FID/INP Optimization:**
  - Defer non-critical JavaScript.
  - Code splitting with Next.js dynamic imports.
  - Reduce main thread work (optimize third-party scripts).
  - Lazy load below-the-fold components.

- **Bundle Size:**
  - Analyze with `@next/bundle-analyzer`.
  - Set budget: initial JS < 200KB, initial CSS < 50KB.
  - Dynamic import for heavy components (MDX editor, 3D viewer).
  - Tree-shake unused icon imports (use `lucide-react` dynamic imports).

#### 7.1.3 Bundle Analysis

```typescript
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // ... config
});
```

#### 7.1.4 Caching Strategy

| Asset Type | Cache Duration | Strategy |
|---|---|---|
| Static images (public/) | 1 year | `Cache-Control: public, max-age=31536000, immutable` |
| Next.js static chunks | 1 year | Built-in (content hash in filename) |
| API responses (GET) | 1 minute (browser) / 5 minutes (CDN) | `stale-while-revalidate` |
| API responses (formulas) | 5 minutes | ISR (Incremental Static Regeneration) |
| Journal pages | 10 minutes | ISR |
| Landing page | 1 hour | ISR |

### 7.2 SEO Finalization

- Structured data for Organization, Article, Product, FAQ, BreadcrumbList.
- Sitemap submitted to Google Search Console, Bing Webmaster Tools.
- Robots.txt blocks admin, API, auth paths.
- Canonical URLs on all pages.
- OG images for every page (dynamically generated with `@vercel/og` or `satori`).
- Meta descriptions for all pages.
- alt text on all images.
- Heading hierarchy verified (one h1 per page, logical h2-h3 nesting).
- Internal linking strategy (related articles, recommended formulas).

### 7.3 Security Audit

#### 7.3.1 Audit Checklist

| Item | Tool/Method | Pass Criteria |
|---|---|---|
| Dependency vulnerabilities | `npm audit`, Snyk | Zero critical, zero high |
| XSS vector scan | ZAP, Burp Suite | No reflected or stored XSS |
| CSRF validation | Manual | Token on all state-changing endpoints |
| SQL injection | Manual fuzzing | No injection possible |
| Auth flow review | Manual | Token expiry, refresh, rate limiting correct |
| CORS configuration | Manual | Only allowed origins whitelisted |
| Rate limiting | Verification | API endpoints rate limited per IP and user |
| HTTPS enforcement | SSL Labs | A+ rating |
| Security headers | Mozilla Observatory | A+ rating |
| Cookie security | Manual | `HttpOnly`, `Secure`, `SameSite=Lax` |
| API key exposure | GitLeaks, manual | No keys in codebase |

#### 7.3.2 Security Headers

```typescript
// next.config.js
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: "default-src 'self'; img-src 'self' https: data:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https: wss:;" },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      ],
    },
  ];
},
```

### 7.4 Load Testing

#### 7.4.1 k6 Test Scenarios

| Scenario | Target Concurrent Users | Target Duration | SLA |
|---|---|---|---|
| Conversation endpoint | 100 users | 5 minutes | p95 < 5s |
| Checkout flow | 50 users | 3 minutes | p95 < 3s |
| Formula generation | 20 users | 3 minutes | p95 < 8s |
| API endpoints (read) | 1000 req/min | 5 minutes | p95 < 500ms |
| Landing page (static) | 500 concurrent | 3 minutes | p95 < 2s |

#### 7.4.2 Results Baseline

All load tests must pass before launch. Test results are documented in `docs/load-test-results.md`.

### 7.5 Accessibility Audit

- Full axe-core scan on every page (automated in CI).
- Manual keyboard audit: Tab through every interactive element on every page.
- Screen reader audit: NVDA (Windows) and VoiceOver (macOS).
- Color contrast verification (automated with axe-core, manual check for brand colors).
- Focus management verification on modals, drawers, dropdowns.
- Reduced motion verification (set `prefers-reduced-motion: reduce` and verify animations disabled).

### 7.6 Beta Testing

#### 7.6.1 Beta Program

- **Recruitment:** 100 beta testers via email list, social media, and influencer outreach.
- **Duration:** 4 weeks.
- **Compensation:** Free 50ml bottle after completing feedback survey.
- **Communication:** Dedicated Discord/Slack channel, weekly update emails.

#### 7.6.2 Feedback Collection

- In-app feedback widget (after story completion, after checkout, in dashboard).
- Structured survey (end of beta): NPS, satisfaction, bugs, feature requests.
- Bug tracking: Testers submit via in-app form → GitHub Issues.

#### 7.6.3 Success Metrics

| Metric | Target |
|---|---|
| Story completion rate | > 60% |
| Story-to-formula conversion | > 40% |
| Formula-to-checkout conversion | > 30% |
| NPS Score | > 40 |
| Bug reports | < 50 (critical < 5) |

### 7.7 Soft Launch

- **Duration:** 2 weeks.
- **Marketing:** Limited social media, no paid ads.
- **Traffic target:** 500-1000 visitors/day.
- **Order target:** 20-50 orders in soft launch period.
- **Monitoring:** All systems monitored 24/7, on-call rotation active.
- **Rollback criteria:** Any P0 incident → rollback immediately.

---

## 8. Phase 6: Growth (Months 9-12)

### 8.1 Membership (Atelier Tier)

#### 8.1.1 Benefits

| Benefit | Classic (Free) | Atelier ($29/month) |
|---|---|---|
| Story creation | Unlimited | Unlimited |
| Formula storage | 5 saved | Unlimited |
| Orders | Standard pricing | 10% off all orders |
| Shipping | Standard rates | Free shipping (domestic) |
| Early access | No | Yes (limited editions, new features) |
| Exclusive events | No | Virtual events, workshops |
| Birthday gift | No | Free 10ml travel spray |
| Rewards multiplier | 1x points | 2x points |

#### 8.1.2 Subscription Management

- Stripe/Midtrans recurring payment integration.
- Upgrade/downgrade at any time.
- Prorated billing on plan changes.
- Cancel anytime (access continues until end of billing period).
- Grace period: 7 days after failed payment.

### 8.2 Referral Program

- Unique referral code per user.
- Rewards: referrer gets 200 points ($20 value), referee gets 100 points ($10 value).
- Ambassador program: top referrers get free products, exclusive access.
- Referral dashboard: track referrals, rewards earned, payout history.

### 8.3 Limited Editions

**4 limited edition releases per year:**

| Edition | Season | Volume | Strategy |
|---|---|---|---|
| Spring Awakening | March | 500 bottles | Floral, fresh marketing angle |
| Summer Solstice | June | 500 bottles | Tropical, vacation theme |
| Autumn Embers | September | 750 bottles | Woody, cozy narrative |
| Winter Noir | December | 1000 bottles | Luxury gift focus |

Each limited edition includes:
- Pre-defined formula (no customization).
- Special packaging.
- Marketing campaign (email, social, influencer).
- Countdown timer on website.

### 8.4 Wedding/Events

- Custom packages: bride + groom + bridal party (3-10 bottles).
- Bulk ordering: 10+ bottles, 15% discount.
- Coordination: dedicated event coordinator, timeline planning.
- Sampling: discovery sets for bride/groom to choose scents.
- Minimum order: 3 bottles.
- Lead time: 8-12 weeks.

### 8.5 Discovery Set

- 5 x 2ml sample set.
- Curated selection based on user's story/emotions.
- Free shipping (domestic).
- Full bottle purchase upsell (discount code included in box).
- Price: $25 (redeemable against full bottle purchase).

### 8.6 PWA (Progressive Web App)

#### 8.6.1 Service Worker

```typescript
// public/sw.js
const CACHE_NAME = 'historia-v1';

// Install: pre-cache critical assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        '/',
        '/offline',
        '/manifest.json',
        '/fonts/IvyPresto.woff2',
        '/fonts/inter.woff2',
      ]);
    })
  );
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

// Fetch: network first, fallback to cache
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/api/')) {
    // API requests: network only
    return;
  }

  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request))
      .then(response => response || caches.match('/offline'))
  );
});
```

#### 8.6.2 Manifest

```json
{
  "name": "Historia Perfumery",
  "short_name": "Historia",
  "description": "AI-crafted custom fragrances from your story",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#F6F2EC",
  "theme_color": "#1D1D1B",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

#### 8.6.3 Install Prompt

- Custom install banner (not default browser prompt).
- Shown after 2 visits or 1 minute of engagement.
- Dismissed: store in localStorage, never show again.

#### 8.6.4 Push Notifications

- Order updates: "Your perfume has shipped!"
- Limited edition drops: "The Autumn Embers collection is here."
- Story reminders: "Rasa is waiting to hear more of your story."

### 8.7 International Expansion

#### 8.7.1 i18n Strategy

- Initial markets: Indonesia, Singapore, Malaysia (Phase 6).
- Expansion markets: United States, United Kingdom, Australia (Phase 7+, post-12 months).
- i18n framework: `next-intl` or `react-i18next`.
- Language files: `en.json`, `id.json`.
- Default locale: `id-ID` (Indonesian).
- Date format: DD/MM/YYYY.
- Currency: IDR (Rp) with Indonesian formatting (period for thousands, comma for decimals).
- Number formatting: 1.500.000,50 (Indonesian standard).
- RTL support: Not required (Indonesian uses Latin script).
- Translations managed via Crowdin or Lokalise for team collaboration.
- All UI text, validation messages, error messages, and placeholders in Indonesian.

#### 8.7.2 Multi-Currency

| Currency | Regions | Exchange Rate Source |
|---|---|---|
| IDR | Indonesia | Fixed rate (updated daily) |
| SGD | Singapore | Real-time API |
| MYR | Malaysia | Real-time API |
| USD | United States | Real-time API |
| GBP | United Kingdom | Real-time API |
| AUD | Australia | Real-time API |

#### 8.7.3 Regional Shipping

- Shipping carriers per region:
  - Indonesia: JNE, Sicepat, GoSend
  - Singapore: SingPost
  - Malaysia: Pos Malaysia
  - US/UK/AU: DHL, FedEx
- Customs handling: duties calculated at checkout (DDP where possible).

---

## 9. Deployment Architecture

### 9.1 Production Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      Vercel (Edge)                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │ Next.js  │  │ Edge     │  │ ISR      │  │ Web      │    │
│  │ Frontend │  │ Functions │  │ Cache    │  │ Analytics│    │
│  └────┬─────┘  └──────────┘  └──────────┘  └──────────┘    │
└───────┼─────────────────────────────────────────────────────┘
        │ HTTPS (CDN: Cloudflare / Google Cloud CDN)
┌───────┼─────────────────────────────────────────────────────┐
│       │    Google Cloud Run / AWS ECS (Jakarta region)       │
│  ┌────┴─────┐  ┌──────────┐  ┌──────────┐  ┌────────────┐  │
│  │ Node.js  │  │  Bull    │  │ WebSocket│  │ Background │  │
│  │ API      │  │  Queue   │  │ Server   │  │ Jobs       │  │
│  └────┬─────┘  └──────────┘  └──────────┘  └────────────┘  │
└───────┼─────────────────────────────────────────────────────┘
        │
┌───────┼─────────────────────────────────────────────────────┐
│       │      Data Layer (Jakarta / Singapore region)         │
│  ┌────┴─────┐  ┌──────────┐  ┌──────────┐  ┌────────────┐  │
│  │PostgreSQL│  │  Redis   │  │  Object  │  │  Google    │  │
│  │ (Cloud   │  │(Memory-  │  │  Storage │  │  Cloud CDN │  │
│  │ SQL/RDS) │  │ store)   │  │ (GCS/S3) │  │ / Cloudfl. │  │
│  └──────────┘  └──────────┘  └──────────┘  └────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### 9.2 Component Specifications

| Component | Platform | Spec | Scaling | Cost (est.) |
|---|---|---|---|---|---|
| Frontend | Vercel Pro | Next.js 14, ISR, Edge Functions | Auto-scaling, global edge | $200-500/mo |
| API Server | Google Cloud Run / AWS ECS (Jakarta region) | Node.js, 2 vCPU, 4GB RAM | Horizontal, 2-10 instances | $300-800/mo |
| Database | Google Cloud SQL / AWS RDS (Jakarta region) | PostgreSQL 16, 4GB RAM, 100GB SSD | Multi-AZ, read replicas | $200-500/mo |
| Cache | Google Cloud Memorystore / ElastiCache (Jakarta region) | Redis 7, 2GB | Cluster mode | $50-150/mo |
| Storage | Google Cloud Storage / AWS S3 (Jakarta region) | Object storage | Pay-per-use | $50-200/mo |
| CDN | Google Cloud CDN / Cloudflare | Indonesia edge nodes (CGN, JKT) | Pay-per-use | $100-300/mo |
| Queue | Bull + Redis | Same Redis instance | N/A | Included |
| Email | SendGrid / Resend | 50k emails/mo | N/A | $50-100/mo |
| WhatsApp | WATI / Twilio | WhatsApp Business API | Per message | $50-200/mo |
| WhatsApp | WATI / Twilio | WhatsApp Business API | Per message | $50-200/mo |
| Monitoring | Datadog / Grafana | APM, logs, metrics, alerts | Per host | $200-500/mo |
| Error Tracking | Sentry | Team plan, 50k events/mo | N/A | $50-100/mo |
| **Total** | | | | **$1,250-3,350/mo** |

### 9.3 Docker Configuration

```dockerfile
# Dockerfile.api
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM base AS build
COPY . .
RUN npm ci && npm run build:api

FROM base AS production
COPY --from=build /app/dist ./dist
EXPOSE 4000
CMD ["node", "dist/server.js"]
```

```yaml
# docker-compose.yml (local development)
version: '3.8'
services:
  app:
    build: .
    ports:
      - '3000:3000'
    environment:
      DATABASE_URL: postgresql://postgres:postgres@db:5432/historia
      REDIS_URL: redis://redis:6379
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: historia
    ports:
      - '5432:5432'
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - '6379:6379'

volumes:
  pgdata:
```

---

## 10. Environment Strategy

### 10.1 Environment Matrix

| Aspect | Local | Staging | Production |
|---|---|---|---|
| **Purpose** | Development & testing | Pre-release verification | Live customer-facing |
| **URL** | `http://localhost:3000` | `https://staging.historiaperfumery.com` | `https://historiaperfumery.com` |
| **Next.js** | `next dev` (hot reload) | Vercel Preview (production build) | Vercel Production |
| **API** | Docker Compose (Node.js) | Railway / Render (production build) | AWS ECS / Render (auto-scaled) |
| **Database** | Docker PostgreSQL 16 | Neon (free tier, 0.5GB) | Neon Pro / RDS (Multi-AZ, 100GB) |
| **Redis** | Docker Redis 7 | Redis Cloud (30MB free) | Redis Cloud Pro (2GB, cluster) |
| **Storage** | Local filesystem | Cloudflare R2 (dev bucket) | Cloudflare R2 (prod bucket) |
| **Email** | Console log (preview) | SendGrid test mode | SendGrid production |
| **Payment** | Midtrans sandbox | Midtrans sandbox | Midtrans production |
| **Shipping** | Mock (no API calls) | RajaOngkir sandbox | RajaOngkir production |
| **AI (LLM)** | Mock responses | OpenAI (gpt-4, low rate limit) | OpenAI (gpt-4, production) |
| **Secrets** | `.env.local` (gitignored) | Vercel env vars + Railway env vars | Vercel env vars + 1Password |
| **Monitoring** | None | Sentry (test project) | Sentry (production) + Datadog |
| **Backups** | None | None | Automated daily snapshots + WAL |

### 10.2 Feature Flags

```typescript
// src/lib/flags/index.ts
const FLAGS = {
  newCheckout: process.env.NEXT_PUBLIC_FLAG_NEW_CHECKOUT === 'true',
  limitedEdition: process.env.NEXT_PUBLIC_FLAG_LIMITED_EDITION === 'true',
  membership: process.env.NEXT_PUBLIC_FLAG_MEMBERSHIP === 'true',
  pwa: process.env.NEXT_PUBLIC_FLAG_PWA === 'true',
  referral: process.env.NEXT_PUBLIC_FLAG_REFERRAL === 'true',
  wedding: process.env.NEXT_PUBLIC_FLAG_WEDDING === 'true',
} as const;

export function isEnabled(flag: keyof typeof FLAGS): boolean {
  return FLAGS[flag];
}
```

Feature flags are managed via environment variables initially, with plans to migrate to LaunchDarkly for:
- Gradual rollout (10% → 50% → 100% of users).
- A/B testing (variant A vs variant B).
- Kill switch (disable problematic feature immediately).

### 10.3 Environment Variables

```bash
# .env.local (example)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/historia
REDIS_URL=redis://localhost:6379

NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx

OPENAI_API_KEY=sk-xxx

MIDTRANS_SERVER_KEY=xxx
MIDTRANS_CLIENT_KEY=xxx

RAJAONGKIR_API_KEY=xxx

SENDGRID_API_KEY=xxx

NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_WS_URL=ws://localhost:3000

NEXT_PUBLIC_FLAG_NEW_CHECKOUT=true
```

---

## 11. Monitoring & Alerting

### 11.1 Uptime Monitoring

| Tool | Interval | URL | Status Page |
|---|---|---|---|
| Better Uptime / Pingdom | 1 minute | `https://historiaperfumery.com` | `status.historiaperfumery.com` |
| Better Uptime | 1 minute | `https://api.historiaperfumery.com/health` | Same status page |
| Better Uptime | 5 minutes | SSL certificate expiry check | Same status page |

### 11.2 Error Tracking (Sentry)

```typescript
// src/lib/sentry/index.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1, // Sample 10% of transactions
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  integrations: [
    new Sentry.Replay(),
    new Sentry.BrowserTracing(),
  ],
  beforeSend(event) {
    // Filter out known noise
    if (event.exception?.values?.[0]?.type === 'NavigationCancelled') return null;
    return event;
  },
});
```

### 11.3 Performance Monitoring (Vercel Analytics / Datadog)

| Metric | Tool | Dashboard |
|---|---|---|
| Web Vitals (LCP, CLS, INP) | Vercel Analytics | Vercel Dashboard |
| API Latency (p50, p95, p99) | Datadog APM | Datadog Dashboard |
| Database query performance | Datadog DB Monitoring | Datadog Dashboard |
| Queue processing time | Datadog Custom Metrics | Datadog Dashboard |
| Error rate by endpoint | Datadog APM | Datadog Dashboard |
| Business metrics (conversion, revenue) | Datadog Custom Metrics | Datadog Dashboard |

### 11.4 Business Metrics Dashboard

| Metric | Definition | Target |
|---|---|---|
| Visitor → Story starts | % of visitors who start a story | > 15% |
| Story → Formula approved | % of stories that become approved formulas | > 50% |
| Formula → Checkout started | % of formulas that lead to checkout | > 40% |
| Checkout → Purchase | % of checkouts completed | > 60% |
| Reorder rate | % of customers who order again | > 25% |
| Average order value (AOV) | Avg revenue per order | > $165 |
| Customer acquisition cost (CAC) | Marketing spend / new customers | < $50 |
| Customer lifetime value (LTV) | Avg revenue per customer | > $500 |
| LTV:CAC ratio | LTV / CAC | > 10:1 |

### 11.5 Alert Rules

| Alert | Condition | Severity | Channel | Response Time |
|---|---|---|---|---|
| High error rate | 5xx > 1% of requests (5 min window) | P1 | Phone + Slack | 15 min |
| API latency spike | p95 latency > 2s (5 min window) | P2 | Slack | 30 min |
| Payment failure spike | Payment failure rate > 2% | P1 | Phone + Slack | 15 min |
| Conversation error | Rasa response error > 5% | P2 | Slack | 30 min |
| Database connection pool | Connections > 80% (5 min window) | P2 | Slack | 30 min |
| Redis memory | Memory > 80% | P3 | Slack | 2 hours |
| SSL expiry | < 14 days remaining | P2 | Slack | 24 hours |
| Disk usage | > 85% on database | P2 | Slack | 4 hours |
| Queue backlog | Queue size > 1000 (15 min window) | P3 | Slack | 2 hours |
| Uptime | Site unreachable (2 consecutive checks) | P1 | Phone + Slack | 15 min |

---

## 12. Backup & Disaster Recovery

### 12.1 Database Backup Strategy

| Backup Type | Frequency | Retention | Method |
|---|---|---|---|
| Automated snapshot | Daily | 7 days | Neon/RDS automated snapshots |
| WAL archival | Continuous | 14 days | Point-in-time recovery (PITR) |
| Manual snapshot | Before any migration | 30 days | `pg_dump` |
| Cross-region replica | Continuous | As long as replica exists | Read replica in different region |

### 12.2 Recovery Point & Time Objectives

| Scenario | RPO | RTO |
|---|---|---|
| Single database failure | < 1 minute | < 5 minutes (auto-failover) |
| Region outage (database) | < 15 minutes | < 30 minutes (cross-region restore) |
| Accidental data deletion | < 24 hours (daily snapshot) | < 2 hours (restore from snapshot) |
| Full application failure | N/A | < 15 minutes (redeploy from CI) |

### 12.3 Runbook

#### 12.3.1 Deployment Rollback (5 minutes)

```bash
# Revert to previous Vercel deployment
vercel rollback --scope historia-perfumery

# If API needs rollback too
docker pull historia-api:previous-tag
docker tag historia-api:previous-tag historia-api:latest
docker push historia-api:latest
# Trigger ECS service update
aws ecs update-service --cluster historia --service api --force-new-deployment
```

#### 12.3.2 Database Restore from Snapshot (30 minutes)

```bash
# Stop application
# Restore from latest snapshot
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier historia-db-restored \
  --db-snapshot-identifier historia-db-snapshot-latest

# Update DATABASE_URL to point to restored instance
# Restart application
```

#### 12.3.3 Full Recovery (2 hours)

1. Provision new database instance from latest snapshot (30 min).
2. Deploy application from known-good CI build (15 min).
3. Restore Redis from RDB backup (10 min).
4. Verify data integrity with health checks (15 min).
5. Switch DNS to restored infrastructure (5 min).
6. Monitor for errors, increase alerting sensitivity (30 min).
7. Declare incident resolved.

### 12.4 Secrets Management

- Secrets stored in 1Password (Teams vault).
- Synced to Vercel Environment Variables (production, preview).
- Never checked into Git (`.env.local` in `.gitignore`, `dotenv` support only in development).
- Rotated every 90 days.
- Audit log of who accessed secrets.

---

## 13. Compliance

### 13.1 BPOM Cosmetic Registration (Indonesia)

| Requirement | Implementation | Timeline |
|---|---|---|
| BPOM cosmetic registration number | Register each perfume formula with BPOM (Badan Pengawas Obat dan Makanan) | Phase 0-2 (6-9 months) |
| Ingredient listing | Complete ingredient list with INCI names, concentrations | Phase 0 |
| Safety assessment | Product safety report from certified assessor | Phase 2 |
| Label compliance | Indonesian-language label with BPOM number, ingredients, net weight, batch number, expiry | Phase 3 |
| Good Manufacturing Practices (CPKB) | Partner with BPOM-certified manufacturer | Phase 0 |
| Cosmetics notification (Notifikasi Kosmetik) | Submit through e-SAKL (BPOM online system) | Phase 2 |
| Renewal | Every 3 years | Ongoing |

### 13.2 PSE Registration (Indonesia)

- **PSE (Penyelenggara Sistem Elektronik)** registration with Kominfo.
- Required for all electronic system providers operating in Indonesia.
- Registration completed via Kominfo online portal.
- Display PSE registration number on website footer.
- Timeline: Complete in Phase 2 (allows 2-3 months processing).
- Data center must be located in Indonesia (Google Cloud Jakarta or AWS Jakarta region).

### 13.3 UU PDP (Undang-Undang Perlindungan Data Pribadi)

| Requirement | Implementation |
|---|---|
| Consent | Explicit opt-in for data collection. Separate consent for marketing. |
| Purpose limitation | Data used only for stated purpose (perfume creation, order fulfillment) |
| Data minimization | Collect only essential data (name, email, phone, address, story) |
| Storage limitation | Delete conversation data 90 days after order completion (with consent for anonymized AI training) |
| Data subject rights | Access, rectify, delete, portability API endpoints |
| Breach notification | Notify Kominfo and affected users within 3 days |
| DPO appointment | Designate Data Protection Officer |
| Cross-border transfer | Data stored in Indonesia (Google Cloud Jakarta or AWS Jakarta region) |
| Penalties | Max 2% of annual revenue or Rp6 billion (whichever is higher) |

### 13.4 GDPR Compliance

| Requirement | Implementation | Status |
|---|---|---|
| Right to be forgotten | Delete user account API removes all personal data | Planned |
| Data portability | Export user data as JSON (conversations, formulas, orders) | Planned |
| Consent management | Cookie consent banner, marketing opt-in checkbox | Planned |
| Privacy policy | Published at `/privacy` (Indonesian + English) | Planned |
| Data Processing Agreement (DPA) | With hosting providers (Vercel, Google Cloud, OpenAI) | Planned |
| Breach notification | Automated email to DPO within 72 hours | Planned |

### 13.5 PCI-DSS Compliance

- Payment data is handled entirely by Midtrans/Xendit.
- Our servers never see raw credit card numbers.
- Card data is tokenized by the payment gateway.
- We store only the last 4 digits and card brand for display.
- Annual SAQ A validation (self-assessment).

### 13.6 IFRA Compliance

| Region | Standards Body | Key Requirements |
|---|---|---|
| Global | IFRA (International Fragrance Association) | Maximum usage levels per ingredient |
| Indonesia | BPOM | Registration, ingredient listing |
| EU | IFRA + REACH | Allergen labeling, restricted substances |
| US | IFRA + FDA | Generally recognized as safe (GRAS) |

Implementation:
- Ingredient database includes IFRA max usage percentages.
- Formula generation algorithm enforces IFRA limits.
- Safety data sheets (SDS) available for every formula.

### 13.7 PPN 11% Tax (Indonesia)

- VAT (PPN) rate: 11% (standard rate for luxury goods in Indonesia).
- Applied to subtotal + shipping costs.
- Displayed as separate line item: "PPN 11%" in order summary.
- Monthly PPN reporting to DJP (Direktorat Jenderal Pajak).
- E-Faktur integration for B2B invoices.
- NPWP registered for business entity.

### 13.8 WhatsApp Business API

```typescript
// src/lib/notifications/whatsapp.ts
import axios from 'axios';

const WHATSAPP_API_URL = 'https://graph.facebook.com/v18.0';
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID!;
const WHATSAPP_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN!;

interface WhatsAppMessage {
  to: string;
  template: string;
  parameters: Record<string, string>;
}

export async function sendWhatsAppMessage({ to, template, parameters }: WhatsAppMessage) {
  const response = await axios.post(
    `${WHATSAPP_API_URL}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: template,
        language: { code: 'id' },
        components: [{
          type: 'body',
          parameters: Object.entries(parameters).map(([key, value]) => ({
            type: 'text',
            text: value,
          })),
        }],
      },
    },
    {
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
      },
    }
  );
  return response.data;
}
```

**WhatsApp Notification Templates (Indonesian):**

| Template | Trigger | Parameters |
|---|---|---|
| `order_confirmation` | Order placed | Customer name, order number, estimated delivery |
| `payment_received` | Payment confirmed | Customer name, order number, amount |
| `order_shipped` | Package shipped | Customer name, courier, tracking number |
| `order_delivered` | Package delivered | Customer name, order number |
| `maceration_update` | Weekly maceration progress | Customer name, days remaining |
| `formula_ready` | Formula completed | Customer name, formula name |

### 13.9 Indonesian Cloud Infrastructure

| Service | Provider | Region |
|---|---|---|
| Compute (containers) | Google Cloud Run / AWS ECS | Jakarta (asia-southeast2) or Singapore |
| Database (PostgreSQL) | Google Cloud SQL / AWS RDS | Jakarta or Singapore |
| Object Storage | Google Cloud Storage / AWS S3 | Jakarta or Singapore |
| CDN | Google Cloud CDN / Cloudflare | Indonesia edge nodes |
| Redis Cache | Google Cloud Memorystore / AWS ElastiCache | Jakarta or Singapore |

### 13.10 Indonesian Bank Accounts (Payouts & Refunds)

| Bank | Type | Use Case |
|---|---|---|
| BCA | Corporate account | Main operating account |
| Mandiri | Corporate account | Secondary, PPN payments |
| BNI | Corporate account | Refunds |
| BRI | Corporate account | Operational |
| GoPay / OVO | Digital wallet | Instant refunds, payouts |

### 13.11 WCAG 2.1 AA Compliance

- Target: Level AA for all public-facing pages.
- Automated testing with axe-core in CI pipeline.
- Manual keyboard and screen reader audits per phase.
- VPAT (Voluntary Product Accessibility Template) published on request.

### 13.12 SOC 2 (Future)

- Type I audit targeted for Year 2.
- Controls documentation starting Year 1, Q4.
- Areas: Security, Availability, Confidentiality.

---

## 14. Launch Checklist

### 14.1 Pre-Launch (T-30 Days)

```
[ ] DNS Configuration
    [ ] Main domain (historiaperfumery.com) pointed to Vercel
    [ ] API subdomain (api.historiaperfumery.com) pointed to API host
    [ ] WWW redirect configured
    [ ] CNAME records for email delivery

[ ] SSL/TLS
    [ ] SSL certificate for main domain (auto via Vercel)
    [ ] SSL certificate for API subdomain
    [ ] SSL certificate for status page
    [ ] HSTS header configured

[ ] CDN
    [ ] Cloudflare R2 bucket configured
    [ ] Custom domain for CDN (cdn.historiaperfumery.com)
    [ ] Cache rules configured
    [ ] Image optimization rules set

[ ] Email Deliverability
    [ ] SPF record configured
    [ ] DKIM record configured
    [ ] DMARC record configured (p=quarantine or p=reject)
    [ ] Custom tracking domain for SendGrid
    [ ] Sender warmup plan in place
```

### 14.2 Pre-Launch (T-14 Days)

```
[ ] Payment Gateway
    [ ] Midtrans/Xendit production keys installed
    [ ] Test transaction successful (all payment methods)
    [ ] Refund test successful
    [ ] Webhook endpoint verified
    [ ] Failed payment flow tested

[ ] Shipping Carrier
    [ ] JNE/Sicepat production API keys installed
    [ ] Test label generation successful
    [ ] Tracking webhook verified
    [ ] Shipping rates tested for 5+ destinations

[ ] Analytics
    [ ] Vercel Analytics enabled
    [ ] Google Analytics 4 configured (optional)
    [ ] Facebook/Meta Pixel configured
    [ ] Conversions tracked (story start, formula, checkout, purchase)
    [ ] Custom dashboards created

[ ] Error Monitoring
    [ ] Sentry configured for production
    [ ] Source maps uploaded
    [ ] Alert rules configured
    [ ] Test error verified in Sentry dashboard
    [ ] Performance monitoring (Web Vitals) enabled
```

### 14.3 Pre-Launch (T-7 Days)

```
[ ] Indonesian Compliance
    [ ] BPOM registration submitted / number obtained
    [ ] PSE registration confirmed with Kominfo
    [ ] PSE number displayed on website footer
    [ ] UU PDP data processing register completed
    [ ] Privacy policy (Indonesian) published
    [ ] Terms of Service (Indonesian) published
    [ ] Data Processing Officer appointed
    [ ] Data center location: Indonesia (Jakarta region)
    [ ] Cookie consent with granular options implemented
    [ ] User data export/delete API endpoints functional
    [ ] WhatsApp Business API approved (Facebook review)
    [ ] WhatsApp notification templates approved
    [ ] PPN 11% tax configuration verified
    [ ] NPWP registered for business entity
    [ ] E-Faktur integration configured (B2B invoices)
    [ ] Midtrans/Xendit production account verified
    [ ] RajaOngkir/Biteship production account verified

[ ] Backup Verification
    [ ] Database automated snapshot confirmed working
    [ ] Manual pg_dump tested
    [ ] Restore from snapshot tested
    [ ] Backup monitoring configured

[ ] Load Testing
    [ ] k6 conversation endpoint test: PASS
    [ ] k6 checkout flow test: PASS
    [ ] k6 formula generation test: PASS
    [ ] k6 API throughput test: PASS
    [ ] Results documented

[ ] Security
    [ ] Full penetration test completed
    [ ] npm audit: zero critical, zero high
    [ ] CORS configuration verified
    [ ] Rate limiting verified
    [ ] Auth flow: token expiry, refresh, logout verified
    [ ] SQL injection surface tested
    [ ] XSS surface tested
    [ ] API keys rotated (production keys installed)

[ ] Accessibility
    [ ] axe-core full scan: zero serious/critical violations
    [ ] Manual keyboard audit: all pages complete
    [ ] Screen reader audit: NVDA + VoiceOver
    [ ] Color contrast verified
    [ ] Reduced motion verified
```

### 14.4 Pre-Launch (T-3 Days)

```
[ ] SEO
    [ ] XML sitemap submitted to Google Search Console
    [ ] XML sitemap submitted to Bing Webmaster Tools
    [ ] Robots.txt verified (admin/api paths blocked)
    [ ] Canonical URLs verified on all pages
    [ ] Meta descriptions verified on all pages
    [ ] OG images verified (Facebook Sharing Debugger, Twitter Card Validator)
    [ ] Structured data tested (Google Rich Results Test)
    [ ] Heading hierarchy verified site-wide

[ ] Content
    [ ] Landing page content final
    [ ] All static pages published (About, Craft, How AI Works, FAQ, Contact)
    [ ] All legal pages published (Privacy, Terms, Cookies, Shipping, Returns)
    [ ] Minimum 5 journal articles published
    [ ] Minimum 3 collections published (can be empty)
    [ ] Minimum 5 ingredients published per category

[ ] Cookie Consent
    [ ] Cookie consent banner implemented
    [ ] Consent categories defined (necessary, analytics, marketing)
    [ ] Consent stored in cookie/localStorage
    [ ] Google Analytics respects consent choice
```

### 14.5 Launch Day

```
[ ] PWA
    [ ] Manifest.json verified
    [ ] Service worker registered
    [ ] Offline page functional
    [ ] Install prompt triggers correctly

[ ] Pre-Launch Verification
    [ ] All environments verified
    [ ] Health check endpoints passing (200 OK)
    [ ] Sentry errors at zero (last 24h)
    [ ] Uptime monitor showing green
    [ ] Status page published

[ ] Launch Sequence
    [ ] DNS TTL lowered to 60 seconds (T-1 hour)
    [ ] DNS change propagated verified
    [ ] Production deployment triggered
    [ ] Deployment confirmed (status 200, no errors)
    [ ] All payment methods tested (one final test)
    [ ] CDN purge (if needed)

[ ] Post-Launch Monitoring (First 24 Hours)
    [ ] Monitor error rates (Sentry, Datadog)
    [ ] Monitor response times (Vercel Analytics)
    [ ] Monitor conversion funnel (GA4 or custom)
    [ ] On-call engineer designated
    [ ] Communication channel open (Slack, phone)
```

### 14.6 Post-Launch (T+7 Days)

```
[ ] Social Media Profiles Active
    [ ] Instagram: @historiaperfumery
    [ ] Pinterest: @historiaperfumery
    [ ] TikTok: @historiaperfumery
    [ ] YouTube: Historia Perfumery
    [ ] LinkedIn: Historia Perfumery

[ ] Press Kit
    [ ] Brand assets (logo, color palette, typography)
    [ ] Product photography (hero shots, bottle images)
    [ ] Founder photos
    [ ] Brand story document
    [ ] Press release

[ ] Post-Launch Review
    [ ] Launch metrics review (traffic, conversion, errors)
    [ ] Performance review (compare to Lighthouse targets)
    [ ] Bug triage (all P0/P1 bugs fixed)
    [ ] Customer feedback review
    [ ] Phase 6 planning begins
```

### 14.7 Checklist Status Tracking

Each checklist item is tracked in a project management tool (Linear/Notion/Jira):

```
Status Legend:
[ ] Not started
[-] In progress
[x] Completed
[!] Blocked
[~] Not applicable
```

---

> **Document Maintainers:** Engineering & Product Teams  
> **Review Cadence:** Monthly, aligned with phase transitions  
> **Change Process:** Submit PR with updated implementation details. Must be approved by CTO and Product Lead.

---

*End of Production Implementation & Deployment Document*
