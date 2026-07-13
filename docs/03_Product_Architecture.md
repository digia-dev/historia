# HISTORIA PERFUMERY
## Product Architecture Document — Information Architecture & System Blueprint

---

> **Creator's Note:** This document defines the complete structure of the Historia
> platform — every page, every user, every workflow, every state, every edge case.
> It is the bridge between brand strategy (Stage 02) and technical implementation.
> UI designers, frontend engineers, backend engineers, QA, DevOps, and PMs should
> find everything they need to build without structural questions.

---

## 1. EXECUTIVE SUMMARY

Historia Perfumery is a direct-to-consumer luxury platform where memories are
translated into custom perfume formulas through an AI-guided conversation.

The platform consists of three major domains:

| Domain | Purpose |
|---|---|
| **Public Website** | Brand presence, editorial content, acquisition |
| **Customer Portal** | Rasa conversation, formula management, orders, collection |
| **Internal CMS** | Production management, order fulfillment, content management |

**Architecture Philosophy:**
- Storytelling is the primary user flow. Commerce is a secondary, natural extension.
- The AI conversation (Rasa) is the core product. Everything else is support.
- The platform must feel like one seamless experience, not multiple connected pages.
- No user should ever feel they are "shopping" — they are creating, preserving, and receiving.

**Key Numbers:**
- Public pages: ~15
- Authenticated pages: ~25
- CMS pages: ~30
- User types: 16 (including internal roles)
- Core workflows: 15
- Edge cases documented: 15

---

## 2. PRODUCT ECOSYSTEM

### System Architecture Overview

`
┌─────────────────────────────────────────────────────────────┐
│                    PUBLIC WEBSITE                            │
│  Landing │ Journal │ About │ Craft │ FAQ │ Contact │ Press   │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   CUSTOMER PORTAL                            │
│  Story │ Formula │ Bottle Builder │ Checkout │ Collection    │
│  Orders │ Profile │ Rewards │ Referrals │ Membership         │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    AI PERFUMER (RASA)                        │
│  Conversation Engine │ Emotion Detection │ Formula Generator │
│  Note Mapper │ Naming Engine │ Story Summarizer               │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    INTERNAL CMS                               │
│  Orders │ Production │ Inventory │ Formulas │ Customers       │
│  Journal │ Pages │ Ingredients │ Reports │ Settings           │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 SUPPORTING SYSTEMS                            │
│  CRM │ Analytics │ Email │ Notifications │ Search │ API       │
└──────────────────────────────────────────────────────────────┘
`

### System Breakdown

**1. Public Website**
Marketing and brand presence. No authentication required.
- Pages: Landing, Journal, About, Craftsmanship, FAQ, Contact, Press, Legal
- Features: Content delivery, SEO, Newsletter capture, Social links

**2. Customer Portal**
Authenticated experience for registered users.
- Modules: Story, Formula, Bottle Builder, Checkout, Collection, Orders, Profile, Rewards, Referrals, Membership
- Features: AI conversation, formula management, order history, saved addresses, payment methods

**3. AI Perfumer (Rasa)**
The core intelligence layer.
- Subsystems: Conversation Engine, Emotion Detection, Note Mapper, Formula Generator, Naming Engine, Story Summarizer
- Integration: Connects to LLM API, ingredient database, formula validation engine

**4. Internal CMS**
Admin interface for operations.
- Modules: Dashboard, Orders, Production, Inventory, Formulas, Customers, Journal, Pages, Ingredients, Campaigns, Emails, Reports, Settings, Users

**5. Supporting Systems**
Infrastructure services.
- CRM: Customer data, interaction history, segmentation
- Analytics: Product analytics, business metrics, AI quality metrics
- Email: Transactional, marketing, notification emails
- Notifications: In-app, push, WhatsApp
- Search: Global search across all content
- API: Internal API + B2B white-label API

### External Integrations

| System | Purpose | Direction |
|---|---|---|
| OpenAI / Anthropic | LLM for Rasa conversation | Outbound API calls |
| Midtrans / Xendit | Payment processing (QRIS, VA, CC, E-wallet, Convenience Store) | Inbound webhooks |
| JNE / J&T / Sicepat / GoSend | Shipping rates, labels, tracking | Outbound + Inbound webhooks |
| WhatsApp API | Customer communication (primary channel) | Outbound API |
| Cloudflare R2 | Image and asset storage | CDN |
| Email Service | Transactional and marketing emails | API integration |
| Cloudflare CDN | Global content delivery | DNS + CDN |

---

## 3. USER TYPES

### External Users

**User Type 1: Anonymous Visitor**
| Property | Description |
|---|---|
| Status | Not authenticated |
| Goals | Explore the brand, understand the concept, decide if they want to engage |
| Entry Points | Direct URL, social media, search engine, referral |
| Permissions | View public pages, browse journal, read about page |
| Pain Points | No sense of commitment, easy to leave, friction to start story |
| Exit Points | Leaves website, signs up, starts story without account |
| Key Metric | Landing → Start Story conversion (target 35%) |
| Session length | 1-3 minutes typical |

**User Type 2: Registered User (Storyteller)**
| Property | Description |
|---|---|
| Status | Authenticated, may or may not have a story |
| Goals | Tell a story, create a formula, explore the experience |
| Entry Points | Login, registration, story invitation |
| Permissions | Create story, view own formulas, save profile |
| Pain Points | Hesitation to share personal stories, unsure what to write |
| Key Metric | Story completion rate (target 70%) |

**User Type 3: Formula Owner**
| Property | Description |
|---|---|
| Status | Completed at least one Rasa conversation |
| Goals | Review formula, customize bottle, decide to purchase |
| Permissions | Full formula details, bottle builder, order creation |
| Pain Points | Price hesitation, need to smell before buying |
| Key Metric | Formula → Cart conversion (target 50%) |

**User Type 4: First-Time Buyer**
| Property | Description |
|---|---|
| Status | Completed first purchase |
| Goals | Receive the order, validate the experience |
| Permissions | Order tracking, support access |
| Pain Points | Long wait time (14 days), quality anxiety |
| Key Metric | Order completion satisfaction (target 4.5/5) |

**User Type 5: Returning Customer**
| Property | Description |
|---|---|
| Status | 2+ purchases completed |
| Goals | Create new story, reorder existing formula, gift to others |
| Permissions | All standard features + faster checkout |
| Pain Points | Reordering process should be 1-click |
| Key Metric | Reorder rate (target 35% within 12 months) |

**User Type 6: VIP Customer**
| Property | Description |
|---|---|
| Status | High LTV (Rp 5.000.000+) or Atelier member |
| Goals | Exclusive access, priority service, early access |
| Permissions | Priority production (5 day), exclusive limited editions, dedicated support |
| Pain Points | Expectations are higher for exclusive treatment |
| Key Metric | Member retention (target 90% annual) |

**User Type 7: Gift Buyer**
| Property | Description |
|---|---|
| Status | Purchasing for someone else |
| Goals | Give a meaningful gift without knowing recipient's preferences |
| Permissions | Purchase gift certificate, gift-specific checkout flow |
| Pain Points | Recipient may not want to do a story session, timing for events |
| Key Metric | Gift completion rate |

**User Type 8: Gift Recipient**
| Property | Description |
|---|---|
| Status | Received gift code, may or may not have account |
| Goals | Redeem gift, create their story, receive perfume |
| Permissions | Gift redemption flow, full standard experience |
| Pain Points | Did not choose to be here, needs warm onboarding |
| Key Metric | Gift redemption rate (target 70%) |

**User Type 9: Corporate Buyer**
| Property | Description |
|---|---|
| Status | B2B account, may represent a company |
| Goals | Bulk order for events, employee gifts, hotel amenities |
| Permissions | Bulk pricing, custom branding, dedicated account manager |
| Pain Points | Volume minimums, consistency across bottles, delivery timelines |
| Key Metric | Average deal size (Rp 5.000.000+) |

**User Type 10: Journal Reader**
| Property | Description |
|---|---|
| Status | May or may not be registered |
| Goals | Read editorial content, learn about perfume, be inspired |
| Permissions | Read journal, no other access needed |
| Pain Points | Want depth, not surface-level content |
| Key Metric | Read time (target 4+ min per article) |

### Internal Users

**User Type 11: Customer Support Agent**
| Role | Handle customer inquiries, issues, and requests |
|---|---|
| Permissions | View customers, orders, formulas (read-only mostly), create support tickets, process refunds |
| Tools | CRM, email, WhatsApp, support ticket system |

**User Type 12: Content Editor**
| Role | Write and manage Journal articles, brand pages |
| Permissions | CMS access for Journal and Pages modules |
| Tools | CMS, image library, scheduling |

**User Type 13: Production Staff**
| Role | Blend formulas, bottle, label, package |
| Permissions | View production queue, update order status, mark quality checks |
| Tools | Production dashboard, barcode scanner, label printer |

**User Type 14: Warehouse Staff**
| Role | Manage inventory, receive stock, pack and ship orders |
| Permissions | Inventory management, shipping interface |
| Tools | Inventory dashboard, shipping label system |

**User Type 15: Marketing Manager**
| Role | Campaign management, email marketing, content strategy |
| Permissions | Campaign module, email builder, audience segmentation |
| Tools | Email platform, campaign calendar, analytics |

**User Type 16: Finance Team**
| Role | Payment reconciliation, refunds, reporting |
| Permissions | View orders, payment data, initiate refunds, financial reports |
| Tools | Finance dashboard, export tools |

**User Type 17: Administrator**
| Role | Full system management, user management, settings |
| Permissions | All CMS features, user management, system configuration |
| Tools | Full admin panel |

**User Type 18: Super Administrator**
| Role | Technical infrastructure, security, API management |
| Permissions | Everything including server/config access |
| Tools | Full admin + infrastructure tools |

**User Type 19: Developer / API Consumer**
| Role | Build on top of Historia platform (B2B partners) |
| Permissions | API access (scoped), documentation |
| Tools | API portal, developer documentation |

---

## 4. PERMISSION MATRIX (RBAC)

### Permission Groups

| Code | Permission | Description |
|---|---|---|
| VIEW_PUBLIC | View public pages | Open to all |
| VIEW_CUSTOMER | View own customer data | Self only |
| EDIT_CUSTOMER | Edit own profile | Self only |
| DELETE_CUSTOMER | Delete own account | Self only |
| CREATE_STORY | Start new Rasa conversation | Authenticated users |
| VIEW_STORY | View own story | Self only |
| DELETE_STORY | Delete own story | Self only |
| VIEW_FORMULA | View own formula | Self only |
| ORDER_CREATE | Place an order | Authenticated users |
| ORDER_VIEW | View own orders | Self only |
| ORDER_CANCEL | Cancel own order | Self only (within window) |
| VIEW_COLLECTION | View own collection | Self only |
| CREATE_REVIEW | Leave product review | Order owners |
| CREATE_REFERRAL | Generate referral link | Authenticated users |
| JOIN_MEMBERSHIP | Purchase membership | Authenticated users |
| MANAGE_WISHLIST | Manage wishlist | Authenticated users |
| CMS_DASHBOARD | View admin dashboard | Staff+ |
| CMS_ORDERS_VIEW | View all orders | Staff+ |
| CMS_ORDERS_EDIT | Edit orders | Operations |
| CMS_ORDERS_REFUND | Process refunds | Finance+ |
| CMS_FORMULAS_VIEW | View all formulas | Quality+ |
| CMS_FORMULAS_APPROVE | Approve/reject formulas | Quality |
| CMS_PRODUCTION | Manage production queue | Production |
| CMS_INVENTORY_VIEW | View inventory | Staff+ |
| CMS_INVENTORY_EDIT | Edit inventory | Warehouse+ |
| CMS_CUSTOMERS_VIEW | View customer profiles | Support+ |
| CMS_CUSTOMERS_EDIT | Edit customer data | Support+ |
| CMS_JOURNAL_CREATE | Create articles | Content+ |
| CMS_JOURNAL_PUBLISH | Publish articles | Editor+ |
| CMS_PAGES_EDIT | Edit brand pages | Content+ |
| CMS_INGREDIENTS | Manage ingredient DB | Quality+ |
| CMS_CAMPAIGNS | Manage campaigns | Marketing+ |
| CMS_EMAILS | Manage email templates | Marketing+ |
| CMS_REPORTS | View analytics/reports | Admin+ |
| CMS_USERS | Manage staff users | Admin+ |
| CMS_SETTINGS | System settings | Admin+ |
| API_ACCESS | API access | Developer accounts |
| SUPER_ADMIN | All permissions | Super Admin |

### Role-Permission Mapping

| Role | Permissions |
|---|---|
| Anonymous Visitor | VIEW_PUBLIC |
| Registered User | VIEW_PUBLIC, VIEW_CUSTOMER, EDIT_CUSTOMER, CREATE_STORY, VIEW_STORY, DELETE_STORY, VIEW_FORMULA, ORDER_CREATE, ORDER_VIEW, ORDER_CANCEL, VIEW_COLLECTION, CREATE_REVIEW, CREATE_REFERRAL, JOIN_MEMBERSHIP, MANAGE_WISHLIST |
| VIP Customer | All Registered User + priority flags |
| Gift Recipient | All Registered User (temporary) |
| Customer Support | All Registered User + CMS_DASHBOARD, CMS_ORDERS_VIEW, CMS_ORDERS_EDIT, CMS_FORMULAS_VIEW, CMS_CUSTOMERS_VIEW, CMS_CUSTOMERS_EDIT |
| Content Editor | All Registered User + CMS_DASHBOARD, CMS_JOURNAL_CREATE, CMS_JOURNAL_PUBLISH, CMS_PAGES_EDIT, CMS_INGREDIENTS (read) |
| Production Staff | CMS_DASHBOARD, CMS_ORDERS_VIEW, CMS_FORMULAS_VIEW, CMS_PRODUCTION, CMS_INVENTORY_VIEW |
| Warehouse Staff | CMS_DASHBOARD, CMS_ORDERS_VIEW, CMS_INVENTORY_VIEW, CMS_INVENTORY_EDIT |
| Marketing Manager | CMS_DASHBOARD, CMS_CAMPAIGNS, CMS_EMAILS, CMS_REPORTS (marketing) |
| Finance Team | CMS_DASHBOARD, CMS_ORDERS_VIEW, CMS_ORDERS_REFUND, CMS_REPORTS (financial) |
| Quality Reviewer | CMS_DASHBOARD, CMS_FORMULAS_VIEW, CMS_FORMULAS_APPROVE, CMS_INGREDIENTS, CMS_ORDERS_VIEW |
| Administrator | All permissions except SUPER_ADMIN |
| Super Administrator | All permissions |
| Developer / API | API_ACCESS, VIEW_PUBLIC |
---

## 5. INFORMATION ARCHITECTURE

### Content Hierarchy Principles

1. Emotional journey over information architecture. The structure follows the user's emotional progression, not the company's organizational structure.

2. Three clicks to anywhere. Any page should be reachable within three clicks from any other page.

3. Story is the center of gravity. All paths lead to or from the story experience.

4. Commerce is a branch, not the trunk. The shop/checkout flows branch off from the story, not the other way around.

5. The user's data is their territory. Profile, collection, orders, formulas are organized around the user's identity, not around system structure.

### Priority of Content (What Users See First)

**Level 1 - Always Visible / Global**
- Historia logo
- Primary CTA (Start Your Story / Continue Story)
- Navigation (public or authenticated)
- Search (when authenticated)

**Level 2 - Above the Fold (Per Page)**
- Page title
- Primary content (story prompt, formula result, bottle preview)
- Primary action button

**Level 3 - Below the Fold**
- Supporting content
- Secondary actions
- Related items
- Meta information

**Level 4 - Expanded / Hidden**
- Detailed descriptions
- Settings
- Advanced options
- Legal information

**Level 5 - Authenticated Only**
- Personal data
- Order details
- Saved addresses
- Payment methods
- Private stories

**Level 6 - Admin Only**
- All customer data
- System settings
- Reports
- User management

### Structural Relationships

Story leads to Formula which leads to Bottle Customization which leads to Checkout which leads to Order which leads to Timeline
Story also leads to Saved Formula (no purchase) or Story Archive (Collection)

User leads to Profile, Orders (Order Detail), Collection (Formula Detail, Reorder), Saved Formulas, Wishlist, Referrals, Membership

Formula contains Notes (Top/Heart/Base), Character (Warmth, Intensity, etc.), Story Summary, Bottle Configurations

Order contains Customization Details, Timeline (Processing to Delivered), Payment Info, Shipping Info

---

## 6. COMPLETE SITEMAP

### Public Website (No Authentication Required)

`
/                                   Landing Page (Hero, Story Process, How AI Works, Featured Formula, Testimonials, Journal Preview, Footer)
/journal                            Journal Index (Article grid, categories, search)
/journal/[slug]                     Journal Article (Full editorial content)
/about                              About Historia (Brand story, philosophy)
/craftsmanship                      Our Craft (Ingredients, process, quality)
/faq                                Frequently Asked Questions
/contact                            Contact Us (Form, email, social, WhatsApp)
/privacy                            Privacy Policy
/terms                              Terms of Service
/press                              Press Kit / Media Assets
/404                                404 Not Found
/500                                500 Server Error
/503                                Maintenance Mode
`

### Authentication Pages

`
/auth/login                         Login (Email, social login options)
/auth/register                      Register (Name, email, password)
/auth/forgot-password               Forgot Password (Email input)
/auth/reset-password                Reset Password (Token, new password)
/auth/verify-email                  Email Verification (Token)
/auth/logout                        Logout (Confirmation, redirect)
`

### Customer Portal (Authenticated)

`
/dashboard                          Customer Dashboard (Welcome, recent story, quick actions, collection preview, order status)
/stories                            My Stories (List of all stories with formulas, search, sort)
/stories/new                        New Story (Rasa conversation interface)
/stories/[id]                       Story Detail (Full conversation transcript, formula)
/stories/[id]/formula               Formula Result (Notes pyramid, character, story explanation)
/stories/[id]/edit                  Edit Story (Rename, delete, share)
/collection                         My Collection (Grid of all purchased bottles, filter, sort)
/collection/[id]                    Collection Item (Bottle display, formula, reorder, share)
/formulas                           Saved Formulas (Formulas without purchases)
/formulas/[id]                      Formula Detail (Full formula details, bottle builder CTA)
/bottles/customize/[formulaId]      Bottle Builder (3D preview, size, color, cap, label, engraving)
/checkout                           Checkout (Order summary, shipping, gift options, payment)
/checkout/success                   Order Success (Confirmation, order number, timeline preview)
/orders                             Order History (List of all orders with status)
/orders/[id]                        Order Detail (Full timeline, tracking, items, support)
/profile                            Profile Settings (Name, email, avatar, preferences)
/profile/addresses                  Saved Addresses (List, add, edit, delete, set default)
/profile/payment-methods            Saved Payment Methods (List, add, delete, set default)
/profile/notifications              Notification Preferences (Email, push, WhatsApp toggles)
/profile/rewards                    Rewards & Loyalty (Points, history, tiers)
/profile/wishlist                   Wishlist (Saved formulas/bottles for future purchase)
/profile/referrals                  Referral Program (Referral link, rewards, referred friends)
/profile/membership                 Atelier Membership (Status, benefits, manage subscription, billing)
/profile/delete                     Delete Account (Confirmation, data download, permanent deletion)
/invite/[code]                      Referral Landing (Warm welcome, register to claim reward)
/gift/[code]                        Gift Redemption (Redeem gift certificate, start story)
`

### CMS / Admin Portal

`
/cms                                CMS Dashboard (Quick stats, recent orders, pending reviews, alerts)
/cms/orders                         Order Management (List, filter, search, bulk actions)
/cms/orders/[id]                    Order Detail (Full info, status management, timeline, customer info)
/cms/formulas                       Formula Review (Pending approval, approved, rejected)
/cms/formulas/[id]                  Formula Detail (Full formula, story, customer, approve/reject)
/cms/production                     Production Queue (Current orders in production, status updates)
/cms/inventory                      Inventory Management (Ingredients, stock levels, low stock alerts, reorder)
/cms/ingredients                    Ingredient Database (All ingredients, categories, IFRA status, BPOM, suppliers)
/cms/customers                      Customer Management (List, search, view profile, order history)
/cms/customers/[id]                 Customer Detail (Profile, orders, formulas, notes, support history)
/cms/journal                        Journal Management (Articles list, create, edit, schedule, publish)
/cms/journal/create                 New Article (Editor, image upload, scheduling)
/cms/journal/edit/[id]              Edit Article
/cms/pages                          Page Management (About, Craft, FAQ, etc.)
/cms/pages/edit/[id]                Page Editor
/cms/campaigns                      Campaign Management (List, create, analytics)
/cms/campaigns/create               New Campaign
/cms/emails                         Email Templates (Transactional, marketing templates)
/cms/emails/edit/[id]               Email Template Editor
/cms/notifications                  Notification Templates (In-app, push, WhatsApp)
/cms/limited-editions               Limited Edition Management (Create, launch, inventory tracking)
/cms/users                          Staff User Management (List, create, edit, permissions)
/cms/reports                        Reports & Analytics (Revenue, orders, customers, formulas, AI quality)
/cms/reports/financial              Financial Reports
/cms/reports/marketing              Marketing Reports
/cms/reports/ai-quality             AI Quality Reports (Conversation scores, formula ratings)
/cms/settings                       System Settings (Payment gateways, shipping, email config, feature flags, BPOM/PSE/Kominfo)
/cms/audit-log                      Audit Log (All admin actions, searchable)
`

### System & Utility Pages

`
/api/status                         API Health Check
/api/docs                           API Documentation (For B2B partners)
/sitemap.xml                        SEO Sitemap
/robots.txt                         Robots file
/feed.xml                           Journal RSS Feed
/manifest.json                      PWA Manifest
/sw.js                              Service Worker
/opensearch.xml                     Browser Search Plugin
/health                             Application Health Check

---

## 7. NAVIGATION SYSTEM

### Public Navigation (Anonymous Visitor)

`
[Logo: Historia]

  Start Your Story         (Primary CTA, links to /story or /auth/register)
  Journal                  (/journal)
  Collection               (/collection - public gallery of featured formulas)
  About                    (/about)
  Craft                    (/craftsmanship)
  FAQ                      (/faq)
  [Search icon]            (Search journal and public pages)

  Sign In                  (/auth/login)
`

**Behavior:** Transparent background on hero, solid #F6F2EC background after 100px scroll.
Navigation height: 72px desktop, 64px mobile.
CTA button: #26231F background, #F6F2EC text.

### Authenticated Navigation

`
[Logo: Historia]

  Search                   (Global search, expands on click)
  My Collection            (/collection)
  My Stories               (/stories)
  Orders                   (/orders)

  [Cart icon]              (/checkout - shows count badge)

  [Profile avatar]         (Dropdown: Dashboard, Profile, Saved Formulas, Wishlist, Referrals, Membership, Sign Out)
`

**Behavior:** Persistent background #F6F2EC. Sticky on scroll. Cart badge updates in real-time.

### Footer Navigation

`
Column 1: Historia              Column 2: Experience              Column 3: Support              Column 4: Connect
  About                           Journal                           FAQ                            Instagram
  Craftsmanship                   Start Your Story                  Contact                         WhatsApp
  Our Ingredients                 Gift a Story                      Shipping & Returns             Newsletter
  Press                           Membership                        Privacy Policy
  Careers                         Limited Editions                  Terms of Service
`

Footer style: Editorial, generous spacing, small text (Inter Medium, 13px), #7A7368.
Bottom bar: "Historia Perfumery 2026" left, social icons right. 1px #DDD4C6 border above.

### Context Navigation (Within Pages)

**Story Page:**
- Back to stories (top left, subtle)
- Story progress indicator (steps, top center)
- Save & Exit (top right)
- Next question prompt (bottom)

**Formula Page:**
- Back to story (top left)
- Save Formula (top right)
- Create Bottle (primary CTA, bottom)
- Share Formula (secondary)

**Bottle Builder:**
- Back to formula (top left)
- Add to Cart (sticky bottom on mobile, persistent on desktop)
- Live preview (center)
- Customization controls (side panel desktop, bottom sheet mobile)

**Checkout:**
- Back to bottle builder (top left)
- Secure checkout indicator (top right, subtle lock icon)
- Step indicator (1-4: Details, Shipping, Payment, Confirm)

**Order Detail:**
- Back to orders (top left)
- Timeline (vertical, scrollable)
- Support button (bottom, sticky on mobile)

**Profile:**
- Side navigation (desktop) / accordion (mobile)
- Profile sections: General, Addresses, Payment, Notifications, Rewards, Referrals, Membership, Delete Account

### Breadcrumb Strategy

Breadcrumbs are used on CMS pages only (staff need orientation).
For customer-facing pages, use natural navigation (back buttons, contextual links) instead of breadcrumbs.

CMS breadcrumb format: Home > Section > Subsection > Item

---

## 8. PAGE INVENTORY

### Page: Landing Page (/)
| Property | Description |
|---|---|
| Purpose | First impression. Communicate brand essence. Inspire action. |
| Users | Anonymous visitors, returning users (slightly different content) |
| Entry Points | Direct URL, social media, search, referral link |
| Primary Action | Click "Start Your Story" (or "Continue Your Story" for returning) |
| Secondary Actions | Scroll to explore, read journal, view collection |
| Content Sections | Hero (full screen), Handcrafted/Personalized/Timeless, Story Process, How AI Works, Featured Formula, Testimonials, Journal Preview, Footer |
| Next Pages | Story (/stories/new), Journal (/journal), About (/about) |

### Page: Story - New (/stories/new)
| Property | Description |
|---|---|
| Purpose | The core product experience. Rasa conversation. |
| Users | Authenticated users starting their first or new story |
| Entry Points | Landing page CTA, dashboard "New Story" button, stories list |
| Primary Action | Complete conversation to receive formula |
| Secondary Actions | Save draft, exit (auto-saves), choose suggestion |
| Content | Rasa welcome message, conversation bubbles, suggestion chips, input field, typing indicator |
| Next Pages | Formula Result (/stories/[id]/formula) |

### Page: Formula Result (/stories/[id]/formula)
| Property | Description |
|---|---|
| Purpose | Present the generated formula. Create emotional connection. |
| Users | Users who completed a Rasa conversation |
| Entry Points | Automatic redirect from completed conversation |
| Primary Action | Customize bottle and add to cart |
| Secondary Actions | Save formula, read story explanation, share formula, start new story |
| Content | Bottle render, formula name, perfume pyramid (top/heart/base), character traits, story explanation, interactive ingredient cards |
| Next Pages | Bottle Builder (/bottles/customize/[formulaId]), Checkout (/checkout) |

### Page: Bottle Builder (/bottles/customize/[formulaId])
| Property | Description |
|---|---|
| Purpose | Customize the physical bottle. Create ownership. |
| Users | Formula owners ready to purchase |
| Entry Points | Formula result page CTA, saved formula page |
| Primary Action | Add customized bottle to cart |
| Secondary Actions | Change size, color, cap, label, gift options |
| Content | 3D bottle preview, size selector, color picker, cap selector, label customization, engraving input, gift options, price summary |
| Next Pages | Checkout (/checkout) |

### Page: Checkout (/checkout)
| Property | Description |
|---|---|
| Purpose | Complete purchase. Review and confirm. |
| Users | Users with a bottle in cart |
| Entry Points | Bottle builder CTA, cart icon, reorder |
| Primary Action | Complete payment |
| Secondary Actions | Add voucher, add gift message, change shipping address, change shipping method |
| Content | Order summary, shipping address form, shipping method, gift options, voucher input, payment method (QRIS, VA, E-Wallet, CC, Bank Transfer, Convenience Store), order notes, price breakdown, CTA |
| Next Pages | Order Success (/checkout/success) |

### Page: Order Success (/checkout/success)
| Property | Description |
|---|---|
| Purpose | Confirm purchase. Set expectations. Celebrate. |
| Users | Users who completed payment |
| Entry Points | Automatic redirect from successful payment |
| Primary Action | View order detail |
| Secondary Actions | Share order, start new story, return to dashboard |
| Content | Success animation, order number, timeline preview, estimated delivery, story summary, share buttons |
| Next Pages | Order Detail (/orders/[id]), Dashboard (/dashboard) |

### Page: Dashboard (/dashboard)
| Property | Description |
|---|---|
| Purpose | Central hub for returning users. Quick access to everything. |
| Users | Authenticated users |
| Entry Points | Post-login redirect, logo click (when authenticated) |
| Primary Action | Create new story or continue existing |
| Secondary Actions | View recent formula, check order status, access collection, manage profile |
| Content | Welcome message, recent story preview, active order status, collection grid preview, quick stats, membership status |
| Next Pages | Story, Collection, Orders, Profile |

### Page: Story Detail (/stories/[id])
| Property | Description |
|---|---|
| Purpose | View full conversation and formula. Reflect. |
| Users | Users who completed a story |
| Entry Points | Stories list, dashboard recent story, notification |
| Primary Action | View formula or re-engage |
| Secondary Actions | Rename, delete, share story, re-read conversation |
| Content | Full conversation transcript, formula summary, story name, creation date, mood, actions |
| Next Pages | Formula Detail, Edit Story |

### Page: My Stories (/stories)
| Property | Description |
|---|---|
| Purpose | Browse, search, and manage all stories. |
| Users | Authenticated users with 1+ stories |
| Entry Points | Navigation, dashboard shortcut |
| Primary Action | Select a story to view |
| Secondary Actions | Create new story, search, sort, filter |
| Content | Story cards (name, date, mood, dominant notes, preview), search bar, sort options, empty state |
| Next Pages | Story Detail (/stories/[id]), New Story (/stories/new) |

### Page: Order Detail (/orders/[id])
| Property | Description |
|---|---|
| Purpose | Track order progress. View complete order info. |
| Users | Users with an active or completed order |
| Entry Points | Dashboard, orders list, notification |
| Primary Action | Track order / view next step |
| Secondary Actions | Contact support (WhatsApp), view formula, reorder, add review |
| Content | Vertical timeline (animated), order summary, customization details, shipping info (JNE/J&T/Sicepat tracking), formula name, support button |
| Next Pages | Support contact, Reorder, Formula Detail |

---

## 9. CUSTOMER JOURNEY MAPS

### Journey 1: First-Time Visitor to Formula Owner

| Stage | Page | User Action | System Action | Emotion | Success Metric |
|---|---|---|---|---|---|
| 1. Arrival | Landing | Scrolls hero, reads headline | Load page, animate content | Curious, open | Scroll depth >70% |
| 2. Exploration | Landing (below fold) | Scrolls sections, reads about process | Reveal content on scroll | Intrigued, informed | Time on page >90s |
| 3. Commitment | Landing CTA | Clicks "Start Your Story" | If logged in: go to story. If not: prompt registration | Decided, hesitant | Click rate >25% |
| 4. Registration | Register | Creates account (minimal fields) | Process registration, send verification | Committed, eager | Registration completion >60% |
| 5. First Welcome | Story page (first time) | Sees Rasa welcome | Load conversation, show first question | Welcomed, curious | First response time <30s |
| 6. Storytelling | Story page | Shares memory, responds to questions | Process each response, ask follow-ups, build emotional profile | Vulnerable, reflective, cathartic | Conversation completion >70% |
| 7. Anticipation | Story page (final) | Submits final response | Generate formula (typing animation, 3-5s) | Anticipation, wonder | - |
| 8. Revelation | Formula page | Sees formula name, notes, story explanation | Display formula with animation, present bottle render | Wonder, recognition, pride | Formula page engagement >120s |
| 9. Decision | Formula page | Reads explanation, explores notes | Interactive ingredient cards, scroll narrative | Connected, understanding | CTA click >50% |
| 10. Customization | Bottle Builder | Selects size, color, cap, engraving | Update 3D preview in real-time | Creative, ownership | Customization completion >85% |
| 11. Purchase Decision | Bottle Builder | Reviews price, clicks "Add to Cart" | Add to cart, transition to checkout | Committed, excited | Add to cart rate >50% |
| 12. Checkout | Checkout | Fills shipping, selects payment (QRIS/VA/E-Wallet/CC/Convenience Store) | Process form, calculate totals, validate | Calm, finalizing | Checkout start >80% |
| 13. Payment | Checkout | Pays via selected method (scan QRIS, transfer VA, tap e-wallet) | Process payment, show success animation | Anxious then relieved | Payment success >90% |
| 14. Confirmation | Order Success | Sees order number, timeline | Display success page, send confirmation email | Delighted, relieved, anticipating | - |
| 15. Wait | Order Detail (later) | Checks timeline, sees JNE/J&T tracking | Update timeline as order progresses | Patient, growing anticipation | Return visits >3 during wait |
| 16. Delivery | Home | Receives package, unboxes | Mark order delivered, send delivery notification | Joy, validation, excitement | Social share >20% |
| 17. First Wear | Home | Wears perfume, experiences it | - | Discovery, ownership, pride | Reorder rate >35% |
| 18. Reflection | Collection | Adds bottle to collection | Update collection display | Pride, legacy | Collection view >1x |

### Journey 2: Returning Customer - New Story

| Stage | Page | User Action | System Action | Emotion |
|---|---|---|---|---|
| 1. Return | Dashboard | Logs in, sees dashboard | Show recent story, order status, quick actions | Welcomed, remembered |
| 2. Initiate | Dashboard | Clicks "New Story" | Navigate to story page with fresh state | Creative, inspired |
| 3-8. (Same as Journey 1, Stage 5-10) | Story + Formula + Builder | Tells new story, gets formula, customizes | Same as first journey | Same emotional arc |
| 9. Checkout | Checkout | Saved address, saved payment (GoPay/VA), one-click | Pre-filled forms, minimal steps | Efficient, valued |
| 10. Confirmation | Order Success | Sees faster timeline (returning customer priority) | Show priority timeline | Valued, loyal |

### Journey 3: Gift Buyer Flow

| Stage | Page | User Action | System Action | Emotion |
|---|---|---|---|---|
| 1. Arrival | Landing | Decides to give a meaningful gift | - | Thoughtful, seeking |
| 2. Gift Page | /gift | Reads about gift experience | Show gift options, pricing | Interested |
| 3. Gift Selection | Gift page | Selects gift tier (standard/premium/wedding) | Update preview | Decided |
| 4. Recipient Info | Gift form | Enters recipient name, email, occasion, personal message | Validate | Thoughtful |
| 5. Sender Info | Gift form | Enters own details | Validate | - |
| 6. Payment | Checkout | Pays for gift certificate (QRIS/VA/CC/Convenience Store) | Process payment | Satisfied |
| 7. Confirmation | Gift success | Receives confirmation, preview of what recipient will see | Send gift notification to recipient via WhatsApp/Email | Happy, excited for recipient |
| 8. Recipient Receives | WhatsApp/Email | Recipient gets gift notification with code | Send warm message: "Someone gifted you a story" | Surprised, touched |
| 9. Recipient Redeems | /gift/[code] | Enters code, registers (or logs in) | Validate code, apply gift balance | Curious |
| 10. Recipient Creates Story | Story page | Tells their story | Same Rasa conversation | Emotional, grateful |
| 11. Bottle Ships | - | Recipient receives bottle | Ship to recipient's address via JNE/J&T/Sicepat | Delighted |

### Journey 4: Corporate Buyer Flow

| Stage | Action | Details |
|---|---|---|
| 1. Inquiry | Contact form or WhatsApp | Corporate buyer reaches out |
| 2. Qualification | Sales call | Understand needs: event, employee gifts, hotel |
| 3. Proposal | Custom quote | Volume pricing, branding options, timeline |
| 4. Agreement | Contract + deposit | 50% deposit, production schedule |
| 5. Briefing | Creative brief | Brand guidelines, scent preferences, story themes |
| 6. Production | Bulk production run | Quality control at scale |
| 7. Delivery | Bulk shipment via JNE/J&T Cargo | To single or multiple addresses |
| 8. Follow-up | Customer satisfaction | Reorder discussion, feedback |

### Journey 5: Support Request Flow

| Stage | Channel | User Action | System Action | Emotion |
|---|---|---|---|---|
| 1. Problem | Any | Has an issue (late delivery, damaged bottle, wrong formula) | - | Frustrated, concerned |
| 2. Contact | WhatsApp, support form, email | Describes the issue | Create support ticket, acknowledge receipt | Heard, hopeful |
| 3. Response | WhatsApp/Email | Receives response from human (within 2 hours) | Assign to agent, provide context | Validated |
| 4. Resolution | - | Issue resolved (replacement, refund, reformulation) | Update order, process resolution | Satisfied, relieved |
| 5. Follow-up | WhatsApp | Receives satisfaction check-in | Send follow-up survey | Cared for |
| 6. Recovery | - | Continues being a customer if handled well | - | Loyalty strengthened if resolved well |

---

## 10. AI JOURNEY (RASA CONVERSATION FLOW)

### Phase 1: Initiation

`
User arrives at /stories/new

System checks:
  - First time? Show Rasa welcome message
  - Returning? Show "Welcome back. I remember you."

Rasa sends initial prompt:
  "Tell me about a memory you never want to forget."

UI State:
  - Center-conversation layout, max-width 720px
  - Rasa bubble appears (left-aligned, soft rounded corners, warm background)
  - Input field ready with placeholder text
  - Suggestion chips below input (Calm Morning, First Love, Rain, etc.)
  - No distraction, no navigation (minimal UI)
`

### Phase 2: Memory Collection (3-6 exchanges)

`
For each user response:
  1. User sends message (text input or suggestion tap)
  2. Message appears right-aligned with soft bubble
  3. 1.2s delay (natural pause)
  4. Rasa typing indicator appears (three dots, slow pulse)
  5. Rasa responds with empathetic acknowledgment + follow-up question
  6. Auto-scroll to show new messages

Rasa's response structure:
  [Acknowledgment] + [Emotional reflection] + [Follow-up question]

Example flow:
  User: "Walking through rice fields at sunset in Ubud"
  Rasa: "That sounds peaceful. I can feel the warmth of the evening.
         What season was it? Was the air cool or warm?"

  User: "It was just after the rain. The air smelled fresh."
  Rasa: "Rain on warm earth. There is nothing quite like that.
         What color was the sky? Can you describe the light?"
`

### Phase 3: Emotional Mapping (Built-in)

`
Behind the scenes, for each user response, Rasa:

  1. Extracts emotional keywords (peace, joy, nostalgia, melancholy)
  2. Maps to emotional spectrum (warm/cool, light/heavy, soft/sharp)
  3. Identifies sense references (visual, tactile, olfactory, auditory)
  4. Builds emotional profile (accumulating across the conversation)
  5. Checks for gaps (missing dimensions) to ask follow-up questions

Emotional dimensions tracked:
  - Valence: Positive / Neutral / Negative
  - Arousal: Calm / Moderate / Intense
  - Temperature: Cool / Warm / Hot
  - Texture: Smooth / Moderate / Rough
  - Weight: Light / Moderate / Heavy
  - Time: Past / Present / Future
  - Social: Alone / With someone / With many
  - Nature: Indoor / Outdoor / Mixed
`

### Phase 4: Sensory Translation (2-3 exchanges)

`
When sufficient emotional data is collected, Rasa transitions to sensory translation.

Rasa: "I am starting to understand this memory. If I could translate it into
       a feeling, it would be warm and peaceful, with a gentle sweetness.
       Does that feel right to you?"

User confirms or adjusts.

Rasa asks sensory-specific questions:
  "If this memory had a texture, what would it be?"
  "If it had a color, what color would it be?"
  "If it had a temperature, warm or cool?"
  "If it had a weight, light or heavy?"

These answers map directly to fragrance characteristics:
  - Texture: Smooth (musk, vanilla) vs Rough (vetiver, oakmoss)
  - Color: Green (galbanum, grass) vs Amber (amber, benzoin)
  - Temperature: Warm (cinnamon, amber) vs Cool (mint, aquatic)
  - Weight: Light (citrus, aldehydes) vs Heavy (oud, patchouli)
`

### Phase 5: Note Selection (3-5 exchanges)

`
Rasa proposes note families:

  "Your memory feels warm and floral to me. Does rose or jasmine
   come to mind? Or something else?"

  User selects or redirects.

  "I also sense something earthy, like the rain you mentioned.
   Would vetiver or wet stone capture that feeling?"

  User selects or redirects.

  "For the background, I am thinking of something warm and lasting.
   Sandalwood or vanilla? Or perhaps something unexpected?"

  User selects or redirects.

Note selection is constrained:
  - Top notes: 1-3 choices (citrus, green, aromatic)
  - Heart notes: 2-4 choices (floral, spicy, fruity)
  - Base notes: 1-3 choices (woody, amber, musky)

Each confirmed choice adjusts the formula balance.
`

### Phase 6: Formula Generation (1 exchange)

`
Rasa has enough data. Transition to generation:

  Rasa: "I think I understand your memory now. Let me compose something
         that captures it."

  Typing animation: 3-5 seconds (feels like "composing" not "calculating")
  - Slow reveal of formula name first (types out)
  - Then the perfume pyramid (staggered, top to base)
  - Then the story explanation

  Formula components generated:
    1. Formula Name (generated from story keywords, unique per formula)
    2. Description (1-2 sentences, poetic, emotional)
    3. Top Notes (3-5 ingredients with percentage composition)
    4. Heart Notes (3-5 ingredients with percentage composition)
    5. Base Notes (3-5 ingredients with percentage composition)
    6. Character traits (Warmth 0-100, Intensity 0-100, Longevity, Projection)
    7. Season (Spring/Summer/Autumn/Winter/All)
    8. Occasion (Daily/Evening/Special/Any)
    9. Gender Spectrum (0-100 feminine to masculine scale)
    10. Mood (from the emotional mapping)
    11. Story Summary (2-3 sentences connecting the story to the notes)
`

### Phase 7: Reflection & Adjustment

`
  Rasa: "This is what your memory smells like to me. How does it feel?"

  User options:
    - "Perfect" -> Move to naming
    - "Almost, but..." -> Rasa asks what to adjust (intensity, specific note, character)
    - "Not quite" -> Rasa offers to start fresh or adjust specific elements

  If adjustment needed:
    - Rasa asks 1-2 specific questions about what to change
    - Regenerates formula (shorter wait, 2-3s)
    - Presents updated version
`

### Phase 8: Naming

`
  Rasa: "Every perfume needs a name. What comes to mind when you think of this memory?"

  User options:
    - Type their own name
    - Accept Rasa's suggestion:
      "I was thinking: '[Generated Name]'. It captures the [quality] of your memory."

  Name validation:
    - 2-40 characters
    - Alphanumeric + spaces + basic punctuation
    - Check for appropriateness (no profanity)
    - Check uniqueness (recommend if similar to existing)
`

### Phase 9: Close & Transition

`
  Rasa: "Your story has become a perfume.
         [Formula Name]
         [Brief 1-line summary of the scent]
         Your story is preserved.

         Would you like to bring it to life?"

  User options:
    - "Yes, create my bottle" -> Transition to Bottle Builder
    - "Save for later" -> Save formula, return to dashboard
    - "Start a new story" -> Clear and begin again
`

### Conversation State Persistence

| Event | Behavior |
|---|---|
| User closes browser mid-conversation | Auto-save at every exchange. On return: "Welcome back. You were telling me about [last topic]. Shall we continue?" |
| User refreshes page | Restore from last saved state. No data loss. |
| User does not respond for 5 minutes | Save draft. "I will be here when you return." |
| User removes/edits a past response | Allow last 3 exchanges to be edited. After formula generation, no edits. |
| User wants to restart | Clear conversation history. Start fresh. Previous story still saved in archive. |
---

## 11. CMS JOURNEY (ORDER FULFILLMENT)

### Order Lifecycle

```
Formula Generated -> Human Review -> Approved? -> Production Queue
                                        |
                                   Reject + Notify -> Regenerate or Adjust

Production Queue -> Ingredient Allocation -> Blending -> Quality Check 1
                                        |
                                   Bottling -> Labeling -> Quality Check 2
                                        |
                                   Packaging -> Shipping Handoff (JNE/J&T/Sicepat/GoSend) -> Customer Notified
```

### Step-by-Step Department Interaction

**Step 1: Quality Review (Quality Reviewer)**
Trigger: New formula generated by AI

Action: Reviewer opens formula in CMS:
  - Views full formula pyramid
  - Views ingredient list with concentrations
  - Views story summary
  - Checks IFRA compliance (auto-flagged if issues)
  - Checks BPOM compliance (auto-flagged if issues)
  - Reviews character balance

Decision:
  - Approve: Formula moves to production queue
  - Reject with notes: Why rejected, what to change
  - Flag for human perfumer: Complex or unusual formula needs expert review

System behavior on reject:
  - Sends note to Rasa system for model improvement
  - Notifies customer of slight delay with warm message:
    "Rasa wants to make sure your formula is perfect. She is making a small adjustment."
  - Rasa regenerates with adjusted parameters

**Step 2: Production Queue (Production Manager)**
Trigger: Formula approved

Action: Order enters queue
  - Auto-assigned priority based on:
    - Membership status (VIP priority)
    - Express delivery (paid)
    - Order date (FIFO within priority)

System displays:
  - Queue position (to customer: "Your order is in position #3")
  - Estimated start time
  - Ingredients allocated (auto-checked against inventory)

**Step 3: Ingredient Allocation (Warehouse)**
Trigger: Production slot available

Action: System auto-reserves ingredients
  - If all available: Mark ready for blending
  - If any missing: Flag for procurement, notify customer of delay

Warehouse staff:
  - Retrieves ingredients from storage
  - Scans barcode to confirm each ingredient
  - Delivers to blending station

**Step 4: Blending (Production Staff)**
Trigger: Ingredients delivered

Action: Production staff follows formula sheet
  - Weighs each ingredient per formula
  - Blends in specified order
  - Records actual weights (quality control)
  - Stamps batch with date and staff ID

System:
  - Shows blending instructions on screen
  - Accepts weight inputs
  - Validates within tolerance
  - Updates order status to "Blending Complete"

**Step 5: Quality Check 1 (Quality Reviewer)**
Trigger: Blending complete

Action: Reviewer:
  - Smells the blend (organoleptic test)
  - Compares to expected profile
  - If approved: Moves to bottling
  - If failed: Notes adjustment needed, sends back to blending

Pass rate target: >95% first pass

**Step 6: Bottling (Production Staff)**
Trigger: QC1 passed

Action: Staff:
  - Selects customer's chosen bottle and cap
  - Fills bottle to specified volume
  - Wipes and cleans bottle exterior
  - Attaches cap
  - Updates order status to "Bottled"

**Step 7: Labeling (Production Staff)**
Trigger: Bottled

Action: Staff:
  - Prints custom label (pre-generated with formula name, size, batch number, BPOM number)
  - Hand-applies label in specified position (offset)
  - Updates order status to "Labeled"

**Step 8: Quality Check 2 (Quality Reviewer)**
Trigger: Labeled

Action: Reviewer:
  - Checks bottle appearance (no scratches, no smudges)
  - Verifies label is correct and properly applied
  - Checks cap seal
  - Weighs bottle (verifies correct fill)
  - Approves for packaging

**Step 9: Packaging (Production Staff)**
Trigger: QC2 passed

Action: Staff:
  - Wraps bottle in tissue paper
  - Places in box with certificate, BPOM registration card, care card, thank you note
  - Adds gift message if applicable
  - Closes and seals box
  - Applies shipping label (JNE/J&T/Sicepat)
  - Updates order status to "Packaged"

**Step 10: Shipping Handoff (Warehouse)**
Trigger: Packaged

Action: Staff:
  - Scans package to carrier system (JNE/J&T/Sicepat/GoSend)
  - Generates tracking number
  - Loads onto carrier vehicle
  - Updates order status to "Shipped"
  - System sends shipping notification to customer via WhatsApp + Email

**Step 11: Customer Notification (Automated)**
Trigger: Status update at any stage

Channels:
  - WhatsApp for all updates (primary)
  - Email for major updates (Shipped, Delivered)
  - In-app notification for all updates

Notification content:
  - Warm, brand-appropriate language
  - Current stage description
  - What to expect next
  - Estimated timeline
  - JNE/J&T/Sicepat tracking link


---

## 12. FEATURE INVENTORY

### Website Features (Public)

| Feature | Priority | Description |
|---|---|---|
| Landing Page | P0 | Full-screen hero, brand storytelling, process explanation, testimonials |
| Journal | P0 | Editorial content, article listing, full-text search, RSS feed |
| About Page | P1 | Brand story, philosophy, team, process |
| Craftsmanship Page | P1 | Ingredient stories, production process, quality standards |
| FAQ | P1 | Searchable FAQ, categorized, expandable answers |
| Contact Form | P1 | Simple form, WhatsApp, social links |
| Newsletter Signup | P1 | Email capture, email service integration |
| SEO Optimization | P0 | Meta tags, structured data, sitemap, canonical URLs |
| PWA Support | P1 | Service worker, manifest, offline page, install prompt |
| Analytics | P0 | Page views, scroll depth, conversion tracking |

### Customer Portal Features (Authenticated)

| Feature | Priority | Description |
|---|---|---|
| Rasa Conversation | P0 | Full AI conversation interface, streaming responses, auto-save |
| Formula Generation | P0 | AI formula creation, ingredient mapping, character traits |
| Formula Display | P0 | Perfume pyramid, interactive notes, story explanation |
| Bottle Builder | P0 | 3D preview, size/color/cap/label customization, live updates |
| Checkout | P0 | Multi-step checkout, address, shipping, gift options, payment (QRIS/VA/E-Wallet/CC/Convenience Store) |
| Order Timeline | P0 | Animated vertical timeline with all production stages |
| Story Management | P0 | List, view, delete, rename stories |
| Formula Management | P0 | Save, view, reorder, duplicate formulas |
| Order History | P0 | Complete order list with status, details, JNE/J&T/Sicepat tracking |
| Collection View | P0 | Visual grid of purchased bottles, filter, sort, search |
| User Profile | P0 | Name, email, avatar, preferences |
| Address Management | P1 | Saved addresses (Indonesian format: provinsi, kota, kecamatan, kelurahan, kode pos), CRUD, set default |
| Payment Methods | P1 | Saved QRIS/VA/E-Wallet/CC, CRUD, set default |
| Notification Preferences | P1 | WhatsApp, Email, push toggles per event type |
| Wishlist | P1 | Save formulas/bottles for later purchase |
| Referral Program | P1 | Referral link (Rp 100.000 reward), rewards tracking, referred friends list |
| Membership Management | P1 | Status view, benefits, billing history, cancel/subscribe |
| Rewards & Loyalty | P2 | Points display, history, redemption |
| Gift Experience | P1 | Gift certificate purchase, redemption flow |
| Search | P1 | Global search across stories, formulas, orders, journal |
| Account Deletion | P1 | UU PDP-compliant deletion, data download, confirmation flow |

### CMS Features (Admin)

| Feature | Priority | Description |
|---|---|---|
| Dashboard | P0 | Quick stats, pending actions, recent orders, alerts |
| Order Management | P0 | Full CRUD, status management, filter, search, export |
| Formula Review | P0 | Pending approval queue, approve/reject, notes |
| Production Queue | P0 | Current orders in production, status updates, priority management |
| Inventory Management | P1 | Ingredient stock tracking, low stock alerts, reorder management |
| Ingredient Database | P1 | Full ingredient catalog, IFRA status, BPOM status, suppliers, safety data |
| Customer Management | P1 | Customer profiles, order history, notes, support tickets |
| Journal Management | P1 | Article CRUD, categories, scheduling, publishing |
| Page Management | P1 | Brand page CRUD, WYSIWYG editor |
| Campaign Management | P2 | Create, launch, track marketing campaigns |
| Email Templates | P1 | Transactional and marketing email template management |
| Notification Templates | P1 | In-app, push, WhatsApp template management |
| Limited Edition Management | P2 | Create limited edition, inventory tracking, launch flow |
| User Management (Staff) | P1 | Staff CRUD, role assignment, permissions |
| Reports & Analytics | P1 | Revenue, orders, customers, AI quality, marketing reports |
| System Settings | P1 | Payment gateway config (Midtrans/Xendit), shipping config (JNE/J&T/Sicepat/GoSend), email config, feature flags, BPOM/PSE/Kominfo config |
| Audit Log | P2 | All admin actions, searchable, exportable |

### AI Features (Rasa)

| Feature | Priority | Description |
|---|---|---|
| Conversation Engine | P0 | LLM-powered emotional conversation, personality, pacing |
| Memory Extraction | P0 | Extract key emotional data from free-form text |
| Emotion Detection | P0 | Map emotions to fragrance-relevant dimensions |
| Note Recommendation | P0 | Suggest notes based on emotional profile |
| Formula Generation | P0 | Create complete perfume pyramid with concentrations |
| Formula Validation | P0 | Check for IFRA compliance, BPOM compliance, stability, balance |
| Formula Naming | P0 | Generate poetic name from story keywords |
| Story Summarization | P0 | Create 2-3 sentence story-to-scent explanation |
| Conversation Quality Monitoring | P1 | Track conversation completion, user sentiment, improvement areas |
| Reformulation Engine | P1 | Adjust formula based on user feedback |
| Suggestion Generation | P1 | Generate contextually relevant suggestion chips |
| Multi-language Support | P0 | Indonesian (primary), English (secondary) |

### Supporting Features

| Feature | Priority | Description |
|---|---|---|
| Email Service | P0 | Transactional emails (order confirm, shipping, etc.) |
| WhatsApp API | P0 | Primary communication channel (order updates, support) |
| Notification Service | P0 | In-app notifications, push (future) |
| Search Service | P1 | Elasticsearch or similar for global search |
| Payment Gateway Integration | P0 | Midtrans/Xendit: QRIS, Virtual Account (BCA/Mandiri/BNI/BRI), Credit Card, E-Wallet (GoPay/OVO/Dana/ShopeePay/LinkAja), Convenience Store (Alfamart/Indomaret) |
| Shipping Integration | P0 | Rate calculation (JNE/J&T/Sicepat/GoSend/GrabExpress), label generation, tracking |
| Analytics Pipeline | P0 | Product analytics, business metrics |
| API Layer | P1 | REST API for B2B partners, webhooks |
| Automation Engine | P2 | Automated workflows, triggers, actions |
| Export Tools | P2 | Data export for customers (UU PDP), for finance (reports) |

### Future Features

| Feature | Priority | Description |
|---|---|---|
| Native Mobile App | Year 2 | iOS + Android, full Rasa experience |
| In-Person Pop-Up Booking | Year 2 | Schedule atelier appointment at Jakarta studio |
| Virtual Scent Preview | Year 2 | AI-generated scent description or note visualization |
| Community Forum | Year 2 | Shared stories, formula sharing (opt-in) |
| Candle & Home Line | Year 3 | New product category |
| Corporate Client Portal | Year 2 | Dedicated B2B ordering platform |
| API for Partners | Year 3 | White-label AI perfumer for hotels, brands |
| Scent Teleport | Year 3 | Allow friends to virtually "try" each other's scents |
| AI Scent Evolution | Year 3 | Formula that "ages" and suggests new versions over time |


---

## 13. WORKFLOW ARCHITECTURE

### Workflow 1: Story Creation

```
Trigger: User clicks "Start Your Story"

Steps:
  1. System checks authentication status
     - If not authenticated: Show register/login prompt
     - If authenticated: Proceed to story page
  2. System initializes new conversation session
  3. Rasa sends welcome message
  4. Conversation loop begins (see AI Journey Section 10)
  5. At each exchange, auto-save conversation state
  6. When conversation complete, trigger formula generation
  7. Formula validation (auto)
  8. If valid: Display formula to user
  9. If invalid: Log error, regenerate, if still failing escalate to human
  10. User reviews formula, can request adjustment
  11. If adjusted: Rasa asks clarifying questions, regenerates
  12. User accepts formula
  13. Auto-save: story, conversation, formula to user's account
  14. Transition to Bottle Builder or save for later

States:
  - Draft (conversation in progress)
  - Complete (formula generated, awaiting user action)
  - Saved (formula saved, no purchase yet)
  - Ordered (bottle purchased)
```

### Workflow 2: Order Placement

```
Trigger: User clicks "Add to Cart" in Bottle Builder

Steps:
  1. Validate customization (size, color, cap, all required)
  2. Calculate price (base + size upcharge + options)
  3. Check inventory for bottle components
  4. If gift: Validate gift message, recipient info
  5. Create cart item (associated with formula ID + customization)
  6. Navigate to checkout
  7. User fills shipping info (or selects saved) — Indonesian address format
  8. User selects shipping method (Standard JNE REG / Express J&T / Same-day GoSend)
  9. User enters voucher code (if any, validate)
  10. User enters order notes (if any)
  11. Summary displayed with total in IDR
  12. User selects payment method (QRIS/VA/E-Wallet/CC/Convenience Store)
  13. User confirms and submits payment
  14. Payment processed via Midtrans/Xendit
  15. On success: Create order, clear cart, show success page
  16. On failure: Show error, offer alternative payment, save cart
  17. Order enters "Awaiting Review" status
  18. Send confirmation via WhatsApp + Email
```

### Workflow 3: Order Fulfillment

```
Trigger: Payment confirmed

Steps:
  1. Order status: "Pending Review"
  2. Formula enters quality review queue
  3. Reviewer approves (or rejects with notes)
  4. Order status: "In Production"
  5. Order enters production queue
  6. Ingredients allocated
  7. Status: "Blending"
  8. Blending complete
  9. Status: "Quality Check"
  10. QC1 passes
  11. Status: "Bottling"
  12. Bottling complete
  13. Status: "Labeling"
  14. Labeling complete
  15. Status: "Final Quality Check"
  16. QC2 passes
  17. Status: "Packaging"
  18. Packaging complete
  19. Status: "Ready for Shipping"
  20. Shipping label generated (JNE/J&T/Sicepat)
  21. Status: "Shipped" (with tracking number)
  22. In transit (tracking updates via carrier webhook)
  23. Status: "Delivered"
  24. Customer notified via WhatsApp
  25. Follow-up WhatsApp sent (3 days later): satisfaction check
```

### Workflow 4: Formula Reorder

```
Trigger: User clicks "Reorder" on existing formula

Steps:
  1. Load original formula + customization
  2. Pre-fill Bottle Builder with previous selections
  3. User can adjust size, color, cap (formula is locked)
  4. Add to cart (same as Workflow 2)
  5. Checkout flow (pre-filled with saved data if available)
  6. New order created with original formula
  7. Fulfillment begins (Workflow 3)
```

### Workflow 5: Account Recovery

```
Trigger: User clicks "Forgot Password"

Steps:
  1. User enters registered email
  2. System checks if email exists
  3. If exists: Generate reset token (60-min expiry)
  4. Send password reset email with link
  5. User clicks link
  6. Validate token (not expired, not used)
  7. Show new password form
  8. User enters new password (validate strength)
  9. Update password
  10. Invalidate all existing sessions
  11. Send confirmation email
  12. Redirect to login
  13. User can sign in with new password

If email not found: Show generic message "If the email exists, we sent instructions."
```

### Workflow 6: Refund Request

```
Trigger: Customer requests refund via support

Steps:
  1. Customer contacts support (WhatsApp, email, contact form)
  2. Support agent creates ticket
  3. Agent reviews order details
  4. Determine eligibility:
     - Before production: Full refund
     - After production but before shipping: 80% refund
     - After shipping: Offer reformulation first, if refused 50% refund on return
     - After delivery: Offer reformulation, refund only in exceptional cases
  5. Offer customer best option (reformulation first)
  6. If customer accepts reformulation: Trigger reformulation workflow
  7. If customer insists on refund: Process refund
  8. Refund initiated via payment gateway (reverse charge via Midtrans/Xendit)
  9. Refund confirmed (can take 3-14 days depending on method)
  10. Notify customer of refund completion
  11. Close support ticket
  12. Log refund reason for product improvement
```

### Workflow 7: Content Publishing

```
Trigger: Editor publishes journal article

Steps:
  1. Editor creates article in CMS (title, body, featured image, category, tags)
  2. Editor saves as draft
  3. Editor can preview article (public view)
  4. Editor sets publish date (immediate or scheduled)
  5. On publish:
     - Article goes live at URL /[lang]/journal/[slug]
     - RSS feed updated
     - Social media auto-posted (if integrated)
     - Newsletter notification queued (if applicable)
  6. Article indexed in search
  7. Analytics tracking begins


---

## 14. NOTIFICATION ARCHITECTURE

### Notification Types

| Type | Priority | Channel | Trigger | Template |
|---|---|---|---|---|
| Order Confirmed | High | WhatsApp, Email, In-app | Payment successful | Order confirmation with timeline preview |
| Order Shipped | High | WhatsApp, Email, In-app | Carrier scan | Tracking number (JNE/J&T/Sicepat), estimated delivery |
| Order Delivered | High | WhatsApp, Email, In-app | Carrier marked delivered | Warm completion message, review prompt |
| Payment Failed | Critical | WhatsApp, Email, In-app | Payment declined | Gentle error, alternative methods offered |
| Payment Refunded | High | WhatsApp, Email, In-app | Refund processed | Refund amount, timeline to receive |
| Production Started | Medium | WhatsApp, In-app | Order enters production | "Your perfume is being created" |
| Quality Check Passed | Low | In-app | QC milestone passed | "Your perfume passed quality check" |
| Story Saved | Low | In-app | Story completed without purchase | "Your story is saved. Come back anytime." |
| Formula Regenerated | Low | In-app | User requested adjustment | "Your formula has been adjusted" |
| Welcome | Medium | WhatsApp, Email | Account registration | Warm welcome, what to expect |
| Referral Reward | Medium | WhatsApp, Email, In-app | Referral converted | Reward credited (Rp 100.000), thank you |
| Membership Renewal | High | WhatsApp, Email, In-app | 30 days before expiry | Renewal reminder, benefits reminder |
| Membership Expired | High | WhatsApp, Email, In-app | Membership ended | Grace period, benefits lost soon |
| Abandoned Story | Low | WhatsApp, Email | No activity for 24h | "Your story is waiting" (once only) |
| Limited Edition Launch | Low | WhatsApp, Email | New limited edition | Exclusive preview for subscribers |
| Journal New Article | Low | Email (digest) | New article published | Weekly digest with top articles |
| Security Alert | Critical | Email | Password change, new login | Security notification |
| Account Deletion Confirmed | High | Email | Account deleted | Confirmation, data retention policy per UU PDP |

### Notification Channel Rules

| Channel | Used For | Frequency Limit | Opt-in Required |
|---|---|---|---|
| WhatsApp | All order updates, support (primary channel) | Per event | Yes (double opt-in) |
| Email | All transactional, low-volume marketing | 2x/week max marketing | Yes (can opt out of marketing) |
| In-app | All order updates, system notifications | No limit | Automatic |
| Push (future) | Order updates only | Per event | Yes (app permission) |

### Notification Content Structure

```
In-app notification:
  Icon: Contextual (order, story, heart, gift)
  Title: 1 line, warm but direct
  Body: 1-2 lines, action-oriented
  CTA: Optional button (e.g., "View Order")
  Timestamp: Relative ("2 hours ago")
  Dismissible: Swipe or tap to dismiss
  Grouped: By type, collapsible

WhatsApp notification:
  Template: Branded with Historia logo
  Body: Warm message, clear information
  CTA: Quick reply buttons (e.g., "Track Order", "Contact Support")

Email notification:
  Subject: Warm, identifiable ("Your story is ready")
  Preheader: 1 line summary
  Hero: Brand header with logo
  Body: Warm message, clear information
  CTA: Primary button
  Footer: Unsubscribe, social links, brand info
```

### Email Automation Sequences

| Sequence | Trigger | Emails | Delay |
|---|---|---|---|
| Welcome Series | Registration | 3 | Day 0, 3, 7 |
| Abandoned Story | 24h no activity on story | 1 | Day 1 |
| Abandoned Cart | Items in cart 4h | 1 | 4 hours |
| Post-Purchase | Order delivered | 2 | Day 3 (review), Day 30 (reorder) |
| Re-engagement | 90 days no login | 1 | Day 90 |
| Win-back | 180 days no purchase | 1 | Day 180 |
| Birthday | User birthday | 1 | Birthday (if provided) |
| Membership Lapse | Membership ending | 3 | Day -30, -7, -1 |
| Referral Reward | Referral completed | 1 | Immediate |

---

## 15. SEARCH ARCHITECTURE

### Search Domains

| Domain | Scope | Users |
|---|---|---|
| Global Search | Stories, formulas, orders, journal | Customer |
| CMS Search | Orders, customers, formulas, journal, pages, ingredients | Staff |
| Journal Search | Journal articles only | Public + Customer |
| Stories Search | User's own stories only | Customer |
| Formulas Search | User's own formulas only | Customer |
| Inventory Search | Ingredients, stock | Warehouse |
| Customer Search | Customers by name, email, order | Support, Admin |

### Search Features

| Feature | Description |
|---|---|
| Full-text search | Title, description, body, notes |
| Semantic search | Meaning-based search powered by embeddings (future) |
| Predictive search | Suggestions as user types |
| Faceted search | Filter by date, status, type, category |
| Fuzzy matching | Handle typos and partial matches |
| Search history | Recent searches per user |
| Saved searches | Bookmark complex searches (CMS only) |
| Search analytics | Most common searches, no results searches |

### Global Search (Customer Portal)

```
Trigger: User clicks search icon or presses Cmd+K / Ctrl+K

UI:
  - Full-screen overlay with search bar at top
  - Results grouped by category (Stories, Formulas, Orders, Journal)
  - Each result shows: title, preview snippet, category badge, date
  - Keyboard navigation (arrow keys, enter to select)
  - "No results" state with helpful suggestions

Priority ranking:
  1. Exact match on title
  2. Partial match on title
  3. Match on description/body
  4. Match on notes/ingredients
  5. Recent items boosted
```

### CMS Search

```
Trigger: Search bar in admin header (always visible)

Scope: All CMS entities (orders, customers, formulas, journal, pages, ingredients)

Features:
  - Search by ID (order number, customer ID, formula ID)
  - Search by name, email, phone
  - Advanced filters panel (status, date range, type)
  - Export search results to CSV
  - Save search queries
```


---

## 16. CONTENT STRATEGY

### Content Types

| Type | Examples | Owner | Frequency |
|---|---|---|---|
| Journal Article | Ingredient deep-dives, perfumer interviews, memory stories | Content Editor | 2x/week |
| Brand Page | About, Craftsmanship, FAQ | Content Editor | As needed |
| Formula Story | Auto-generated from user's Rasa conversation | AI + User | Per conversation |
| Ingredient Profile | Each ingredient with description, origin, character | Content Editor + Perfumer | Initial + updates |
| Product Page | Limited edition descriptions | Marketing | Per launch |
| Email | Transactional + marketing | Marketing + Auto | Per trigger |
| WhatsApp | Order updates, support messages | Auto | Per trigger |
| Help Center | Guides, troubleshooting, policies | Support | As needed |
| Social Post | Instagram content | Marketing | Daily |

### Content Guidelines (For Content Editors)

**Journal Articles:**
- Minimum 1,200 words (depth over frequency)
- Original photography or illustration for each article
- Tone: Editorial, warm, knowledgeable (never promotional)
- Categories: Ingredients, Craft, Memory, Culture, People, Places
- SEO: Keyword research per article, meta description, structured data
- Reading time: 5-8 minutes

**Brand Pages:**
- Updated annually or at major brand milestones
- Consistent with brand voice and visual identity
- No "About Us" clichés — tell a story, not a company history
- Photography heavy, text light

**Ingredient Profiles:**
- Structured format: Name, Origin, Extraction Method, Character, Scent Description, Usage in Perfumery, Emotional Association
- Photography: Macro of raw ingredient
- Linked to formulas that use this ingredient

### Content Hierarchy (For Display)

1. **Primary:** Journal articles, brand pages, formula stories
2. **Secondary:** Ingredient profiles, limited edition descriptions, FAQ
3. **Tertiary:** Help center articles, policies, legal pages
4. **System:** Transactional emails, notifications, error messages

---

## 17. PRODUCT STATES

Every page and component must define the following states:

### Global States

| State | Description | UI Treatment |
|---|---|---|
| **Loading** | Content is being fetched | Skeleton screens matching content layout. Slow pulse animation (2s cycle). |
| **Loaded** | Content is displayed | Full content with optional entrance animation. |
| **Empty** | No content to display | Warm empty state: illustration + message + suggested action. Never show a blank page. |
| **Error** | Failed to load content | Warm error message + retry button. Never show raw error codes. |
| **Offline** | No internet connection | Offline indicator banner + cached content where possible. |
| **Maintenance** | Site under maintenance | Full-page maintenance mode with estimated return time. |
| **Permission Denied** | User lacks access | Message explaining why + contact support link. |

### State Definitions Per Page

**Story List (/stories)**
| State | Content | Action |
|---|---|---|
| Loading | 3 skeleton cards with pulse animation | - |
| Loaded + Has stories | Story cards grid | Select story, create new |
| Empty (no stories) | "Every story begins with a single memory." Illustration of a notebook. Button: "Start Your Story" | Create new story |
| Error | "Something interrupted us. Your stories are safe." | Retry button |
| Offline | "You are offline. Your saved stories are still available." | Show cached stories |

**Story Conversation (/stories/new)**
| State | Content | Action |
|---|---|---|
| Loading | Skeleton of conversation bubbles | - |
| Active | Rasa greeting + input field | Type or select suggestion |
| Typing (AI responding) | Typing indicator (3 dots, slow pulse) | Wait |
| Empty (session expired) | "Your previous session was saved. Continue where you left off?" | Continue or restart |
| Error (AI unavailable) | "Rasa is taking a moment. Your story is saved. Try again?" | Retry or save draft |
| Offline | "You are offline. Your story will be saved and continue when you reconnect." | Continue typing (local save) |

**Formula Result (/stories/[id]/formula)**
| State | Content | Action |
|---|---|---|
| Loading | Bottle skeleton, text skeleton | Wait |
| Loaded | Bottle render + formula pyramid + explanation | Explore, customize, save |
| Error (generation failed) | "Rasa could not complete your formula. This is rare. Try again?" | Retry generation |
| Empty (no formula yet) | Redirect to story completion | - |

**Bottle Builder (/bottles/customize/[formulaId])**
| State | Content | Action |
|---|---|---|
| Loading | 3D preview skeleton + control skeletons | Wait |
| Loaded | 3D bottle rotating slowly + customization controls | Select options |
| Selection changed | Preview updates with smooth transition (0.3s) | Continue customizing |
| Validation error | Incomplete selection highlighted | Complete required fields |
| Error (3D load failed) | 2D bottle image instead of 3D | Continue with 2D |

**Checkout (/checkout)**
| State | Content | Action |
|---|---|---|
| Loading | Order summary skeleton | - |
| Loaded | Full checkout form | Fill details |
| Empty (no cart) | "Your cart is empty. Start with a story." | Go to stories |
| Validating | "Checking your information..." | Wait |
| Payment processing | "We are processing your payment. Please do not close this page." | Wait |
| Payment success | Success page with order details | View order |
| Payment failed | Gentle error with alternatives | Try another method |
| Voucher invalid | "This code could not be applied." | Try another code |
| QRIS expired | "Your QR code has expired. Please refresh." | Refresh QR code |
| VA pending | "Waiting for your payment. Transfer to the VA number shown." | Check status |

**Order Detail (/orders/[id])**
| State | Content | Action |
|---|---|---|
| Loading | Timeline skeleton | - |
| Active | Animated timeline showing current stage with JNE/J&T tracking | Track progress |
| Completed | Full timeline with checkmarks | Leave review, reorder |
| Delayed | Timeline with gentle delay indicator | Contact support |
| Error (not found) | "This order could not be found." | Go to orders |

**Dashboard (/dashboard)**
| State | Content | Action |
|---|---|---|
| Loading | Widget skeletons | - |
| New user (no data) | Welcome message + quick start guide | Create first story |
| Returning user | Recent story, active order, collection preview | Continue, create, browse |
| Error | "Could not load your dashboard." | Retry |


---

## 18. EDGE CASES

### Edge Case 1: Lost Internet During Rasa Conversation

**Scenario:** User is 5 exchanges into a Rasa conversation when they lose internet.

**System Behavior:**
- Last exchange auto-saved to local storage (conversation draft)
- UI shows: "You are offline. Your story is saved locally and will continue when you reconnect."
- User can continue typing locally (messages queued)
- When connection restores:
  - Queued messages sent to server
  - Rasa responds to all queued messages sequentially (not in bulk)
  - Conversation continues normally
- If user closes tab while offline: Draft saved in local storage
- On return: "Welcome back. You were telling me about [last topic]. Your draft was saved."

### Edge Case 2: Expired Session During Checkout

**Scenario:** User spends 20 minutes customizing their bottle, then their session expires.

**System Behavior:**
- Cart data saved to database (not just session storage)
- On next login: Cart restored automatically
- UI shows: "Welcome back. Your bottle customization is still here."
- No data loss
- If item went out of stock: Notify user, suggest alternatives

### Edge Case 3: Payment Gateway Timeout

**Scenario:** User submits payment, gateway takes >30 seconds to respond.

**System Behavior:**
- UI shows: "Your payment is being processed. Please wait." with gentle spinner
- No double-click allowed on submit button
- After 60 seconds: "This is taking longer than usual. We will notify you when the payment is complete."
- Background: System continues checking payment status via webhook (Midtrans/Xendit)
- On success: Notify user via WhatsApp/Email
- On failure: "Your payment could not be processed. No charges were made."
- Order saved as "pending payment" for 24 hours

### Edge Case 4: Duplicate Payment

**Scenario:** User double-clicks and payment is charged twice.

**System Behavior:**
- Prevent duplicate payment tokens from being processed
- If duplicate charge occurs (race condition):
  - Auto-detect within 5 minutes
  - Automatically refund duplicate
  - Notify user: "One payment was processed. Any duplicate charges have been refunded."
  - No action needed from user
- If manual refund needed: Trigger refund workflow

### Edge Case 5: AI Generates Unsafe or Inappropriate Content

**Scenario:** Rasa generates a formula name or response that contains inappropriate content.

**System Behavior:**
- Content moderation layer checks all AI outputs:
  - Profanity filter
  - Sensitive topic detection
  - Cultural sensitivity check (Indonesian context)
- If flagged:
  - Block output from reaching user
  - Log incident
  - Regenerate response silently
  - If repeated failures: Escalate to human review
- Formula names are checked against blocklist
- Story content: User's own input is not moderated (private), but Rasa's responses are

### Edge Case 6: Ingredient Out of Stock

**Scenario:** A key ingredient for a formula is unavailable.

**System Behavior:**
- Rasa checks ingredient availability before recommending
- If ingredient is low stock: Rasa can still recommend, notes "limited availability"
- If ingredient is out of stock: Rasa does not recommend, selects alternative with user's approval
- If order placed and ingredient becomes unavailable:
  - Notify user: "One ingredient in your formula needs a substitution."
  - Offer substitute options
  - If user accepts: Adjust formula, continue production
  - If user declines: Wait for restock (estimated date provided)

### Edge Case 7: Shipping Address Validation

**Scenario:** User enters an invalid or incomplete shipping address.

**System Behavior:**
- Real-time address validation via JNE/J&T API
- If address is invalid: Show specific error ("Kelurahan is missing", "Kode pos is invalid")
- If address is ambiguous: Show suggestions ("Did you mean Jl. Kemang Raya No. 42, Jakarta Selatan?")
- If validation service is down: Allow submission with warning ("Please double-check your address")
- Store validated address components (not just raw text)

### Edge Case 8: Customer Requests Data Deletion

**Scenario:** User deletes their account (UU PDP compliance).

**System Behavior:**
- 30-day grace period before permanent deletion
- Immediately: Anonymize PII (name, email, phone -> [deleted])
- Stories remain as anonymous stories (for training data, with consent removed)
- Orders remain (for financial records) but anonymized
- After 30 days: Permanently delete all personal data
- Confirmation email sent at deletion and at 30-day mark
- User can cancel deletion within 30 days by logging in

### Edge Case 9: Shipping Delay Notification

**Scenario:** Production delay pushes estimated delivery past the original window.

**System Behavior:**
- Proactive notification before original delivery window passes
- Notify user via WhatsApp: "Your perfume is taking a little extra time. Good things are worth waiting for."
- New estimated date provided
- Offer compensation: Free shipping on next order OR membership credit
- Update timeline in order detail page
- If delay exceeds 7 days: Offer to cancel with full refund

### Edge Case 10: User Wants to Modify Order After Placement

**Scenario:** User realizes they want to change the bottle color after ordering.

**System Behavior:**
- Editable if order status is "Pending Review" or earlier
- Not editable after "In Production"
- If within edit window: Show order modification form
- Changes that require reprocessing may add 1-2 days
- If order has already entered production: Offer cancellation and reorder (may lose production slot)

### Edge Case 11: Gift Recipient Declines Gift

**Scenario:** Recipient receives gift code but does not want to create a perfume.

**System Behavior:**
- Gift code valid for 1 year
- Recipient can ignore indefinitely
- After 30 days: Reminder via WhatsApp/Email to recipient
- After 90 days: Notify gift buyer via WhatsApp: "Your gift has not been redeemed yet. Would you like to send a reminder?"
- After 1 year: Gift expires, funds returned to gift buyer
- Recipient can convert gift to credit for another product (if available)

### Edge Case 12: Multiple Users, Same Email

**Scenario:** Two users try to register with the same email.

**System Behavior:**
- Block duplicate registration
- Show: "An account with this email already exists. Sign in instead."
- Offer password reset link
- If second user claims the email is theirs but cannot access: Support can verify and transfer

### Edge Case 13: Rate Limiting / Abuse Prevention

**Scenario:** User generates 50 formulas in one hour.

**System Behavior:**
- Rate limit: Max 5 conversations per 24 hours per user
- If exceeded: "Rasa needs a rest. Please come back tomorrow."
- Reasonable use: 1-3 conversations per session is normal
- Abuse detection: Flag accounts with >10 conversations in 24h for review
- Membership: VIP tier has higher limits (10 per 24h)

### Edge Case 14: AI Model Deprecation

**Scenario:** The underlying LLM model is deprecated or replaced with a different version.

**System Behavior:**
- Version all conversations with model ID
- When switching models:
  - Run A/B comparison for 1 week (new vs old on test conversations)
  - Monitor quality metrics (completion rate, satisfaction score)
  - Gradual rollout: 10% -> 50% -> 100%
  - All historic conversations remain accessible with original model version
  - Rasa's personality should remain consistent across model versions

### Edge Case 15: Concurrent Login

**Scenario:** User is logged in on two devices simultaneously.

**System Behavior:**
- Allow concurrent sessions (up to 5)
- Conversation state syncs in real-time across devices
- If user starts a story on mobile and continues on desktop:
  - Rasa: "You were telling me about... Let me recall where we were."
  - Conversation history syncs automatically
- Cart and order data always synced
- Security: If session is from unrecognized device/location: Notify user via email


---

## 19. PRODUCT PRINCIPLES

### 30 Immutable Product Principles

**1. One action per screen.**
Every page has exactly one primary action. Supporting actions are visually subordinate. Never compete for the user's attention.

**2. Story before checkout.**
The user must tell their story before they can buy. Commerce is always a downstream consequence of emotional engagement, never the entry point.

**3. Never interrupt emotional flow.**
Do not show pop-ups, cookie banners, email capture, or promotional messages during the Rasa conversation. The emotional arc is sacred.

**4. Reduce cognitive load.**
Every piece of information must justify its existence. If a user does not need it at this moment, hide it. Reveal progressively.

**5. Everything is recoverable.**
No action is permanent without confirmation. Deleted items go to trash (30-day recovery). Edited stories keep version history. Orders can be modified before production.

**6. The interface should disappear.**
The best interface is the one the user does not notice. During conversation, hide navigation. During formula review, hide everything except the formula. During checkout, focus on the transaction.

**7. AI should feel like a person, not a system.**
Rasa has a personality, a voice, a pace. She pauses before responding. She remembers what you told her. She uses your words back to you. She never sounds like an API response.

**8. Every page has one primary goal.**
Landing: inspire action. Story: complete conversation. Formula: create connection. Bottle builder: enable customization. Checkout: complete purchase. If a page serves two goals, split it.

**9. Data survives everything.**
Closing the browser, losing internet, session timeout — none of these lose data. Auto-save at every meaningful action. The user's work is never lost.

**10. The user should never lose their place.**
Returning from any interruption should restore the exact state (conversation position, scroll position, form completion). History matters.

**11. Every action has a clear next step.**
No dead ends. After story: formula. After formula: bottle builder. After bottle builder: checkout. After checkout: order tracking. Every page naturally leads to the next.

**12. Errors are opportunities to show care.**
An error message is not a technical notification — it is a moment where the brand can demonstrate warmth. "Something interrupted us" is better than "500 Internal Server Error."

**13. Waiting time is experience time.**
Loading is not downtime. Show the typing indicator. Show the production timeline. Show the blending process. The wait is part of the story, not a bug.

**14. The conversation is the product.**
Everything else — the bottle, the formula, the packaging — is fulfillment. If the conversation is shallow, the product fails. Invest in conversation quality above all.

**15. Commerce is a natural continuation, not a disruption.**
The transition from "creating" to "buying" should feel like turning a page, not like entering a store. The price is presented as part of the craft, not as a transaction.

**16. Personalization respects privacy.**
We collect only what we need. Stories are encrypted. Data is never sold. Users control their data. Personalization never feels like surveillance.

**17. Trust is built through transparency.**
Show the ingredients. Show the process. Show the people. When something goes wrong, explain why. Trust is the foundation of luxury.

**18. Every notification should be valuable.**
If a notification does not help the user, inform them, or delight them, do not send it. Respect attention as the scarce resource it is.

**19. A story interrupted is a story saved.**
Partial stories are valuable. They represent emotional effort. Auto-save them, surface them prominently, and make it easy to continue.

**20. The bottle is proof of the experience.**
The physical product is what the user keeps forever. It must be beautiful, but more importantly, it must be meaningful. The design of the bottle is the design of the memory.

**21. The brand is the experience.**
Every touchpoint — from the landing page to the shipping box to the support WhatsApp — is the brand. Consistency across all touchpoints is not optional.

**22. Design for patience.**
The platform never rushes the user. No urgency timers. No "limited stock" messages. No countdowns. Patience is a luxury. Design for it.

**23. Every touchpoint is a brand moment.**
The password reset email, the invoice, the 404 page, the maintenance page — these are all opportunities to express the brand. Treat them with the same care as the landing page.

**24. The product ecosystem is one product.**
The website, the AI, the CMS, the email — these are not separate products. They are parts of a single system. Changes in one must consider the others.

**25. Data flows don't cross emotional lines.**
Analytics data should not interfere with the user experience. Marketing data should not affect the Rasa conversation. Keep data domains separate.

**26. Perfection is in the recovery.**
How you handle failure defines the brand more than how you handle success. A graceful error, a warm apology, a generous refund — these build more loyalty than a perfect first experience.

**27. Progressive disclosure.**
Show the minimum needed now. Offer more detail on request. The user should never be overwhelmed. Information is revealed at the pace of the user's curiosity.

**28. Defaults should be intelligent.**
Pre-fill what you can guess. Default to the most common option. Remember previous choices. But always allow overrides.

**29. Accessibility is not a feature — it is a standard.**
Every page, every component, every interaction must be accessible. Luxury excludes no one.

**30. The product is never finished.**
Launch is the beginning, not the end. Continuous improvement based on real user behavior, feedback, and emotional outcomes. The product evolves as the brand matures.


---

## 20. FUTURE EXPANSION STRATEGY

### How the Platform Will Grow

The following outlines planned expansion phases and the architectural decisions that enable them.

### Phase 2: Mobile Apps (Year 2)

| Requirement | Architectural Impact |
|---|---|
| Native iOS + Android apps | Build API-first from day 1. All features accessible via API. |
| Push notifications | Notification service supports push providers (APNS, FCM). |
| Mobile-first Rasa | Optimized voice input, camera for bottle visualization. |
| Offline story creation | Local-first architecture with sync engine. |

### Phase 3: Physical Retail (Year 2-3)

| Requirement | Architectural Impact |
|---|---|
| In-store tablet experience | CMS supports "kiosk mode" — constrained browsing + story creation. |
| POS integration | Orders from in-store flow through same pipeline. |
| Local inventory | Inventory system supports multiple locations (Jakarta + Florence). |
| Appointment scheduling | Calendar integration in CMS. |

### Phase 4: New Product Categories (Year 3)

| Requirement | Architectural Impact |
|---|---|
| Candles, diffusers, home fragrance | Formula engine extended to support non-perfume products. Product types modeled as a hierarchy. |
| Bath and body line | Additional customization options per product type. |
| Discovery sets (Rp 99.000) | Bundle logic in cart and checkout. |

### Phase 5: B2B API Platform (Year 3)

| Requirement | Architectural Impact |
|---|---|
| White-label AI perfumer | API-first architecture. Partner authentication, rate limiting, usage tracking. |
| Hotel partnerships | Bulk order management. Custom branding. Tenant-specific configurations. |
| Developer portal | API documentation, SDK, sandbox environment, support. |

### Phase 6: Community (Year 3-4)

| Requirement | Architectural Impact |
|---|---|
| Shared stories (opt-in) | Content moderation pipeline. Public profile galleries. |
| Formula sharing | Sharing links with permission controls. |
| Reviews and ratings | Review system integrated with order fulfillment. |
| Community feed | Social feed sorted by relevance, not chronology. |

### Architectural Principles for Future-Proofing

1. **API-first.** Every feature is accessible via API. The UI is just a client.
2. **Modular services.** Each domain (conversation, formula, orders, customers) is independently deployable and scalable.
3. **Event-driven.** Major actions emit events (order.placed, formula.created) that other services can subscribe to.
4. **Tenant-ready.** Multi-tenant architecture for B2B from day 1 (even if only one tenant initially).
5. **Internationalized.** All text is externalized. Localization framework in place for Indonesian (primary) and English (secondary).
6. **Headless CMS.** Content is decoupled from presentation. Same content can power website, apps, and API.
7. **Extensible data model.** Product types, customization options, and notification channels are extensible without schema changes.


---

## 21. FINAL ARCHITECTURAL NOTES

### Key Architectural Decisions

| Decision | Rationale |
|---|---|
| Story is the root entity | All other entities (formula, order, bottle, customization) must relate to a story. This enforces the "story first" principle at the data level. |
| Conversations are append-only | Every exchange is stored once, never modified. This preserves the emotional arc and enables quality analysis. |
| Formulas are versioned | Each formula has a version ID. Adjustments create new versions. The original is always preserved. |
| Orders are immutable after production | Once an order enters production, no modifications. Changes require new order. |
| All deletions are soft | 30-day recovery window for all user data. Permanent deletion is a scheduled job (UU PDP compliant). |
| WhatsApp is the primary communication channel | Highest engagement in Indonesia. Email supplements, not replaces. |

### Data Relationships (Conceptual)

```
User 1---* Story
  Story 1---* Exchange (conversation turns)
  Story 1---1 Formula
    Formula 1---* Note (with percentage, role: top/heart/base)
    Formula 1---* CharacterTrait (name, value)
  Story 1---1 BottleCustomization (if purchased)
  Story 1---1 OrderItem (if purchased)
    OrderItem *---1 Order
      Order 1---* TimelineEvent (date, status, description)
      Order 1---1 Payment
      Order 1---1 Shipping
        Shipping 1---* TrackingEvent (JNE/J&T/Sicepat)

User 1---* SavedFormula (formulas without purchase)
User 1---* SavedAddress
User 1---* SavedPaymentMethod
User 1---* WishlistItem
User 1---* Referral
User 1---1 Membership (optional)
```

---

## 22. COMPLIANCE & REGULATORY (INDONESIA)

### Required Registrations

| Regulation | Description | Status |
|---|---|---|
| BPOM | Product registration for all cosmetic/perfume products | Required |
| PSE | Penyelenggara Sistem Elektronik registration (Kominfo) | Required |
| UU PDP | Undang-Undang Perlindungan Data Pribadi compliance | Required |
| Kominfo | Domain and electronic system registration | Required |

### Product Compliance

- All products must display BPOM registration number on label
- Formula ingredients must comply with BPOM permitted substances list
- Product labels must include: BPOM number, ingredients list, batch number, expiry date, net weight, manufacturer info
- Recommended: Halal certification (optional but strongly recommended for Indonesian market)

### Age Verification

- Minimum age: 17+ (Indonesian legal age)
- Age verification prompt at account registration
- Parental consent required for users under 17

### Data Privacy (UU PDP)

- User data must not be transferred outside Indonesia without explicit consent
- Data retention: Maximum 5 years after account deletion
- Right to erasure: Must be fulfilled within 30 days
- Data breach notification: Must be reported to authorities within 14 days
- Explicit consent required for marketing communications
- Opt-in required for WhatsApp messaging


---

**Document prepared by Oracle Create**
**Product Architecture Document — Version 2.0 (Indonesia Market)**
**Date: July 2026**
**Primary Studio: Jl. Kemang Raya No. 42, Jakarta Selatan**
**Heritage Studio: Florence, Italy**
**Hours: Mon-Sat 09:00-18:00 WIB**
**Language: id (primary), en (secondary)**
