# HISTORIA PERFUMERY — CMS Workflow Specification

> *"Your Story. Your Scent. Our Craft."*

---

## 1. Introduction

The Historia Perfumery Content Management System (CMS) powers two critical business functions simultaneously:

**1. Editorial Content Management** — The Journal (long-form articles on ingredients, perfumery craft, memory and scent, brand stories), landing pages, FAQ updates, and the "About" narrative. This content establishes Historia as a thought leader at the intersection of AI, luxury, and olfactory art.

**2. Product & Operations Management** — Formula definitions, ingredient inventory, collection management, order fulfillment, customer support, and user administration. This is the operational backbone that ensures every bespoke perfume is accurately created, tracked, and delivered.

The CMS is designed for a small but specialized team: content editors, perfumers, customer support agents, and administrators. Every workflow emphasizes clarity, auditability, and the ability to preview content across all devices before publishing.

**Technical stack assumptions:**
- Headless CMS architecture (API-first, content delivered via REST/GraphQL)
- Frontend framework (Next.js / Nuxt) consumes CMS API
- Media assets served via CDN (Cloudinary / Imgix)
- Authentication via JWT + role-based access control
- Database: PostgreSQL (primary) + Redis (caching/queues)
- Search: Meilisearch or Algolia for Journal and FAQ
- Localization: Content groups with locale field (id primary, en secondary)
- Compliance: BPOM registration, PSE (Kominfo), UU PDP

---

## 2. User Roles & Permissions

### Role Hierarchy

```
                    ┌─────────────┐
                    │   Admin     │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        ┌─────▼────┐ ┌────▼────┐ ┌────▼──────┐
        │  Content │ │Perfumer │ │ Customer  │
        │  Editor  │ │         │ │ Support    │
        └──────────┘ └─────────┘ └───────────┘
                                       │
                                ┌──────▼──────┐
                                │  Analytics  │
                                │   Viewer    │
                                └─────────────┘
```

### Role Definitions

| Role | Permissions | Scope |
|---|---|---|
| **Admin** | Full CRUD all content types, user management, role assignment, system settings, audit log access, media management, order management, refund/return approval, compliance settings (BPOM/PSE/Kominfo) | Everything |
| **Content Editor** | Create/edit/draft/publish articles, pages, FAQ entries; upload media; manage tags/categories; preview content; view analytics | Journal, Pages, FAQ, Media |
| **Perfumer** | Create/edit formula definitions, ingredient inventory management, collection management, review AI-generated formulas, view assigned orders, BPOM compliance checks | Formulas, Ingredients, Collections |
| **Customer Support** | View/search orders, update order status, handle returns, process refunds (up to Rp 500.000 without approval), view user profiles, manage support tickets, WhatsApp communication | Orders, Users (read), Tickets |
| **Analytics Viewer** | Read-only access to analytics dashboard, export reports | Analytics |

### Permission Matrix

| Resource | Admin | Content Editor | Perfumer | Customer Support | Analytics Viewer |
|---|---|---|---|---|---|
| Articles | C/R/U/D | C/R/U/P | R | R | R |
| Pages | C/R/U/D | C/R/U/P | — | — | R |
| FAQ | C/R/U/D | C/R/U/P | — | C/R/U | R |
| Formulas | C/R/U/D | R | C/R/U | R | R |
| Ingredients | C/R/U/D | R | C/R/U | R | R |
| Collections | C/R/U/D | R | C/R/U | R | R |
| Orders | C/R/U/D | — | R (assigned) | R/U | R |
| Users | C/R/U/D | — | — | R | — |
| Media | C/R/U/D | C/R/U | C/R/U | R | R |
| Analytics | R | R | R | R | R |
| Audit Log | R (full) | R (own) | R (own) | R (own) | — |
| Settings | C/R/U/D | — | — | — | — |
| Compliance (BPOM/PSE) | C/R/U/D | — | R/U | — | — |

*Legend: C=Create, R=Read, U=Update, D=Delete, P=Publish*

---

## 3. Content Types

### 3.1 Article (Journal Entry)
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | Primary key |
| `title` | String | Yes | Max 120 chars |
| `slug` | String | Yes | Auto-generated from title, editable |
| `subtitle` | String | No | Max 200 chars |
| `category` | Enum | Yes | `ingredient-stories`, `perfumer-notes`, `memory-essays`, `brand-news` |
| `tags` | Array[String] | No | Max 5 tags |
| `author` | Reference (User) | Yes | Content Editor or Admin |
| `featured_image` | Reference (Media) | Yes | 16:9 ratio, min 1920×1080 |
| `featured_image_alt` | String | Yes | Accessibility |
| `body` | Rich Text | Yes | Blocks: paragraph, h2, h3, pull-quote, image, image-gallery, video-embed, divider |
| `excerpt` | String | Yes | Max 250 chars, shown in cards |
| `reading_time` | Integer | Auto | Calculated from body (200 words/min) |
| `seo_title` | String | No | Falls back to title |
| `seo_description` | String | No | Falls back to excerpt |
| `canonical_url` | String | No | For syndicated content |
| `structured_data` | JSON | Auto | Article schema.org |
| `status` | Enum | Yes | `draft`, `review`, `scheduled`, `published`, `archived` |
| `publish_at` | DateTime | No | Required if status `scheduled` |
| `locale` | String | Yes | Primary: `id`, Secondary: `en` |
| `translations_of` | UUID | No | Content group for linked translations |
| `created_at` | DateTime | Auto | |
| `updated_at` | DateTime | Auto | |
| `published_at` | DateTime | Auto | Set on publish |
| `created_by` | Reference (User) | Auto | |
| `updated_by` | Reference (User) | Auto | |

### 3.2 Formula
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `name` | String | Yes | Display name, e.g. "Memory of Rain and Libraries" |
| `code` | String | Yes | Internal code: FMT-[year]-[sequential] |
| `ai_generated` | Boolean | Auto | True if created by Rasa |
| `source_conversation_id` | UUID | No | Links back to AI conversation |
| `top_notes` | Array[Object] | Yes | `{ ingredient_id: UUID, percentage: Float }` |
| `heart_notes` | Array[Object] | Yes | `{ ingredient_id: UUID, percentage: Float }` |
| `base_notes` | Array[Object] | Yes | `{ ingredient_id: UUID, percentage: Float }` |
| `total_percentage` | Float | Auto | Must equal 100% |
| `olfactive_family` | Enum | Yes | `citrus`, `floral`, `woody`, `oriental`, `fresh`, `gourmand`, `green`, `spicy` |
| `intensity` | Enum | Yes | `subtle`, `moderate`, `bold`, `intense` |
| `longevity` | Enum | Yes | `low` (2–3h), `moderate` (4–6h), `high` (6–8h), `very-high` (8h+) |
| `sillage` | Enum | Yes | `intimate`, `moderate`, `large`, `enveloping` |
| `story_prose` | Rich Text | Yes | Generated by Rasa or written by perfumer |
| `price_tier` | Reference (PriceTier) | Yes | Determines cost in IDR |
| `ingredient_cost` | Float | Auto | Sum of ingredient costs |
| `allergen_warnings` | Array[String] | Auto | EU IFRA + BPOM required |
| `bpom_registration_number` | String | No | BPOM registration ID for finished product |
| `bpom_status` | Enum | Yes | `pending`, `registered`, `expired` |
| `halal_certified` | Boolean | No | Optional but recommended |
| `status` | Enum | Yes | `active`, `discontinued`, `out-of-stock`, `limited` |
| `version` | Integer | Auto | Incremented on each modification |
| `created_by` | Reference (User) | Auto | |

### 3.3 Collection
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `name` | String | Yes | e.g. "The Memory Archive — Spring 2026" |
| `slug` | String | Yes | |
| `description` | Rich Text | Yes | |
| `featured_image` | Reference (Media) | Yes | |
| `formulas` | Array[Reference (Formula)] | Yes | Minimum 3 per collection |
| `type` | Enum | Yes | `permanent`, `seasonal`, `limited`, `founders` |
| `start_date` | DateTime | Yes | |
| `end_date` | DateTime | No | Required if `limited` or `seasonal` |
| `is_featured` | Boolean | No | Show on homepage |
| `status` | Enum | Yes | `draft`, `scheduled`, `active`, `ended`, `archived` |
| `seo_fields` | Object | No | title, description, structured_data |

### 3.4 Ingredient
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `name` | String | Yes | Common name: "Sandalwood (Mysore)" |
| `latin_name` | String | No | "Santalum album" |
| `type` | Enum | Yes | `natural`, `synthetic`, `accord` |
| `category` | Enum | Yes | `top`, `heart`, `base` |
| `olfactive_family` | Enum | Yes | |
| `origin` | String | No | Geographic origin |
| `extraction_method` | String | No | e.g. "Steam distillation" |
| `sustainability_rating` | Enum | Yes | `conventional`, `sustainable`, `organic`, `wildcrafted` |
| `supplier` | String | No | |
| `current_stock_grams` | Float | Yes | |
| `minimum_stock_grams` | Float | Yes | Alerts when low |
| `cost_per_gram` | Float | Yes | In IDR |
| `allergen_info` | Array[String] | Yes | IFRA + BPOM allergen list |
| `ifra_restricted` | Boolean | Yes | |
| `bpom_permitted` | Boolean | Yes | Checked against BPOM permitted substances list |
| `status` | Enum | Yes | `available`, `low-stock`, `out-of-stock`, `discontinued` |
| `notes` | Rich Text | No | Sourcing notes, tasting profile for perfumers |

### 3.5 Page
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `title` | String | Yes | |
| `slug` | String | Yes | Unique, path-based: `/tentang-kami`, `/keahlian` |
| `template` | Enum | Yes | `default`, `landing`, `about`, `craft`, `faq`, `contact` |
| `sections` | Array[Object] | Yes | Flexible page builder blocks |
| `featured_image` | Reference (Media) | No | |
| `seo_fields` | Object | No | |
| `status` | Enum | Yes | Same lifecycle |
| `locale` | String | Yes | e.g. `id`, `en` |

### 3.6 FAQ
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `question` | String | Yes | In Indonesian (id) or English (en) |
| `answer` | Rich Text | Yes | |
| `category` | Enum | Yes | `ordering`, `product`, `shipping`, `returns`, `ai-questions`, `account`, `bpom`, `legal` |
| `order` | Integer | Yes | Sort order within category |
| `locale` | String | Yes | |
| `is_featured` | Boolean | No | Show on /faq top |
| `status` | Enum | Yes | `draft`, `published`, `archived` |

### 3.7 Testimonial
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `customer_name` | String | Yes | |
| `customer_location` | String | No | e.g. "Jakarta", "Bandung" |
| `body` | Rich Text | Yes | |
| `formula_reference` | Reference (Formula) | No | |
| `rating` | Integer | Yes | 1–5 |
| `featured_media` | Reference (Media) | No | Photo or video |
| `is_featured` | Boolean | No | |
| `status` | Enum | Yes | `pending`, `approved`, `rejected`, `published` |

---

## 4. Content Lifecycle

Every content type follows the same state machine:

```
                    ┌──────────┐
                    │  Draft   │
                    └────┬─────┘
                         │ Submit for Review
                    ┌────▼─────┐
                    │  Review  │◄──────────┐
                    └────┬─────┘           │
                    ┌────┴────┐            │
                    │         │ Reject     │
               ┌────▼──┐ ┌───▼────┐       │
               │Approve│ │ Reject │───────┘
               └────┬──┘ └────────┘
                    │
               ┌────▼─────┐
               │ Scheduled │──→ (optional pause)
               └────┬─────┘
                    │ Publish at scheduled time
               ┌────▼─────┐
               │ Published │
               └────┬─────┘
                    │ Archive
               ┌────▼─────┐
               │ Archived │
               └──────────┘
```

### State Transitions & Validation

| From | To | Required Actions | Validation |
|---|---|---|---|
| Draft | Review | Click "Submit for Review" | All required fields filled |
| Review | Approved | Editor/Perfumer clicks "Approve" | Content quality check |
| Review | Rejected | Click "Request Changes" + note | Reason required |
| Approved | Scheduled | Set `publish_at` datetime | Must be future |
| Approved | Published | Click "Publish Now" | None |
| Scheduled | Published | Auto at `publish_at` | Cron job |
| Published | Archived | Click "Archive" | Confirmation required |
| Archived | Draft | Click "Restore" | None |

---

## 5. Editorial Workflow

The Journal editorial workflow involves four roles in sequence:

### Step 1: Writer (Content Editor)
- Creates article in Draft state
- Completes all required fields: title, body, featured image, excerpt, tags, category, locale
- Adds internal notes (visible only to editorial team)
- Submits for Review

### Step 2: Editor (Senior Content Editor or Admin)
- Reviews article for: factual accuracy, brand voice alignment, grammar, flow, SEO quality
- Can make direct edits or leave inline comments
- Decision:
  - **Approve** → Moves to Perfumer Review
  - **Request Changes** → Returns to Draft with notes
  - **Reject** → Returns to Draft with reason

### Step 3: Perfumer Review (Perfumer role)
- Reviews articles that mention specific ingredients or perfumery techniques
- Validates: ingredient facts are correct, process descriptions are accurate, historical references are right, BPOM references are accurate
- Adds "Perfumer's Note" — a short boxout that can appear inline in the published article
- Decision:
  - **Approve** → Moves to Publisher queue
  - **Request Changes** → Returns to Editor

### Step 4: Publisher (Admin or designated Content Editor)
- Final review of the complete article
- Can set `publish_at` for scheduling or publish immediately
- Ensures SEO fields are complete
- Ensures locale is correct
- Publishes or schedules

### Content Calendar
- Editorial calendar view: month/week grid showing scheduled articles by date
- Drag-and-drop rescheduling
- Color-coded by status: Draft (gray), In Review (yellow), Scheduled (blue), Published (green)
- Pipeline view: shows articles at each stage of workflow

---

## 6. Media Management

### Upload Flow
1. User drags file or clicks "Upload"
2. System validates: file type (jpg, png, webp, gif, svg, mp4, mov), max size (10MB images, 100MB video)
3. Client-side compression for images (max 1920px width)
4. Upload to CDN via signed URL (direct-to-S3/Cloudinary)
5. CDN returns URL + transformation endpoints
6. Save media record to CMS database

### Media Record Fields
| Field | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `original_filename` | String | |
| `url` | String | CDN URL |
| `alt_text` | String | Required for accessibility |
| `caption` | String | Optional |
| `credit` | String | "Photo by..." |
| `focal_point` | Object | `{ x: 0.0–1.0, y: 0.0–1.0 }` for responsive cropping |
| `width` | Integer | |
| `height` | Integer | |
| `file_size` | Integer | Bytes |
| `mime_type` | String | |
| `dominant_color` | String | Extracted hex color for lazy-load placeholders |
| `tags` | Array[String] | For organization |

### CDN Transformations
- **Thumbnail**: 150×150, crop center
- **Card**: 600×400, crop at focal point
- **Hero**: 1920×1080, crop at focal point
- **Inline**: 800px wide, auto-height
- All images served in WebP with AVIF fallback
- Quality: 85% default

### Media Library UI
- Grid view (thumbnails) + List view (table)
- Filter by type (images, videos), tags, date range
- Search by filename
- Multi-select for batch operations (delete, add tags)
- "Used in" column — shows which content references this media

---

## 7. Product Management Workflow

### Create a Collection
1. Perfumer or Admin initiates "New Collection"
2. Fill collection metadata: name, slug, description, featured image, type, dates
3. Add formulas to collection (minimum 3 for display)
4. Set pricing per size tier for the collection (in IDR)
5. Preview: see how collection will appear on site (grid, list, mobile)
6. Submit for review (if Perfumer) → Admin approves
7. Set status to `scheduled` or `active`

### Add Formula to Collection
1. Navigate to Collection detail
2. Click "Add Formula"
3. Search/browse existing formulas or create new
4. Set: display order within collection, optional custom description per formula
5. Save

### Pricing
- Each formula is assigned a `PriceTier` (A, B, C, D)
- Each tier has prices per size in IDR: 30ml, 50ml, 100ml
- Price tiers determined by ingredient cost + complexity
- Seasonal collections may have premium pricing
- Sample pricing: 50ml from Rp 850.000 (Tier A) to Rp 1.500.000 (Tier D)

### Inventory Management
- Real-time stock levels for each ingredient
- When a formula is ordered: ingredient stock is decremented
- Low stock alerts: email + CMS notification when `current_stock < minimum_stock`
- Out-of-stock ingredients auto-flag any formula that includes them

### BPOM Compliance Check
- Every formula must have `bpom_status` set before production
- Ingredients must be checked against BPOM permitted substances list
- Formula label automatically includes BPOM number when registered
- Alert when BPOM registration is expiring within 90 days

---

## 8. User Management

### User Record Fields
| Field | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `email` | String | Unique, verified |
| `password_hash` | String | bcrypt |
| `full_name` | String | |
| `phone` | String | +62 8XX-XXXX-XXXX format |
| `role` | Enum | As defined in Section 2 |
| `status` | Enum | `active`, `suspended`, `deleted` |
| `last_login_at` | DateTime | |
| `login_count` | Integer | |
| `mfa_enabled` | Boolean | |
| `age_verified` | Boolean | Required (17+ for Indonesia) |
| `uu_pdp_consent` | Boolean | Data privacy consent |
| `whatsapp_opt_in` | Boolean | WhatsApp communication consent |
| `created_at` | DateTime | |
| `updated_at` | DateTime | |

### User Management Actions
| Action | Permission Required | Effect |
|---|---|---|
| **View User** | Admin, Customer Support | See profile, order history, login history |
| **Create User** | Admin | Invite via email (user sets password) |
| **Edit User** | Admin | Change name, role, status |
| **Suspend User** | Admin | Prevents login, retains data |
| **Delete User** | Admin | UU PDP: anonymize or delete within 30 days |
| **Assign Role** | Admin only | |
| **Export User Data** | Admin | UU PDP data portability request |

### Customer Account Management
- Customer accounts are distinct from CMS user accounts
- Customers managed via the main application, not the CMS
- CMS Customer Support can look up customers by email/order number/phone
- Actions: view order history, update shipping address, issue refund
- UU PDP: Support can process data deletion requests

---

## 9. Order Management Workflow

### Order Status Lifecycle

```
                    ┌───────────┐
                    │  Pending  │  (Payment processing via Midtrans/Xendit)
                    └─────┬─────┘
                          │ Payment confirmed
                    ┌─────▼─────┐
                    │ Confirmed │  (Payment OK, awaiting production)
                    └─────┬─────┘
                          │ Production starts
                    ┌─────▼─────┐
                    │ In        │
                    │ Production│
                    └─────┬─────┘
                          │
               ┌──────────┼──────────┐
               │          │          │
         ┌─────▼──┐ ┌────▼────┐ ┌───▼──────┐
         │ Formula│ │Bottling │ │ Quality  │
         │Blending│ │         │ │ Check    │
         └─────┬──┘ └────┬────┘ └────┬─────┘
               │          │          │
               └──────────┼──────────┘
                          │ All complete
                    ┌─────▼─────┐
                    │  Packaged │  (BPOM label attached)
                    └─────┬─────┘
                          │ Shipped via JNE/J&T/Sicepat/GoSend
                    ┌─────▼─────┐
                    │  Shipped  │  (Carrier tracking active)
                    └─────┬─────┘
                          │ Delivered
                    ┌─────▼─────┐
                    │ Delivered │
                    └─────┬─────┘
                          │
               ┌──────────┼──────────┐
               │          │          │
         ┌─────▼──┐ ┌────▼────┐ ┌───▼──────┐
         │ Return │ │Exchange │ │ Completed│
         │        │ │         │ │ (happy)  │
         └────────┘ └─────────┘ └──────────┘
```

### Order Management UI
- Table view with columns: Order #, Date, Customer, Formula, Status, Total (IDR), Payment Status, Shipping Carrier
- Filters: status, date range, payment method (QRIS/VA/CC/E-Wallet/Convenience Store), shipping carrier, amount range
- Search: by order number, customer email, customer name, phone number, tracking number
- Click order → detail view with full timeline

### Shipping Integration
- Carriers: JNE (REG/OKE/YES), J&T Express, Sicepat (REG/BEST/Express), GoSend, GrabExpress
- International: DHL/FedEx for export only
- Real-time rate calculation at checkout
- Label generation via carrier API
- Tracking webhook integration (automatic status updates)
- Tracking number linked to carrier tracking page

### Return/Refund Workflow
1. Customer initiates return via WhatsApp, email, or support ticket
2. Customer Support creates return request in CMS
3. Return reason captured: "Scent not as expected", "Damaged", "Wrong item", "Changed mind"
4. Decision:
   - **Approved** → Generate RMA number, send return shipping label (JNE pickup)
   - **Rejected** → Send explanation
5. Item received → Quality check
6. Refund issued:
   - Full refund: original payment method, 5–10 business days
   - Exchange: new formula conversation initiated
   - Store credit: immediate, +10% bonus

### Refund Approval Matrix
| Amount | Approval Needed | Notes |
|---|---|---|
| ≤ Rp 500.000 | Customer Support | |
| Rp 500.000 – Rp 2.000.000 | Admin | |
| Rp 2.000.000+ | Admin + Finance | Rare for single orders |

---

## 10. Analytics Dashboard

### Dashboard Sections

**1. Traffic Overview**
- Visitors (daily, weekly, monthly, YoY)
- Page views
- Bounce rate
- Average session duration
- Top pages by traffic
- Traffic sources: organic, direct, social, referral, paid, email, WhatsApp

**2. Conversion Funnel**
- Step 1: Website visits
- Step 2: "Start Your Story" clicks
- Step 3: Conversation started
- Step 4: Conversation completed
- Step 5: Formula approved
- Step 6: Cart initiated
- Step 7: Checkout started
- Step 8: Payment successful
- Drop-off rate at each step (Figma-style funnel visualization)

**3. Formula Analytics**
- Most popular notes (top 20)
- Most popular olfactive families
- Average number of AI conversation exchanges
- Average sentiment score of conversations
- Most common keywords in conversations
- Formula approval rate

**4. Journal Analytics**
- Top 10 articles by views (by locale)
- Average read time per article
- Social shares per article
- Conversion rate: Journal readers → "Start Your Story"

**5. Customer Analytics**
- New vs returning customers
- Average order value (AOV) in IDR (target: Rp 850.000)
- Customer lifetime value (CLV) by cohort
- Reorder rate (30, 60, 90, 180 days)
- Geographic distribution (map visualization by Indonesian province)

**6. Operational Metrics**
- Orders by status (pending, in production, shipped)
- Average production time (from order to shipped)
- Ingredient stock alerts
- Return rate
- Shipping carrier performance (JNE vs J&T vs Sicepat vs GoSend)

**7. Payment Analytics**
- Payment method distribution (QRIS vs VA vs E-Wallet vs CC vs Convenience Store)
- Payment success rate by method
- Average settlement time by method

### Export
- All dashboards exportable to CSV, PDF
- Scheduled email reports: daily, weekly, monthly

---

## 11. SEO Management

### Per-Content SEO Fields
Every publishable content type has these SEO fields:

| Field | Required | Default |
|---|---|---|
| `meta_title` | No | Falls back to content title (max 60 chars) |
| `meta_description` | No | Falls back to excerpt/summary (max 160 chars) |
| `og_title` | No | Falls back to meta_title |
| `og_description` | No | Falls back to meta_description |
| `og_image` | No | Falls back to featured_image |
| `twitter_card` | No | `summary_large_image` |
| `canonical_url` | No | Current page URL |
| `structured_data` | No | Auto-generated from content type |
| `noindex` | Boolean | Default false |
| `hreflang` | Array | Auto-generated for multi-locale content |

### Sitemap
- Auto-generated XML sitemap
- Updated on every publish/unpublish event
- Submitted to Search Console via API
- Sections: articles, collections, static pages, FAQ
- Locale-aware: separate entries per language with hreflang annotations

### URL Structure
- Indonesian: `/id/jurnal/slug-artikel`
- English: `/en/journal/article-slug`
- Default (browser detection): Redirects based on Accept-Language header (id priority)

### Language Detection
- First-time visitors: Detected via browser `Accept-Language` header (id prioritized)
- Users can switch via language selector in site header
- Preference saved to cookie + account profile (if logged in)

### Structured Data Types
| Content Type | Schema.org Type |
|---|---|
| Article | `Article` (or `NewsArticle` for brand news) |
| Collection | `ProductCollection` |
| Formula | `Product` (with `hasMerchantReturnPolicy`, `shippingDetails`) |
| FAQ | `FAQPage` |
| Page | `WebPage` |
| Brand | `Organization` (on homepage) |

### Robots.txt
- Dynamic, managed via CMS Settings
- Default: Allow all
- Option to block specific sections during development

---

## 12. Localization Strategy

### Approach
All content types support localization via a **locale field** and **content groups**.

When a content editor creates a new article, they select the primary locale (default: Indonesian `id`). A "content group" UUID is generated, linking all translations of the same article.

### Primary & Secondary Locales
| Locale | Language | Priority | Notes |
|---|---|---|---|
| `id` | Indonesian | Primary | Default for all content |
| `en` | English | Secondary | For international audience |

### Translation Workflow
1. Primary locale content created (e.g., Indonesian)
2. Editor clicks "Add Translation" → selects target locale (e.g., English)
3. System copies all fields to new draft in target locale (with `translations_of` = content group UUID)
4. Translator edits the copied content
5. Translation goes through same review workflow
6. Each locale has independent status (Indonesian can be Published while English is still in Draft)

### URL Structure
- Indonesian: `/id/jurnal/slug-artikel`
- English: `/en/journal/article-slug`
- Default: Redirect based on `Accept-Language` header

### Language Detection
- First-time visitors: detected via browser `Accept-Language` header (id priority)
- Users can switch via language selector in site header
- Preference saved to cookie + account profile (if logged in)
- Indonesian locale auto-detected for `.id` domain visitors

### Regional Settings
- **Date format:** DD/MM/YYYY (not MM/DD/YYYY)
- **Time format:** 24-hour with WIB (Waktu Indonesia Barat)
- **Number format:** 1.234,56 (period for thousands, comma for decimals)
- **Currency:** IDR (Rp), displayed as "Rp 1.234.567"
- **RTL:** Not needed (Indonesian uses Latin script)

### Content Fallback
- If content is not available in the requested locale, fall back to Indonesian (not English)
- SEO: hreflang tags for all translated content

---

## 13. Audit Logging

Every state-changing action in the CMS is logged.

### Audit Log Record
| Field | Type | Description |
|---|---|---|
| `id` | UUID | |
| `timestamp` | DateTime | When action occurred (WIB) |
| `user_id` | UUID | Who performed the action |
| `user_email` | String | Denormalized for readability |
| `action` | Enum | `create`, `update`, `delete`, `publish`, `archive`, `restore`, `approve`, `reject`, `suspend`, `refund`, `bpom_update` |
| `resource_type` | String | e.g. `article`, `formula`, `order`, `user` |
| `resource_id` | UUID | The affected entity |
| `resource_title` | String | Human-readable identifier |
| `before` | JSON | Snapshot of resource before change (null for create) |
| `after` | JSON | Snapshot of resource after change (null for delete) |
| `ip_address` | String | |
| `user_agent` | String | |

### Audit Log UI
- Table view with columns: Timestamp (WIB), User, Action, Resource, Details
- Filters: date range, user, action type, resource type
- Search: by user email, resource title
- Click row → expand to show `before` and `after` JSON diff
- Export: CSV, JSON

### Retention
- Audit logs retained for 5 years (UU PDP requirement)
- Monthly archive to cold storage after 1 year

---

## 14. Notification System

### Notification Types

| Type | Trigger | Delivery | Recipient |
|---|---|---|---|
| **Content Review Requested** | Editor submits for review | In-app + email | Reviewer |
| **Content Approved** | Reviewer approves | In-app + email | Original author |
| **Content Rejected** | Reviewer rejects with reason | In-app + email | Original author |
| **Content Published** | Article goes live | In-app + email | Author |
| **Order Placed** | New order created | In-app + WhatsApp | Customer Support |
| **Order Status Change** | Status updated | In-app + WhatsApp | Customer |
| **Low Stock Alert** | Ingredient < minimum | In-app + email | Perfumer + Admin |
| **Ingredient Out of Stock** | Stock reaches 0 | In-app + email (urgent) | Perfumer + Admin |
| **Return Requested** | Customer requests return | In-app + email | Customer Support |
| **Refund Completed** | Refund processed | In-app + email + WhatsApp | Customer Support |
| **BPOM Expiry Warning** | BPOM registration expiring in 90 days | In-app + email | Admin + Perfumer |
| **PSE Renewal Reminder** | PSE registration renewal due | In-app + email | Admin |
| **System Alert** | API error rate > 5%, CMS down | Email + SMS | Admin |
| **User Suspended** | Admin suspends user | In-app | Admin (confirmation) |

### Notification UI
- Bell icon in CMS header with badge count
- Dropdown: recent 10 notifications with "See All" link
- Full notification center: table with read/unread filter
- Click notification → navigate to relevant resource
- Mark as read (single, bulk)

### Email Templates
All email notifications use branded templates with:
- Historia logo + colors
- Responsive design (desktop + mobile)
- Plain text fallback
- Unsubscribe link for non-transactional emails
- Indonesian language for primary communications

### WhatsApp Templates
All WhatsApp notifications use pre-approved templates:
- Historia brand format
- Order updates with quick reply buttons
- Support contact via tap-to-chat link
- Opt-out option in every message

---

## 15. CMS UI Guidelines

### Layout
```
┌─────────────────────────────────────────────────────────┐
│ [Logo]  [Search]                    [Notifications] [👤] │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│  Sidebar │              Content Area                    │
│          │                                              │
│  📊      │                                              │
│  Dashboard│                                              │
│          │                                              │
│  📝      │                                              │
│  Content │                                              │
│  ├ Journal│                                              │
│  ├ Pages │                                              │
│  ├ FAQ   │                                              │
│  ├ Media │                                              │
│          │                                              │
│  🧪      │                                              │
│  Products│                                              │
│  ├ Formulas│                                            │
│  ├ Ingredients                                         │
│  ├ Collections                                         │
│          │                                              │
│  📦      │                                              │
│  Orders  │                                              │
│          │                                              │
│  👥      │                                              │
│  Users   │                                              │
│          │                                              │
│  ⚙️      │                                              │
│  Settings│                                              │
│          │                                              │
│  ✓       │                                              │
│  Compliance                                             │
│  ├ BPOM  │                                              │
│  ├ PSE   │                                              │
│  └ UU PDP│                                              │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
```

### Navigation
- **Sidebar**: Persistent, collapsible, icons + labels
- **Active state**: Highlighted with brand accent (#1D1D1B on #EFE8DE)
- **Breadcrumbs**: Below header on content pages
- **Search**: Global search (Cmd+K) — searches all content types

### Content Forms
- **Layout**: Single column, max-width 720px for fields
- **Sections**: Grouped with collapsible headings (Content, Media, SEO, Settings, Locale)
- **Locale selector**: Dropdown at top of form (id/en)
- **Rich text editor**: Block-based (similar to Notion/WordPress Gutenberg):
  - Blocks: Paragraph (Cormorant Garamond), Heading H2/H3, Pull Quote, Image, Gallery, Video, Divider
  - Inline formatting: Bold, Italic, Link
- **Sidebar meta panel**: Status, Author, Publish date, Categories, Tags, Locale
- **Autosave**: Every 30 seconds, indicated by "Saved" / "Saving..." status
- **Version history**: "Revisions" tab showing diff between versions

### Data Tables
- **Sorting**: Click column header to sort
- **Search**: Full-text search within table
- **Filters**: Dropdown filters above table
- **Bulk actions**: Select rows → dropdown with available actions
- **Pagination**: 25/50/100 per page
- **Responsive**: Horizontal scroll on mobile, sticky first column
- **Locale column**: Shows id/en badges on translated content

### Color Tokens (CMS)
| Token | Hex | Usage |
|---|---|---|
| `--cms-bg` | #F6F2EC | Page background |
| `--cms-surface` | #FFFFFF | Card, form, table backgrounds |
| `--cms-sidebar` | #EFE8DE | Sidebar background |
| `--cms-text` | #1D1D1B | Primary text |
| `--cms-text-secondary` | #7A7368 | Secondary text, placeholders |
| `--cms-accent` | #1D1D1B | Active states, primary buttons |
| `--cms-success` | #2E7D32 | Published, active, in-stock |
| `--cms-warning` | #F9A825 | Pending, low-stock, BPOM expiring |
| `--cms-error` | #C62828 | Error, declined, out-of-stock, BPOM expired |
| `--cms-info` | #1565C0 | Informational |

### Typography (CMS)
- **Headings**: Inter (sans-serif), 600 weight
- **Body**: Inter Regular, 14px (tables), 16px (forms)
- **Rich text preview**: Cormorant Garamond (matches frontend)

### Responsive Breakpoints (CMS)
| Breakpoint | Width | Notes |
|---|---|---|
| Desktop | > 1280px | Full layout |
| Tablet | 768–1279px | Collapsed sidebar |
| Mobile | < 768px | Stacked layout, bottom nav |

---

## 16. Compliance & Regulatory Module

### BPOM Registration Management
```
Module accessible from: Sidebar > Compliance > BPOM

Features:
  - Register new product (formula) for BPOM certification
  - Track registration status: Draft → Submitted → Under Review → Approved → Rejected
  - Store BPOM registration number per formula
  - Auto-alert when registration is expiring (90/60/30 day warnings)
  - Generate label-ready BPOM number display
  - Ingredient check against BPOM permitted substances database

Required fields per product:
  - Product name
  - Formula composition (full ingredient list with concentrations)
  - Net weight/volume
  - Usage instructions (Indonesian)
  - Manufacturer details (Jakarta studio: Jl. Kemang Raya No. 42)
  - Batch number
  - Expiry date
  - BPOM registration number (once approved)
```

### PSE (Penyelenggara Sistem Elektronik) Management
```
Module accessible from: Sidebar > Compliance > PSE

Features:
  - Track PSE registration status
  - Store PSE certificate and registration number
  - Display PSE information in website footer
  - Renewal reminders (annual requirement)
  - Kominfo compliance documentation storage
```

### UU PDP Compliance
```
Features:
  - Data consent tracking per user
  - Data deletion request management
  - Data portability export tool
  - Data breach notification workflow
  - Privacy policy version management
  - Consent audit log
  - Automated data anonymization after 30-day deletion grace period
  - Cross-border data transfer documentation (for Florence studio data sync)

User-facing features:
  - Account deletion request form
  - Data download (JSON/CSV)
  - Consent preference center
  - Privacy policy with version history
```

### Age Verification
- 17+ minimum age requirement for account registration
- Age confirmation checkbox at signup: "Saya berusia 17 tahun atau lebih"
- No tobacco/nicotine products — age verification is for legal consent capacity

---

## Appendix: CMS Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│                    CMS Clients                       │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │ Web App  │  │ Mobile   │  │ API Consumers     │  │
│  │ (React)  │  │ (PWA)    │  │ (Frontend site,   │  │
│  └─────┬────┘  └─────┬────┘  │  WhatsApp bot,    │  │
│        │              │       │  Mobile app)      │  │
│        └──────┬───────┘       └────────┬──────────┘  │
│               │                        │             │
└───────────────┼────────────────────────┼─────────────┘
                │                        │
                │    ┌──────────────────┐│
                │    │  API Gateway     ││
                │    │  (Rate limiter,  ││
                │    │   Auth, Router)  ││
                │    └────────┬─────────┘│
                │             │          │
                ▼             ▼          ▼
        ┌──────────────┐  ┌──────────────────┐
        │ Auth Service  │  │   Main API       │
        │ (JWT, MFA)    │  │   (REST/GraphQL) │
        └──────────────┘  └────────┬─────────┘
                                   │
        ┌──────────────────────────┼──────────────────┐
        │                          │                  │
        ▼                          ▼                  ▼
┌───────────────┐  ┌──────────────────────┐  ┌──────────────┐
│ Content       │  │  Search Service      │  │ Payment      │
│ Service       │  │  (Meilisearch)       │  │ Service      │
│ (CRUD,        │  └──────────────────────┘  │ (Midtrans/   │
│  Localization)│                            │  Xendit)     │
└───────┬───────┘                            └──────────────┘
        │
┌───────▼─────────────────────────────────────────────┐
│                    PostgreSQL                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐ │
│  │ Content  │ │ Orders   │ │ Audit Log (5yr)      │ │
│  │ (articles│ │ (orders, │ │                      │ │
│  │  pages,  │ │  returns,│ │                      │ │
│  │  formulas│ │  refunds)│ │                      │ │
│  │  etc.)   │ └──────────┘ └──────────────────────┘ │
│  └──────────┘                                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐ │
│  │ Users    │ │ Media    │ │ Compliance           │ │
│  │ (CMS +   │ │ (CDN     │ │ (BPOM, PSE, UU PDP,  │ │
│  │  roles)  │ │  refs)   │ │  Kominfo)            │ │
│  └──────────┘ └──────────┘ └──────────────────────┘ │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐ │
│  │ Shipping │ │ Notifs   │ │ Localization         │ │
│  │ (JNE/J&T │ │ (WhatsApp│ │ (id/en, content      │ │
│  │  rates,  │ │  queue,  │ │  groups, translation │ │
│  │  labels) │ │  email)  │ │  mappings)           │ │
│  └──────────┘ └──────────┘ └──────────────────────┘ │
└────────────────────────────────────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────────┐
│              Background Workers (Bull/Redis)        │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐│
│  │ Email Queue  │ │ Sitemap Gen  │ │ WhatsApp     ││
│  │              │ │              │ │ Queue         ││
│  └──────────────┘ └──────────────┘ └──────────────┘│
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐│
│  │ Carrier      │ │ Compliance   │ │ Cache        ││
│  │ Tracking     │ │ Reminder     │ │ Invalidation ││
│  └──────────────┘ └──────────────┘ └──────────────┘│
└─────────────────────────────────────────────────────┘
```


---

**Document prepared by Oracle Create**
**CMS Workflow Specification — Version 2.0 (Indonesia Market)**
**Date: July 2026**
**Primary Studio: Jl. Kemang Raya No. 42, Jakarta Selatan**
**Heritage Studio: Florence, Italy**
**Hours: Mon-Sat 09:00-18:00 WIB**
**Phone: +62 8XX-XXXX-XXXX (WhatsApp)**
**Language: id (primary), en (secondary)**
**Compliance: BPOM | PSE | UU PDP | Kominfo**
