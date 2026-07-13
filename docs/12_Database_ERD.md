# HISTORIA PERFUMERY — Database ERD & Schema Specification (ID)

> **Version:** 1.1.0  
> **Last Updated:** July 2026  
> **Author:** Database Architecture Team  
> **Status:** Production-Ready — Indonesian Market Adaptation

---

## 1. Introduction

### 1.1 Database Philosophy

Historia Perfumery sits at the intersection of luxury perfumery and artificial intelligence. Our database must reflect this duality: structured enough to enforce business rules and transactional integrity, yet flexible enough to store the rich, emotional narratives that drive our AI perfumer, **Rasa**, to create bespoke fragrances.

We adopt a **relational + document hybrid** approach using **PostgreSQL 16+**. This is not an accident — it is a deliberate architectural choice that gives us the best of both worlds:

| Layer | Approach | Why |
|-------|----------|-----|
| **Core entities** (users, orders, payments, addresses) | Strictly relational (normalised 3NF) | ACID compliance, referential integrity, no ambiguous relationships |
| **Rich data** (stories, emotional profiles, formula notes, SEO fields) | JSONB document columns | Schemaless flexibility for evolving AI outputs; no JOIN explosion for deeply nested data |
| **Search & analytics** | PostgreSQL built-in (GIN/trigram indexes, full-text search) | Avoids introducing Elasticsearch or a separate document store until scale demands it |

### 1.2 Why PostgreSQL?

- **Mature JSONB support** — indexing, path queries, and manipulation operators make JSONB a first-class citizen, not an afterthought.
- **Row-Level Security (RLS)** — we enforce tenant isolation (users see only their own stories/formulas) at the database level, not just the application layer.
- **Declarative partitioning** — orders and audit logs are partitioned by month natively, keeping query performance predictable as data grows.
- **Extensions** — `pgcrypto` (UUID generation), `pg_trgm` (fuzzy text search), `uuid-ossp`, `citext` (case-insensitive email lookups).
- **No licensing cost** — critical for a brand that may scale globally with multiple PoP regions.

### 1.3 Technology Recommendation

| Component | Technology | Version |
|-----------|------------|---------|
| Database | PostgreSQL | 16.x (or latest stable) |
| Connection Pooling | PgBouncer | 1.22+ |
| ORM / Query Builder | Prisma (TypeScript) or Drizzle ORM | Latest |
| Migration Tool | `node-pg-migrate` or Prisma Migrate | Latest |
| Caching (read-heavy) | Redis 7.x (for session store & hot data) | 7.x |
| Full-Text Search | PostgreSQL `tsvector` + GIN index | Built-in |
| Backup | `pg_dump` + WAL archiving to S3/Cloudflare R2 | — |

---

## 2. Entity Relationship Overview

Below is the complete **ASCII Entity Relationship Diagram** for the Historia Perfumery database. Notation:

- `*` — mandatory (NOT NULL)
- `o` — optional (NULL allowed)
- `--<` — one-to-many relationship
- `--||` — one-to-one relationship
- `<>` — many-to-many (resolved via junction table)

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                               HISTORIA PERFUMERY ERD                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                      │
│  ┌──────────────┐     ┌──────────────────┐     ┌───────────────────┐               │
│  │    users     │──<──│     stories      │──<──│     formulas      │               │
│  │  (core)      │     │  (narratives)    │     │  (perfume recipes)│               │
│  └──────┬───────┘     └──────────────────┘     └────────┬──────────┘               │
│         │                                                │                          │
│         │                                                │                          │
│         │<───────────────────────────────────────────────┘                          │
│         │                                                                           │
│         │──<──┌──────────────┐     ┌──────────────┐     ┌──────────────────┐       │
│         │     │  addresses   │     │    orders    │──<──│    payments      │       │
│         │     └──────────────┘     └──────┬───────┘     └──────────────────┘       │
│         │                                  │                                        │
│         │──<──┌──────────────┐            │                                        │
│         │     │ reviews      │<────────────┘                                        │
│         │     └──────────────┘                                                      │
│         │                                                                           │
│         │──<──┌──────────────────┐     ┌──────────────────┐                        │
│         │     │  referrals       │──<──│  rewards         │                        │
│         │     └──────────────────┘     └──────────────────┘                        │
│         │                                                                           │
│         │──<──┌──────────────────┐                                                   │
│         │     │  notifications   │                                                   │
│         │     └──────────────────┘                                                   │
│         │                                                                           │
│         │──<──┌──────────────────┐                                                   │
│         │     │  audit_logs      │                                                   │
│         │     └──────────────────┘                                                   │
│         │                                                                           │
│         │──<──┌──────────────────┐     ┌──────────────────┐                        │
│         │     │  sessions        │     │  articles        │                        │
│         │     └──────────────────┘     └────────┬─────────┘                        │
│         │                                       │ (author_id)                      │
│         │                                       └───────────────────┐              │
│         │                                                           │              │
│  ┌──────┴────────┐     ┌──────────────────┐     ┌──────────────────┐│             │
│  │  collections  │──<──│    products      │──<──│   reviews        ││             │
│  └───────────────┘     └────────┬─────────┘     └──────────────────┘│             │
│                                 │                                    │             │
│                                 │  ┌──────────────────┐              │             │
│                                 └──│ formula_products │              │             │
│                                    │  (junction)      │              │             │
│                                    └──────────────────┘              │             │
│                                                                      │             │
│  ┌──────────────┐     ┌──────────────────┐     ┌──────────────────┐  │             │
│  │  ingredients │     │ berita_acara     │     │ collection_      │  │             │
│  │              │     │ (audit docs)     │     │ products (direct) │  │             │
│  └──────────────┘     └──────────────────┘     └──────────────────┘  │             │
│                                                                      │             │
│  ┌──────────────┐     ┌──────────────────┐                           │             │
│  │  faq         │     │  contacts        │                           │             │
│  └──────────────┘     └──────────────────┘                           │             │
│                                                                      │             │
│  ┌──────────────┐                                                    │             │
│  │  testimonials│                                                    │             │
│  └──────────────┘                                                    │             │
│                                                                                      │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

### 2.1 Relationship Summary

| Entity A | Relationship | Entity B | Cardinality | Description |
|----------|-------------|----------|-------------|-------------|
| `users` | creates | `stories` | 1:N | A user can have many Rasa conversations |
| `users` | owns | `formulas` | 1:N | A user can have many custom formulas |
| `users` | places | `orders` | 1:N | A user can place many orders |
| `users` | writes | `reviews` | 1:N | A user can write many reviews |
| `users` | has | `addresses` | 1:N | A user can have multiple shipping/billing addresses |
| `users` | receives | `notifications` | 1:N | A user can have many notifications |
| `users` | triggers | `audit_logs` | 1:N | Admin/audit trail |
| `users` | refers | `referrals` | 1:N | Referrer relationship |
| `users` | authors | `articles` | 1:N | Blog/journal articles |
| `stories` | generates | `formulas` | 1:1 | Each story produces exactly one formula |
| `formulas` | ordered in | `orders` | 1:N | A formula may be reordered |
| `orders` | receives | `payments` | 1:1 | Each order has one payment |
| `orders` | ships to | `addresses` | N:1 | Shipping & billing address per order |
| `orders` | contains | `products` | M:N | Via `order_items` junction |
| `collections` | contains | `products` | 1:N | Product groupings |
| `products` | receives | `reviews` | 1:N | Product reviews |
| `articles` | has | `article_tags` | M:N | Tag-to-article mapping |
| `orders` | has | `berita_acara` | 1:N | Audit documents per order |

---

## 3. Core Tables — Detailed Schema

### 3.1 `users`

The central identity table. All personas (customer, admin, perfumer, editor, support) share this table; capabilities are enforced via RLS and application middleware.

```sql
CREATE TABLE users (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email             CITEXT NOT NULL UNIQUE,
    password_hash     TEXT NOT NULL,
    name              TEXT NOT NULL,
    phone             VARCHAR(20),                     -- +62 format for Indonesia
    avatar_url        TEXT,
    role              TEXT NOT NULL DEFAULT 'customer'
                      CHECK (role IN ('customer','admin','perfumer','editor','support')),
    status            TEXT NOT NULL DEFAULT 'active'
                      CHECK (status IN ('active','suspended','banned','inactive')),
    email_verified_at TIMESTAMPTZ,
    phone_verified_at TIMESTAMPTZ,                     -- for WhatsApp OTP verification
    last_login_at     TIMESTAMPTZ,
    metadata          JSONB DEFAULT '{}',              -- flexible: onboarding_source, preferences
    locale            VARCHAR(5) DEFAULT 'id',          -- Indonesian default locale
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at        TIMESTAMPTZ                      -- soft delete
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_deleted_at ON users(deleted_at) WHERE deleted_at IS NULL;
```

**Why CITEXT for email?** — Prevents duplicate emails differing only in casing (`User@Example.com` vs `user@example.com`) without requiring a separate lowercase conversion step.

**Why a single `users` table for all roles?** — Simplicity. RLS policies and JWT claims differentiate capabilities. As the brand scales, a multi-tenant approach (brands/perfumers as tenants) can be layered on without schema changes — just add a `tenant_id` column.

**Phone format:** VARCHAR(20) to accommodate +62 Indonesian numbers (e.g., +6281234567890).

### 3.2 `stories`

The heart of Historia. Each story is a conversation between the user and **Rasa**, our AI perfumer. Stories are stored as JSONB to accommodate the evolving structure of AI-generated analyses.

```sql
CREATE TABLE stories (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rasa_conversation_id TEXT,                         -- external reference to Rasa's conversation log
    title               TEXT,
    content             JSONB NOT NULL DEFAULT '[]',   -- array of message objects
    emotional_profile   JSONB,                         -- {dominant_emotion, valence, arousal, traits:[]}
    sentiment_score     REAL CHECK (sentiment_score >= -1 AND sentiment_score <= 1),
    word_count          INT DEFAULT 0,
    language            TEXT DEFAULT 'id',              -- Indonesian default
    metadata            JSONB DEFAULT '{}',             -- client_ip, device, session_duration
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at          TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_stories_user_id ON stories(user_id);
CREATE INDEX idx_stories_sentiment ON stories(sentiment_score);
CREATE INDEX idx_stories_created_at ON stories(created_at DESC);
CREATE INDEX idx_stories_emotional ON stories USING GIN (emotional_profile);
CREATE INDEX idx_stories_content_search ON stories USING GIN (content jsonb_path_ops);
```

**`content` JSONB structure (example):**

```json
[
  {
    "role": "user",
    "message": "Saya ingat aroma hujan di trotoar Jakarta saat sore hari...",
    "timestamp": "2026-07-13T17:30:00+07:00",
    "tokens": 24
  },
  {
    "role": "assistant",
    "message": "Kenangan yang indah. Hujan di trotoar panas — petrichor — menggabungkan geosmin dari tanah...",
    "emotional_analysis": {
      "primary": "nostalgia",
      "secondary": ["melancholy", "warmth"],
      "intensity": 0.82
    },
    "timestamp": "2026-07-13T17:30:05+07:00",
    "tokens": 68
  }
]
```

**Why JSONB instead of a separate `messages` table?** — Stories are always read and written as a unit. A separate messages table would require JOINs on every fetch and complicate the 1:1 relationship with formulas. JSONB keeps the read path simple, and the GIN index makes searching across messages fast.

**Time zone:** All timestamps stored as TIMESTAMPTZ (UTC). Presentation layer converts to WIB (+07:00) for Indonesian users.

### 3.3 `formulas`

Each story produces exactly one formula (the perfume recipe). This is the tangible output of Rasa's AI analysis.

```sql
CREATE TABLE formulas (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id            UUID NOT NULL UNIQUE REFERENCES stories(id) ON DELETE CASCADE,
    user_id             UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name                TEXT,                          -- user-given or AI-generated name
    notes_top           JSONB NOT NULL DEFAULT '[]',   -- array of {ingredient_id, name, percentage, description}
    notes_heart         JSONB NOT NULL DEFAULT '[]',
    notes_base          JSONB NOT NULL DEFAULT '[]',
    concentration_profile JSONB,                       -- {type, percentage, intensity}
    olfactive_family    TEXT,                          -- citrus, floral, woody, oriental, fresh, gourmand
    character_traits    JSONB,                         -- ["elegant", "mysterious", "warm"]
    story_summary       TEXT,                          -- condensed version for display
    status              TEXT NOT NULL DEFAULT 'draft'
                        CHECK (status IN ('draft','refining','completed','archived')),
    price_tier          TEXT,                          -- standard, premium, luxury
    version             INT DEFAULT 1,                 -- formula version (user can refine)
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at          TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_formulas_user_id ON formulas(user_id);
CREATE INDEX idx_formulas_story_id ON formulas(story_id);
CREATE INDEX idx_formulas_olfactive ON formulas(olfactive_family);
CREATE INDEX idx_formulas_status ON formulas(status);
```

**Notes JSONB structure:**

```json
[
  {
    "ingredient_id": "uuid-of-bergamot",
    "name": "Bergamot",
    "percentage": 15.0,
    "description": "Calabrian bergamot — bright, slightly floral opening",
    "origin": "Italy",
    "is_synthetic": false
  }
]
```

### 3.4 `orders`

```sql
CREATE TYPE order_status AS ENUM (
    'pending', 'payment_pending', 'payment_failed',
    'confirmed', 'processing', 'in_production', 'quality_check',
    'shipped', 'in_transit', 'delivered',
    'cancelled', 'refunded', 'return_requested', 'returned'
);

CREATE TABLE orders (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id            UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    formula_id         UUID REFERENCES formulas(id) ON DELETE SET NULL,
    collection_id      UUID REFERENCES collections(id) ON DELETE SET NULL,
    order_number       TEXT NOT NULL UNIQUE,             -- human-readable: HST-20260713-XXXX
    status             order_status NOT NULL DEFAULT 'pending',
    total_amount       INTEGER NOT NULL CHECK (total_amount >= 0),        -- IDR Rupiah (integer, smallest unit = Rp 1)
    subtotal           INTEGER NOT NULL CHECK (subtotal >= 0),            -- IDR Rupiah
    tax_amount         INTEGER DEFAULT 0,                                 -- IDR Rupiah (PPN 11%)
    shipping_amount    INTEGER DEFAULT 0,                                 -- IDR Rupiah
    discount_amount    INTEGER DEFAULT 0,                                 -- IDR Rupiah
    currency           TEXT NOT NULL DEFAULT 'IDR'
                       CHECK (currency IN ('IDR','USD','EUR','GBP','JPY','SGD')),
    shipping_address_id UUID REFERENCES addresses(id) ON DELETE SET NULL,
    billing_address_id  UUID REFERENCES addresses(id) ON DELETE SET NULL,
    gift_option        JSONB,                           -- {is_gift, recipient_name, message, wrap_style}
    tracking_number    TEXT,
    awb_number         TEXT,                            -- Indonesian AWB number (JNE/J&T/Sicepat)
    notes              TEXT,
    metadata           JSONB DEFAULT '{}',
    created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at         TIMESTAMPTZ
) PARTITION BY RANGE (created_at);

-- Indexes
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
```

**Currency:** All monetary values stored in IDR Rupiah as INTEGER (smallest unit = Rp 1). Decimal(12,2) changed to INTEGER for cleaner IDR handling. PPN (Pajak Pertambahan Nilai) at 11% rate applied to tax_amount.

### 3.5 `products`

Products represent physical items that can be purchased independently (or alongside a custom formula).

```sql
CREATE TABLE products (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    collection_id   UUID REFERENCES collections(id) ON DELETE SET NULL,
    name            TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    description     TEXT,
    price           INTEGER NOT NULL CHECK (price >= 0),            -- IDR Rupiah
    compare_at_price INTEGER,                                        -- IDR Rupiah, for sale/promo display
    size_ml         INT,
    stock_qty       INT NOT NULL DEFAULT 0 CHECK (stock_qty >= 0),
    sku             TEXT UNIQUE,
    barcode         TEXT,
    image_urls      JSONB DEFAULT '[]',
    ingredients     JSONB DEFAULT '[]',
    notes           TEXT,                               -- olfactory notes description
    perfume_family  TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    is_customizable BOOLEAN DEFAULT false,
    weight_grams    INT,
    halal_certified BOOLEAN DEFAULT false,               -- Sertifikat Halal MUI/BPJPH
    bpom_registration VARCHAR(50),                        -- Nomor registrasi BPOM (e.g., NA18200100001)
    metadata        JSONB DEFAULT '{}',
    locale          VARCHAR(5) DEFAULT 'id',              -- Indonesian default locale
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at      TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_products_collection_id ON products(collection_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_active ON products(is_active) WHERE is_active = true;
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_halal ON products(halal_certified) WHERE halal_certified = true;
CREATE INDEX idx_products_bpom ON products(bpom_registration);
```

**Indonesian compliance columns:**
- `halal_certified` — tracks whether product has MUI/BPJPH halal certification (mandatory for cosmetics/perfumery in Indonesia)
- `bpom_registration` — Badan Pengawas Obat dan Makanan registration number (cosmetic notification number NAxxxxxxxxxxxxx)

### 3.6 `collections`

Curated groupings of products — limited editions, seasonal releases, gift sets, and the signature line.

```sql
CREATE TABLE collections (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    description     TEXT,
    type            TEXT NOT NULL DEFAULT 'limited'
                    CHECK (type IN ('limited','seasonal','gift','signature','discovery')),
    hero_image      TEXT,
    banner_image    TEXT,
    is_featured     BOOLEAN DEFAULT false,
    is_active       BOOLEAN DEFAULT true,
    sort_order      INT DEFAULT 0,
    start_date      DATE,
    end_date        DATE,
    seo             JSONB DEFAULT '{"title":null,"description":null,"og_image":null}',
    locale          VARCHAR(5) DEFAULT 'id',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_collections_slug ON collections(slug);
CREATE INDEX idx_collections_type ON collections(type);
CREATE INDEX idx_collections_featured ON collections(is_featured) WHERE is_featured = true;
```

### 3.7 `ingredients`

Master list of all raw materials used across formulas and products.

```sql
CREATE TABLE ingredients (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name                TEXT NOT NULL,
    slug                TEXT NOT NULL UNIQUE,
    alt_names           JSONB DEFAULT '[]',           -- alternative/common names
    origin              TEXT,
    description         TEXT,
    image_url           TEXT,
    perfume_family      TEXT,
    olfactory_notes     JSONB DEFAULT '[]',
    sustainability_score REAL CHECK (sustainability_score >= 0 AND sustainability_score <= 100),
    is_vegan            BOOLEAN DEFAULT true,
    is_cruelty_free     BOOLEAN DEFAULT true,
    is_natural          BOOLEAN DEFAULT true,
    ifra_restricted     BOOLEAN DEFAULT false,
    allergens           JSONB DEFAULT '[]',
    extraction_method   TEXT,
    price_per_kg        INTEGER,                       -- IDR Rupiah per kg
    metadata            JSONB DEFAULT '{}',
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_ingredients_slug ON ingredients(slug);
CREATE INDEX idx_ingredients_family ON ingredients(perfume_family);
CREATE INDEX idx_ingredients_sustainability ON ingredients(sustainability_score DESC);
CREATE INDEX idx_ingredients_name_search ON ingredients USING GIN (to_tsvector('indonesian', name));
```

### 3.8 `articles`

The Journal section — content marketing, perfume education, brand stories.

```sql
CREATE TABLE articles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title           TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    excerpt         TEXT,
    content         JSONB NOT NULL,                    -- rich text blocks (draft.js / slate)
    category        TEXT,
    hero_image      TEXT,
    hero_caption    TEXT,
    tags            JSONB DEFAULT '[]',
    seo_fields      JSONB DEFAULT '{"meta_title":null,"meta_description":null,"canonical_url":null,"og_image":null}',
    status          TEXT NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft','review','scheduled','published','archived')),
    published_at    TIMESTAMPTZ,
    scheduled_at    TIMESTAMPTZ,
    view_count      INT DEFAULT 0,
    estimated_read_minutes INT,
    locale          VARCHAR(5) DEFAULT 'id',            -- Indonesian default
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_author ON articles(author_id);
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC)
    WHERE status = 'published';
CREATE INDEX idx_articles_tags ON articles USING GIN (tags);
CREATE INDEX idx_articles_content_search ON articles USING GIN
    (to_tsvector('indonesian', coalesce(title, '') || ' ' || coalesce(excerpt, '')));
```

### 3.9 `reviews`

```sql
CREATE TABLE reviews (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id          UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    order_id            UUID REFERENCES orders(id) ON DELETE SET NULL,
    user_id             UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating              INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title               TEXT,
    content             TEXT,
    is_verified_purchase BOOLEAN DEFAULT false,
    is_approved         BOOLEAN DEFAULT false,
    helpful_count       INT DEFAULT 0,
    media_urls          JSONB DEFAULT '[]',
    moderated_by        UUID REFERENCES users(id),
    moderated_at        TIMESTAMPTZ,
    locale              VARCHAR(5) DEFAULT 'id',
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at          TIMESTAMPTZ,
    UNIQUE (user_id, product_id, order_id)  -- one review per product per order
);

CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_approved ON reviews(is_approved) WHERE is_approved = true;
```

### 3.10 `addresses`

```sql
CREATE TABLE addresses (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    label           TEXT,                              -- "Rumah", "Kantor"
    recipient_name  TEXT NOT NULL,
    phone           VARCHAR(20),                       -- +62 Indonesian number
    street          TEXT NOT NULL,
    street2         TEXT,
    province        TEXT NOT NULL,                     -- Provinsi (e.g., "Jawa Barat")
    city            TEXT NOT NULL,                     -- Kota/Kabupaten (e.g., "Bandung")
    district        TEXT NOT NULL,                     -- Kecamatan
    subdistrict     TEXT,                              -- Kelurahan/Desa
    postal_code     TEXT NOT NULL,                     -- Kode Pos (5 digits)
    rt              VARCHAR(4),                        -- Rukun Tetangga
    rw              VARCHAR(4),                        -- Rukun Warga
    country         TEXT NOT NULL DEFAULT 'ID',
    is_default      BOOLEAN DEFAULT false,
    is_billing      BOOLEAN DEFAULT false,
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_addresses_user_id ON addresses(user_id);
CREATE INDEX idx_addresses_city ON addresses(city);
CREATE INDEX idx_addresses_province ON addresses(province);
```

**Indonesian address format:** Province → City → District → Subdistrict → RT/RW → Postal code. This matches the hierarchical administrative divisions of Indonesia and enables accurate shipping cost calculation via RajaOngkir.

### 3.11 `payments`

```sql
CREATE TYPE payment_method AS ENUM (
    'gopay', 'ovo', 'dana', 'shopeepay', 'linkaja',
    'qris', 'virtual_account_bca', 'virtual_account_mandiri',
    'virtual_account_bni', 'virtual_account_bri',
    'bank_transfer', 'alfamart', 'indomaret',
    'gopay_later', 'kredivo', 'akulaku', 'credit_card'
);

CREATE TYPE payment_provider AS ENUM ('midtrans', 'xendit');

CREATE TABLE payments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id        UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    method          payment_method NOT NULL,
    status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','processing','completed','failed','refunded','partially_refunded')),
    amount          INTEGER NOT NULL CHECK (amount >= 0),              -- IDR Rupiah
    currency        TEXT NOT NULL DEFAULT 'IDR',
    transaction_id  TEXT,
    payment_provider payment_provider NOT NULL,                        -- midtrans or xendit
    provider_data   JSONB,                                             -- raw provider response
    fee_amount      INTEGER,                                           -- IDR Rupiah
    net_amount      INTEGER,                                           -- IDR Rupiah
    refunded_amount INTEGER DEFAULT 0,                                 -- IDR Rupiah
    va_number       TEXT,                                              -- Virtual account number (for VA methods)
    qris_string     TEXT,                                              -- QRIS code string
    payment_code    TEXT,                                              -- Payment code (alfamart/indomaret)
    paid_at         TIMESTAMPTZ,
    expiry_at       TIMESTAMPTZ,                                       -- Payment expiry time
    failure_reason  TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_transaction_id ON payments(transaction_id);
CREATE INDEX idx_payments_method ON payments(method);
```

**Payment methods:** Complete set of Indonesian digital payment methods including:
- **E-Wallets:** GoPay, OVO, DANA, ShopeePay, LinkAja
- **QRIS:** Standard QR code payment (interoperable QR)
- **Virtual Accounts:** BCA, Mandiri, BNI, BRI
- **Convenience Stores:** Alfamart, Indomaret
- **Buy Now Pay Later:** GoPay Later, Kredivo, Akulaku
- **Credit Card:** Standard credit card processing
- **Bank Transfer:** Manual bank transfer

**Payment provider:** Midtrans or Xendit as the primary payment gateway.

### 3.12 `referrals`

```sql
CREATE TABLE referrals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referrer_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    referee_id      UUID REFERENCES users(id) ON DELETE SET NULL,
    code            TEXT NOT NULL UNIQUE,
    status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','converted','expired','rewarded')),
    reward_type     TEXT DEFAULT 'discount'
                    CHECK (reward_type IN ('discount','credit','product','gift_card')),
    reward_amount   INTEGER DEFAULT 0,                 -- IDR Rupiah
    reward_claimed  BOOLEAN DEFAULT false,
    referee_email   TEXT,
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX idx_referrals_code ON referrals(code);
CREATE INDEX idx_referrals_status ON referrals(status);
```

### 3.13 `notifications`

```sql
CREATE TABLE notifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type            TEXT NOT NULL,                    -- order_confirmation, story_created, formula_ready, etc.
    channel         TEXT DEFAULT 'in_app'
                    CHECK (channel IN ('in_app','email','push','whatsapp')),  -- +whatsapp channel
    title           TEXT NOT NULL,
    body            TEXT,
    data            JSONB DEFAULT '{}',
    read_at         TIMESTAMPTZ,
    sent_at         TIMESTAMPTZ,
    locale          VARCHAR(5) DEFAULT 'id',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id) WHERE read_at IS NULL;
CREATE INDEX idx_notifications_type ON notifications(type);
```

### 3.14 `audit_logs`

```sql
CREATE TABLE audit_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    action          TEXT NOT NULL,                    -- create, update, delete, login, export
    entity_type     TEXT NOT NULL,                    -- users, orders, formulas, products, etc.
    entity_id       UUID,
    before          JSONB,
    after           JSONB,
    ip_address      INET,
    user_agent      TEXT,
    session_id      UUID,
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (created_at);

CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
```

### 3.15 `sessions`

```sql
CREATE TABLE sessions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    refresh_token   TEXT NOT NULL UNIQUE,
    device_info     JSONB DEFAULT '{}',
    ip_address      INET,
    user_agent      TEXT,
    is_revoked      BOOLEAN DEFAULT false,
    revoked_at      TIMESTAMPTZ,
    expires_at      TIMESTAMPTZ NOT NULL,
    last_used_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_refresh_token ON sessions(refresh_token);
CREATE INDEX idx_sessions_expires ON sessions(expires_at) WHERE is_revoked = false;
```

### 3.16 `order_items` (Junction Table)

```sql
CREATE TABLE order_items (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id        UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id      UUID REFERENCES products(id) ON DELETE SET NULL,
    formula_id      UUID REFERENCES formulas(id) ON DELETE SET NULL,
    quantity        INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    unit_price      INTEGER NOT NULL,                 -- IDR Rupiah
    total_price     INTEGER NOT NULL,                 -- IDR Rupiah
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_order_items_order_id ON order_items(order_id);
```

### 3.17 `faq`

```sql
CREATE TABLE faq (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question        TEXT NOT NULL,
    answer          JSONB NOT NULL,
    category        TEXT NOT NULL,
    subcategory     TEXT,
    sort_order      INT DEFAULT 0,
    is_published    BOOLEAN DEFAULT false,
    locale          VARCHAR(5) DEFAULT 'id',           -- Indonesian default
    tags            JSONB DEFAULT '[]',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_faq_category ON faq(category);
CREATE INDEX idx_faq_published ON faq(is_published) WHERE is_published = true;
CREATE INDEX idx_faq_search ON faq USING GIN (to_tsvector('indonesian', question || ' ' || answer::text));
```

### 3.18 `testimonials`

```sql
CREATE TABLE testimonials (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    content         TEXT NOT NULL,
    rating          INT CHECK (rating >= 1 AND rating <= 5),
    source          TEXT DEFAULT 'review',             -- review, social_media, email, direct
    source_url      TEXT,
    media_url       TEXT,
    is_featured     BOOLEAN DEFAULT false,
    is_approved     BOOLEAN DEFAULT false,
    sort_order      INT DEFAULT 0,
    locale          VARCHAR(5) DEFAULT 'id',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_testimonials_featured ON testimonials(is_featured) WHERE is_featured = true;
```

### 3.19 `contacts` (Inquiries)

```sql
CREATE TABLE contacts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,
    email           CITEXT NOT NULL,
    phone           VARCHAR(20),                       -- +62 Indonesian number
    subject         TEXT NOT NULL,
    message         TEXT NOT NULL,
    order_number    TEXT,
    status          TEXT NOT NULL DEFAULT 'unread'
                    CHECK (status IN ('unread','read','replied','closed','spam')),
    assigned_to     UUID REFERENCES users(id),
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_contacts_status ON contacts(status);
CREATE INDEX idx_contacts_email ON contacts(email);
```

### 3.20 `berita_acara` (Audit Documents for Indonesian Compliance)

Berita Acara is an Indonesian legal document format used to record official events, handovers, quality checks, and disputes. This table captures compliance-critical events.

```sql
CREATE TYPE ba_type AS ENUM (
    'quality_check',                    -- Berita Acara Pemeriksaan Kualitas
    'handover',                         -- Berita Acara Serah Terima
    'dispute_resolution',               -- Berita Acara Penyelesaian Sengketa
    'product_testing',                  -- Berita Acara Pengujian Produk
    'halal_audit',                      -- Berita Acara Audit Halal
    'bpom_inspection',                  -- Berita Acara Pemeriksaan BPOM
    'return_inspection',                -- Berita Acara Pemeriksaan Retur
    'destruction'                       -- Berita Acara Pemusnahan Produk
);

CREATE TABLE berita_acara (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id        UUID REFERENCES orders(id) ON DELETE SET NULL,
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    type            ba_type NOT NULL,
    number          TEXT NOT NULL UNIQUE,              -- BA-2026-07-XXXX
    title           TEXT NOT NULL,
    description     TEXT,
    signatories     JSONB NOT NULL DEFAULT '[]',       -- [{name, role, signed_at, digital_signature}]
    digital_sign    TEXT,                              -- Digital signature hash
    attachments     JSONB DEFAULT '[]',                -- [{url, name, type}]
    signed_at       TIMESTAMPTZ,
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_berita_acara_order_id ON berita_acara(order_id);
CREATE INDEX idx_berita_acara_type ON berita_acara(type);
CREATE INDEX idx_berita_acara_number ON berita_acara(number);
```

### 3.21 `shipping_costs` (Cache for RajaOngkir)

```sql
CREATE TABLE shipping_costs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    origin_city_id  TEXT NOT NULL,
    dest_city_id    TEXT NOT NULL,
    courier         TEXT NOT NULL,
    service         TEXT NOT NULL,
    cost            INTEGER NOT NULL,                  -- IDR Rupiah
    etd             TEXT,                              -- Estimated time of delivery
    weight_grams    INT NOT NULL,
    queried_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at      TIMESTAMPTZ NOT NULL               -- Cache expiration
);

CREATE INDEX idx_shipping_costs_lookup ON shipping_costs(origin_city_id, dest_city_id, courier);
CREATE INDEX idx_shipping_costs_expires ON shipping_costs(expires_at);
```

---

## 4. Index Strategy

### 4.1 Primary Indexes

Every table uses UUID primary keys with `gen_random_uuid()`. UUIDs are preferred over serial integers for:
- **Distributed systems** — no single point of generation, no collisions in multi-region setups
- **Security** — no sequential ID enumeration attacks
- **Merging** — data from staging → production merges without ID conflicts

### 4.2 Unique Constraints

| Table | Constraint | Purpose |
|-------|-----------|---------|
| `users` | `UNIQUE(email)` | Prevent duplicate accounts |
| `products` | `UNIQUE(slug)` | SEO-friendly URL uniqueness |
| `products` | `UNIQUE(sku)` | Inventory tracking |
| `collections` | `UNIQUE(slug)` | URL uniqueness |
| `articles` | `UNIQUE(slug)` | URL uniqueness |
| `orders` | `UNIQUE(order_number)` | Human-readable reference |
| `stories` → `formulas` | `UNIQUE(story_id)` | One formula per story |
| `reviews` | `UNIQUE(user_id, product_id, order_id)` | One review per product per purchase |
| `referrals` | `UNIQUE(code)` | Unique referral codes |
| `berita_acara` | `UNIQUE(number)` | Unique document number |

### 4.3 Composite Indexes

```sql
-- Cover common query patterns
CREATE INDEX idx_orders_user_status ON orders(user_id, status);
CREATE INDEX idx_stories_user_created ON stories(user_id, created_at DESC);
CREATE INDEX idx_order_items_order_product ON order_items(order_id, product_id);
CREATE INDEX idx_payments_order_status ON payments(order_id, status);
CREATE INDEX idx_reviews_product_rating ON reviews(product_id, rating DESC) WHERE is_approved = true;
CREATE INDEX idx_notifications_user_read ON notifications(user_id, read_at) WHERE read_at IS NULL;

-- Admin dashboard queries
CREATE INDEX idx_orders_date_status ON orders(created_at, status);
CREATE INDEX idx_audit_logs_entity_date ON audit_logs(entity_type, created_at DESC);
```

### 4.4 Full-Text Search Indexes

```sql
-- Articles full-text search (title + excerpt) — Indonesian language
CREATE INDEX idx_articles_fts ON articles USING GIN (
    to_tsvector('indonesian', coalesce(title, '') || ' ' || coalesce(excerpt, ''))
);

-- FAQ full-text search — Indonesian language
CREATE INDEX idx_faq_fts ON faq USING GIN (
    to_tsvector('indonesian', coalesce(question, '') || ' ' || coalesce(answer::text, ''))
);

-- Products full-text search (name + description) — Indonesian language
ALTER TABLE products ADD COLUMN search_vector tsvector
    GENERATED ALWAYS AS (to_tsvector('indonesian', coalesce(name, '') || ' ' || coalesce(description, ''))) STORED;
CREATE INDEX idx_products_fts ON products USING GIN (search_vector);

-- Trigram fuzzy matching for typo-tolerant search
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);
CREATE INDEX idx_users_name_trgm ON users USING GIN (name gin_trgm_ops);
CREATE INDEX idx_articles_title_trgm ON articles USING GIN (title gin_trgm_ops);
```

---

## 5. Partitioning Strategy

### 5.1 Orders — Monthly Partitioning

Orders are partitioned by `created_at` to enable efficient time-range queries, fast data archival, and simplified retention policies.

```sql
-- Create monthly partitions (example for 2026)
CREATE TABLE orders_2026_07 PARTITION OF orders
    FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');
CREATE TABLE orders_2026_08 PARTITION OF orders
    FOR VALUES FROM ('2026-08-01') TO ('2026-09-01');
-- ... automated via pg_partman or cron job

-- Partition maintenance function (run monthly)
CREATE OR REPLACE FUNCTION create_order_partition()
RETURNS void AS $$
DECLARE
    start_date TEXT;
    end_date TEXT;
    partition_name TEXT;
BEGIN
    start_date := to_char(date_trunc('month', now() + interval '2 months'), 'YYYY-MM-DD');
    end_date := to_char(date_trunc('month', now() + interval '3 months'), 'YYYY-MM-DD');
    partition_name := 'orders_' || to_char(date_trunc('month', now() + interval '2 months'), 'YYYY_MM');

    EXECUTE format(
        'CREATE TABLE IF NOT EXISTS %I PARTITION OF orders FOR VALUES FROM (%L) TO (%L)',
        partition_name, start_date, end_date
    );
END;
$$ LANGUAGE plpgsql;
```

### 5.2 Audit Logs — Monthly Partitioning

Audit logs are the fastest-growing table. Monthly partitioning allows old partitions to be compressed or moved to cheaper storage.

```sql
CREATE TABLE audit_logs_2026_07 PARTITION OF audit_logs
    FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');

-- Retention: partitions older than 12 months can be archived to S3 and detached
-- Data older than 36 months is purged (UU PDP compliance — right to erasure)
CREATE OR REPLACE FUNCTION archive_old_audit_partitions()
RETURNS void AS $$
DECLARE
    partition_name TEXT;
BEGIN
    FOR partition_name IN
        SELECT inhrelid::regclass::text
        FROM pg_inherits
        WHERE inhparent = 'audit_logs'::regclass
          AND to_timestamp(split_part(inhrelid::text, '_', -2) || '-' || split_part(inhrelid::text, '_', -1) || '-01', 'YYYY-MM-DD') < now() - interval '12 months'
    LOOP
        -- Detach and archive (pseudo-code — actual archive to S3 via pg_dump)
        EXECUTE format('ALTER TABLE audit_logs DETACH PARTITION %I', partition_name);
    END LOOP;
END;
$$ LANGUAGE plpgsql;
```

---

## 6. Migration Strategy

### 6.1 Versioned Migrations

We use **Prisma Migrate** (or `node-pg-migrate`) for schema changes. Every migration is:

1. **Reviewed** — SQL is reviewed by a second engineer
2. **Reversible** — Each migration has an `up()` and `down()` method
3. **Idempotent** — Uses `IF NOT EXISTS` / `IF EXISTS` guards
4. **Tested** — Applied to a staging copy of production before deployment

**Naming Convention:**

```
YYYYMMDD_HHMMSS_description.sql
-- Example:
20260713_103000_create_initial_tables.sql
20260713_113000_add_formula_price_tier.sql
20260714_090000_add_gift_option_to_orders.sql
```

**Migration Template:**

```sql
-- Migration: 20260713_103000_create_initial_tables
-- Description: Create core tables for Historia Perfumery

BEGIN;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ... table definitions ...

COMMIT;
```

### 6.2 Seeding Strategy

Seed data is version-controlled and idempotent:

```sql
-- seed/001_admin_user.sql
INSERT INTO users (id, email, password_hash, name, role, status, email_verified_at)
VALUES (
    '00000000-0000-0000-0000-000000000001',
    'admin@historia.perfumery',
    crypt('temporary-password-change-me', gen_salt('bf')),
    'Rasa Admin',
    'admin',
    'active',
    now()
) ON CONFLICT (email) DO NOTHING;
```

**Seed categories:**
- **Essential** — admin user, default roles, base permissions
- **Development** — sample users, sample stories, sample formulas
- **Content** — FAQ entries, default collections, default articles
- **Indonesia** — initial provinces/cities data, default shipping rates

---

## 7. Row-Level Security (RLS)

RLS ensures users can only access their own data, even if the application layer is compromised.

### 7.1 Enabling RLS

```sql
-- Enable RLS on all tenant-scoped tables
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE formulas ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
```

### 7.2 RLS Policies

```sql
-- Users can only see their own stories
CREATE POLICY stories_user_isolation ON stories
    FOR ALL
    USING (user_id = current_setting('app.user_id')::UUID);

-- Users can see their own formulas
CREATE POLICY formulas_user_isolation ON formulas
    FOR ALL
    USING (user_id = current_setting('app.user_id')::UUID);

-- Users can see their own orders
CREATE POLICY orders_user_isolation ON orders
    FOR ALL
    USING (user_id = current_setting('app.user_id')::UUID);

-- Admins bypass all RLS
CREATE POLICY admin_bypass ON stories
    FOR ALL
    USING (current_setting('app.user_role') = 'admin')
    WITH CHECK (true);
```

### 7.3 Application Integration

The application sets the current user context at the beginning of each request:

```sql
-- Middleware runs on every authenticated request
SELECT set_config('app.user_id', $1::text, true);
SELECT set_config('app.user_role', $2::text, true);
```

---

## 8. Backup & Recovery Strategy

### 8.1 Backup Schedule

| Backup Type | Frequency | Retention | Method |
|-------------|-----------|-----------|--------|
| **Full (Weekly)** | Every Sunday 03:00 WIB | 4 weeks | `pg_dump -Fc` → S3/Cloudflare R2 |
| **Incremental (Daily)** | Every day 03:00 WIB | 7 days | WAL archiving |
| **Continuous** | Real-time | 24 hours | WAL streaming to replica |
| **Logical (Pre-migration)** | Before every migration | Until next migration | `pg_dump -Fc` |

### 8.2 Disaster Recovery

**RPO (Recovery Point Objective):** ≤ 5 minutes (via WAL streaming)  
**RTO (Recovery Time Objective):** ≤ 30 minutes for full restore, ≤ 5 minutes for failover to replica

**Recovery Procedure:**

```bash
# 1. Restore base backup
pg_restore -d historiadb --no-owner --role=app_user \
  s3://historia-backups/prod/daily/2026-07-13.dump

# 2. Replay WAL to point-in-time
pg_ctl -D /var/lib/postgresql/data start
# Configure recovery.conf with restore_command to fetch WAL from S3
# PostgreSQL replays WAL automatically up to the target time

# 3. Verify data integrity
SELECT COUNT(*) FROM orders WHERE created_at > now() - interval '1 hour';
```

### 8.3 PITR (Point-in-Time Recovery)

WAL archiving configured to upload every WAL segment (16 MB) to S3:

```sql
-- postgresql.conf
wal_level = replica
archive_mode = on
archive_command = 'aws s3 cp %p s3://historia-wal/prod/%f'
```

Restore to any point within the retention window:

```bash
# Restore to 2026-07-13 14:30:00 UTC (21:30 WIB)
pg_restore --target-time "2026-07-13 14:30:00+00" \
  s3://historia-backups/prod/daily/2026-07-12.dump
```

---

## 9. Performance Considerations

### 9.1 Connection Pooling

PostgreSQL's process-per-connection model becomes expensive beyond ~200 connections. We use **PgBouncer** in transaction mode:

| Setting | Value | Rationale |
|---------|-------|-----------|
| Pool mode | `transaction` | Most efficient for web workloads |
| Default pool size | `50` | Handles peak concurrency |
| Max client connections | `200` | Queue overflow protection |
| Server idle timeout | `600` seconds | Free resources during low traffic |
| Query timeout | `30` seconds | Kill runaway queries |

**Application-level:** Use a Prisma/Drizzle connection pool with 10–20 connections per instance.

### 9.2 Read Replicas

```text
                 ┌─────────────────┐
                 │   Write Master  │
                 │  (r/w primary)  │
                 └────────┬────────┘
                          │
                    Streaming Replication
                          │
          ┌───────────────┼───────────────┐
          │               │               │
   ┌──────┴──────┐ ┌──────┴──────┐ ┌──────┴──────┐
   │ Read Replica │ │ Read Replica │ │ Read Replica │
   │ (ap-southeast-1)│ │ (ap-southeast-3)│ │ (ap-northeast-1)│
   └──────────────┘ └──────────────┘ └──────────────┘
```

- **Write path:** All mutations go to the primary.
- **Read path:** Public content (articles, products, collections, FAQ) is served from the geographically nearest read replica.
- **User data reads:** Stories, formulas, orders — read from primary (eventual consistency is acceptable for some dashboard views).

### 9.3 Query Optimization Guidelines

1. **Always prefer index-only scans** — Keep indexes narrow. For `orders`, avoid `SELECT *` in hot paths.
2. **Use `EXPLAIN ANALYZE` in CI** — Block PRs that introduce sequential scans on tables >10,000 rows.
3. **JSONB access patterns** — Use path queries (`content -> 'role'`) with GIN indexes. Avoid `WHERE content::text LIKE '%...%'`.
4. **Batch writes** — For audit logs and notifications, batch-insert every 100ms or 100 rows, whichever comes first.
5. **Connection stickiness** — After a write (order placement), route subsequent reads to primary for that session to avoid replication lag.

### 9.4 Caching Strategy

```text
┌─────────────┐     Cache-Aside     ┌─────────────┐
│ Application │────→ Redis ────→│ PostgreSQL  │
│   (API)     │←─── (TTL 5min) │             │
└─────────────┘                   └─────────────┘
```

**Cacheable data (Redis):**

| Key Pattern | TTL | Example |
|-------------|-----|---------|
| `collection:{slug}` | 10 min | Collection details |
| `product:{slug}` | 10 min | Product details |
| `article:{slug}` | 15 min | Published articles |
| `faq:category:{cat}` | 30 min | FAQ by category |
| `shipping:cost:{origin}:{dest}:{courier}` | 60 min | RajaOngkir shipping cost cache |
| `location:provinces` | 24 hours | Province list |
| `location:cities:{province}` | 24 hours | City list by province |
| `user:{id}:session` | 7 days | Session cache |

**Non-cacheable data (always from DB):**
- Orders (customer expects real-time status)
- Formulas (AI-generated, mutable)
- Stories (user's private data)
- Audit logs

### 9.5 Estimated Scale

| Table | Estimated rows (Year 1) | Estimated rows (Year 3) |
|-------|------------------------|-------------------------|
| users | 50,000 | 500,000 |
| stories | 100,000 | 1,200,000 |
| formulas | 100,000 | 1,200,000 |
| orders | 75,000 | 900,000 |
| products | 200 | 1,000 |
| audit_logs | 2,000,000 | 25,000,000 |
| articles | 300 | 2,000 |
| berita_acara | 5,000 | 50,000 |

Partitioning and index strategy are designed to keep **99th percentile query time < 50ms** at Year 3 scale.

---

> **Document Maintainer:** Database Architecture Team  
> **Next Review:** January 2027  
> **Questions?** Contact `#database-architecture` on Slack
