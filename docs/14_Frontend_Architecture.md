# HISTORIA PERFUMERY — Frontend Architecture (ID)

> **Version:** 1.1.0  
> **Last Updated:** July 2026  
> **Author:** Frontend Architecture Team  
> **Status:** Production-Ready — Indonesian Market Adaptation

---

## 1. EXECUTIVE SUMMARY

### 1.1 Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js (App Router) | 14.x | Full-stack React with SSR, streaming, RSC |
| Language | TypeScript | 5.4+ | Strict mode, `strict: true`, no `any` |
| Styling | Tailwind CSS | 3.4+ | Utility-first, design tokens via CSS variables |
| Animation | Framer Motion | 11.x | Page transitions, layout animations, gesture-based |
| Server State | TanStack React Query | 5.x | Caching, optimistic updates, stale management |
| Client State | Zustand | 4.x | Lightweight global state (cart, UI, conversation) |
| Forms | React Hook Form + Zod | 7.x / 3.x | Performant forms, schema validation |
| Carousel | Embla Carousel | 8.x | Performant, accessible carousels |
| Auth | NextAuth.js / Auth.js | 5.x | JWT-based authentication, OAuth providers + WhatsApp OTP |
| Internationalization | next-intl | 3.x | i18n with Indonesian as default locale |
| Testing | Vitest + React Testing Library | Latest | Unit and component testing |
| E2E | Playwright | Latest | End-to-end test coverage |
| Visual Regression | Storybook | 8.x | Component documentation and visual testing |
| Icons | Lucide React + Custom SVG | Latest | 50+ icons, tree-shakeable |
| Payment | Midtrans Snap / Xendit | Latest | Payment UI components |
| Shipping | RajaOngkir API | Latest | Multi-carrier shipping calculation |

### 1.2 Why Each Choice

**Next.js 14+ App Router:**
- React Server Components (RSC) eliminate client-side JS for static/public pages (products, articles, collections, FAQ)
- Streaming SSR enables the Rasa conversation to appear progressively as AI tokens arrive
- Layout nesting matches our route groups (public → auth → dashboard → admin)
- Parallel routes enable the bottle builder to coexist with formula review
- Intercepting routes allow modal overlays for quick-views without losing scroll position

**TypeScript Strict:**
- The conversation state machine (Rasa AI) has complex union types — strict TS catches invalid transitions at compile time
- Formula ingredient arrays, emotional profiles, and payment statuses are all typed
- No `any` anywhere — every API response is validated through Zod at the edge

**next-intl (Internationalization):**
- Indonesian (`id`) as the default locale with English (`en`) as fallback
- Server-side locale detection via `Accept-Language` header
- Message extraction for translation management
- Currency and date formatting localized for `id-ID`

**Tailwind CSS:**
- Design tokens from the design system map 1:1 to Tailwind's `theme.extend` in `tailwind.config.ts`
- 12-column grid, max-width 1600px, and all spacing/color tokens are configured once
- No CSS-in-JS runtime overhead — critical for performance on the AI conversation page

**Framer Motion:**
- Page transitions between Rasa conversation → formula review → bottle builder need shared layout animations
- Stagger children for ingredient accordion lists
- `useReducedMotion` hook respects OS accessibility settings
- GPU-accelerated transforms for scroll-triggered animations

**React Query:**
- Every server state interaction (stories, formulas, orders, products, notifications) is cached and stale-managed
- Optimistic updates for cart add/remove, wishlist toggle, referral reward claim
- Infinite queries for paginated lists (stories, formulas, orders)
- Mutation hooks with automatic cache invalidation on success

**Zustand:**
- Cart persists to `localStorage` via Zustand middleware
- Conversation history is held in Zustand (not React Query — it's ephemeral client state)
- Mobile menu, modals, toast queue, and UI preferences
- No Redux boilerplate — Zustand slices are < 50 lines each

**React Hook Form + Zod:**
- Validation on blur prevents error barrage
- `z.infer<typeof schema>` generates TypeScript types automatically
- Auto-save for conversation and bottle builder via debounced field values
- Disabled submit while invalid

**Embla Carousel:**
- Framework-agnostic, no wrapper overhead
- Accessible by default (keyboard navigation, ARIA roles)
- Drag/flick gestures for product galleries and collection carousels
- Tiny bundle (~5KB gzipped)

### 1.3 Key Architecture Principles

1. **Server-first** — Every page is a Server Component by default. Client Components are leaf nodes only where interactivity is required.
2. **Stream everything** — AI conversation, dashboard data, product lists — all stream via Suspense boundaries.
3. **Design token parity** — Every CSS value maps to a design token. No magic numbers.
4. **Accessibility is not optional** — All interactive elements meet WCAG 2.1 AA. Automated checks in CI.
5. **Bundle budget** — Each page route targets < 200 KB JS (initial load). Third-party code is lazy-loaded.
6. **Offline resilience** — Cart, conversation draft, and form data persist to `localStorage`. Network failures show cached data with stale indicators.
7. **Indonesian-first** — Default locale is `id`, all currency in IDR, date format DD/MM/YYYY, phone +62.

### 1.4 Locale & Formatting Configuration

```typescript
// lib/i18n/config.ts
export const defaultLocale = 'id'
export const locales = ['id', 'en']
export const localePrefix = 'as-needed' // /produk vs /products

// lib/i18n/currency.ts
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
// Example: formatIDR(850000) → "Rp 850.000"

// lib/i18n/date.ts
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
    ...options,
  }).format(new Date(date))
}
// Example: formatDate("2026-07-13") → "13/07/2026"
```

---

## 2. ROUTING ARCHITECTURE

### 2.1 App Router Layout Hierarchy

```
root layout (html, body, fonts, providers, NextIntlClientProvider)
├── (public) layout          → PublicHeader + PublicFooter + Container
│   ├── /                    → Landing page (Hero, Featured, Story CTA)
│   ├── /produk              → Product grid with filters (Indonesian slug)
│   │   └── /produk/[slug]   → Product detail
│   ├── /koleksi             → Collection listings
│   │   └── /koleksi/[slug]  → Collection detail
│   ├── /jurnal              → Article listing (ISR)
│   │   └── /jurnal/[slug]   → Article detail (ISR)
│   ├── /tentang-kami
│   ├── /faq
│   ├── /kontak
│   ├── /referral
│   ├── /privacy
│   ├── /syarat-ketentuan
│   ├── /pengiriman
│   └── not-found.tsx
│
├── (auth) layout            → AuthLayout (centered, minimal)
│   ├── /masuk               → Login (email + WhatsApp OTP)
│   ├── /daftar              → Register
│   └── /lupa-password
│
├── (dashboard) layout       → DashboardLayout (sidebar, user menu)
│   ├── /dashboard           → Overview with stats
│   ├── /dashboard/cerita    → Story management
│   │   ├── baru             → Rasa conversation
│   │   └── [id]             → Story detail
│   └── /dashboard/pesanan   → Order history
│       └── [id]             → Order detail
│
└── (admin) layout           → AdminLayout (sidebar, role guard)
    └── /admin/cms/
```

### 2.2 Route Groups Strategy

**Why route groups?**
- `(public)` — No authentication check, shared layout (header, footer)
- `(auth)` — No navigation chrome, centered card layout, redirect to dashboard if already logged in
- `(dashboard)` — Authentication guard, sidebar navigation, user menu
- `(admin)` — Authentication + role guard (admin only), admin-specific sidebar

---

## 3. COMPONENT ARCHITECTURE

### 3.1 Design Token Integration

All components consume design tokens via Tailwind CSS classes. The `tailwind.config.ts` maps design tokens to utility classes (unchanged core tokens, with Indonesian color palette).

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#F6F2EC',
          secondary: '#EFE8DE',
          tertiary: '#E8E1D8',
          elevated: '#FFFFFF',
          inverse: '#26231F',
          overlay: 'rgba(29, 29, 27, 0.4)',
          glass: 'rgba(246, 242, 236, 0.15)',
          'glass-border': 'rgba(221, 212, 198, 0.3)',
        },
        text: {
          primary: '#1D1D1B',
          secondary: '#7A7368',
          tertiary: '#A39A8E',
          inverse: '#F6F2EC',
          disabled: '#C9BFAE',
          'on-accent': '#FFFFFF',
        },
        border: {
          default: '#DDD4C6',
          hover: '#C9BFAE',
          focus: '#C4A67D',
          selected: '#26231F',
          disabled: '#E8E1D8',
          error: '#B86C6C',
          success: '#8BA888',
        },
        interactive: {
          primary: '#26231F',
          'primary-hover': '#1A1816',
          'primary-text': '#F6F2EC',
        },
        accent: {
          amber: '#C4A67D',
          clay: '#B8956A',
          sage: '#8BA888',
          'dusty-rose': '#B86C6C',
          ochre: '#C4A46C',
          'powder-blue': '#7A9DB5',
        },
      },
      fontFamily: {
        display: ['IvyPresto Display', 'Canela', 'Cormorant Garamond', 'Georgia', 'serif'],
        heading: ['IvyPresto', 'Canela', 'Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        ui: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Fira Code', 'monospace'],
        editorial: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      // ... font sizes, spacing, screens, animation as before
    },
  },
}
```

### 3.2 Indonesian-Specific Components

#### PhoneInput Component (+62 Prefix)

```typescript
// components/molecules/PhoneInput/PhoneInput.tsx
'use client'

interface PhoneInputProps {
  value: string
  onChange: (value: string) => void
  error?: string
  disabled?: boolean
}

export function PhoneInput({ value, onChange, error, disabled }: PhoneInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strip any non-digit characters except leading +
    const raw = e.target.value.replace(/[^0-9]/g, '')
    // Ensure starts with 62 (Indonesia code), strip leading 0 if present
    const normalized = raw.startsWith('62') ? raw : raw.replace(/^0?/, '62')
    onChange(`+${normalized}`)
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <span className="text-text-secondary text-body-sm">+62</span>
      </div>
      <input
        type="tel"
        value={value.replace('+62', '')}
        onChange={handleChange}
        placeholder="81234567890"
        disabled={disabled}
        className="w-full rounded-lg border border-border-default bg-bg-primary pl-12 pr-4 py-3
                   text-text-primary placeholder:text-text-disabled
                   focus:border-border-focus focus:ring-1 focus:ring-border-focus
                   disabled:opacity-50 disabled:cursor-not-allowed"
      />
      {error && <p className="mt-1 text-body-xs text-border-error">{error}</p>}
    </div>
  )
}
```

#### Address Form with Indonesian Hierarchical Selectors

```typescript
// types/address.ts
export interface IndonesianAddress {
  id?: string
  label: string // "Rumah", "Kantor"
  recipient_name: string
  phone: string // +62 format
  street: string
  street2?: string
  province: { id: string; name: string }
  city: { id: string; name: string; type: string }
  district: { id: string; name: string }
  subdistrict?: { id: string; name: string }
  postal_code: string
  rt?: string
  rw?: string
  is_default: boolean
}
```

### 3.3 Payment Components

#### Midtrans Snap Integration

```typescript
// components/organisms/Payment/MidtransSnap.tsx
'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    snap?: {
      pay: (token: string, options: { onSuccess: () => void; onPending: () => void; onError: () => void }) => void
    }
  }
}

interface MidtransSnapProps {
  snapToken: string
  onSuccess: () => void
  onPending: () => void
  onError: (error: unknown) => void
  children: React.ReactNode
}

export function MidtransSnapButton({ snapToken, onSuccess, onPending, onError, children }: MidtransSnapProps) {
  const scriptLoaded = useRef(false)

  useEffect(() => {
    if (scriptLoaded.current) return
    const script = document.createElement('script')
    script.src = 'https://app.midtrans.com/snap/snap.js'
    script.setAttribute('data-client-key', process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY!)
    script.async = true
    document.body.appendChild(script)
    scriptLoaded.current = true

    return () => {
      document.body.removeChild(script)
      scriptLoaded.current = false
    }
  }, [])

  const handlePayment = () => {
    if (window.snap && snapToken) {
      window.snap.pay(snapToken, {
        onSuccess,
        onPending,
        onError,
      })
    }
  }

  return (
    <button onClick={handlePayment} type="button" className="...">
      {children}
    </button>
  )
}
```

#### Xendit Invoice Integration

```typescript
// components/organisms/Payment/XenditInvoice.tsx
'use client'

interface XenditInvoiceProps {
  invoiceUrl: string
  onComplete: () => void
}

export function XenditInvoiceRedirect({ invoiceUrl, onComplete }: XenditInvoiceProps) {
  const handlePayment = () => {
    window.open(invoiceUrl, '_blank')
    // Poll for payment completion
    const interval = setInterval(async () => {
      const response = await fetch(`/api/payments/xendit/status?invoice=${invoiceUrl}`)
      const data = await response.json()
      if (data.status === 'PAID' || data.status === 'SETTLED') {
        clearInterval(interval)
        onComplete()
      }
    }, 5000)
  }

  return (
    <button onClick={handlePayment} type="button" className="...">
      Bayar dengan Xendit
    </button>
  )
}
```

### 3.4 Shipping Components

#### RajaOngkir Shipping Cost Calculator

```typescript
// components/organisms/Shipping/ShippingCostCalculator.tsx
'use client'

import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client/api-client'
import { formatIDR } from '@/lib/i18n/currency'

interface ShippingCostCalculatorProps {
  originCityId: string
  destinationCityId: string
  weightGrams: number
  onSelect: (courier: string, service: string, cost: number) => void
}

export function ShippingCostCalculator({
  originCityId, destinationCityId, weightGrams, onSelect
}: ShippingCostCalculatorProps) {
  const { data, isLoading } = useQuery({
    queryKey: ['shipping-cost', originCityId, destinationCityId, weightGrams],
    queryFn: () => apiClient.shipping.calculate({
      origin_city_id: originCityId,
      destination_city_id: destinationCityId,
      weight_grams: weightGrams,
      couriers: ['jne', 'jnt', 'sicepat', 'gosend', 'grabexpress'],
    }),
    enabled: !!originCityId && !!destinationCityId && weightGrams > 0,
    staleTime: 5 * 60 * 1000,
  })

  if (isLoading) return <ShippingCostSkeleton />
  if (!data) return null

  return (
    <div className="space-y-4">
      {data.data.map((courier: CourierOption) => (
        <div key={courier.courier} className="rounded-lg border p-4">
          <h4 className="font-medium">{courier.courier}</h4>
          {courier.services.map((svc: CourierService) => (
            <label key={`${courier.courier}-${svc.service}`} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <input type="radio" name="shipping" onChange={() => onSelect(courier.courier, svc.service, svc.cost)} />
                <span>{svc.service} — {svc.description}</span>
              </div>
              <span className="font-semibold">{formatIDR(svc.cost)}</span>
            </label>
          ))}
        </div>
      ))}
    </div>
  )
}
```

### 3.5 Digital Signature (Tanda Tangan Digital)

```typescript
// components/organisms/DigitalSignature/SignaturePad.tsx
'use client'

import { useRef, useState } from 'react'

interface SignaturePadProps {
  onSave: (signatureDataUrl: string) => void
  width?: number
  height?: number
}

export function SignaturePad({ onSave, width = 400, height = 200 }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasSignature, setHasSignature] = useState(false)

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    setIsDrawing(true)
    const pos = getPosition(e, canvas)
    ctx.beginPath()
    ctx.moveTo(pos.x, pos.y)
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const pos = getPosition(e, canvas)
    ctx.lineTo(pos.x, pos.y)
    ctx.strokeStyle = '#1D1D1B'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.stroke()
    setHasSignature(true)
  }

  const stopDrawing = () => {
    if (!isDrawing) return
    setIsDrawing(false)
    const canvas = canvasRef.current
    if (canvas && hasSignature) {
      onSave(canvas.toDataURL('image/png'))
    }
  }

  const clear = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasSignature(false)
  }

  return (
    <div className="space-y-2">
      <div className="rounded-lg border border-border-default bg-white p-1">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="w-full touch-none cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      {hasSignature && (
        <button type="button" onClick={clear} className="text-body-sm text-text-secondary underline">
          Hapus Tanda Tangan
        </button>
      )}
    </div>
  )
}

function getPosition(e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect()
  if ('touches' in e) {
    return { x: e.touches[0]!.clientX - rect.left, y: e.touches[0]!.clientY - rect.top }
  }
  return { x: e.clientX - rect.left, y: e.clientY - rect.top }
}
```

### 3.6 Berita Acara UI Component

```typescript
// components/organisms/BeritaAcara/BeritaAcaraForm.tsx
'use client'

interface BeritaAcaraFormProps {
  type: 'quality_check' | 'handover' | 'dispute_resolution' | 'product_testing' | 'halal_audit' | 'bpom_inspection'
  orderId: string
  onSubmit: (data: BeritaAcaraInput) => void
}

export function BeritaAcaraForm({ type, orderId, onSubmit }: BeritaAcaraFormProps) {
  // Form fields for Indonesian audit document:
  // - Nomor BA (auto-generated)
  // - Judul
  // - Deskripsi
  // - Pihak Terkait (signatories)
  // - Tanda Tangan Digital
  // - Lampiran (attachments)
}
```

---

## 4. STATE MANAGEMENT

### 4.1 Zustand Store — Cart (with IDR support)

```typescript
// lib/stores/cart-store.ts
'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  id: string
  type: 'formula' | 'product'
  name: string
  quantity: number
  unitPrice: number // IDR Rupiah (integer)
  imageUrl?: string
  formulaId?: string
  productId?: string
}

interface CartState {
  items: CartItem[]
  discountCode: string | null
  giftOption: GiftOption | null
  notes: string | null
  totalItems: () => number
  subtotal: () => number // returns IDR amount
  addItem: (item: Omit<CartItem, 'id'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  applyDiscountCode: (code: string) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      discountCode: null,
      giftOption: null,
      notes: null,

      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: () => get().items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),

      addItem: (item) =>
        set((state) => ({ items: [...state.items, { ...item, id: crypto.randomUUID() }] })),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),

      clearCart: () => set({ items: [], discountCode: null, giftOption: null, notes: null }),
      applyDiscountCode: (code) => set({ discountCode: code }),
    }),
    { name: 'historia-cart-id', partialize: (state) => ({ items: state.items, discountCode: state.discountCode }) }
  )
)
```

---

## 5. DATA FETCHING

### 5.1 API Client with Locale Support

```typescript
// lib/api-client/api-client.ts
const API_BASE = process.env.NEXT_PUBLIC_API_URL

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept-Language': 'id', // Default to Indonesian
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new ApiError(error.error)
  }

  return response.json()
}
```

---

## 6. SEO — Indonesian Market

### 6.1 Metadata with Indonesian Targeting

```typescript
// app/(public)/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Historia Perfumery',
    default: 'Historia Perfumery — Parfum Custom AI dari Cerita Anda',
  },
  description: 'Ubah kenangan Anda menjadi wewangian. Bagikan cerita Anda dengan Rasa, AI perfumer kami.',
  metadataBase: new URL('https://historia.perfumery'),
  alternates: {
    canonical: '/',
    languages: {
      'id': '/',
      'en': '/en',
    },
  },
  openGraph: {
    type: 'website', locale: 'id_ID', siteName: 'Historia Perfumery',
    url: 'https://historia.perfumery',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image', site: '@historiaperfumery', creator: '@historiaperfumery',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, // Google Search Console for Indonesia
  },
}
```

### 6.2 JSON-LD with Indonesian Currency

```typescript
// lib/utils/seo.ts
export function generateProductSchema(product: Product) {
  return {
    '@context': 'https://schema.org', '@type': 'Product',
    name: product.name, description: product.description, sku: product.sku,
    image: product.image_urls[0],
    offers: {
      '@type': 'Offer', price: product.price, priceCurrency: 'IDR',
      availability: product.stock_qty > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    brand: { '@type': 'Brand', name: 'Historia Perfumery' },
  }
}
```

---

## 7. ENVIRONMENT VARIABLES — Indonesian Market

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Base URL for the Historia API | Yes |
| `NEXT_PUBLIC_CDN_URL` | CDN base URL for images/assets (CDN Indonesia) | Yes |
| `NEXT_PUBLIC_WS_URL` | WebSocket URL for Rasa conversation | Yes |
| `NEXTAUTH_URL` | Application base URL for Auth.js | Yes |
| `NEXTAUTH_SECRET` | Encryption secret for JWT tokens | Yes |
| `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` | Midtrans Snap client key | Yes |
| `NEXT_PUBLIC_XENDIT_PUBLIC_KEY` | Xendit public key | No |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID (Indonesia view) | No |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification (id target) | No |
| `NEXT_PUBLIC_RAJAONGKIR_KEY` | RajaOngkir API key for shipping | Yes |
| `SENTRY_DSN` | Error tracking DSN | No |

---

> **Document Maintainer:** Frontend Architecture Team  
> **Next Review:** January 2027  
> **Questions?** Contact `#frontend-architecture` on Slack
