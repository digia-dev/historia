# HISTORIA PERFUMERY — Backend Architecture (ID)

> **Version:** 1.1.0  
> **Last Updated:** July 2026  
> **Author:** Backend Architecture Team  
> **Status:** Production-Ready — Indonesian Market Adaptation

---

## 1. EXECUTIVE SUMMARY

### 1.1 Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Runtime | Node.js | 20 LTS | Server-side JavaScript runtime |
| Framework | Express.js | 4.x | HTTP server, routing, middleware |
| Language | TypeScript | 5.4+ | Strict mode, compile-time type safety |
| Database | PostgreSQL | 16.x | Primary data store (relational + JSONB) |
| ORM | Drizzle ORM | 0.30+ | Type-safe SQL queries, migrations |
| Cache | Redis | 7.x | Session store, API cache, rate limiter |
| Queue | BullMQ | 5.x | Background job processing |
| Auth | JWT (jsonwebtoken) | 9.x | Access + refresh token authentication |
| Validation | Zod | 3.x | Request/response schema validation |
| API Docs | OpenAPI (Scalar UI) | 3.1 | Auto-generated API documentation |
| Testing | Jest + Supertest | Latest | Unit, integration, and E2E tests |
| Logging | Pino | 8.x | Structured JSON logging |
| Error Tracking | Sentry | Latest | Error monitoring and tracing |
| Container | Docker | Latest | Containerization and deployment |
| **Payment Gateway** | **Midtrans / Xendit** | Latest | Indonesian payment processing |
| **Shipping** | **RajaOngkir / Biteship** | Latest | Multi-carrier shipping (JNE, J&T, Sicepat, etc.) |
| **SMS/WA** | **Twilio WhatsApp API / WATI / Fonnte** | Latest | Indonesian notification channels |
| **Location** | **RajaOngkir** | Latest | Province/city/district/subdistrict data |

### 1.2 Architecture Pattern: Clean Architecture (Hexagonal)

```
                    +--------------------+
                    |   Presentation     |
                    | (Controllers,      |
                    |  Middleware, Routes)|
                    +---------+----------+
                              |
                    +---------+----------+
                    |   Application      |
                    | (Use Cases, Ports, |
                    |   DTOs, Mappers)   |
                    +---------+----------+
                              |
          +-------------------+-------------------+
          |                                       |
+---------+----------+                 +----------+---------+
|    Domain          |                 |  Infrastructure    |
| (Entities,         |                 | (Repositories,     |
|  Value Objects,    |                 |  External APIs,    |
|  Domain Services)  |                 |  DB, Cache, Queue) |
+--------------------+                 +--------------------+
```

**Dependency rule:** Dependencies point inward. The Domain layer knows nothing about Express, PostgreSQL, or Redis. Application use cases depend on ports (interfaces), not concrete implementations. Infrastructure implements those ports. Presentation wires everything together.

### 1.3 Key Architecture Principles

1. **Domain-centric** — Business logic lives in entities and use cases, never in controllers or middleware.
2. **Type safety everywhere** — Every database query, API response, and external call has TypeScript types generated from Zod schemas.
3. **Fail fast, fail safe** — Validation at the boundary (Zod middleware), catch at the edge (global error handler).
4. **Observable by default** — Every request has a trace ID. Every mutation is logged. Every error is captured.
5. **Stateless horizontally** — Session state lives in Redis, not in process memory. Any instance can handle any request.
6. **Idempotent mutations** — Order creation, payment processing, and formula generation support idempotency keys.
7. **Indonesian regulatory compliance** — UU PDP, BPOM tracking, PSE registration, Halal certification tracking.

### 1.4 Deployment Architecture (Indonesia-Optimized)

```
                     CDN Indonesia / Cloudflare
                          (Jakarta edge)
                               |
                    +---------+---------+
                    |   API Gateway      |
                    | (Rate Limit, Auth, |
                    |  TLS Termination)  |
                    +---------+---------+
                              |
          +-------------------+-------------------+
          |                                       |
+---------+---------+                   +---------+---------+
|  App Server       |                   |  App Server       |
|  (Node/Express)   |                   |  (Node/Express)   |
|  Jakarta / IDC    |                   |  Jakarta / IDC    |
+---------+---------+                   +---------+---------+
          |                                       |
          +-------------------+-------------------+
                              |
              +---------------+---------------+
              |                               |
    +---------+---------+           +---------+---------+
    |  PostgreSQL 16    |           |     Redis 7       |
    |  (Primary +       |           |  (Session + Cache  |
    |   Read Replicas)  |           |   + Rate Limiter)  |
    +-------------------+           +-------------------+
              |
    +---------+---------+
    |     BullMQ         |
    |  (Redis-backed     |
    |   Job Queue)       |
    +-------------------+
```

**Hosting Recommendation:**
- Primary infrastructure in Jakarta (IDC) or Singapore (ap-southeast-1) for low latency to Indonesian users
- Use CDN Indonesia (PT CDN) or Cloudflare with Jakarta edge nodes for static asset delivery
- Multi-region PostgreSQL replicas in ap-southeast-3 (Jakarta) for disaster recovery

---

## 2. ARCHITECTURE OVERVIEW

### 2.1 Layer Definitions

**Domain Layer** (`/src/domain`):
- **Entities** — Core business objects with identity (User, Story, Formula, Order, Payment, Product, BeritaAcara)
- **Value Objects** — Immutable concepts with structural equality (Email, MoneyIDR, Percentage, EmotionalProfile, IndonesianAddress)
- **Domain Events** — Significant occurrences (OrderPlaced, FormulaGenerated, PaymentCompleted)
- **Domain Services** — Complex operations (FormulaPricingService, BPOMComplianceChecker, HalalCertificationValidator)

**Application Layer** (`/src/application`):
- **Use Cases** — Orchestrate domain entities for specific operations
- **Ports** — Interfaces for external communication (IPaymentGateway, IShippingProvider, IWhatsAppService, ILocationService, IBPOMValidator)
- **DTOs** — Data transfer objects for input/output
- **Mappers** — Transform between domain entities and DTOs
- **Validators** — Application-level validation (Zod schemas)

**Infrastructure Layer** (`/src/infrastructure`):
- **Repositories** — Concrete implementations of ports
- **External APIs** — HTTP clients for third-party services (Midtrans, Xendit, RajaOngkir, Twilio/WATI)
- **Database** — Drizzle ORM setup, connection pooling, migrations
- **Cache** — Redis client configuration, cache strategies
- **Queue** — BullMQ queue definitions and workers

**Presentation Layer** (`/src/presentation`):
- **Controllers** — HTTP request handlers
- **Middleware** — Auth, validation, rate limiting, logging, error handling, language detection, regulatory compliance
- **Routes** — Express route definitions
- **WebSocket** — Rasa conversation streaming handler

### 2.2 Request Lifecycle

```
HTTP Request
    |
    v
[Language Detection Middleware] → Read Accept-Language header, set locale context
    |
    v
[Rate Limiter Middleware] → Check Redis sliding window
    |
    v
[Regulatory Compliance Middleware] → UU PDP consent check, data handling audit
    |
    v
[Auth Middleware] → Verify JWT (if required), attach user to request
    |
    v
[Validation Middleware] → Parse + validate body/params/query via Zod
    |
    v
[Controller] → Extract validated input, call Use Case
    |
    v
[Use Case] → Orchestrate domain logic, call ports
    |
    v
[Domain Entity] → Execute business rules, emit events
    |
    v
[Repository] → Persist to PostgreSQL (or cache to Redis)
    |
    v
[Controller] → Format response DTO, send HTTP response
    |
    v
[Logging Middleware] → Log request duration, status, user
    |
    v
HTTP Response
```

---

## 3. PROJECT STRUCTURE (Indonesian Additions)

```
src/
├── domain/
│   ├── entities/
│   │   └── BeritaAcara.ts              -- Indonesian audit document entity
│   ├── value-objects/
│   │   ├── IndonesianAddress.ts        -- Province, city, district, subdistrict, RT/RW
│   │   ├── Phone.ts                    -- +62 validation
│   │   ├── MoneyIDR.ts                 -- IDR Rupiah value object (integer)
│   │   └── BPOMNumber.ts               -- BPOM registration number validation
│   └── domain-services/
│       ├── PPNCalculator.ts            -- Indonesian VAT (PPN 11%) calculator
│       ├── BPOMComplianceChecker.ts    -- Validate BPOM registration requirements
│       ├── HalalCertificationValidator.ts
│       └── ShippingCostCalculator.ts   -- RajaOngkir integration logic
│
├── application/
│   ├── use-cases/
│   │   ├── payments/
│   │   │   ├── MidtransChargeUseCase.ts
│   │   │   ├── XenditCreateInvoiceUseCase.ts
│   │   │   ├── QRISGenerateUseCase.ts
│   │   │   ├── VirtualAccountUseCase.ts
│   │   │   ├── ConvenienceStoreUseCase.ts
│   │   │   ├── InstallmentCalculateUseCase.ts
│   │   │   └── PaymentNotificationUseCase.ts
│   │   ├── shipping/
│   │   │   ├── CalculateCostUseCase.ts
│   │   │   ├── TrackShipmentUseCase.ts
│   │   │   └── ShippingWebhookUseCase.ts
│   │   ├── locations/
│   │   │   ├── ListProvincesUseCase.ts
│   │   │   ├── ListCitiesUseCase.ts
│   │   │   ├── ListDistrictsUseCase.ts
│   │   │   └── ListSubdistrictsUseCase.ts
│   │   ├── notifications/
│   │   │   └── SendWhatsAppNotificationUseCase.ts
│   │   ├── auth/
│   │   │   ├── WhatsAppOTPLoginUseCase.ts   -- WhatsApp OTP auth
│   │   │   └── WhatsAppOTPVerifyUseCase.ts
│   │   └── compliance/
│   │       ├── DataPortabilityUseCase.ts    -- UU PDP data portability
│   │       ├── RightToErasureUseCase.ts     -- UU PDP right to erasure
│   │       └── ConsentManagementUseCase.ts  -- UU PDP consent management
│   ├── ports/
│   │   ├── IPaymentGateway.ts
│   │   ├── IShippingProvider.ts
│   │   ├── IWhatsAppService.ts
│   │   ├── ILocationService.ts
│   │   ├── IBPOMValidator.ts
│   │   └── IConsentStore.ts
│   └── dto/
│       ├── payments/
│       │   ├── MidtransChargeDTO.ts
│       │   ├── QRISGenerateDTO.ts
│       │   └── InstallmentCalculateDTO.ts
│       └── shipping/
│           ├── ShippingCostDTO.ts
│           └── TrackingDTO.ts
│
├── infrastructure/
│   ├── external/
│   │   ├── payment/
│   │   │   ├── MidtransGateway.ts           -- Midtrans Snap/Core API
│   │   │   ├── XenditGateway.ts             -- Xendit Invoice/API
│   │   │   └── PaymentFactory.ts            -- Factory for provider selection
│   │   ├── shipping/
│   │   │   ├── RajaOngkirProvider.ts         -- RajaOngkir API v2
│   │   │   ├── BiteshipProvider.ts           -- Biteship multi-carrier (fallback)
│   │   │   └── ShippingFactory.ts
│   │   ├── location/
│   │   │   ├── RajaOngkirLocationProvider.ts  -- Province/city/district from RajaOngkir
│   │   │   └── LocationCache.ts               -- Cache location data in Redis
│   │   ├── whatsapp/
│   │   │   ├── TwilioWhatsAppProvider.ts      -- Twilio WhatsApp Business API
│   │   │   ├── WATIProvider.ts               -- WATI (WhatsApp Team Inbox)
│   │   │   ├── FonnteProvider.ts             -- Fonnte (local Indonesia provider)
│   │   │   └── WhatsAppFactory.ts
│   │   ├── compliance/
│   │   │   ├── BPOMValidator.ts              -- BPOM registration number validator
│   │   │   └── PSEValidator.ts               -- PSE (Penyelenggara Sistem Elektronik) validation
│   │   └── email/
│   │       ├── SendGridProvider.ts
│   │       └── EmailTemplates.ts
│   └── database/
│       └── schema/
│           ├── berita-acara.ts               -- Drizzle schema for berita_acara
│           └── shipping-costs.ts             -- Drizzle schema for shipping cost cache
│
├── presentation/
│   ├── routes/
│   │   ├── payment.routes.ts               -- /v1/payments/*
│   │   ├── shipping.routes.ts              -- /v1/shipping/*
│   │   ├── location.routes.ts             -- /v1/locations/*
│   │   └── compliance.routes.ts           -- /v1/compliance/* (PDP, consent)
│   ├── controllers/
│   │   ├── PaymentController.ts
│   │   ├── ShippingController.ts
│   │   ├── LocationController.ts
│   │   └── ComplianceController.ts
│   ├── middleware/
│   │   ├── language-detection.middleware.ts -- Accept-Language header handler
│   │   ├── regulatory-compliance.middleware.ts -- UU PDP compliance checks
│   │   └── consent.middleware.ts            -- Consent verification
│   └── validators/
│       ├── payment.validation.ts
│       ├── shipping.validation.ts
│       └── location.validation.ts
│
├── config/
│   ├── payment.config.ts                    -- Midtrans/Xendit keys
│   ├── shipping.config.ts                   -- RajaOngkir API key
│   ├── whatsapp.config.ts                   -- Twilio/WATI credentials
│   └── compliance.config.ts                 -- BPOM, PSE config
│
└── shared/
    └── utils/
        ├── currency.ts                      -- IDR formatting (integer to display)
        └── compliance.ts                    -- Shared compliance helpers
```

---

## 4. PAYMENT GATEWAY — Midtrans / Xendit Integration

### 4.1 Payment Gateway Interface

```typescript
// application/ports/IPaymentGateway.ts
export interface IPaymentGateway {
  charge(data: ChargeInput): Promise<ChargeResult>
  createInvoice(data: InvoiceInput): Promise<InvoiceResult>
  generateQRIS(data: QRISInput): Promise<QRISResult>
  generateVirtualAccount(data: VAInput): Promise<VAResult>
  generateConvenienceStore(data: StoreInput): Promise<StoreResult>
  calculateInstallment(data: InstallmentInput): Promise<InstallmentResult>
  refund(transactionId: string, amount: number, reason: string): Promise<RefundResult>
  verifyWebhookSignature(payload: unknown, signature: string): boolean
  parseWebhookEvent(payload: unknown): PaymentEvent
}
```

### 4.2 Midtrans Gateway Implementation

```typescript
// infrastructure/external/payment/MidtransGateway.ts
import { Snap } from 'midtrans-client'
import { paymentConfig } from '@/config/payment.config'

export class MidtransGateway implements IPaymentGateway {
  private snap: Snap
  private core: CoreApi

  constructor() {
    this.snap = new Snap({
      isProduction: paymentConfig.midtrans.isProduction,
      serverKey: paymentConfig.midtrans.serverKey,
      clientKey: paymentConfig.midtrans.clientKey,
    })
    this.core = new CoreApi({
      isProduction: paymentConfig.midtrans.isProduction,
      serverKey: paymentConfig.midtrans.serverKey,
      clientKey: paymentConfig.midtrans.clientKey,
    })
  }

  async charge(data: ChargeInput): Promise<ChargeResult> {
    const parameter = {
      transaction_details: {
        order_id: data.orderId,
        gross_amount: data.amount, // IDR Rupiah
      },
      payment_type: this.mapPaymentMethod(data.paymentMethod),
      customer_details: {
        first_name: data.customer.firstName,
        last_name: data.customer.lastName,
        email: data.customer.email,
        phone: data.customer.phone,
      },
      item_details: data.items.map((item) => ({
        id: item.id,
        price: item.price,
        quantity: item.quantity,
        name: item.name,
      })),
    }

    const transaction = await this.snap.createTransaction(parameter)
    return {
      transactionId: transaction.token,
      redirectUrl: transaction.redirect_url,
      status: 'pending',
    }
  }

  async generateQRIS(data: QRISInput): Promise<QRISResult> {
    const response = await this.core.charge({
      payment_type: 'qris',
      transaction_details: {
        order_id: data.orderId,
        gross_amount: data.amount,
      },
      customer_details: { first_name: data.customerName },
    })
    return {
      transactionId: response.transaction_id,
      qrString: response.actions[0]?.url || '',
      qrImageUrl: response.actions[1]?.url || '',
      status: 'pending',
    }
  }

  async generateVirtualAccount(data: VAInput): Promise<VAResult> {
    const response = await this.core.charge({
      payment_type: 'bank_transfer',
      transaction_details: {
        order_id: data.orderId,
        gross_amount: data.amount,
      },
      bank_transfer: { bank: data.bank },
      customer_details: { first_name: data.customerName },
    })
    return {
      transactionId: response.transaction_id,
      vaNumber: response.va_numbers[0]?.va_number || '',
      bank: data.bank.toUpperCase(),
      status: 'pending',
    }
  }

  async generateConvenienceStore(data: StoreInput): Promise<StoreResult> {
    const response = await this.core.charge({
      payment_type: 'cstore',
      transaction_details: {
        order_id: data.orderId,
        gross_amount: data.amount,
      },
      cstore: { store: data.store, message: data.customerName },
    })
    return {
      transactionId: response.transaction_id,
      paymentCode: response.payment_code || '',
      store: data.store,
      status: 'pending',
    }
  }

  private mapPaymentMethod(method: string): string {
    const map: Record<string, string> = {
      gopay: 'gopay', ovo: 'ovo', dana: 'dana',
      shopeepay: 'shopeepay', linkaja: 'linkaja',
      credit_card: 'credit_card',
      bank_transfer: 'bank_transfer',
    }
    return map[method] || 'bank_transfer'
  }
}
```

### 4.3 Xendit Gateway Implementation

```typescript
// infrastructure/external/payment/XenditGateway.ts
import Xendit from 'xendit-node'
import { paymentConfig } from '@/config/payment.config'

export class XenditGateway implements IPaymentGateway {
  private xendit: Xendit

  constructor() {
    this.xendit = new Xendit({
      secretKey: paymentConfig.xendit.secretKey,
    })
  }

  async createInvoice(data: InvoiceInput): Promise<InvoiceResult> {
    const { Invoice } = this.xendit
    const invoice = await Invoice.createInvoice({
      externalId: data.orderId,
      amount: data.amount,
      payerEmail: data.customer.email,
      description: `Pesanan Historia ${data.orderId}`,
      customer: {
        givenNames: data.customer.firstName,
        surname: data.customer.lastName,
        mobileNumber: data.customer.phone,
      },
      invoiceDuration: 3600, // 1 hour expiry
      currency: 'IDR',
      successRedirectUrl: `${paymentConfig.redirectBase}/pesanan/${data.orderId}/sukses`,
      failureRedirectUrl: `${paymentConfig.redirectBase}/pesanan/${data.orderId}/gagal`,
    })
    return {
      id: invoice.id!,
      invoiceUrl: invoice.invoiceUrl!,
      status: invoice.status!,
      expiryDate: invoice.expiryDate!,
    }
  }
}
```

---

## 5. SHIPPING INTEGRATION — RajaOngkir

### 5.1 Shipping Provider Interface

```typescript
// application/ports/IShippingProvider.ts
export interface IShippingProvider {
  calculateCost(input: ShippingCostInput): Promise<ShippingCostResult[]>
  track(awbNumber: string, courier: string): Promise<TrackingResult>
}

export interface ShippingCostInput {
  originCityId: string
  destinationCityId: string
  weightGrams: number
  couriers: string[]
}

export interface ShippingCostResult {
  courier: string
  services: Array<{
    service: string
    description: string
    cost: number    // IDR Rupiah
    etd: string     // Estimated time of delivery
  }>
}

export interface TrackingResult {
  courier: string
  awbNumber: string
  status: string
  origin: string
  destination: string
  history: Array<{ date: string; location: string; description: string }>
  estimatedDelivery?: string
}
```

### 5.2 RajaOngkir Provider

```typescript
// infrastructure/external/shipping/RajaOngkirProvider.ts
import axios from 'axios'
import { shippingConfig } from '@/config/shipping.config'

export class RajaOngkirProvider implements IShippingProvider {
  private client = axios.create({
    baseURL: 'https://api.rajaongkir.com/starter',
    headers: { key: shippingConfig.rajaongkir.apiKey },
  })

  async calculateCost(input: ShippingCostInput): Promise<ShippingCostResult[]> {
    const results: ShippingCostResult[] = []

    for (const courier of input.couriers) {
      const response = await this.client.post('/cost', {
        origin: input.originCityId,
        destination: input.destinationCityId,
        weight: input.weightGrams,
        courier,
      })

      const costs = response.data.rajaongkir.results[0]?.costs || []
      results.push({
        courier,
        services: costs.map((c: Record<string, unknown>) => ({
          service: c.service,
          description: c.description,
          cost: c.cost[0]?.value || 0,
          etd: c.cost[0]?.etd || '-',
        })),
      })
    }

    return results
  }

  async track(awbNumber: string, courier: string): Promise<TrackingResult> {
    const response = await this.client.post('/waybill', {
      waybill: awbNumber,
      courier,
    })

    const data = response.data.rajaongkir.result
    const manifest = data.manifest || []
    return {
      courier: data.delivery.company,
      awbNumber: data.delivery.courier.tracking_number,
      status: data.delivery.status,
      origin: data.delivery.origin,
      destination: data.delivery.destination,
      history: manifest.map((m: Record<string, unknown>) => ({
        date: m.manifest_date,
        location: m.city_name,
        description: m.manifest_description,
      })),
      estimatedDelivery: data.delivery.estimated_delivery,
    }
  }
}
```

---

## 6. WHATSAPP / SMS NOTIFICATIONS

### 6.1 WhatsApp Service Interface

```typescript
// application/ports/IWhatsAppService.ts
export interface IWhatsAppService {
  sendOTP(phone: string, otp: string): Promise<void>
  sendOrderConfirmation(phone: string, order: OrderData): Promise<void>
  sendShippingUpdate(phone: string, tracking: TrackingData): Promise<void>
  sendFormulaReady(phone: string, formula: FormulaData): Promise<void>
  sendPaymentReminder(phone: string, payment: PaymentData): Promise<void>
}
```

### 6.2 Twilio WhatsApp Provider

```typescript
// infrastructure/external/whatsapp/TwilioWhatsAppProvider.ts
import twilio from 'twilio'
import { whatsAppConfig } from '@/config/whatsapp.config'

export class TwilioWhatsAppProvider implements IWhatsAppService {
  private client: twilio.Twilio

  constructor() {
    this.client = twilio(whatsAppConfig.twilio.accountSid, whatsAppConfig.twilio.authToken)
  }

  async sendOTP(phone: string, otp: string): Promise<void> {
    await this.client.messages.create({
      from: `whatsapp:${whatsAppConfig.twilio.whatsappNumber}`,
      to: `whatsapp:${phone}`,
      body: `Kode OTP Historia Perfumery Anda: ${otp}. Berlaku 5 menit. Jangan bagikan kode ini kepada siapa pun.`,
    })
  }

  async sendOrderConfirmation(phone: string, order: OrderData): Promise<void> {
    await this.client.messages.create({
      from: `whatsapp:${whatsAppConfig.twilio.whatsappNumber}`,
      to: `whatsapp:${phone}`,
      body: `Halo! Pesanan Anda #${order.orderNumber} telah dikonfirmasi. Total: Rp ${order.totalAmount.toLocaleString('id-ID')}. Kami akan memberitahu update pengiriman via WhatsApp.`,
    })
  }

  async sendShippingUpdate(phone: string, tracking: TrackingData): Promise<void> {
    await this.client.messages.create({
      from: `whatsapp:${whatsAppConfig.twilio.whatsappNumber}`,
      to: `whatsapp:${phone}`,
      body: `Update Pengiriman: Paket Anda ${tracking.status} di ${tracking.location}. AWB: ${tracking.awbNumber} (${tracking.courier}).`,
    })
  }
}
```

---

## 7. LOCATION API — RajaOngkir Cascading Data

### 7.1 Location Service Interface

```typescript
// application/ports/ILocationService.ts
export interface ILocationService {
  getProvinces(): Promise<Province[]>
  getCities(provinceId: string): Promise<City[]>
  getDistricts(cityId: string): Promise<District[]>
  getSubdistricts(districtId: string): Promise<Subdistrict[]>
}

export interface Province { id: string; name: string }
export interface City { id: string; provinceId: string; name: string; type: string }
export interface District { id: string; cityId: string; name: string }
export interface Subdistrict { id: string; districtId: string; name: string }
```

### 7.2 RajaOngkir Location Provider with Cache

```typescript
// infrastructure/external/location/RajaOngkirLocationProvider.ts
export class RajaOngkirLocationProvider implements ILocationService {
  private cache: ICacheStore

  constructor(cache: ICacheStore) {
    this.cache = cache
  }

  async getProvinces(): Promise<Province[]> {
    const cached = await this.cache.get<Province[]>('location:provinces')
    if (cached) return cached

    const response = await axios.get('https://api.rajaongkir.com/starter/province', {
      headers: { key: this.apiKey },
    })
    const provinces = response.data.rajaongkir.results.map((p: Record<string, unknown>) => ({
      id: p.province_id,
      name: p.province,
    }))

    await this.cache.set('location:provinces', provinces, 86400) // 24h TTL
    return provinces
  }

  async getCities(provinceId: string): Promise<City[]> {
    const cacheKey = `location:cities:${provinceId}`
    const cached = await this.cache.get<City[]>(cacheKey)
    if (cached) return cached

    const response = await axios.get('https://api.rajaongkir.com/starter/city', {
      params: { province: provinceId },
      headers: { key: this.apiKey },
    })
    const cities = response.data.rajaongkir.results.map((c: Record<string, unknown>) => ({
      id: c.city_id,
      provinceId: c.province_id,
      name: c.city_name,
      type: c.type,
    }))

    await this.cache.set(cacheKey, cities, 86400)
    return cities
  }
}
```

---

## 8. REGULATORY COMPLIANCE — Indonesia

### 8.1 UU PDP Compliance (Undang-Undang Perlindungan Data Pribadi)

```typescript
// presentation/middleware/regulatory-compliance.middleware.ts
export function regulatoryCompliance() {
  return async (req: Request, res: Response, next: NextFunction) => {
    // 1. Consent check for data processing
    if (req.method === 'POST' || req.method === 'PATCH') {
      const consent = await consentStore.getConsent(req.user?.id)
      if (req.path.includes('/stories') && !consent?.storyProcessing) {
        throw new ComplianceError('Consent required for story processing', 'CONSENT_REQUIRED')
      }
    }

    // 2. Log data access for audit (UU PDP Pasal 35)
    if (req.user && ['GET', 'PATCH', 'DELETE'].includes(req.method)) {
      await auditLogService.log({
        userId: req.user.id,
        action: `${req.method}_${req.path}`,
        entityType: req.path.split('/')[2] || 'unknown',
        entityId: req.params.id,
        timestamp: new Date(),
        purpose: 'data_processing',
      })
    }

    next()
  }
}

// application/use-cases/compliance/RightToErasureUseCase.ts
export class RightToErasureUseCase {
  async execute(userId: string): Promise<void> {
    // UU PDP Pasal 26 — Right to erasure
    // Anonymize or delete all personal data
    await this.userRepository.anonymize(userId)
    await this.storyRepository.anonymizeByUser(userId)
    await this.addressRepository.deleteByUser(userId)
    await this.consentStore.revokeAll(userId)
    await this.auditLogService.log({
      userId, action: 'RIGHT_TO_ERASURE', entityType: 'user', entityId: userId,
    })
  }
}

// application/use-cases/compliance/DataPortabilityUseCase.ts
export class DataPortabilityUseCase {
  async execute(userId: string): Promise<PortableData> {
    // UU PDP Pasal 27 — Data portability
    // Export all user data in structured, machine-readable format
    const user = await this.userRepository.findById(userId)
    const stories = await this.storyRepository.findByUserId(userId)
    const formulas = await this.formulaRepository.findByUserId(userId)
    const orders = await this.orderRepository.findByUserId(userId)

    return {
      format: 'application/json',
      exportedAt: new Date().toISOString(),
      data: { user, stories, formulas, orders },
    }
  }
}
```

### 8.2 BPOM Compliance

```typescript
// infrastructure/external/compliance/BPOMValidator.ts
export class BPOMValidator {
  /**
   * Validate BPOM cosmetic registration number format
   * Format: NA + 12 digits (cosmetic notification)
   * Example: NA18200100001
   */
  validateRegistrationNumber(number: string): boolean {
    const bpomRegex = /^NA\d{12}$/
    return bpomRegex.test(number)
  }

  /**
   * Validate ingredient against BPOM prohibited substances list
   */
  async validateIngredients(ingredients: string[]): Promise<ValidationResult> {
    const prohibitedList = await this.getProhibitedSubstances()
    const prohibited = ingredients.filter((ing) =>
      prohibitedList.some((p) => p.toLowerCase() === ing.toLowerCase())
    )
    return {
      isCompliant: prohibited.length === 0,
      prohibitedIngredients: prohibited,
      message: prohibited.length > 0
        ? `Bahan-bahan ini tidak diizinkan oleh BPOM: ${prohibited.join(', ')}`
        : 'Semua bahan sesuai regulasi BPOM',
    }
  }

  private async getProhibitedSubstances(): Promise<string[]> {
    // Fetch from BPOM API or maintain local cache
    return ['hydroquinone', 'mercury', 'retinoic_acid', 'resorcinol']
  }
}
```

### 8.3 PSE Registration

```typescript
// infrastructure/external/compliance/PSEValidator.ts
export class PSEValidator {
  /**
   * PSE (Penyelenggara Sistem Elektronik) registration
   * Required for all electronic system providers in Indonesia
   * per Kominfo Regulation No. 5/2020
   */
  async validateRegistration(): Promise<PSEStatus> {
    // Check if the app is registered with Kominfo
    // Tanda Daftar PSE should be displayed in the app footer
    return {
      registered: true,
      registrationNumber: 'PSE-2026-XXXXX',
      companyName: 'PT Historia Parfum Nusantara',
      status: 'active',
      validUntil: '2027-07-13',
    }
  }
}
```

---

## 9. LANGUAGE DETECTION MIDDLEWARE

```typescript
// presentation/middleware/language-detection.middleware.ts
import { Request, Response, NextFunction } from 'express'

const SUPPORTED_LOCALES = ['id', 'en']
const DEFAULT_LOCALE = 'id'

export function languageDetection() {
  return (req: Request, res: Response, next: NextFunction) => {
    // 1. Check query parameter override
    const queryLocale = req.query.lang as string
    if (queryLocale && SUPPORTED_LOCALES.includes(queryLocale)) {
      req.locale = queryLocale
      res.setHeader('Content-Language', queryLocale)
      next()
      return
    }

    // 2. Check Accept-Language header
    const acceptLanguage = req.headers['accept-language']
    if (acceptLanguage) {
      const preferred = acceptLanguage
        .split(',')
        .map((lang) => {
          const [locale, q = '1.0'] = lang.split(';q=')
          return { locale: locale.trim().split('-')[0], quality: parseFloat(q) }
        })
        .sort((a, b) => b.quality - a.quality)
        .find((l) => SUPPORTED_LOCALES.includes(l.locale))

      if (preferred) {
        req.locale = preferred.locale
        res.setHeader('Content-Language', preferred.locale)
        next()
        return
      }
    }

    // 3. Default to Indonesian
    req.locale = DEFAULT_LOCALE
    res.setHeader('Content-Language', DEFAULT_LOCALE)
    next()
  }
}
```

---

## 10. BACKGROUND JOBS — Indonesian Additions

### 10.1 WhatsApp Notification Queue

```typescript
// infrastructure/queue/workers/WhatsAppWorker.ts
export class WhatsAppWorker {
  constructor() {
    this.worker = new Worker<WhatsAppJobData>('whatsapp', async (job) => {
      const { type, phone, data } = job.data
      const provider = WhatsAppFactory.getProvider()

      switch (type) {
        case 'otp':
          await provider.sendOTP(phone, data.otp)
          break
        case 'order_confirmation':
          await provider.sendOrderConfirmation(phone, data.order)
          break
        case 'shipping_update':
          await provider.sendShippingUpdate(phone, data.tracking)
          break
        case 'payment_reminder':
          await provider.sendPaymentReminder(phone, data.payment)
          break
        case 'formula_ready':
          await provider.sendFormulaReady(phone, data.formula)
          break
      }
    }, { connection: this.connection, concurrency: 10 })
  }
}
```

### 10.2 Queue Definitions

| Queue | Jobs | Priority | Concurrency | Description |
|-------|------|----------|-------------|-------------|
| `email` | Welcome, Order confirmation, Shipping update | High | 5 | Transactional emails |
| `whatsapp` | OTP, Order confirmation, Shipping update, Payment reminder | High | 10 | WhatsApp notifications |
| `payment-processing` | Midtrans charge, Xendit invoice, QRIS generate | Critical | 5 | Payment processing |
| `shipping-tracking` | RajaOngkir track, Update status | Medium | 3 | Shipping status updates |
| `formula-generation` | Generate formula, Refine formula | High | 2 | AI formula generation |
| `order-processing` | Validate stock, Process payment, Start production | Critical | 3 | Order fulfillment |
| `data-retention` | UU PDP cleanup, Log archival, Soft-delete purge | Low | 1 | Compliance maintenance |

---

## 11. ENVIRONMENT VARIABLES — Indonesian Market

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `REDIS_URL` | Redis connection string | Yes |
| `JWT_ACCESS_SECRET` | JWT access token signing secret | Yes |
| `JWT_REFRESH_SECRET` | JWT refresh token signing secret | Yes |
| `MIDTRANS_SERVER_KEY` | Midtrans server key (production/development) | Yes |
| `MIDTRANS_CLIENT_KEY` | Midtrans client key | Yes |
| `MIDTRANS_IS_PRODUCTION` | Midtrans environment flag | Yes |
| `XENDIT_SECRET_KEY` | Xendit secret API key | No |
| `RAJAONGKIR_API_KEY` | RajaOngkir API key | Yes |
| `RAJAONGKIR_BASE_URL` | RajaOngkir endpoint (starter/basic/pro) | Yes |
| `TWILIO_ACCOUNT_SID` | Twilio Account SID | Yes |
| `TWILIO_AUTH_TOKEN` | Twilio Auth Token | Yes |
| `TWILIO_WHATSAPP_NUMBER` | Twilio WhatsApp sender number | Yes |
| `WATI_API_KEY` | WATI API key (alternative provider) | No |
| `WATI_INSTANCE_ID` | WATI instance ID | No |
| `FONNTE_API_KEY` | Fonnte API key (local Indonesia provider) | No |
| `SENDGRID_API_KEY` | SendGrid API key | Yes |
| `S3_ACCESS_KEY_ID` | S3-compatible storage access key | Yes |
| `S3_SECRET_ACCESS_KEY` | S3-compatible storage secret key | Yes |
| `S3_BUCKET` | Storage bucket name | Yes |
| `S3_ENDPOINT` | S3 endpoint (Cloudflare R2 / CDN Indonesia) | Yes |
| `S3_REGION` | Storage region | Yes |
| `PSE_REGISTRATION_NUMBER` | Kominfo PSE registration number | Yes |
| `CDN_BASE_URL` | CDN base URL (CDN Indonesia / Cloudflare) | Yes |

---

## 12. ERROR HANDLING — Indonesian Compliance

### 12.1 Compliance Error

```typescript
// shared/errors/ComplianceError.ts
export class ComplianceError extends AppError {
  constructor(message: string, code = 'COMPLIANCE_ERROR') {
    super(message, 403, code)
  }
}

export class ConsentRequiredError extends ComplianceError {
  constructor() {
    super('Persetujuan data diperlukan untuk memproses permintaan ini', 'CONSENT_REQUIRED')
  }
}

export class DataPortabilityError extends ComplianceError {
  constructor() {
    super('Gagal mengekspor data. Silakan coba lagi.', 'DATA_PORTABILITY_ERROR')
  }
}
```

### 12.2 Payment Error Codes for Indonesia

| HTTP Status | Error Code | Description |
|-------------|-----------|-------------|
| 400 | `INVALID_PAYMENT_METHOD` | Payment method not available in Indonesia |
| 400 | `QRIS_EXPIRED` | QRIS payment code has expired |
| 400 | `VA_EXPIRED` | Virtual account payment has expired |
| 402 | `PAYMENT_FAILED_MIDTRANS` | Midtrans transaction failed |
| 402 | `PAYMENT_FAILED_XENDIT` | Xendit transaction failed |
| 402 | `INSUFFICIENT_BALANCE` | E-wallet balance insufficient |
| 403 | `INSTALLMENT_UNAVAILABLE` | Installment not available for this amount |
| 502 | `SHIPPING_API_ERROR` | RajaOngkir API unavailable |
| 502 | `WHATSAPP_API_ERROR` | WhatsApp API unavailable |

---

## 13. MIDDLEWARE STACK (Updated for Indonesia)

```typescript
// app.ts
import helmet from 'helmet'
import cors from 'cors'
import { languageDetection } from '@/presentation/middleware/language-detection.middleware'
import { rateLimit } from '@/presentation/middleware/rate-limit.middleware'
import { regulatoryCompliance } from '@/presentation/middleware/regulatory-compliance.middleware'

// Middleware order — applied sequentially
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", 'https://app.midtrans.com', 'https://cdn.historia.perfumery'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      imgSrc: ["'self'", 'https:', 'data:'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      connectSrc: ["'self'", 'https://api.historia.perfumery', 'https://api.rajaongkir.com', 'wss://api.historia.perfumery'],
      frameAncestors: ["'none'"],
    },
  },
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
  xFrameOptions: { action: 'deny' },
}))

app.use(cors({
  origin: ['https://historia.perfumery', 'https://admin.historia.perfumery'],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Idempotency-Key', 'Accept-Language'],
  exposedHeaders: ['X-RateLimit-Limit', 'X-RateLimit-Remaining', 'X-RateLimit-Reset', 'Content-Language'],
  maxAge: 86400,
}))

// Language detection (before auth so error messages are localized)
app.use(languageDetection())

// Global rate limit
app.use(rateLimit('public'))

// Regulatory compliance checks
app.use('/v1/stories', regulatoryCompliance())
app.use('/v1/users', regulatoryCompliance())

// Input sanitization
app.use(xssClean())
app.use(express.json({ limit: '1mb' }))
```

---

## 14. API REFERENCE — Indonesian Additions

### 14.1 Additional Endpoints

| Method | Path | Auth | Rate Limit | Description |
|--------|------|------|-----------|-------------|
| POST | `/v1/auth/login/whatsapp` | — | Auth | Send WhatsApp OTP |
| POST | `/v1/auth/login/whatsapp/verify` | — | Auth | Verify WhatsApp OTP |
| POST | `/v1/payments/midtrans/charge` | Yes | Payment | Midtrans charge |
| POST | `/v1/payments/xendit/invoice` | Yes | Payment | Xendit invoice |
| POST | `/v1/payments/midtrans/refund` | Admin | Payment | Midtrans refund |
| POST | `/v1/payments/qris/generate` | Yes | Payment | Generate QRIS code |
| POST | `/v1/payments/virtual-account` | Yes | Payment | Generate VA number |
| POST | `/v1/payments/convenience-store` | Yes | Payment | Alfamart/Indomaret code |
| POST | `/v1/payments/installment/calculate` | Yes | Payment | Calculate installments |
| POST | `/v1/shipping/cost` | Yes | Shipping | Calculate shipping cost |
| POST | `/v1/shipping/track` | Yes | Shipping | Track shipment |
| GET | `/v1/locations/provinces` | — | Public | List provinces |
| GET | `/v1/locations/cities` | — | Public | List cities by province |
| GET | `/v1/locations/districts` | — | Public | List districts by city |
| GET | `/v1/locations/subdistricts` | — | Public | List subdistricts |
| POST | `/v1/compliance/data-portability` | Yes | User | Export personal data (UU PDP) |
| POST | `/v1/compliance/right-to-erasure` | Yes | User | Request data deletion |
| GET | `/v1/compliance/consent` | Yes | User | Get consent settings |
| PATCH | `/v1/compliance/consent` | Yes | User | Update consent |
| POST | `/v1/webhooks/payment/midtrans` | Signature | — | Midtrans payment notification |
| POST | `/v1/webhooks/payment/xendit` | Signature | — | Xendit payment notification |
| POST | `/v1/webhooks/shipping` | Signature | — | Shipping status update |
| GET | `/v1/admin/berita-acara` | Admin | Admin | List berita acara |
| POST | `/v1/admin/berita-acara` | Admin | Admin | Create berita acara |
| POST | `/v1/admin/berita-acara/:id/sign` | Admin | Admin | Sign berita acara |

---

> **Document Maintainer:** Backend Architecture Team  
> **Next Review:** January 2027  
> **Questions?** Contact `#backend-architecture` on Slack  
> **See Also:** [12_Database_ERD.md](./12_Database_ERD.md) | [13_API_Specification.md](./13_API_Specification.md)
