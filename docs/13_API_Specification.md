# HISTORIA PERFUMERY — API Specification (ID)

> **Version:** 1.1.0  
> **Base URL:** `https://api.historia.perfumery/v1`  
> **Protocol:** HTTPS only (TLS 1.3)  
> **Last Updated:** July 2026  
> **Author:** API Platform Team  
> **Status:** Production-Ready — Indonesian Market Adaptation

---

## 1. API Overview

### 1.1 Design Philosophy

The Historia Perfumery API is designed around **RESTful principles** with a strong emphasis on **developer experience**, **security**, and **consistency**. Every endpoint follows a uniform structure, uses predictable resource naming, and returns consistent error payloads.

**Key design decisions:**

- **Resource-oriented URLs** — `/users`, `/stories`, `/formulas`, `/orders`, `/products`
- **JSON everywhere** — request bodies and response bodies use `Content-Type: application/json`
- **Cursor-based pagination** for all list endpoints (page/limit for admin-only endpoints)
- **JWT-based authentication** with short-lived access tokens (15 min) and long-lived refresh tokens (7 days)
- **Rate limiting** by endpoint tier to protect both the API and the AI inference layer
- **Localization** — `Accept-Language` header with `id` as primary language

### 1.2 Base URL

```
https://api.historia.perfumery/v1
```

**Environments:**

| Environment | Base URL | Purpose |
|-------------|----------|---------|
| Production | `https://api.historia.perfumery/v1` | Live traffic |
| Staging | `https://api.staging.historia.perfumery/v1` | Pre-release validation |
| Development | `https://api.dev.historia.perfumery/v1` | Internal development |

### 1.3 Authentication

All authenticated endpoints require a **Bearer JWT** in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**JWT Claims:**

```json
{
  "sub": "user-uuid",
  "role": "customer",
  "email": "user@example.com",
  "iat": 1720800000,
  "exp": 1720800900,
  "jti": "unique-token-id"
}
```

**Token Lifetimes:**

| Token | Lifetime | Storage | Usage |
|-------|----------|---------|-------|
| Access Token | 15 minutes | Memory / HTTP-Only Cookie | API authorization |
| Refresh Token | 7 days | HTTP-Only Secure Cookie | Obtain new access tokens |

### 1.4 Localization

The API supports content negotiation via the `Accept-Language` header:

```
Accept-Language: id, en;q=0.9
```

| Header Value | Locale | Behavior |
|-------------|--------|----------|
| `id` | Indonesian | Default. Content in Bahasa Indonesia |
| `en` | English | Fallback language |
| `Accept-Language` omitted | — | Defaults to `id` |

Responses include `Content-Language` header indicating the language of the response:

```
Content-Language: id
```

### 1.5 Rate Limiting

Rate limits are enforced per **endpoint tier** and identified by the **user ID** (for authenticated requests) or **IP address** (for unauthenticated requests).

| Tier | Limit | Window | Endpoints |
|------|-------|--------|-----------|
| **Public** | 30 requests | 1 minute | `/products`, `/collections`, `/articles`, `/faq` |
| **Auth** | 10 requests | 1 minute | `/auth/login`, `/auth/register`, `/auth/forgot-password` |
| **User** | 60 requests | 1 minute | `/stories`, `/formulas`, `/orders`, `/notifications` |
| **AI** | 20 requests | 1 minute | `POST /stories` (Rasa conversation), `POST /formulas` |
| **Payment** | 30 requests | 1 minute | Payment endpoints |
| **Shipping** | 30 requests | 1 minute | Shipping cost/track endpoints |
| **Admin** | 200 requests | 1 minute | CMS endpoints, admin panels |

Rate limit headers are returned on every response (see Section 18).

### 1.6 Content Type

All requests and responses use `application/json`. File uploads (avatar, product images) use `multipart/form-data`.

```
Accept: application/json
Content-Type: application/json
```

---

## 2. Authentication Endpoints

### 2.1 Register

Creates a new user account.

```
POST /auth/register
Rate Limit: Auth (10 req/min)
Auth: Not required
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecureP@ssw0rd!",
  "name": "Budi Santoso",
  "phone": "+6281234567890",
  "accept_marketing": true
}
```

**Validation Rules:**

| Field | Rule |
|-------|------|
| `email` | Valid email format, max 255 chars, unique |
| `password` | Min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char |
| `name` | Min 2, max 100 chars |
| `phone` | Optional, valid +62 Indonesian format |

**Response `201 Created`:**

```json
{
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "email": "user@example.com",
    "name": "Budi Santoso",
    "phone": "+6281234567890",
    "role": "customer",
    "email_verified_at": null,
    "created_at": "2026-07-13T17:30:00+07:00"
  },
  "meta": {
    "request_id": "req_abc123"
  }
}
```

**Error Codes:**

| Status | Code | Description |
|--------|------|-------------|
| 400 | `VALIDATION_ERROR` | Invalid input |
| 409 | `EMAIL_EXISTS` | Email already registered |

### 2.2 Login

```
POST /auth/login
Rate Limit: Auth (10 req/min)
Auth: Not required
```

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecureP@ssw0rd!"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
    "expires_in": 900,
    "token_type": "Bearer",
    "user": {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "email": "user@example.com",
      "name": "Budi Santoso",
      "role": "customer"
    }
  }
}
```

**Error Codes:**

| Status | Code | Description |
|--------|------|-------------|
| 401 | `INVALID_CREDENTIALS` | Email or password incorrect |
| 403 | `ACCOUNT_SUSPENDED` | Account is suspended/disabled |

### 2.3 Login with WhatsApp OTP

Authenticate using phone number and OTP via WhatsApp.

```
POST /auth/login/whatsapp
Rate Limit: Auth (10 req/min)
Auth: Not required
```

**Request Body (send OTP):**

```json
{
  "phone": "+6281234567890"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "otp_sent": true,
    "expires_in": 300,
    "channel": "whatsapp"
  }
}
```

**Request Body (verify OTP):**

```json
{
  "phone": "+6281234567890",
  "otp_code": "123456"
}
```

**Response `200 OK`:** Same as standard login response with tokens.

### 2.4 Refresh Token

```
POST /auth/refresh
Rate Limit: Auth (10 req/min)
Auth: Refresh Token
```

**Request Body:**

```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
    "expires_in": 900
  }
}
```

**Error Codes:**

| Status | Code | Description |
|--------|------|-------------|
| 401 | `INVALID_REFRESH_TOKEN` | Token expired or revoked |
| 401 | `TOKEN_REUSE_DETECTED` | Refresh token reuse (all sessions revoked) |

### 2.5 Logout

```
POST /auth/logout
Rate Limit: Auth (10 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "all_sessions": false
}
```

- `all_sessions: true` revokes all active sessions for the user.
- `all_sessions: false` (default) revokes only the provided refresh token.

**Response `204 No Content`**

### 2.6 Forgot Password

```
POST /auth/forgot-password
Rate Limit: Auth (10 req/min)
Auth: Not required
```

**Request Body:**

```json
{
  "email": "user@example.com"
}
```

**Response `200 OK`:**

```json
{
  "message": "Jika email terdaftar, tautan reset kata sandi telah dikirim."
}
```

> **Note:** Always returns the same response to prevent email enumeration attacks.

### 2.7 Reset Password

```
POST /auth/reset-password
Rate Limit: Auth (10 req/min)
Auth: Not required
```

**Request Body:**

```json
{
  "token": "reset-token-from-email",
  "password": "NewSecureP@ssw0rd!",
  "password_confirmation": "NewSecureP@ssw0rd!"
}
```

**Response `200 OK`:**

```json
{
  "message": "Kata sandi berhasil direset."
}
```

### 2.8 Get Current User

```
GET /auth/me
Rate Limit: User (60 req/min)
Auth: Required
```

**Response `200 OK`:**

```json
{
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "email": "user@example.com",
    "name": "Budi Santoso",
    "phone": "+6281234567890",
    "avatar_url": "https://cdn.historia.perfumery/avatars/user_123.jpg",
    "role": "customer",
    "status": "active",
    "email_verified_at": "2026-07-13T17:30:00+07:00",
    "locale": "id",
    "created_at": "2026-07-13T17:30:00+07:00"
  }
}
```

---

## 3. User Endpoints

### 3.1 Get User by ID

```
GET /users/:id
Rate Limit: User (60 req/min)
Auth: Required (admin or own user)
```

**Parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `id` | UUID | User ID |

**Response `200 OK`:**

```json
{
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "email": "user@example.com",
    "name": "Budi Santoso",
    "phone": "+6281234567890",
    "avatar_url": "https://cdn.historia.perfumery/avatars/user_123.jpg",
    "role": "customer",
    "status": "active",
    "email_verified_at": "2026-07-13T17:30:00+07:00",
    "locale": "id",
    "stories_count": 12,
    "orders_count": 5,
    "created_at": "2026-07-13T17:30:00+07:00"
  }
}
```

**Error Codes:** `401 Unauthorized`, `403 Forbidden`, `404 Not Found`

### 3.2 Update User

```
PATCH /users/:id
Rate Limit: User (60 req/min)
Auth: Required (own user or admin)
```

**Request Body:**

```json
{
  "name": "Budi Santoso Update",
  "phone": "+6281298765432",
  "locale": "id",
  "avatar_url": "https://cdn.historia.perfumery/avatars/new_avatar.jpg"
}
```

**Response `200 OK`:** Returns the updated user object.

### 3.3 Delete User (Soft Delete)

```
DELETE /users/:id
Rate Limit: User (60 req/min)
Auth: Required (own user or admin)
```

**Response `204 No Content`**  
**Note:** Users are soft-deleted (`deleted_at` set). After 30 days in `inactive` status, a UU PDP-compliant hard deletion job runs (right to erasure).

### 3.4 Get User Stories

```
GET /users/:id/stories
Rate Limit: User (60 req/min)
Auth: Required (own user or admin)
```

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `cursor` | string | — | Cursor for pagination |
| `limit` | int | 20 | Items per page (max 100) |
| `sort` | string | `-created_at` | Sort field (prefix `-` for DESC) |

**Response `200 OK`:**

```json
{
  "data": [
    {
      "id": "story-uuid-1",
      "title": "Kenangan Hujan di Jakarta",
      "emotional_profile": {
        "dominant_emotion": "nostalgia",
        "valence": 0.75,
        "traits": ["warm", "earthy", "sun-drenched"]
      },
      "sentiment_score": 0.82,
      "word_count": 1240,
      "has_formula": true,
      "created_at": "2026-07-12T21:30:00+07:00"
    }
  ],
  "meta": {
    "next_cursor": "eyJpZCI6InN0b3J5LXV1aWQtMiJ9",
    "has_more": true,
    "total": 12
  }
}
```

### 3.5 Get User Orders

```
GET /users/:id/orders
Rate Limit: User (60 req/min)
Auth: Required (own user or admin)
```

Same pagination pattern as stories. Returns orders with minimal order data (detailed order data at `GET /orders/:id`).

---

## 4. Story Endpoints

### 4.1 Create Story (Start Conversation)

```
POST /stories
Rate Limit: AI (20 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "initial_message": "Saya ingat aroma hujan di trotoar Jakarta saat sore hari. Baunya campuran debu, aspal basah, dan sesuatu yang hijau — mungkin melati dari halaman tetangga.",
  "language": "id",
  "context": {
    "occasion": "everyday",
    "gender_preference": "neutral",
    "existing_favorites": ["Bergamot", "Sandalwood", "Jasmine"]
  }
}
```

**Rasa's processing:** The initial message is sent to the Rasa AI engine, which:
1. Analyzes sentiment and emotional valence
2. Identifies olfactory keywords
3. Creates an emotional profile
4. Returns follow-up questions to refine the profile

**Response `201 Created`:**

```json
{
  "data": {
    "id": "story-uuid-1",
    "rasa_conversation_id": "conv_abc123",
    "title": null,
    "messages": [
      {
        "role": "user",
        "message": "Saya ingat aroma hujan di trotoar Jakarta...",
        "timestamp": "2026-07-13T17:30:00+07:00"
      },
      {
        "role": "assistant",
        "message": "Kenangan yang indah. Aroma yang Anda gambarkan — petrichor — berasal dari kombinasi geosmin...",
        "emotional_analysis": {
          "primary": "nostalgia",
          "intensity": 0.82,
          "olfactory_keywords": ["petrichor", "jasmine", "wet stone", "dust"]
        },
        "timestamp": "2026-07-13T17:30:03+07:00"
      }
    ],
    "emotional_profile": {
      "dominant_emotion": "nostalgia",
      "valence": 0.75,
      "arousal": 0.45,
      "traits": ["contemplative", "warm", "earthy"]
    },
    "sentiment_score": 0.82,
    "word_count": 45,
    "status": "active",
    "created_at": "2026-07-13T17:30:00+07:00"
  }
}
```

### 4.2 Send Message (Continue Conversation)

```
POST /stories/:id/messages
Rate Limit: AI (20 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "message": "Warnanya? Saya pikir biru-abu-abu lembut, seperti langit sebelum hujan turun.",
  "context": {
    "follow_up_number": 2,
    "total_messages": 5
  }
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "id": "msg-uuid-3",
    "role": "assistant",
    "message": "Biru-abu-abu dan hijau tua — itu memberitahu saya bahwa kita bekerja dengan aroma akuatik dan hijau...",
    "emotional_analysis": {
      "primary": "nostalgia",
      "secondary": ["serenity", "contentment"],
      "intensity": 0.78
    },
    "conversation_complete": false,
    "suggested_formula_name": null,
    "timestamp": "2026-07-13T17:30:08+07:00"
  },
  "meta": {
    "messages_count": 5,
    "minimum_messages_required": 3,
    "can_generate_formula": false
  }
}
```

### 4.3 Get Story

```
GET /stories/:id
Rate Limit: User (60 req/min)
Auth: Required (owner or admin)
```

**Response `200 OK`:**

```json
{
  "data": {
    "id": "story-uuid-1",
    "title": "Kenangan Hujan di Jakarta",
    "rasa_conversation_id": "conv_abc123",
    "emotional_profile": {
      "dominant_emotion": "nostalgia",
      "valence": 0.75,
      "arousal": 0.45,
      "traits": ["contemplative", "warm", "earthy"]
    },
    "sentiment_score": 0.82,
    "word_count": 1240,
    "messages": [
      {
        "role": "user",
        "message": "Saya ingat aroma hujan di trotoar Jakarta...",
        "timestamp": "2026-07-13T17:30:00+07:00"
      }
    ],
    "formula": {
      "id": "formula-uuid-1",
      "name": "Hujan Jakarta",
      "status": "completed"
    },
    "created_at": "2026-07-13T17:30:00+07:00",
    "updated_at": "2026-07-13T17:45:00+07:00"
  }
}
```

### 4.4 List Stories

```
GET /stories
Rate Limit: User (60 req/min)
Auth: Required
```

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `cursor` | string | — | Pagination cursor |
| `limit` | int | 20 | Items per page (max 100) |
| `sort` | string | `-created_at` | Sort field |
| `status` | string | — | Filter by status (`active`, `completed`, `archived`) |
| `has_formula` | bool | — | Filter stories with/without formula |

---

## 5. Formula Endpoints

### 5.1 Create Formula (Generate from Story)

```
POST /formulas
Rate Limit: AI (20 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "story_id": "story-uuid-1",
  "name": "Hujan Jakarta",
  "notes": "Aroma yang terinspirasi dari hujan sore di Jakarta."
}
```

**Response `201 Created`:**

```json
{
  "data": {
    "id": "formula-uuid-1",
    "story_id": "story-uuid-1",
    "name": "Hujan Jakarta",
    "story_summary": "Kenangan hujan sore di Jakarta, langit biru-abu-abu sebelum badai, dan hijau daun melati basah.",
    "notes_top": [
      {
        "ingredient_id": "bergamot-uuid",
        "name": "Bergamot",
        "percentage": 18.0,
        "description": "Bergamot Calabria — cerah, sedikit floral, membuka kenangan"
      },
      {
        "ingredient_id": "elemi-uuid",
        "name": "Elemi",
        "percentage": 8.0,
        "description": "Segar, seperti lemon dengan sedikit lada — biru-abu-abu langit"
      }
    ],
    "notes_heart": [
      {
        "ingredient_id": "jasmine-uuid",
        "name": "Melati Sambac",
        "percentage": 22.0,
        "description": "Melati hijau khas halaman rumah Indonesia"
      },
      {
        "ingredient_id": "violet-leaf-uuid",
        "name": "Daun Violet",
        "percentage": 10.0,
        "description": "Hijau, segar seperti mentimun — daun basah setelah hujan"
      }
    ],
    "notes_base": [
      {
        "ingredient_id": "vetiver-uuid",
        "name": "Vetiver",
        "percentage": 18.0,
        "description": "Earthy, smoky — batu basah dan tanah"
      },
      {
        "ingredient_id": "oakmoss-uuid",
        "name": "Oakmoss",
        "percentage": 12.0,
        "description": "Woody, sedikit leather — menambatkan aroma di alam"
      },
      {
        "ingredient_id": "amberwood-uuid",
        "name": "Amberwood",
        "percentage": 12.0,
        "description": "Hangat, sedikit manis — kehangatan kenangan"
      }
    ],
    "concentration_profile": {
      "type": "Eau de Parfum",
      "percentage": 18.0,
      "intensity": "moderate"
    },
    "olfactive_family": "Aromatic Green",
    "character_traits": ["elegant", "melancholic", "earthy", "timeless"],
    "status": "completed",
    "version": 1,
    "created_at": "2026-07-13T17:50:00+07:00"
  }
}
```

### 5.2 Get Formula

```
GET /formulas/:id
Rate Limit: User (60 req/min)
Auth: Required (owner or admin)
```

### 5.3 List Formulas

```
GET /formulas
Rate Limit: User (60 req/min)
Auth: Required
```

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `cursor` | string | — | Pagination cursor |
| `limit` | int | 20 | Items per page (max 100) |
| `status` | string | — | Filter: `draft`, `completed`, `archived` |
| `olfactive_family` | string | — | Filter by scent family |

### 5.4 Reorder Formula (Create New Version)

```
POST /formulas/:id/reorder
Rate Limit: AI (20 req/min)
Auth: Required
```

---

## 6. Product & Collection Endpoints

### 6.1 List Collections

```
GET /collections
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `cursor` | string | — | Pagination cursor |
| `limit` | int | 20 | Items per page |
| `type` | string | — | Filter: `limited`, `seasonal`, `gift`, `signature` |
| `featured` | bool | — | Filter featured collections |

**Response `200 OK`:**

```json
{
  "data": [
    {
      "id": "collection-uuid-1",
      "name": "Nusantara Aroma",
      "slug": "nusantara-aroma",
      "description": "Koleksi terbatas yang menangkap esensi rempah Nusantara...",
      "type": "limited",
      "hero_image": "https://cdn.historia.perfumery/collections/nusantara-aroma.jpg",
      "is_featured": true,
      "start_date": "2026-06-01",
      "end_date": "2026-08-31",
      "product_count": 4,
      "created_at": "2026-05-15T17:00:00+07:00"
    }
  ],
  "meta": {
    "next_cursor": null,
    "has_more": false,
    "total": 6
  }
}
```

### 6.2 Get Collection by Slug

```
GET /collections/:slug
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response includes `products` array:**

```json
{
  "data": {
    "id": "collection-uuid-1",
    "name": "Nusantara Aroma",
    "slug": "nusantara-aroma",
    "products": [
      {
        "id": "product-uuid-1",
        "name": "Nusantara Aroma Eau de Parfum",
        "slug": "nusantara-aroma-edp",
        "price": 850000,
        "size_ml": 50,
        "image_urls": ["https://cdn.historia.perfumery/products/nusantara-aroma-1.jpg"],
        "perfume_family": "Aromatic Green",
        "halal_certified": true,
        "bpom_registration": "NA18200100001"
      }
    ]
  }
}
```

### 6.3 List Products

```
GET /products
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `cursor` | string | — | Pagination cursor |
| `limit` | int | 20 | Items per page |
| `collection_id` | UUID | — | Filter by collection |
| `perfume_family` | string | — | Filter by scent family |
| `min_price` | integer | — | Minimum price filter (IDR) |
| `max_price` | integer | — | Maximum price filter (IDR) |
| `q` | string | — | Full-text search (name, description) |
| `halal_certified` | bool | — | Filter halal certified products |
| `sort` | string | `-created_at` | Sort field |

### 6.4 Get Product by ID/Slug

```
GET /products/:id
GET /products/:slug
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response `200 OK`:**

```json
{
  "data": {
    "id": "product-uuid-1",
    "name": "Nusantara Aroma Eau de Parfum",
    "slug": "nusantara-aroma-edp",
    "description": "Aroma hijau bercahaya yang menangkap esensi rempah dan bunga Nusantara...",
    "price": 850000,
    "compare_at_price": null,
    "size_ml": 50,
    "stock_qty": 42,
    "sku": "HST-NA-EDP-50",
    "bpom_registration": "NA18200100001",
    "halal_certified": true,
    "image_urls": [
      "https://cdn.historia.perfumery/products/nusantara-aroma-1.jpg",
      "https://cdn.historia.perfumery/products/nusantara-aroma-2.jpg"
    ],
    "ingredients": ["Bergamot", "Melati", "Vetiver", "Cendana"],
    "perfume_family": "Aromatic Green",
    "is_active": true,
    "reviews_count": 24,
    "average_rating": 4.7,
    "collection": {
      "id": "collection-uuid-1",
      "name": "Nusantara Aroma",
      "slug": "nusantara-aroma"
    }
  }
}
```

---

## 7. Order Endpoints

### 7.1 Create Order

```
POST /orders
Rate Limit: User (60 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "items": [
    {
      "type": "formula",
      "formula_id": "formula-uuid-1",
      "quantity": 1
    },
    {
      "type": "product",
      "product_id": "product-uuid-2",
      "quantity": 1
    }
  ],
  "shipping_address_id": "address-uuid-1",
  "billing_address_id": "address-uuid-1",
  "gift_option": {
    "is_gift": true,
    "recipient_name": "Sari Dewi",
    "message": "Untuk yang selalu mengingat keindahan.",
    "wrap_style": "signature_gold"
  },
  "notes": "Mohon sertakan sampel koleksi baru.",
  "coupon_code": "WELCOME10"
}
```

**Pricing Logic:**

1. **Custom formulas** — priced based on `price_tier` (standard: Rp 750.000/50ml, premium: Rp 1.250.000/50ml, luxury: Rp 2.250.000/50ml)
2. **Products** — priced from the product record (IDR)
3. **Discounts** — applied from coupon codes or referral rewards
4. **Tax** — PPN 11% calculated based on shipping destination (Indonesia)
5. **Shipping** — calculated based on weight and destination via RajaOngkir

**Response `201 Created`:**

```json
{
  "data": {
    "id": "order-uuid-1",
    "order_number": "HST-20260713-A7K2",
    "status": "pending",
    "items": [
      {
        "type": "formula",
        "name": "Hujan Jakarta",
        "quantity": 1,
        "unit_price": 750000,
        "total_price": 750000
      },
      {
        "type": "product",
        "name": "Historia Signature Travel Spray",
        "quantity": 1,
        "unit_price": 175000,
        "total_price": 175000
      }
    ],
    "subtotal": 925000,
    "discount_amount": -92500,
    "shipping_amount": 25000,
    "tax_amount": 101750,
    "total_amount": 959250,
    "currency": "IDR",
    "shipping_address": {
      "recipient_name": "Budi Santoso",
      "street": "Jl. Sudirman No. 10",
      "city": "Jakarta Pusat",
      "district": "Menteng",
      "subdistrict": "Kebon Sirih",
      "province": "DKI Jakarta",
      "postal_code": "10110",
      "country": "ID"
    },
    "created_at": "2026-07-13T18:00:00+07:00"
  }
}
```

**Error Codes:**

| Status | Code | Description |
|--------|------|-------------|
| 400 | `INSUFFICIENT_STOCK` | Product out of stock |
| 400 | `INVALID_COUPON` | Coupon code invalid/expired |
| 422 | `ADDRESS_REQUIRED` | No shipping address provided |

### 7.2 List Orders

```
GET /orders
Rate Limit: User (60 req/min)
Auth: Required
```

### 7.3 Get Order

```
GET /orders/:id
Rate Limit: User (60 req/min)
Auth: Required (owner or admin)
```

### 7.4 Cancel Order

```
PATCH /orders/:id/cancel
Rate Limit: User (60 req/min)
Auth: Required (owner or admin)
```

---

## 8. Payment Endpoints

### 8.1 Charge via Midtrans

Create a payment transaction through Midtrans payment gateway.

```
POST /payments/midtrans/charge
Rate Limit: Payment (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "order_id": "order-uuid-1",
  "payment_method": "gopay",
  "customer_details": {
    "first_name": "Budi",
    "last_name": "Santoso",
    "email": "user@example.com",
    "phone": "+6281234567890"
  },
  "item_details": [
    {
      "id": "formula-uuid-1",
      "name": "Hujan Jakarta Custom Formula",
      "price": 750000,
      "quantity": 1
    }
  ],
  "shipping_address": {
    "first_name": "Budi",
    "last_name": "Santoso",
    "phone": "+6281234567890",
    "address": "Jl. Sudirman No. 10",
    "city": "Jakarta Pusat",
    "postal_code": "10110"
  }
}
```

**Response `201 Created`:**

```json
{
  "data": {
    "transaction_id": "trx-mid-abc123",
    "order_id": "order-uuid-1",
    "payment_method": "gopay",
    "gross_amount": 959250,
    "status": "pending",
    "actions": {
      "redirect_url": "https://app.midtrans.com/payment/abc123",
      "deep_link": "gojek://gopay/abc123",
      "qr_code": "https://api.midtrans.com/v2/qris/abc123/qr-code"
    },
    "expiry_at": "2026-07-13T18:30:00+07:00",
    "created_at": "2026-07-13T18:00:00+07:00"
  }
}
```

**Supported Payment Methods:**

| Method | Type | Description |
|--------|------|-------------|
| `gopay` | E-Wallet | GoPay QR / App |
| `ovo` | E-Wallet | OVO App |
| `dana` | E-Wallet | DANA App |
| `shopeepay` | E-Wallet | ShopeePay |
| `linkaja` | E-Wallet | LinkAja |
| `qris` | QR Code | QRIS Standard |
| `virtual_account_bca` | Virtual Account | BCA VA |
| `virtual_account_mandiri` | Virtual Account | Mandiri VA |
| `virtual_account_bni` | Virtual Account | BNI VA |
| `virtual_account_bri` | Virtual Account | BRI VA |
| `bank_transfer` | Bank Transfer | Manual transfer |
| `alfamart` | Convenience Store | Alfamart payment |
| `indomaret` | Convenience Store | Indomaret payment |
| `gopay_later` | BNPL | GoPay Later |
| `kredivo` | BNPL | Kredivo |
| `akulaku` | BNPL | Akulaku |
| `credit_card` | Credit Card | Visa/Mastercard/JCB |

### 8.2 Charge via Xendit

```
POST /payments/xendit/invoice
Rate Limit: Payment (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "order_id": "order-uuid-1",
  "payment_methods": ["OVO", "DANA", "LINKAJA"],
  "customer": {
    "given_names": "Budi",
    "surname": "Santoso",
    "email": "user@example.com",
    "mobile_number": "+6281234567890"
  },
  "items": [
    {
      "name": "Hujan Jakarta Custom Formula",
      "quantity": 1,
      "price": 750000
    }
  ],
  "fees": [
    {
      "type": "SHIPPING",
      "value": 25000
    }
  ]
}
```

**Response `201 Created`:**

```json
{
  "data": {
    "id": "xendit-invoice-abc123",
    "order_id": "order-uuid-1",
    "status": "PENDING",
    "invoice_url": "https://invoice.xendit.co/abc123",
    "expiry_date": "2026-07-13T18:30:00+07:00",
    "amount": 959250
  }
}
```

### 8.3 QRIS Generate

Generate a QRIS payment code.

```
POST /payments/qris/generate
Rate Limit: Payment (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "order_id": "order-uuid-1",
  "amount": 959250,
  "customer_name": "Budi Santoso"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "transaction_id": "trx-qris-abc123",
    "qr_string": "00020101021126690012ID.MIDTRANS.WEB01184230302021015...",
    "qr_image_url": "https://cdn.historia.perfumery/qris/qris-abc123.png",
    "expires_at": "2026-07-13T18:30:00+07:00",
    "status": "pending"
  }
}
```

### 8.4 Virtual Account

Generate a virtual account number for payment.

```
POST /payments/virtual-account
Rate Limit: Payment (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "order_id": "order-uuid-1",
  "bank": "bca",
  "amount": 959250,
  "customer_name": "Budi Santoso"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "transaction_id": "trx-va-abc123",
    "bank": "BCA",
    "va_number": "12345678901",
    "amount": 959250,
    "expires_at": "2026-07-14T18:00:00+07:00",
    "status": "pending"
  }
}
```

### 8.5 Convenience Store Payment

Generate a payment code for convenience store (Alfamart / Indomaret).

```
POST /payments/convenience-store
Rate Limit: Payment (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "order_id": "order-uuid-1",
  "store": "alfamart",
  "amount": 959250,
  "customer_name": "Budi Santoso"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "transaction_id": "trx-cstore-abc123",
    "store": "Alfamart",
    "payment_code": "ALFA123456789",
    "amount": 959250,
    "expires_at": "2026-07-14T18:00:00+07:00",
    "status": "pending"
  }
}
```

### 8.6 Installment Calculator

Calculate installment options for a given amount.

```
POST /payments/installment/calculate
Rate Limit: Payment (30 req/min)
Auth: Not required
```

**Request Body:**

```json
{
  "amount": 959250,
  "tenors": [3, 6, 12]
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "amount": 959250,
    "options": [
      {
        "tenor_months": 3,
        "monthly_payment": 335738,
        "total_interest": 47963,
        "effective_rate": 2.95
      },
      {
        "tenor_months": 6,
        "monthly_payment": 172665,
        "total_interest": 76740,
        "effective_rate": 2.95
      },
      {
        "tenor_months": 12,
        "monthly_payment": 93527,
        "total_interest": 163074,
        "effective_rate": 2.95
      }
    ]
  }
}
```

### 8.7 Midtrans Refund

```
POST /payments/midtrans/refund
Rate Limit: Payment (30 req/min)
Auth: Required (admin)
```

**Request Body:**

```json
{
  "transaction_id": "trx-mid-abc123",
  "amount": 959250,
  "reason": "Pembatalan pesanan oleh pelanggan"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "transaction_id": "trx-mid-abc123",
    "status": "refunded",
    "refund_amount": 959250,
    "refunded_at": "2026-07-13T19:00:00+07:00"
  }
}
```

---

## 9. Shipping Endpoints

### 9.1 Calculate Shipping Cost

Integrate with RajaOngkir API for multi-carrier shipping calculation.

```
POST /shipping/cost
Rate Limit: Shipping (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "origin_city_id": "39",
  "destination_city_id": "114",
  "weight_grams": 500,
  "couriers": ["jne", "jnt", "sicepat", "gosend", "grabexpress"]
}
```

**Response `200 OK`:**

```json
{
  "data": [
    {
      "courier": "JNE",
      "services": [
        {
          "service": "REG",
          "description": "Layanan Reguler",
          "cost": 25000,
          "etd": "2-3 hari"
        },
        {
          "service": "OKE",
          "description": "Ongkos Kirim Ekonomis",
          "cost": 18000,
          "etd": "4-6 hari"
        },
        {
          "service": "YES",
          "description": "Yakin Esok Sampai",
          "cost": 45000,
          "etd": "1 hari"
        }
      ]
    },
    {
      "courier": "J&T",
      "services": [
        {
          "service": "REG",
          "description": "Reguler",
          "cost": 22000,
          "etd": "2-3 hari"
        },
        {
          "service": "Express",
          "description": "Express",
          "cost": 40000,
          "etd": "1 hari"
        }
      ]
    },
    {
      "courier": "Sicepat",
      "services": [
        {
          "service": "REG",
          "description": "Reguler",
          "cost": 24000,
          "etd": "2-3 hari"
        },
        {
          "service": "BEST",
          "description": "Besok Sampai Tujuan",
          "cost": 42000,
          "etd": "1 hari"
        },
        {
          "service": "Express",
          "description": "Same Day",
          "cost": 60000,
          "etd": "hari ini"
        }
      ]
    }
  ]
}
```

**Supported Couriers:**

| Courier | Code | Services |
|---------|------|----------|
| JNE | `jne` | REG, OKE, YES |
| J&T | `jnt` | REG, Express |
| Sicepat | `sicepat` | REG, BEST, Express |
| GoSend | `gosend` | Instant, Same Day |
| GrabExpress | `grabexpress` | Instant, Same Day |
| AnterAja | `anteraja` | REG |
| ID Express | `idexpress` | REG |

### 9.2 Track Shipment

Track a shipment across supported Indonesian carriers.

```
POST /shipping/track
Rate Limit: Shipping (30 req/min)
Auth: Required
```

**Request Body:**

```json
{
  "courier": "jne",
  "awb_number": "JP1234567890"
}
```

**Response `200 OK`:**

```json
{
  "data": {
    "courier": "JNE",
    "awb_number": "JP1234567890",
    "status": "in_transit",
    "origin": "Jakarta Pusat",
    "destination": "Bandung",
    "history": [
      {
        "date": "2026-07-13T09:00:00+07:00",
        "location": "Jakarta Pusat",
        "description": "Paket diterima di pusat sortir JNE Jakarta"
      },
      {
        "date": "2026-07-13T06:30:00+07:00",
        "location": "Jakarta",
        "description": "Paket diambil oleh kurir"
      },
      {
        "date": "2026-07-13T06:00:00+07:00",
        "location": "Jakarta Pusat",
        "description": "Paket dalam proses pickup"
      }
    ],
    "estimated_delivery": "2026-07-14T18:00:00+07:00"
  }
}
```

---

## 10. Location Endpoints (Cascading)

Cascading location data sourced from RajaOngkir API.

### 10.1 List Provinces

```
GET /locations/provinces
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response `200 OK`:**

```json
{
  "data": [
    { "id": "1", "name": "Bali" },
    { "id": "2", "name": "Bangka Belitung" },
    { "id": "3", "name": "Banten" },
    { "id": "4", "name": "DKI Jakarta" }
  ]
}
```

### 10.2 List Cities by Province

```
GET /locations/cities?province_id=4
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response `200 OK`:**

```json
{
  "data": [
    { "id": "39", "province_id": "4", "name": "Jakarta Pusat", "type": "Kota" },
    { "id": "40", "province_id": "4", "name": "Jakarta Barat", "type": "Kota" },
    { "id": "41", "province_id": "4", "name": "Jakarta Selatan", "type": "Kota" }
  ]
}
```

### 10.3 List Districts by City

```
GET /locations/districts?city_id=39
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response `200 OK`:**

```json
{
  "data": [
    { "id": "101", "city_id": "39", "name": "Menteng" },
    { "id": "102", "city_id": "39", "name": "Tanah Abang" },
    { "id": "103", "city_id": "39", "name": "Senen" }
  ]
}
```

### 10.4 List Subdistricts by District

```
GET /locations/subdistricts?district_id=101
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response `200 OK`:**

```json
{
  "data": [
    { "id": "1001", "district_id": "101", "name": "Kebon Sirih" },
    { "id": "1002", "district_id": "101", "name": "Pegangsaan" }
  ]
}
```

---

## 11. Shipping Updates Webhook

```
POST /webhooks/shipping
Auth: Webhook signature (HMAC-SHA256)
```

**Payload:**

```json
{
  "provider": "jne",
  "awb_number": "JP1234567890",
  "event": "in_transit",
  "location": "Jakarta Pusat, ID",
  "timestamp": "2026-07-15T14:30:00+07:00",
  "estimated_delivery": "2026-07-18T18:00:00+07:00",
  "status": "in_transit"
}
```

---

## 12. Webhooks — Midtrans Payment Notification

Receives payment status updates from Midtrans.

```
POST /webhooks/payment/midtrans
Auth: Webhook signature (HMAC-SHA256)
```

**Midtrans payload example:**

```json
{
  "transaction_time": "2026-07-13 18:00:00",
  "transaction_status": "settlement",
  "transaction_id": "trx-mid-abc123",
  "status_code": "200",
  "merchant_id": "M123456",
  "gross_amount": "959250.00",
  "currency": "IDR",
  "payment_type": "gopay",
  "order_id": "order-uuid-1",
  "signature_key": "abc123def456..."
}
```

**Processing logic:**

1. Verify webhook signature against Midtrans server key
2. Look up order by `order_id`
3. Update payment record and order status
4. Trigger notifications (WhatsApp + email)
5. If order is a custom formula, trigger production workflow

**Response `200 OK`:**

```json
{
  "received": true,
  "processed": true
}
```

---

## 13. Journal (Articles) Endpoints

### 13.1 List Articles

```
GET /articles
Rate Limit: Public (30 req/min)
Auth: Not required
```

### 13.2 Get Article by Slug

```
GET /articles/:slug
Rate Limit: Public (30 req/min)
Auth: Not required
```

### 13.3 Get Related Articles

```
GET /articles/:slug/related
Rate Limit: Public (30 req/min)
Auth: Not required
```

---

## 14. FAQ Endpoints

### 14.1 List FAQs

```
GET /faq
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `category` | string | — | Filter by category |
| `locale` | string | `id` | Language filter |

### 14.2 FAQ Categories

```
GET /faq/categories
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Response `200 OK`:**

```json
{
  "data": {
    "categories": [
      { "slug": "rasa", "name": "Tentang Rasa", "count": 5 },
      { "slug": "orders", "name": "Pesanan & Pembayaran", "count": 8 },
      { "slug": "shipping", "name": "Pengiriman", "count": 4 },
      { "slug": "returns", "name": "Retur & Pengembalian", "count": 4 },
      { "slug": "ingredients", "name": "Bahan & Keamanan", "count": 3 }
    ]
  }
}
```

---

## 15. Contact Endpoint

### 15.1 Submit Contact Form

```
POST /contact
Rate Limit: Public (30 req/min)
Auth: Not required
```

**Request Body:**

```json
{
  "name": "Budi Santoso",
  "email": "user@example.com",
  "phone": "+6281234567890",
  "subject": "Pertanyaan Pesanan — HST-20260713-A7K2",
  "message": "Saya memiliki pertanyaan tentang pesanan parfum custom saya...",
  "order_number": "HST-20260713-A7K2"
}
```

**Response `201 Created`:**

```json
{
  "data": {
    "id": "contact-uuid-1",
    "status": "unread",
    "created_at": "2026-07-13T19:00:00+07:00"
  },
  "message": "Terima kasih telah menghubungi kami. Kami akan merespon dalam 1x24 jam."
}
```

---

## 16. Review Endpoints

### 16.1 List Product Reviews

```
GET /products/:id/reviews
Rate Limit: Public (30 req/min)
Auth: Not required
```

### 16.2 Create Review

```
POST /products/:id/reviews
Rate Limit: User (60 req/min)
Auth: Required
```

---

## 17. Referral Endpoints

### 17.1 Get Referrals

```
GET /referrals
Rate Limit: User (60 req/min)
Auth: Required
```

**Response `200 OK`:**

```json
{
  "data": {
    "referral_code": "BUDI-8K2M",
    "total_referred": 3,
    "converted": 2,
    "pending": 1,
    "rewards_earned": 200000,
    "referrals": [
      {
        "id": "referral-uuid-1",
        "referee_email": "teman@example.com",
        "status": "converted",
        "reward_amount": 100000,
        "created_at": "2026-07-01T17:00:00+07:00"
      }
    ]
  }
}
```

### 17.2 Get Rewards

```
GET /referrals/rewards
Rate Limit: User (60 req/min)
Auth: Required
```

**Response `200 OK`:**

```json
{
  "data": {
    "balance": 200000,
    "currency": "IDR",
    "rewards": [
      {
        "id": "reward-uuid-1",
        "type": "discount",
        "amount": 100000,
        "status": "available",
        "expires_at": "2026-08-13T17:00:00+07:00",
        "created_at": "2026-07-01T17:00:00+07:00"
      }
    ]
  }
}
```

---

## 18. Notification Endpoints

### 18.1 List Notifications

```
GET /notifications
Rate Limit: User (60 req/min)
Auth: Required
```

### 18.2 Mark Notification as Read

```
PATCH /notifications/:id/read
Rate Limit: User (60 req/min)
Auth: Required
```

---

## 19. CMS / Admin Endpoints

All CMS endpoints follow the same CRUD pattern. Admin authentication is required for all.

### 19.1 Articles CMS

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/admin/articles` | List all articles (including drafts) |
| `POST` | `/admin/articles` | Create article |
| `GET` | `/admin/articles/:id` | Get article (any status) |
| `PATCH` | `/admin/articles/:id` | Update article |
| `DELETE` | `/admin/articles/:id` | Delete article |

### 19.2 Products CMS

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/admin/products` | List all products |
| `POST` | `/admin/products` | Create product (includes halal_certified, bpom_registration) |
| `GET` | `/admin/products/:id` | Get product |
| `PATCH` | `/admin/products/:id` | Update product |
| `DELETE` | `/admin/products/:id` | Delete product |

### 19.3 Orders CMS

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/admin/orders` | List all orders (page/limit pagination) |
| `GET` | `/admin/orders/:id` | Get order details |
| `PATCH` | `/admin/orders/:id/status` | Update order status |

### 19.4 Users CMS

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/admin/users` | List all users |
| `GET` | `/admin/users/:id` | Get user details with activity summary |
| `PATCH` | `/admin/users/:id` | Update user (including role, status) |
| `DELETE` | `/admin/users/:id` | Soft-delete user |

### 19.5 Berita Acara CMS

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/admin/berita-acara` | List all audit documents |
| `POST` | `/admin/berita-acara` | Create berita acara |
| `GET` | `/admin/berita-acara/:id` | Get berita acara |
| `PATCH` | `/admin/berita-acara/:id` | Update berita acara |
| `POST` | `/admin/berita-acara/:id/sign` | Sign berita acara (digital signature) |

---

## 20. Error Response Format

All errors follow a consistent JSON structure:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request payload contains invalid fields.",
    "details": {
      "fields": {
        "email": "Harap masukkan alamat email yang valid.",
        "password": "Minimal 8 karakter diperlukan."
      }
    },
    "request_id": "req_abc123def456",
    "timestamp": "2026-07-13T17:30:00+07:00",
    "documentation_url": "https://docs.historia.perfumery/api/errors#VALIDATION_ERROR"
  }
}
```

### 20.1 Error Code Catalog

| HTTP Status | Error Code | Description |
|-------------|-----------|-------------|
| 400 | `VALIDATION_ERROR` | Input validation failed |
| 400 | `INSUFFICIENT_STOCK` | Product out of stock |
| 400 | `INVALID_COUPON` | Coupon code invalid/expired |
| 400 | `PAYMENT_FAILED` | Payment processing failed |
| 400 | `SHIPPING_UNAVAILABLE` | Shipping not available to destination |
| 401 | `UNAUTHENTICATED` | No or invalid authentication token |
| 401 | `INVALID_CREDENTIALS` | Wrong email/password |
| 401 | `INVALID_REFRESH_TOKEN` | Refresh token expired or revoked |
| 401 | `TOKEN_REUSE_DETECTED` | Refresh token reused (security) |
| 402 | `PAYMENT_REQUIRED` | Payment method error |
| 403 | `FORBIDDEN` | Authenticated but not permitted |
| 403 | `ACCOUNT_SUSPENDED` | User account is suspended |
| 404 | `NOT_FOUND` | Resource does not exist |
| 409 | `EMAIL_EXISTS` | Email already registered |
| 409 | `DUPLICATE_REVIEW` | Already reviewed this product |
| 422 | `ADDRESS_REQUIRED` | Shipping address missing |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Unexpected server error |
| 502 | `AI_SERVICE_ERROR` | Rasa engine unavailable |
| 502 | `SHIPPING_API_ERROR` | RajaOngkir API unavailable |
| 502 | `PAYMENT_GATEWAY_ERROR` | Midtrans/Xendit unavailable |
| 503 | `SERVICE_UNAVAILABLE` | Maintenance or overload |

---

## 21. Pagination

### 21.1 Cursor-Based Pagination (Default)

Used for all public and user-facing list endpoints.

**Request:**

```
GET /stories?cursor=eyJpZCI6InN0b3J5LXV1aWQtMiJ9&limit=20&sort=-created_at
```

**Response:**

```json
{
  "data": [ ... ],
  "meta": {
    "next_cursor": "eyJpZCI6InN0b3J5LXV1aWQtMTUifQ",
    "has_more": true,
    "total": 47
  }
}
```

### 21.2 Page/Limit Pagination (Admin Only)

```
GET /admin/orders?page=1&limit=50&sort=-created_at
```

---

## 22. Rate Limiting Headers

Every API response includes rate limit headers:

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 58
X-RateLimit-Reset: 1626178800
Retry-After: 2
Content-Language: id
```

---

## 23. Endpoint Summary Matrix

| Method | Path | Auth | Rate Limit | Pagination |
|--------|------|------|-----------|------------|
| `POST` | `/auth/register` | — | Auth | — |
| `POST` | `/auth/login` | — | Auth | — |
| `POST` | `/auth/login/whatsapp` | — | Auth | — |
| `POST` | `/auth/refresh` | Refresh | Auth | — |
| `POST` | `/auth/logout` | Yes | Auth | — |
| `POST` | `/auth/forgot-password` | — | Auth | — |
| `POST` | `/auth/reset-password` | — | Auth | — |
| `GET` | `/auth/me` | Yes | User | — |
| `GET` | `/users/:id` | Yes | User | — |
| `PATCH` | `/users/:id` | Yes | User | — |
| `DELETE` | `/users/:id` | Yes | User | — |
| `GET` | `/users/:id/stories` | Yes | User | Cursor |
| `GET` | `/users/:id/orders` | Yes | User | Cursor |
| `POST` | `/stories` | Yes | AI | — |
| `POST` | `/stories/:id/messages` | Yes | AI | — |
| `GET` | `/stories/:id` | Yes | User | — |
| `GET` | `/stories` | Yes | User | Cursor |
| `DELETE` | `/stories/:id` | Yes | User | — |
| `POST` | `/formulas` | Yes | AI | — |
| `GET` | `/formulas/:id` | Yes | User | — |
| `GET` | `/formulas` | Yes | User | Cursor |
| `POST` | `/formulas/:id/reorder` | Yes | AI | — |
| `GET` | `/collections` | — | Public | Cursor |
| `GET` | `/collections/:slug` | — | Public | — |
| `GET` | `/products` | — | Public | Cursor |
| `GET` | `/products/:id` | — | Public | — |
| `GET` | `/products/:slug` | — | Public | — |
| `POST` | `/orders` | Yes | User | — |
| `GET` | `/orders` | Yes | User | Cursor |
| `GET` | `/orders/:id` | Yes | User | — |
| `PATCH` | `/orders/:id/cancel` | Yes | User | — |
| `POST` | `/orders/:id/return` | Yes | User | — |
| `POST` | `/payments/midtrans/charge` | Yes | Payment | — |
| `POST` | `/payments/xendit/invoice` | Yes | Payment | — |
| `POST` | `/payments/midtrans/refund` | Admin | Payment | — |
| `POST` | `/payments/qris/generate` | Yes | Payment | — |
| `POST` | `/payments/virtual-account` | Yes | Payment | — |
| `POST` | `/payments/convenience-store` | Yes | Payment | — |
| `POST` | `/payments/installment/calculate` | Yes | Payment | — |
| `POST` | `/shipping/cost` | Yes | Shipping | — |
| `POST` | `/shipping/track` | Yes | Shipping | — |
| `GET` | `/locations/provinces` | — | Public | — |
| `GET` | `/locations/cities` | — | Public | — |
| `GET` | `/locations/districts` | — | Public | — |
| `GET` | `/locations/subdistricts` | — | Public | — |
| `GET` | `/articles` | — | Public | Cursor |
| `GET` | `/articles/:slug` | — | Public | — |
| `GET` | `/articles/:slug/related` | — | Public | — |
| `GET` | `/faq` | — | Public | — |
| `GET` | `/faq/categories` | — | Public | — |
| `GET` | `/faq/search` | — | Public | — |
| `POST` | `/contact` | — | Public | — |
| `GET` | `/products/:id/reviews` | — | Public | Cursor |
| `POST` | `/products/:id/reviews` | Yes | User | — |
| `GET` | `/referrals` | Yes | User | — |
| `POST` | `/referrals/code` | Yes | User | — |
| `GET` | `/referrals/rewards` | Yes | User | — |
| `GET` | `/notifications` | Yes | User | Cursor |
| `PATCH` | `/notifications/:id/read` | Yes | User | — |
| `PATCH` | `/notifications/read-all` | Yes | User | — |
| `POST` | `/webhooks/payment/midtrans` | Signature | — | — |
| `POST` | `/webhooks/payment/xendit` | Signature | — | — |
| `POST` | `/webhooks/shipping` | Signature | — | — |
| `GET` | `/admin/articles` | Admin | Admin | Page |
| `POST` | `/admin/articles` | Admin | Admin | — |
| `POST` | `/admin/products` | Admin | Admin | — |
| `PATCH` | `/admin/orders/:id/status` | Admin | Admin | — |
| `GET` | `/admin/berita-acara` | Admin | Admin | Page |
| `POST` | `/admin/berita-acara` | Admin | Admin | — |
| `POST` | `/admin/berita-acara/:id/sign` | Admin | Admin | — |

---

> **Document Maintainer:** API Platform Team  
> **Next Review:** January 2027  
> **Questions?** Contact `#api-platform` on Slack
