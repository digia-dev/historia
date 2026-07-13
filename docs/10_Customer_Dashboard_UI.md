# HISTORIA PERFUMERY — Customer Dashboard UI Specification

**Brand:** Historia Perfumery | **AI Name:** Rasa | **Didirikan:** 2024, Jakarta  
**Version:** 1.0-ID | **Last Updated:** July 2026  
**Primary Audience:** UX Engineers, Frontend Developers, QA

---

## 1. Dashboard Overview

### 1.1 Purpose

The Customer Dashboard is the primary post-onboarding experience for Historia patrons. Where the public site sells the _fantasy_ of bespoke fragrance, the dashboard delivers the _reality_ — a living workspace where users track their fragrance evolution, reorder beloved formulations, revisit their conversation history with Rasa, and manage their account. It transforms a one-time purchase into an ongoing relationship.

The dashboard is not a traditional ecommerce account page. It is designed as a creative atelier in digital form — warm, tactile, intimate. Every component should feel like an object on a perfumer's desk, not a generic SaaS interface.

### 1.2 User Archetypes

| Archetype | Behavior | Dashboard Priority |
|---|---|---|
| **The Devotee** | Returns monthly, reorders signature scents, engages with Rasa for seasonal updates | Koleksi Saya, Formula Tersimpan, Pesanan |
| **The Curious** | First 1–3 visits, exploring the experience, may not have purchased yet | Cerita Saya, Dashboard Home, Favorit |
| **The Gift-Giver** | Orders for others, uses saved recipient profiles, cares about presentation | Pesanan, Formula Tersimpan, Referral |
| **The Collector** | Builds a library of formulas across multiple sessions, treats fragrances as an archive | Koleksi Saya, Cerita Saya, Favorit |
| **The Lapsed** | Has not visited in 60+ days, needs re-engagement cues | Dashboard Home (re-engagement banner), Referral |

### 1.3 Layout Architecture

```
┌─────────────────────────────────────────────────────┐
│                      TOP BAR                         │
│  [Logo]        [Search]    [Keranjang] [Avatar + Dropdown]│
├──────────┬──────────────────────────────────────────┤
│          │                                          │
│ SIDEBAR  │           MAIN CONTENT AREA              │
│          │                                          │
│ Beranda  │   ┌──────────────────────────────────┐   │
│ Cerita   │   │         PAGE HEADER              │   │
│ Koleksi  │   └──────────────────────────────────┘   │
│ Pesanan  │   ┌──────────────────────────────────┐   │
│ Tersimpan│   │                                  │   │
│ Favorit  │   │        WIDGET / CARD GRID        │   │
│ Referral │   │                                  │   │
│ Pengaturan│   └──────────────────────────────────┘   │
│          │   ┌──────────────────────────────────┐   │
│          │   │       SECONDARY CONTENT           │   │
│          │   └──────────────────────────────────┘   │
│          │                                          │
├──────────┴──────────────────────────────────────────┤
│                      FOOTER (minimal)                │
└─────────────────────────────────────────────────────┘
```

- **Max-width:** 1600px, centered with auto margins
- **Grid system:** 12-column, gutter 24px
- **Sidebar:** 260px fixed (desktop), 72px collapsed (tablet)
- **Top bar:** 64px, sticky
- **Content area:** Fluid remaining width, min padding 32px on each side

---

## 2. Navigation Structure

### 2.1 Sidebar Navigation (Desktop)

The sidebar is pinned, persistent across all dashboard pages. Background: `#EFE8DE`. Items use `#7A7368` default, `#1D1D1B` active. Active item has a 3px left border accent in `#26231F`.

| Icon | Label (ID) | Label (EN) | Badge | Link |
|---|---|---|---|---|
| Grid icon | Beranda | Dashboard | — | `/dashboard` |
| Sparkle icon | Cerita Saya | My Stories | Unread count | `/dashboard/stories` |
| Flask icon | Koleksi Saya | My Collection | Formula count | `/dashboard/collection` |
| Package icon | Pesanan | Orders | In-progress count | `/dashboard/orders` |
| Bookmark icon | Formula Tersimpan | Saved Formulas | — | `/dashboard/saved` |
| Heart icon | Favorit | Wishlist | Item count | `/dashboard/wishlist` |
| Gift icon | Referral | Referrals | — | `/dashboard/referrals` |
| Gear icon | Pengaturan | Settings | — | `/dashboard/settings` |

### 2.2 Bottom Navigation (Mobile)

At viewport widths below 768px, the sidebar collapses into a bottom tab bar (64px height, `#EFE8DE` background, `#1D1D1B` icons, `#7A7368` inactive). Five visible tabs with the remainder in a "More" drawer:

1. **Beranda** (home icon)
2. **Cerita** (sparkle icon, badge for unread)
3. **Koleksi** (flask icon, badge for count)
4. **Pesanan** (package icon, badge for in-progress)
5. **Lainnya** (ellipsis icon → opens drawer for Tersimpan, Favorit, Referral, Pengaturan)

### 2.3 Navigation Behavior

- **Active state:** Persistent highlight on current route
- **Hover state:** `#E2D8CC` background, smooth 200ms ease
- **Badges:** Circular, 18px, `#1D1D1B` bg, `#F6F2EC` text, 10px Inter semibold
- **Collapse:** Sidebar collapses on tablet (768–1024px), hidden + bottom nav on mobile (<768px)
- **Scroll:** Sidebar scrolls independently if content exceeds viewport height
- **Language toggle:** English / Bahasa Indonesia switch in top bar dropdown

---

## 3. Dashboard Home

### 3.1 First Visit — Welcome State

When a user lands on the dashboard for the first time (zero stories, zero orders), the page presents a warm welcome rather than an empty void.

**Hero Section:**
- Full-width card on `#EFE8DE` background
- Headline: "Halo, [Nama Depan] — Selamat Datang di Historia"
- Subtext (IvyPresto, 24px, italic): _"Kamu telah melangkah ke dunia di mana wewangian bertemu kenangan. Rasa siap mengenalmu."_
- CTA button (`#26231F`, rounded 8px, 16px/Inter medium, white text): **"Mulai Cerita Pertamamu"** → navigates to the Scent Profiler flow
- Background: Subtle abstract illustration of a Jakarta atelier garden at dusk (SVG, opacity 0.15)

**Content Below:**
- Three info cards in a row (12-col grid, 4 cols each):
  1. **"Apa itu Cerita?"** — illustration + 2-line explanation in Indonesian
  2. **"Kenalan dengan Rasa"** — brief AI introduction + link to about page
  3. **"Metode Historia"** — three-step process visual (Temukan → Ciptakan → Kenakan)

### 3.2 Active State — Returning User

The returning dashboard is composed of adjustable widgets.

**Page Header:**
- Greeting: "Selamat pagi/siang/sore/malam, [Nama Depan]" (Cormorant Garamond, 32px, italic)
- Date in subtle secondary text: "Senin, 13 Juli 2026"
- Optional weather-scent pairing: e.g. _"Malam musim panas yang hangat — waktu yang tepat untuk wewangian amber."_

**Widget Grid (3-column, responsive to 2/1):**

| Widget | Content | Data Source |
|---|---|---|
| **Cerita Terbaru** | Last story title, date, status, brief snippet. CTA: "Lanjutkan" or "Lihat Cerita" | Stories API (latest) |
| **Status Pesanan** | Most recent order: order ID, current step, progress bar. CTA: "Lacak Pesanan" | Orders API (latest active) |
| **Formula Hari Ini** | Daily rotating formula card: name, notes pyramid thumbnail, Rasa's note. CTA: "Lihat di Koleksi" | CMS-curated / algorithmic pick |
| **Statistik Cepat** | Total stories, collection size, orders placed (horizontal micro stats) | Aggregated user data |

### 3.3 Empty State Widgets

If a widget has no data, it shows a tailored prompt:
- **No stories:** "Belum ada cerita. Biarkan Rasa membimbingmu." + CTA
- **No orders:** "Belum ada pesanan. Ciptakan formula dan lakukan pemesanan pertamamu."
- **No collection:** "Koleksimu akan bertambah setiap kali kamu bercerita."

---

## 4. Cerita Saya Page

### 4.1 Story List View

**Page Title:** "Cerita Saya" (IvyPresto, 36px, letter-spacing -0.02em)
**Subtitle:** "Setiap wewangian dimulai dari sebuah percakapan. Lihat kembali ceritamu bersama Rasa."

**Layout:** 3-column card grid (12-col, 4-col each), 2-column on tablet, 1-column on mobile.

**Story Card Design:**

```
┌────────────────────────────────┐
│ [Status Badge]  [Date]         │
│                                │
│  "A Walk Through the Florence  │
│   Hills at Dusk"               │
│                                │
│  A fragrance inspired by the   │
│  memory of summer evenings in  │
│  Tuscany, with notes of...     │
│                                │
│  ────────────●──────── 60%     │
│  Story Completion              │
│                                │
│  [Lanjutkan]  [Lihat Formula]  │
└────────────────────────────────┘
```

**Card Specs:**
- Background: `#F6F2EC`
- Border: 1px `#E2D8CC`, radius 12px
- Padding: 24px
- Shadow: `0 2px 8px rgba(29,29,27,0.04)`
- Hover: `0 8px 24px rgba(29,29,27,0.08)`, transform translateY(-2px), 300ms ease

**Status Badges:**
- **Draft** — `#7A7368` outline, "Konsep" text
- **In Progress** — `#A67C52` (amber), "Sedang Berjalan"
- **Formula Created** — `#4A7C59` (sage green), "Formula Siap"
- **Ordered** — `#26231F` (dark), "Sudah Dipesan"
- **Completed** — `#1D1D1B` filled, "Selesai"

### 4.2 Story Detail View

Navigated to when clicking a story card. Full-width layout with two columns:

**Left Column (60%):** The conversation replay
- Chat-style timeline showing key user responses and Rasa's questions
- Each node expandable to see full exchange
- "Lanjutkan dari sini" button at each node

**Right Column (40%):** The resulting formula (if created)
- Formula name
- Perfume pyramid (top/heart/base)
- "Tambahkan ke Koleksi" / "Pesan Lagi" CTAs
- Story summary text

**Header:**
- Back arrow → returns to story list
- Story title (editable inline on hover)
- Three-dot menu: Ganti Nama, Duplikat, Hapus, Ekspor

### 4.3 Empty State — No Stories Yet

- Full-height centered content
- Illustration: An open book with a single glowing spark
- Headline: "Ceritakan momen spesialmu untuk memulai"
- Body: "Setiap wewangian hebat berawal dari sebuah cerita. Ceritakan pada Rasa tentang kenangan, tempat, atau seseorang — dan saksikan ia menjadi sebuah aroma."
- CTA: **"Mulai Cerita Pertamamu"** (primary button `#26231F`)
- Secondary: "Pelajari cara kerjanya" (text link)

### 4.4 Story Deletion Confirmation

Triggered from the three-dot menu → "Hapus Cerita."

**Confirmation Dialog:**
- Centered modal, 480px max-width
- Background: `#F6F2EC`, border-radius 16px
- Icon: Small botanical illustration (warning-adjacent tone, not alarming)
- Title: "Hapus cerita ini?"
- Body: "Tindakan ini akan menghapus permanen percakapanmu dengan Rasa dan formula terkait. Tindakan ini tidak dapat dibatalkan."
- Two buttons:
  - **Batal** — secondary style (outline, `#7A7368`)
  - **Hapus** — destructive style (`#8B3A3A` bg, white text)

**Success Toast:** "Cerita berhasil dihapus" — appears top-right, auto-dismisses 4s, slide-in animation.

---

## 5. Conversation History

### 5.1 Displaying Past Conversations

Accessed from the Story Detail view or via a dedicated "Percakapan" tab within each story.

**Timeline Format:**
- Vertical timeline with alternating left/right bubbles (desktop), single-column (mobile)
- Rasa's messages: `#EFE8DE` background, left-aligned, rounded corners (16px 16px 16px 4px)
- User responses: `#26231F` background, right-aligned, white text, rounded corners (16px 16px 4px 16px)
- System events (formula creation, note selection): centered, italic, `#7A7368` text

**Rich Content in Conversations:**
- Rasa may share mood boards, reference images, or olfactory family descriptions — rendered as inline cards within the conversation
- Note selections rendered as interactive tags (scent notes chosen by user)
- "Rekomendasi Rasa" labels on AI-generated suggestions

### 5.2 Resume Conversation Flow

When a user clicks "Lanjutkan" on a story (from dashboard home or story list):

1. The conversation timeline scrolls to the last interaction
2. A "Melanjutkan ceritamu..." banner appears briefly (1.5s)
3. Rasa's response is prefixed with: "Selamat datang kembali. Kita sedang menjelajahi inti dari wewangianmu — notes iris dan leather. Mau lanjut dari sini, atau ingin melihat kembali momen sebelumnya?"
4. The input field focuses automatically

**Context Awareness:** The resume flow must pass the full conversation context (last 50 messages) to the LLM with a system prompt that includes the current state of the formula being built.

### 5.3 Search Conversations

**Search Bar:** Located at the top of the Cerita Saya page (below the header).

- Placeholder: "Cari ceritamu..."
- Triggers on 3+ characters (300ms debounce)
- Results appear in a dropdown overlay below the search bar
- Results grouped by: Cerita (title match), Notes mentioned, Kenangan referenced
- Each result shows: story title, matched snippet with highlight, date
- Empty search: "Tidak ada cerita yang cocok. Coba kata kunci lain."

**Search Index:** Client-side Fuse.js or similar fuzzy search for instant results. Story titles, conversation content, formula names, and notes all indexed.

---

## 6. Koleksi Saya Page

### 6.1 Formula Cards

Each card represents a finalized fragrance formula created through a story.

```
┌────────────────────────────────┐
│  ┌─────────┐  [▼ 3 dots]      │
│  │  Perfume │  ★ Favorit       │
│  │  Pyramid │                   │
│  │  Visual  │  "Firenze Amber"  │
│  │          │  Eau de Parfum    │
│  └─────────┘                   │
│                                │
│  Top: Bergamot, Pink Pepper    │
│  Heart: Iris, Leather, Rose    │
│  Base: Amber, Vanilla, Oud     │
│                                │
│  [Pesan Lagi]  [Lihat Cerita]  [Bagikan]│
└────────────────────────────────┘
```

**Card Specs:**
- Background: `#F6F2EC`, border 1px `#E2D8CC`, radius 12px
- Pyramid visual: Simplified color-coded bar (top = light, heart = medium, base = dark gradient)
- Hover: Elevated shadow, scale(1.01)
- Actions: Pesan Lagi (primary), Lihat Cerita (text), Bagikan (icon)

### 6.2 Filter & Sort

**Filter Bar** (below page title):

| Filter | Options |
|---|---|
| **Keluarga Olfaktif** | Semua, Floral, Woody, Oriental, Fresh, Gourmand, Green, Citrus |
| **Konsentrasi** | Semua, Extrait, Eau de Parfum, Eau de Toilette |
| **Musim** | Semua, Semi, Panas, Gugur, Dingin |
| **Tanggal Dibuat** | Semua, 30 hari terakhir, 6 bulan terakhir, Tahun terakhir |

**Sort Dropdown:**
- Terbaru (default)
- Terlama
- Nama (A–Z)
- Nama (Z–A)
- Paling Sering Dipesan

**Active filters** appear as removable chips below the filter bar. Chip: `#EFE8DE` bg, `#1D1D1B` text, 8px radius, X icon to remove.

### 6.3 Empty State — No Collection

- Illustration: An empty glass shelf bathed in warm light
- Headline: "Koleksimu belum dimulai"
- Body: "Formula yang kamu buat melalui cerita dengan Rasa akan muncul di sini. Mulai cerita untuk menciptakan wewangian pertamamu."
- CTA: **"Mulai Cerita"**

### 6.4 Formula Detail

Clicking a formula card opens a detail overlay or dedicated page (width: 900px max, centered).

**Perfume Pyramid Visual:**
- Three-tiered graphic (top notes → heart → base)
- Each level is a horizontal bar with color-coded segments for each note
- Segment width proportional to prominence
- Hover on segment: tooltip with note name, description, and "Pelajari lebih lanjut" link
- Animation: Pyramid builds from base upward on page load (staggered 200ms per tier)

**Notes Breakdown:**
- Table or list beneath pyramid
- Each note row: Nama, Kategori (top/heart/base), Deskripsi (2–3 words), % formula
- "Mengapa ini cocok" note from Rasa (if available)

**Story Summary:**
- Pulled from the original story
- "Cerita di balik aroma ini" — 3–5 sentences
- Link: "Baca cerita lengkap"

**Actions:**
- **Pesan Lagi** (primary) — navigates to reorder flow with this formula pre-selected
- **Edit Catatan** — opens a lightweight note editor (user can add personal tasting notes)
- **Bagikan Formula** — social share, shareable link
- **Tambahkan ke Favorit** — if not already owned
- **Unduh Kartu Formula** — PDF export of the formula details

---

## 7. Pesanan Page

### 7.1 Order Timeline — Vertical Animated Timeline

Displayed within each order detail view. A vertical timeline showing the journey of an order.

**Timeline Specs:**
- Vertical center line: 2px `#E2D8CC`, transitioning to `#26231F` as steps complete
- Nodes: 28px circles, `#F6F2EC` bg when pending, `#26231F` bg when complete
- Each step has: Icon, Title, Date/Time, Description
- Current step: Pulsing animation (gentle glow)
- Completed steps: Checkmark icon inside filled circle

**Steps:**

| Step (ID) | Step (EN) | Icon | Description |
|---|---|---|---|
| **Pesanan Dikonfirmasi** | Order Confirmed | 📋 | Pesanan diterima, pembayaran terverifikasi |
| **Sedang Dirakit** | Blending | ⚗️ | Formula Rasa sedang diracik tangan |
| **Maturasi** | Maturation | 🕰️ | Waktu istirahat agar notes menyatu |
| **Kontrol Kualitas** | Quality Check | ✓ | QC olfactory oleh perfumer kami |
| **Dalam Pengiriman** | Shipping | 📦 | Dikirim dari atelier kami |
| **Telah Tiba** | Delivered | 🏠 | Sampai di alamatmu |

### 7.2 Order Card

```
┌────────────────────────────────────────────────────┐
│  Pesanan #HIST-4821           [Status Badge] [▼]   │
│  Dipesan: 8 Juli 2026                              │
│                                                    │
│  ┌──────────────┐  "Firenze Amber" — EDP 50ml      │
│  │  Formula      │  × 1                   Rp 850.000│
│  │  Thumbnail    │                                  │
│  └──────────────┘  "Riviera Musk" — EDP 50ml        │
│                     × 2                 Rp 1.700.000│
│                                                    │
│  Total: Rp 2.550.000  ──  [Lacak Pesanan]  [Detail] │
└────────────────────────────────────────────────────┘
```

**Card Specs:**
- Background: `#F6F2EC`, radius 12px, padding 24px
- Status badge uses same color scheme as story statuses
- Expandable: Click header to reveal formula details, timeline preview, and tracking

### 7.3 Order Detail

Full-page view or wide overlay with two columns:

**Left (60%):** Order information
- Order summary (products, quantities, prices)
- Alamat pengiriman
- Metode pembayaran (masked)
- Timeline (vertical animated, as above)
- Invoice download link

**Right (40%):** Status summary
- Current step highlighted
- Estimated completion date
- "Butuh bantuan?" contact card
- CTA: **"Pesan Lagi"** (prefilled with same formula)

### 7.4 Status Visual Indicators

Each status is represented consistently across the dashboard:

| Status (ID) | Status (EN) | Color | Icon | Background |
|---|---|---|---|---|
| Diproses | Processing | `#A67C52` (amber) | Clock | `#F5EDE4` |
| Sedang Dirakit | Blending | `#7A9EB1` (slate blue) | Flask | `#EEF3F6` |
| Maturasi | Maturation | `#8B7D6B` (warm brown) | Hourglass | `#F3EFEA` |
| Kontrol Kualitas | Quality Check | `#4A7C59` (sage) | Shield | `#EEF5F0` |
| Dalam Pengiriman | Shipping | `#26231F` (dark) | Truck | `#EFE8DE` |
| Telah Tiba | Delivered | `#1D1D1B` (black) | Checkmark | `#F6F2EC` |

---

## 8. Formula Tersimpan

### 8.1 Formula Cards

Identical to Collection formula cards (Section 6.1) with the following additions:
- **Saved badge** in top-right corner (bookmark icon, `#A67C52`)
- **"Pesan Lagi"** button always visible (even if not owned yet)
- **"Pindahkan ke Koleksi"** action (if the formula has since been purchased)
- **"Bandingkan"** checkbox on each card (enables compare mode)

### 8.2 Compare Formulas

When 2–4 formulas are selected (via checkbox):

1. A "Bandingkan ([N])" bar slides up from the bottom (sticky, 64px height)
2. Clicking "Bandingkan" opens a split-view layout:
   - Header row: Formula names side by side
   - Row 1: Perfume pyramids visualized together
   - Row 2: Notes comparison (present/absent matrix)
   - Row 3: Harga
   - Row 4: "Catatan perbandingan Rasa" — AI-generated brief contrast
3. Close button dismisses compare mode

### 8.3 Reorder Flow

1. User clicks "Pesan Lagi" on a saved formula
2. Prefilled order form appears:
   - Formula name (read-only)
   - Ukuran: 30ml / 50ml / 100ml radio buttons
   - Jumlah: stepper input
   - Personalisasi: Teks ukiran (max 20 chars), bungkus kado toggle
   - "Alamat sama?" toggle
3. CTA: **"Tambahkan ke Keranjang"** or **"Beli Sekarang"**
4. Success: "Ditambahkan ke keranjang" toast, cart badge updates

---

## 9. Favorit

### 9.1 Product Cards

Favorit items include both formulas (from the user's saved list or public collection) and physical products (discovery sets, gift boxes, candles).

**Card Layout:**
- Image (product photo or formula pyramid visual)
- Product name
- Harga
- "Tersedia" / "Stok Terbatas" / "Beri Tahu Saya" badge
- Remove button (X, top-right)
- CTA: **"Tambahkan ke Keranjang"** or **"Beri Tahu Saya"**

### 9.2 Add / Remove

- **Add:** Heart icon on product cards (public site + dashboard). Heart fills `#A67C52` when wishlisted. Toast: "Ditambahkan ke Favorit" (with undo option, 5s duration).
- **Remove:** Click filled heart → unfills. Or click X on wishlist card. Confirmation optional (can be immediate removal with undo toast).
- **Bulk remove:** Checkbox selection + "Hapus Terpilih" button in wishlist header.

### 9.3 Notify When Available

For out-of-stock items:
- Toggle "Beri tahu saya saat tersedia"
- Bell icon appears on card
- User receives email + in-app notification when stock replenishes
- Automatic removal from "out of stock" state once notified

---

## 10. Referral

### 10.1 Referral Code

- Unique code displayed prominently: `HIST-[NAMA]-[4DIGITS]`
- Code presented in a copyable field with "Salin" button
- Copy feedback: "Tersalin!" tooltip, 2s
- QR code generated for in-person sharing
- Tagline: "Bagikan kode referralmu dan dapatkan Rp 100.000"

### 10.2 Share Options

| Platform | Implementation |
|---|---|
| **Salin Tautan** | Deep link with referral param: `historia.com/?ref=CODE` |
| **WhatsApp** | `wa.me/?text=...` |
| **Email** | `mailto:?subject=...&body=...` |
| **Twitter/X** | Share intent with text + link |
| **Instagram** | Copy code only (no deep link) |

### 10.3 Rewards Tracker

Visual progress bar showing referral milestones:

```
Kamu: ●●●●○○○○○○  4 referral → 1 Discovery Set gratis
Berikutnya: 6 referral → Gratis 30ml EDP
           10 referral → Gratis 50ml EDP
           15 referral → Gratis 100ml EDP + konsultasi
```

- Each milestone is a node on the progress bar
- Unlocked milestones show checkmark
- Reward values displayed at each node
- Total savings counter: "Kamu telah menghemat Rp 450.000 dalam rewards"

### 10.4 Referral History

Table with columns:
- **Teman** (name or email masked)
- **Status** (Diundang, Mendaftar, Pesanan Pertama, Mendapat Reward)
- **Tanggal** joined
- **Reward** (Rp amount or product)

Pagination: 10 per page.

---

## 11. Pengaturan

### 11.1 Profil Saya

- **Avatar:** Upload or use generated initial avatar (circular, 96px)
- **Nama:** Editable first + last name
- **Email:** Displayed, change requires verification flow
- **No. Telepon:** +62 prefix with auto-format, E.164 format
- **Alamat:** Default shipping with Indonesian format (Province → City/Kabupaten → Kecamatan → Kelurahan, RT/RW, kode pos 5 digit)
- **Preferensi:** Preferred concentration (EDP/EDT default for quick order), preferred olfactive families
- **Simpan sebagai alamat utama** checkbox on address form

### 11.2 Notifikasi Preferences

Toggle switches grouped by category:

| Kategori | Options |
|---|---|
| **Pesanan** | Konfirmasi pesanan, Update pengiriman, Konfirmasi pengiriman, Permintaan ulasan |
| **Cerita** | Formula siap, Pengingat cerita (mingguan/dua mingguan/bulanan) |
| **Promo** | Koleksi baru, Peluncuran musiman, Penawaran eksklusif, Reward ulang tahun |
| **Komunitas** | Reward referral, Favorit tersedia kembali, Tips dari Rasa |

**Frequency controls:** Langsung / Ringkasan harian / Ringkasan mingguan / Mati

### 11.3 Privasi

- **Visibilitas profil:** Publik / Pribadi / Hanya teman
- **Tampilkan koleksi saya:** Toggle (display collection publicly on profile)
- **Tampilkan ulasan saya:** Toggle
- **Izin data:** "Izinkan Rasa menggunakan data ceritaku untuk meningkatkan rekomendasi"
- **Unduh data saya:** JSON export of all stories, formulas, order history

### 11.4 Pengelolaan Data Cerita

- **Ekspor Semua Cerita:** Download conversation history as JSON or PDF
- **Hapus Semua Cerita:** Destructive action with confirmation "Ketik DELETE untuk konfirmasi"
- **Hapus Riwayat Percakapan:** Per-story deletion, same confirmation level

### 11.5 Hapus Akun

**Flow:**
1. User clicks "Hapus Akun" in danger zone (red-bordered section)
2. Confirmation modal: "Yakin ingin melanjutkan? Tindakan ini tidak dapat dibatalkan. Semua cerita, formula, pesanan, dan data pribadi akan dihapus permanen."
3. Secondary confirmation: "Ketik DELETE untuk konfirmasi" text input
4. Final button: **"Hapus Akun Saya Secara Permanen"** (`#8B3A3A`)
5. Success: Account deactivated, user signed out, email confirmation sent

**Soft delete:** Accounts enter a 30-day grace period before permanent deletion. Reactivation possible by signing in within that period.

---

## 12. Responsive Behavior

### 12.1 Desktop (≥1024px)

- Full sidebar (260px), always visible
- Top bar with full navigation elements
- Card grids: 3 or 4 columns
- Content padding: 32px each side

### 12.2 Tablet (768–1023px)

- Collapsed sidebar (72px, icons only, labels hidden)
- Hover on sidebar icon reveals tooltip with label
- Top bar: search becomes icon-only, avatar remains
- Card grids: 2 columns
- Content padding: 24px each side
- Touch targets: Minimum 44px for all interactive elements

### 12.3 Mobile (<768px)

- Bottom navigation bar (64px, 5 tabs + Lainnya drawer)
- Sidebar hidden entirely
- Top bar: search icon, cart icon, hamburger menu (opens drawer overlay)
- Card grids: 1 column
- Content padding: 16px each side
- All interactive elements minimum 48px touch target
- Swipe gestures supported:
  - Swipe right → open navigation drawer
  - Swipe left on timeline → go back
  - Swipe on cards → reveal action (reorder/delete/share)

---

## 13. Loading / Empty / Error States

### 13.1 Loading States

| Component | Loading Pattern | Specs |
|---|---|---|
| **Page shell** | Skeleton layout | Grey rectangles (`#EFE8DE`), shimmer animation (linear gradient sweep, 1.5s, infinite) |
| **Card grids** | 3 skeleton cards | Same dimensions as real cards, `#EFE8DE` fill, shimmer |
| **Timeline** | Pulse on center line | Line pulses with opacity (0.3 → 0.7, 1s, infinite) |
| **Tables** | Skeleton rows | 5 rows of pulsing rectangles matching column widths |
| **Images** | Low-res placeholder → high-res | Blur-up technique: 20px blurred base64 → full image loads |
| **CTA buttons** | Spinner + disabled | 16px spinner, `#7A7368` text, disabled state |

**Global loader:** Page-level overlay for full-page transitions. Historia logo centered, fading in/out (600ms). Only shown for transitions exceeding 800ms.

### 13.2 Empty States

Every list/collection view has a distinct empty state (detailed in respective sections above). Common elements:
- Custom illustration (SVG, brand style, warm tones)
- Headline (Cormorant Garamond, 28px, italic)
- Body text (Inter, 16px, `#7A7368`)
- CTA button (primary style)
- Secondary text link

### 13.3 Error States

| Scenario | Pattern | Recovery |
|---|---|---|
| **Network error (offline)** | Toast: "Kamu sedang offline. Beberapa fitur mungkin tidak tersedia." + retry banner | Auto-reconnect polling (10s interval) |
| **API failure (5xx)** | Inline error card: "Terjadi kesalahan" + illustration + "Coba Lagi" button | Manual retry |
| **Rate limited** | Toast: "Terlalu cepat. Ambil napas sejenak." (playful, brand-appropriate) | Auto-reset after cooldown |
| **Not found (404)** | Centered: Illustration of a lost page + "Halaman tidak ditemukan" + "Ke Beranda" link | Navigation recovery |
| **Session expired** | Modal: "Sesi kamu telah berakhir" + "Masuk lagi" button | Redirect to login, return to original page post-auth |

---

## 14. Animation Guidelines

### 14.1 Page Transitions

| Transition | Direction | Timing | Easing |
|---|---|---|---|
| **Forward navigation** (deeper into section) | Slide left | 300ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| **Back navigation** | Slide right | 300ms | Same |
| **Modal open** | Scale up + fade | 250ms | `ease-out` |
| **Modal close** | Scale down + fade | 200ms | `ease-in` |
| **Sidebar toggle** | Slide from left | 300ms | `ease-out` |

**Implementation:** Use `framer-motion` `AnimatePresence` for React, or `vue-router` transition hooks for Vue.

### 14.2 Card Entrances (Stagger)

When a grid of cards loads:
- Initial state: `opacity: 0, y: 20`
- Animate to: `opacity: 1, y: 0`
- Stagger delay: 60ms between each card
- Total stagger group: all visible cards in viewport
- Easing: `ease-out`, 400ms per card
- Cards below the fold animate on scroll (Intersection Observer)

### 14.3 Timeline Step Reveal

Timeline animates sequentially:
1. Line draws from top to current step (2s, `ease-in-out`)
2. Each completed step node scales in (0 → 1, 300ms, stagger 200ms)
3. Current step has a continuous subtle pulse: `box-shadow` spread from 2px to 6px, 2s loop
4. Pending steps remain as outlined circles

### 14.4 Micro-Interactions

| Element | Trigger | Animation |
|---|---|---|
| **Button hover** | `:hover` | Background lighten 5%, translateY(-1px), 200ms |
| **Button click** | `:active` | Scale(0.97), 100ms |
| **Heart icon** | Click to wishlist | Scale pulse (1 → 1.3 → 1), fill transition, 400ms |
| **Card hover** | `:hover` | Elevate shadow, translateY(-2px), 300ms |
| **Accordion** | Toggle | Max-height transition, 300ms |
| **Toast** | Appear | Slide in from right, 300ms |
| **Skeleton** | Loading | Shimmer sweep, 1.5s infinite |
| **Badge update** | Data change | Count scales (1 → 1.2 → 1), 300ms |
| **Progress bar** | Value change | Width transitions, 600ms `ease-out` |

### 14.5 Reduced Motion

**Respect `prefers-reduced-motion`:**
- Page transitions: Fade only (no slide), 200ms
- Card entrances: Fade in only (no translate), 200ms
- Timeline: No line draw, nodes appear instantly
- All infinite animations disabled (shimmer, pulse, glow)
- Stagger groups become simultaneous

**Implementation:** Use a `MotionContext` or CSS media query `@media (prefers-reduced-motion: reduce)` that sets a `data-reduced-motion` attribute on the root. All animation components check this flag.

---

## Visual Design Tokens Reference

```css
:root {
  /* Backgrounds */
  --bg-primary: #F6F2EC;
  --bg-secondary: #EFE8DE;
  --bg-card: #F6F2EC;
  --bg-hover: #E2D8CC;

  /* Text */
  --text-primary: #1D1D1B;
  --text-secondary: #7A7368;
  --text-on-dark: #F6F2EC;

  /* Interactive */
  --btn-primary: #26231F;
  --btn-primary-hover: #3A3632;
  --btn-destructive: #8B3A3A;

  /* Status */
  --status-amber: #A67C52;
  --status-sage: #4A7C59;
  --status-slate: #7A9EB1;
  --status-warm: #8B7D6B;

  /* Typography */
  --font-heading: 'IvyPresto', serif;
  --font-body: 'Inter', sans-serif;
  --font-editorial: 'Cormorant Garamond', serif;

  /* Layout */
  --sidebar-width: 260px;
  --sidebar-collapsed: 72px;
  --topbar-height: 64px;
  --bottomnav-height: 64px;
  --max-width: 1600px;
  --grid-gutter: 24px;

  /* Shadows */
  --shadow-card: 0 2px 8px rgba(29,29,27,0.04);
  --shadow-card-hover: 0 8px 24px rgba(29,29,27,0.08);
  --shadow-modal: 0 16px 48px rgba(29,29,27,0.16);

  /* Radius */
  --radius-card: 12px;
  --radius-button: 8px;
  --radius-modal: 16px;
}
```

---

## Accessibility Requirements

- All interactive elements must be keyboard navigable (Tab, Enter, Escape)
- Focus indicators: 2px `#26231F` outline + 2px offset
- Color contrast: All text meets WCAG AA (4.5:1 normal, 3:1 large)
- Status is never conveyed by color alone — always paired with text/icon
- Screen reader announcements for dynamic content changes (ARIA live regions)
- Touch targets: 44×44px minimum (48×48px on mobile)
- Form inputs: Associated labels, error messages via `aria-describedby`
- Timeline: `aria-label` on each step, `aria-current="step"` on active step

---

## Performance Budgets

| Metric | Target |
|---|---|
| Time to Interactive | <3s (desktop), <5s (mobile) |
| First Contentful Paint | <1.5s |
| Largest Contentful Paint | <2.5s |
| First Input Delay | <100ms |
| Lighthouse score | ≥90 all categories |
| Bundle size (dashboard) | <200KB JS gzipped |
| Image loading | Lazy load below-fold, responsive srcset |

---

*This document serves as the definitive UI specification for the Historia Perfumery Customer Dashboard. All components, states, and interactions described above are subject to design review and user testing before production deployment.*
