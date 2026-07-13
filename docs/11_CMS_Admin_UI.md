# HISTORIA PERFUMERY — CMS Admin UI Specification

**Brand:** Historia Perfumery | **Platform:** CMS Admin Panel  
**Version:** 1.0-ID | **Last Updated:** July 2026  
**Primary Audience:** Backend Engineers, Frontend Developers, Product Managers, QA

---

## 1. Admin Dashboard Overview

### 1.1 Purpose

The Historia CMS Admin Panel is the operational nerve center of the brand. It is where content is crafted, products are composed, orders are fulfilled, and the health of the business is monitored. Unlike the customer dashboard — which is warm, editorial, and experiential — the admin panel is utilitarian, data-dense, and efficiency-first. It must still carry the brand's visual DNA (warm tones, thoughtful typography) but prioritize throughput and clarity over atmosphere.

The panel serves five distinct admin types, each with tailored views, permissions, and workflows. Every action in the CMS has an audit trail; nothing is destructive without confirmation.

### 1.2 Admin Types & Permissions

| Admin Type | Access Scope | Key Permissions |
|---|---|---|
| **Super Admin** | Full system access | All CRUD, user management, settings, analytics, backups |
| **Content Editor** | Marketing & educational content | Artikel, Halaman, FAQ, Media Library, SEO fields |
| **Perfumer** | Product & formulation | Koleksi, Formula, Bahan Baku, Order quality review |
| **Support Agent** | Customer-facing operations | Pesanan (view/edit status), Pelanggan (view), Pengembalian |
| **Analytics Viewer** | Read-only insights | Dashboard KPIs, Laporan pages, Report export |

**Permission inheritance:** Super Admin inherits all. Each subsequent role has strictly scoped access. API returns 403 for unauthorized actions, and UI hides/greys out inaccessible controls.

### 1.3 Design Principles

1. **Data density is acceptable.** Admin users need information at a glance. Compact tables, dense lists, and informative tooltips are preferred over whitespace-heavy designs.
2. **Actions should be two clicks away.** Never three. Frequently used actions (edit, delete, approve, archive) are directly accessible from list views.
3. **Errors are explainable.** Every validation failure, API error, or permission denial includes a human-readable message and a suggested resolution.
4. **State is preserved.** Filters, sort order, pagination, and sidebar state persist across navigation within a session.
5. **Dark mode optional.** The admin panel respects system preference but defaults to the brand's light theme (`#F6F2EC` base).

---

## 2. Layout Architecture

```
┌──────────────────────────────────────────────────────────┐
│  TOP BAR (64px)                                          │
│  [Collapse ☰] [Historia Admin] [Search...] [🔔][👤 Nama]│
├──────────┬───────────────────────────────────────────────┤
│          │                                               │
│ SIDEBAR  │          CONTENT AREA                         │
│ (240px)  │                                               │
│          │  ┌─────────────────────────────────────────┐  │
│ Ringkasan│  │    BREADCRUMB + PAGE TITLE + ACTIONS   │  │
│ Konten   │  └─────────────────────────────────────────┘  │
│ Produk   │                                               │
│ Pesanan  │  ┌─────────────────────────────────────────┐  │
│ Pelanggan│  │                                         │  │
│ Media    │  │        PRIMARY CONTENT                  │  │
│ Laporan  │  │        (Table / Form / Grid)            │  │
│ Pengaturan│ │                                         │  │
│           │  └─────────────────────────────────────────┘  │
│           │                                               │
│           │  ┌─────────────────────────────────────────┐  │
│           │  │        RIGHT PANEL (optional)           │  │
│           │  │        (Contextual details, preview)    │  │
│           │  └─────────────────────────────────────────┘  │
├──────────┴───────────────────────────────────────────────┤
│  FOOTER (32px): Version number | Environment badge       │
└──────────────────────────────────────────────────────────┘
```

### 2.1 Top Bar

- **Height:** 64px, sticky at top
- **Background:** `#26231F` (dark), `#F6F2EC` text
- **Left:** Hamburger icon to toggle sidebar collapse, "Historia Admin" logo/wordmark
- **Center:** Global search bar (placeholder: "Cari pesanan, pelanggan, produk..."), 400px max-width
- **Right:** Notification bell (with unread badge), admin avatar + dropdown (Profil, Keluar)

### 2.2 Sidebar

- **Width:** 240px expanded, 64px collapsed
- **Background:** `#1D1D1B` (very dark), text `#7A7368` / active `#F6F2EC`
- **Active indicator:** 3px left border, `#F6F2EC`, with subtle glow
- **Sections grouped** with small uppercase labels ("UTAMA", "KELOLA", "SISTEM")
- **Collapse behavior:** Hover on collapsed sidebar reveals a floating secondary sidebar (280px) with full labels

### 2.3 Content Area

- **Padding:** 32px (top), 32px (sides)
- **Background:** `#F6F2EC`
- **Max-width:** 1600px (or full bleed for data tables)
- **Right panel:** Optional overlay panel (420px) for contextual details — slides in from right, pushes main content

### 2.4 Right Panel (Optional)

Used for:
- Previewing content while editing
- Showing user/order details without leaving list view
- Media crop/edit tools
- Formula pyramid preview

**Specs:**
- 420px width
- Slides in with 300ms `ease-out`
- Semi-transparent overlay (`rgba(29,29,27,0.3)`) behind
- Close via X button, Escape key, or clicking overlay

---

## 3. Sidebar Navigation

### 3.1 Full Structure

```
UTAMA
  📊 Ringkasan
KELOLA
  📝 Konten
    └── Artikel
    └── Halaman
    └── FAQ
  🧪 Produk
    └── Koleksi
    └── Formula
    └── Bahan Baku
  📦 Pesanan
  👥 Pelanggan
  🖼️ Media
  📈 Laporan
SISTEM
  ⚙️ Pengaturan
```

### 3.2 Secondary Navigation

Within each section, sub-navigation appears either as tabs below the page title (for 2–4 items) or as a secondary sidebar rail (for 5+ items).

**Tabs pattern:** Used in Konten (Artikel | Halaman | FAQ) and Produk (Koleksi | Formula | Bahan Baku). Active tab has underline + `#26231F` text.

**Secondary rail pattern:** Used in Pengaturan, where 8+ sub-pages exist. Left-aligned list, 200px width, sticky below top bar.

---

## 4. Dashboard Home

### 4.1 KPI Cards

Four cards in a row (12-col grid, 3-col each), each showing a key metric with trend indicator.

| KPI (ID) | KPI (EN) | Format | Trend |
|---|---|---|---|
| **Total Pesanan** | Orders Today | Number + % vs yesterday | Up green `#4A7C59` / Down red `#8B3A3A` |
| **Pendapatan (30h)** | Revenue (30d) | Currency + % vs previous 30d | Up/down arrow |
| **Pengunjung (7h)** | Active Users (7d) | Number + % vs previous 7d | Up/down arrow |
| **Ulasan Baru** | Pending Reviews | Number (link to queue) | — |

**Card Specs:**
- Background: `#F6F2EC`, border: 1px `#E2D8CC`, radius: 12px
- Padding: 20px
- Icon: Left side, 40px, `#EFE8DE` bg circle
- Value: IvyPresto, 36px, `#1D1D1B`
- Label: Inter, 12px, `#7A7368`, uppercase, letter-spacing 0.05em
- Trend: Small text + arrow, 12px

### 4.2 Recent Activity Feed

Located below KPI rows, takes 8 columns (of 12).

**Feed items:**
- Pesanan baru (with customer name + amount)
- Status pesanan berubah (with new status)
- Pelanggan baru mendaftar
- Artikel diterbitkan
- Ulasan masuk
- Formula dibuat

**Format:**
- Timestamp (relative: "2 menit lalu", "1 jam lalu")
- Icon (contextual)
- Description with linked entities
- Color-coded dot: green = positive, amber = pending, blue = informational

### 4.3 Quick Actions

Right column (4 of 12), below KPIs:

| Action (ID) | Action (EN) | CTA |
|---|---|---|
| Buat Artikel | Create Article | **+ Artikel Baru** |
| Tambah Produk | Add Product | **+ Koleksi Baru** |
| Lihat Pesanan Baru | View Pending Orders | **Lihat Antrian →** |
| Buat Laporan | Generate Report | **Ekspor →** |

---

## 5. Content Management

### 5.1 Article List

**Data Table** with the following columns:

| Column (ID) | Column (EN) | Type | Sortable | Filterable |
|---|---|---|---|---|
| Judul | Title | Text + link to edit | ✓ | ✓ |
| Penulis | Author | Text | ✓ | ✓ |
| Status | Status | Badge (Konsep / Terbit / Terjadwal / Diarsipkan) | ✓ | ✓ |
| Kategori | Category | Tag | ✓ | ✓ |
| Tanggal Terbit | Published On | Date | ✓ | Date range filter |
| Dilihat | Views | Number | ✓ | — |
| Tindakan | Actions | Edit / Hapus / Pratinjau | — | — |

**Status Badge Colors (ID):**
- **Konsep (Draft):** `#7A7368` outline
- **Terbit (Published):** `#4A7C59` filled
- **Terjadwal (Scheduled):** `#A67C52` filled
- **Diarsipkan (Archived):** `#8B3A3A` outline

**Bulk Actions:** Select checkboxes → top bar shows: Terbitkan, Arsipkan, Hapus (with count).

**Pagination:** 25 / 50 / 100 per page, page number selector.

### 5.2 Article Editor

**Layout:** Two-column — main content (8 cols) + sidebar (4 cols).

**Main Content:**
- **Judul:** Text input, IvyPresto preview, character count, slug auto-generated
- **Subjudul:** Text input, optional
- **Gambar Unggulan:** Upload / Media Library picker, with focal point selector
- **Body:** Rich text editor (Tiptap or Slate-based):
  - Toolbar: H2, H3, bold, italic, blockquote, bullet list, numbered list, link, image embed, horizontal rule
  - Character count at bottom
  - Auto-save indicator ("Tersimpan" / "Menyimpan..." / "Perubahan belum disimpan")
- **Kutipan:** Textarea, max 300 chars, used for meta descriptions and cards

**Sidebar:**
- **Status:** Dropdown (Konsep / Terbit / Terjadwal)
- **Tanggal Terbit:** Date picker (shown when Terjadwal)
- **Kategori:** Multi-select tags
- **Tag:** Free-form input, comma separated, auto-suggest existing tags
- **SEO:**
  - Meta title (preview: how it appears in SERP)
  - Meta description (preview: how it appears in SERP)
  - Slug (editable, auto-validated for uniqueness)
  - Canonical URL (optional)
- **Penulis:** Dropdown (pre-selected as current user)
- **Visibilitas:** Publik / Dilindungi password / Konsep

**Auto-Save:** Every 30 seconds if changes detected. Saving indicator in top bar. "Terakhir disimpan: 2 menit lalu."

### 5.3 Page Builder

For static pages (Tentang Kami, FAQ, Pengiriman, etc.):

**Section Ordering:** Drag-and-drop reorderable list of sections:

| Section Type | Content |
|---|---|
| Hero | Image, headline, subtext, CTA |
| Text Block | Rich text editor |
| Image Grid | 2–4 image layout with captions |
| Accordion | Q&A pairs |
| Card Grid | 3-column card layout |
| CTA Banner | Background image + text + button |
| Newsletter Signup | Embedded form |

Each section has: Expand/collapse, drag handle, duplicate, delete, visibility toggle.

---

## 6. Product Management

### 6.1 Collection Manager

**Collection List View:**
- Card grid (4-col), each card shows: Collection image, name, product count, status (Active / Tersembunyi / Diarsipkan)
- Sort: Nama, Tanggal dibuat, Jumlah produk
- Filter: Status

**Create/Edit Collection:**
- **Nama:** Text input
- **Slug:** Auto-generated, editable
- **Deskripsi:** Rich text
- **Gambar Unggulan:** Upload / library
- **Gambar Banner:** Optional, wider aspect ratio (1200×400)
- **Produk:** Searchable multi-select to assign formulas to this collection
- **Tag Musiman:** Semi / Panas / Gugur / Dingin / Signature / Limited Edition
- **Status:** Aktif / Tersembunyi / Diarsipkan
- **SEO fields:** Meta title, meta description

### 6.2 Formula Manager

**Formula List View:**
- Data table: Nama, Keluarga olfaktif, Konsentrasi, Harga (range), Status, Tanggal dibuat, Tindakan
- Filter by family, concentration, status

**Formula Editor (detailed, this is the perfumer's primary tool):**

**Left Panel (6 cols) — Detail Formula:**
- **Nama:** Text input
- **Konsentrasi:** Extrait / EDP / EDT radio
- **Keluarga Olfaktif:** Dropdown (Floral, Woody, Oriental, Fresh, Gourmand, Green, Citrus)
- **Ringkasan Cerita:** Textarea (max 500 chars) — the narrative that accompanies this fragrance
- **Harga per ukuran:** 30ml / 50ml / 100ml — each with editable price in Rp
- **Status:** Konsep / Aktif / Dihentikan
- **Catatan Rasa:** Optional AI note about this formula (edited by perfumer)

**Right Panel (6 cols) — Note Pyramid Editor:**

Three sections (Top / Heart / Base), each is a droppable zone:

```
┌─ TOP NOTES ─────────────────────────────────┐
│ [Bergamot] [Pink Pepper] [Grapefruit]  [+Add]│
│ Intensity: ●●●●○○○○○○                         │
├─ HEART NOTES ───────────────────────────────┤
│ [Iris] [Leather] [Rose]             [+Add]   │
│ Intensity: ●●●●●●●○○○                         │
├─ BASE NOTES ────────────────────────────────┤
│ [Amber] [Vanilla] [Oud]            [+Add]    │
│ Intensity: ●●●●●●●●●○                         │
└─────────────────────────────────────────────┘
```

- Each note is a draggable pill (can reorder within section)
- Intensity slider per note (1–10)
- Percentage breakdown auto-calculated (must total 100%)
- "Tambah Notes" opens ingredient selector modal

**Ingredient Selector Modal:**
- Search bar with autocomplete
- Filter by category (Citrus, Floral, Spice, Wood, Resin, Animalic, Synthetic)
- Each result shows: name, description, olfactive profile, IFRA restrictions (if any)
- Selected notes show as tags at the top
- "Tambahkan" button

### 6.3 Bahan Baku (Ingredient Database)

**Data Table:**
- Nama, CAS number, Kategori, Asal (Alami / Sintetis / Isolat), IFRA restricted (Ya/Tidak), Stok level, Tindakan

**Ingredient Detail (right panel or full page):**
- Nama + CAS number
- Kategori
- Profil olfaktif (text description, 2–3 sentences)
- Karakter aroma (dropdowns: Top/Middle/Base, Intensity 1–10, Longevity 1–10)
- Data keamanan: IFRA category restrictions, max usage %, allergens list
- Sumber: Origin, supplier, sustainability rating
- Stok: Current level (ml), reorder threshold, supplier contact
- Digunakan di: List of formulas containing this ingredient (linked)

---

## 7. Order Management

### 7.1 Daftar Pesanan (Order List)

**Data Table Columns:**

| Column (ID) | Column (EN) | Type | Sortable | Filterable |
|---|---|---|---|---|
| ID Pesanan | Order ID | Link to detail | ✓ | ✓ |
| Pelanggan | Customer | Name + email | ✓ | ✓ |
| Tanggal | Date | Date/time | ✓ | Date range |
| Item | Items | Count | ✓ | — |
| Total | Total | Currency | ✓ | Min/max |
| Status | Status | Color badge | ✓ | Multi-select |
| Pembayaran | Payment | Badge (Lunas/Tertunda/Dikembalikan) | ✓ | ✓ |

**Filters (above table, collapsible):**
- **Status:** Multi-select checkboxes (Diproses, Sedang Dirakit, Maturasi, QC, Dalam Pengiriman, Telah Tiba, Dibatalkan, Dikembalikan)
- **Rentang tanggal:** Start date – End date picker
- **Rentang jumlah:** Min – Max input
- **Status pembayaran:** Lunas / Tertunda / Dikembalikan
- **Cari pelanggan:** Free text (matches name, email, order ID)

**Bulk Actions:** Selected orders → Update Status, Generate Invoices, Export CSV.

### 7.2 Order Detail

**Layout:** Three sections in a single scrollable page.

**Section 1 — Ringkasan Pesanan (top card):**
- ID Pesanan, date, status badge
- Info pelanggan: Nama, email, telepon
- Alamat pengiriman
- Alamat penagihan (expandable)
- Metode pembayaran + status
- Subtotal, ongkir, pajak (PPN 11%), total

**Section 2 — Items (table):**
- Formula name + link to formula detail
- Ukuran (30/50/100ml)
- Quantity
- Harga satuan
- Total per item
- Personalisasi (teks ukiran, if any)

**Section 3 — Timeline Pesanan:**
Same timeline design as customer dashboard (Section 7.1 of the customer spec), but with admin additions:
- "Perbarui Status" button at the bottom (dropdown of available next statuses)
- Catatan internal: "Catatan internal tentang pesanan ini" (visible only to admins)
- "Kirim email pembaruan status" checkbox when changing status

### 7.3 Pengembalian (Refund / Return Workflow)

1. Support agent clicks "Refund" button in order detail
2. Modal opens:
   - **Tipe pengembalian:** Penuh / Sebagian
   - **Jumlah:** Pre-filled with order total (editable for partial)
   - **Alasan:** Dropdown (Rusak, Barang salah, Berubah pikiran, Masalah kualitas, Lainnya)
   - **Catatan:** Internal note (required)
   - **Restok inventaris:** Toggle (auto-restocks ingredients if returned item is resellable)
3. Confirmation: "Proses pengembalian dana Rp XX?" with warning about non-reversible action
4. Success: Refund processed, email sent to customer, order status updated to "Dikembalikan", audit log entry created

### 7.4 Invoice Generation

- "Invoice" button in order detail
- Generates PDF: Order header, items table, total breakdown, footer with brand info
- Auto-sent to customer on order confirmation
- Manual send available from admin
- Invoice stored in Media Library under `/invoices/YYYY/MM/HIST-XXXX.pdf`

---

## 8. Manajemen Pelanggan

### 8.1 Daftar Pelanggan

**Data Table Columns:**
- Avatar + Nama, Email, Role (Pelanggan / Support / Content Editor / Perfumer / Admin), Status (Aktif / Ditangguhkan / Tidak Aktif), Tanggal daftar, Terakhir login, Total pesanan, Total cerita, Tindakan

**Filters:**
- Role (multi-select)
- Status (Aktif / Ditangguhkan / Tidak Aktif)
- Rentang tanggal pendaftaran
- Pernah memesan (Ya/Tidak toggle)

### 8.2 Detail Pelanggan

**Layout:** Tabbed interface within a right panel or dedicated page.

| Tab (ID) | Tab (EN) | Content |
|---|---|---|
| **Profil** | Profile | Avatar, name, email, phone, addresses with Indonesian format, preferences, account created, last login |
| **Cerita** | Stories | Mini-list of user's stories with Rasa (title, date, completion %, link to view) |
| **Pesanan** | Orders | Mini-list of user's orders (ID, date, total, status, link to order detail) |
| **Aktivitas** | Activity Log | Chronological list of admin-relevant events (password changes, address changes, account status changes) |

### 8.3 Role Assignment

- Available only to Super Admin
- Dropdown in user detail header: "Role: [Current Role] ▼"
- Change triggers confirmation modal: "Ubah peran [Nama] dari [Lama] ke [Baru]?"
- Audit log entry created
- If demoting, check for any pending actions that require higher permissions (prompt to reassign)

### 8.4 Suspension Workflow

1. "Tangguhkan" button in user detail
2. Modal:
   - **Alasan:** Required textarea
   - **Durasi:** Tidak terbatas / 7 hari / 30 hari / Custom date picker
   - **Beri tahu pengguna:** Toggle (sends email)
   - **Batalkan pesanan tertunda:** Toggle
3. Confirmation: "Tangguhkan [Nama]?" with reason summary
4. Post-suspension: User cannot log in, sees "Akun ditangguhkan" message with support contact
5. Reactivation: "Aktifkan kembali" button, requires reason

---

## 9. Media Library

### 9.1 Grid / List View

**Default view:** Grid (thumbnails), toggleable to list (table with filename, dimensions, file size, upload date, alt text, usage count).

**Thumbnails:** 200×200px crop, lazy-loaded. Videos show play icon overlay. Documents show type icon.

### 9.2 Upload (Drag-and-Drop)

- Full-page dropzone when dragging files over the viewport
- Dropzone shows: "Seret file ke sini untuk unggah" + supported formats (jpg, png, webp, svg, gif, mp4, pdf)
- Multiple file upload supported
- Progress bar per file
- On completion: Toast "X file berhasil diunggah. Tambahkan teks alt?"
- Auto-triggers the alt text editor for new images

### 9.3 Crop / Edit

**Right panel (420px)** opens when clicking an image:

- **Preview:** 1:1, 4:3, 16:9 aspect ratio toggles
- **Crop tool:** Drag handles on preview, aspect ratio lock
- **Adjust:** Brightness, contrast, saturation sliders (basic)
- **Apply:** "Simpan" button creates a new version (does not overwrite original)
- **Undo:** "Kembalikan ke aslinya" button

### 9.4 Alt Text

- Field in right panel: "Teks alt" textarea (recommended: 125 chars max)
- "Gambar dekoratif" checkbox (marks as `alt=""`)
- Auto-suggest alt text via AI (optional, based on image analysis)

### 9.5 Usage Tracking

- Right panel section: "Digunakan di X halaman"
- List of linked pages/articles with direct links
- "Tidak terpakai" badge if usage count = 0 (helps identify orphaned media)
- Warning when deleting an image that is in use: "Gambar ini digunakan di 3 halaman. Gambar akan dihapus dari semua halaman tersebut."

---

## 10. Laporan (Analytics)

### 10.1 Traffic Overview

**KPIs row:**
- Sesi (30h), Pageview, Pengunjung unik, Bounce rate, Rata-rata durasi sesi

**Charts:**
- **Sesi dari waktu ke waktu:** Line chart, 30-day view, with 7-day comparison overlay. Interactive tooltip on hover.
- **Sumber traffic:** Donut chart (Organic, Direct, Social, Referral, Email, Paid)
- **Halaman teratas:** Bar chart (page path + view count)

### 10.2 Conversion Funnel

Four-step funnel visualization:

```
Kunjungan → Mulai Cerita → Buat Formula → Pembelian
100%        34%            18%             7%
```

- Each step shows count + percentage drop
- Hover reveals absolute numbers
- Timeframe selector: 7h / 30h / 90h / Kustom
- Segment filter: Sumber traffic, Tipe perangkat

### 10.3 Formula Populer

- Sortable table: Nama formula, kali dipesan, pendapatan, rating rata-rata, tren (naik/turun/stabil)
- Toggle: "Berdasarkan volume" or "Berdasarkan pendapatan"
- Top 10 bar chart visualization

### 10.4 Artikel Populer

- Table: Judul artikel, dilihat, rata-rata waktu baca, conversion rate (pembaca yang membuat cerita), tren
- Sort by any column

### 10.5 Ekspor Laporan

- "Ekspor" button in each analytics section
- Formats: CSV, XLSX, PDF
- Date range selector
- Laporan terjadwal: "Kirim laporan ini mingguan" (email to admin) — configurable in Pengaturan
- Tipe laporan: Laporan bisnis lengkap, Ringkasan pesanan, Laporan traffic, Performa formula

---

## 11. Pengaturan (Settings)

### 11.1 Pengaturan Toko

- **Nama toko:** "Historia Perfumery"
- **Tagline:** Text input
- **Logo:** Upload (light + dark version)
- **Favicon:** Upload
- **Tautan sosial:** Instagram, TikTok, Twitter/X, Pinterest, YouTube, WhatsApp — URL inputs
- **Kode kustom:** Header/footer injected scripts (Google Analytics, Meta Pixel, etc.) — textareas with warning
- **Bahasa utama:** Bahasa Indonesia (default), English (secondary toggle)

### 11.2 Template Email

**Template list:** Table of template name, subject line, last modified, status (Aktif / Tidak Aktif).

**Template editor:**
- Subjek: Text input (with variable support: `{{nama_pelanggan}}`, `{{id_pesanan}}`, etc.)
- Teks pratinjau: Text input
- Body: Rich text editor with variable insertion dropdown
- Variables panel (right side): List of available variables with copy-to-clipboard
- Test send: "Kirim uji coba ke [email]" button
- Templates: Konfirmasi pesanan, Update pengiriman, Konfirmasi terkirim, Reset password, Email selamat datang, Reward referral, Favorit tersedia, Penangguhan akun, Refund diproses

### 11.3 Pengiriman (Shipping Configuration)

- **Zona pengiriman:** Table (Nama zona, Wilayah, Tarif dasar, Minimal gratis ongkir, Estimasi waktu kirim)
- **Kurir:** JNE (REG/OKE/YES), J&T Express, Sicepat (REG/BEST/Express), GoSend (Same Day), GrabExpress (Same Day)
- **Tarif standar:** Rp 15.000 – Rp 30.000
- **Tarif ekspres:** Rp 35.000 – Rp 70.000
- **Same day:** Rp 50.000 – Rp 100.000
- **Gratis ongkir:** Banner "Gratis Ongkir untuk pembelian Rp 150.000+"
- **Estimasi:** "Estimasi 3-7 hari"
- **Format nomor resi:** JNE (JNxxxxxxxxxxx), J&T (JPxxxxxxxxxxx)
- **Add zone:** Modal with city/kabupaten multi-select, rate input, threshold input
- **Flat rate / Calculated:** Toggle between flat rate per zone and carrier-calculated rates (if carrier API integration exists)

### 11.4 Pembayaran (Payment Configuration)

- **Payment gateways:** Midtrans (primary), Xendit (secondary) — status indicator (Terhubung / Terputus)
- **Metode pembayaran:**
  - QRIS (QR code)
  - E-Wallet (GoPay, OVO, Dana, ShopeePay, LinkAja)
  - Virtual Account (BCA, Mandiri, BNI, BRI)
  - Kartu Kredit
  - Bank Transfer
  - Convenience Store (Alfamart, Indomaret)
  - Cicilan: GoPay Later, Kredivo, Akulaku (3/6/12 bulan)
- **Mata uang:** IDR (Rupiah) — default
- **Format harga:** Rp 1.000.000 (period as thousand separator, no decimals)
- **PPN:** 11% (default), toggle for tax-inclusive / tax-exclusive pricing
- **Mode uji coba:** Toggle to switch between live and test API keys (Midtrans/Xendit sandbox)

### 11.5 SEO Defaults

- **Default meta title:** Template with variables (`{{judul_halaman}} | Historia Perfumery`)
- **Default meta description:** Textarea
- **Default OG image:** Upload
- **Robots.txt:** Editable textarea
- **Sitemap:** "Generate sitemap" button + last generated timestamp

### 11.6 Backup / Restore

- **Automatic backups:** Frequency selector (Harian / Mingguan / Manual only), last backup timestamp
- **Manual backup:** "Buat Cadangan Sekarang" button
- **Backup list:** Table (Tanggal, Ukuran, Type: Full / Content-only, Download button)
- **Restore:** "Pulihkan" button for each backup → confirmation modal: "Ini akan mengganti semua data saat ini. Tidak dapat dibatalkan. Yakin?" → "Ketik RESTORE untuk konfirmasi"

### 11.7 Pajak (Tax Configuration)

- **PPN:** 11% (default rate for Indonesia)
- **NPWP:** Optional field for business customers
- **Tax-inclusive / Tax-exclusive:** Toggle
- **Laporan PPN:** Export report for tax period

---

## 12. Data Tables

### 12.1 Core Table Behaviors

All data tables across the CMS share a common component with these behaviors:

| Feature | Implementation |
|---|---|
| **Sorting** | Click column header → toggle asc/desc/off. Active sort: arrow indicator in header |
| **Filtering** | Filter bar above table. Each filter is a dropdown/datepicker/input. Active filters shown as chips |
| **Search** | Text input above table, searches across visible columns. 300ms debounce |
| **Pagination** | Bottom of table: "Menampilkan 1–25 dari 142" + page buttons + per-page selector (25/50/100) |
| **Column customization** | Gear icon → dropdown with checkbox list of visible/hidden columns. Preference saved to localStorage |
| **Bulk actions** | Checkbox column (select all checkbox in header). Selected count shown in floating bar: "3 terpilih" + action buttons |
| **Row actions** | Last column: ellipsis menu → Edit, Duplikat, Hapus, other context-dependent actions |
| **Inline editing** | Double-click on certain cells (status, name) → inline input. Save on Enter or blur, cancel on Escape |
| **Row expansion** | Click row → expandable section below with additional details (no full-page navigation) |
| **Export** | "Ekspor" button → CSV download of current filtered/sorted view |

---

## 13. Form Patterns

### 13.1 Create/Edit Forms

Standardized form structure across all entities:

```
┌──────────────────────────────────────────────────────┐
│  [Header: "Buat [Entitas] Baru" / "Edit [Entitas]"]   │
│                                                       │
│  ┌─── MAIN CONTENT ──────────────────────────┐ ┌──┐  │
│  │  Field 1 (input)                           │ │ S│  │
│  │  Field 2 (textarea)                        │ │ I│  │
│  │  Field 3 (dropdown)                        │ │ D│  │
│  │  Field 4 (multi-select)                    │ │ E│  │
│  │  ...                                       │ │ B│  │
│  └────────────────────────────────────────────┘ │ A│  │
│                                                 │ R│  │
│  [Batal]  [Simpan Konsep]  [Terbitkan]         └──┘  │
└──────────────────────────────────────────────────────┘
```

**Validation rules:**
- Required fields marked with asterisk + red border on error
- Error messages appear below field: "Field ini wajib diisi" / "Format tidak valid"
- Real-time validation on blur (not on keystroke, to avoid annoyance)
- Form-level validation on submit: scrolls to first error, highlights all errors

### 13.2 Auto-Save

- Trigger: 30 seconds after last change, or on navigation away
- Indicator: "Menyimpan..." → "Tersimpan" → "Terakhir disimpan 2 menit lalu"
- Drafts stored in backend; user can leave and return
- Auto-save does not change publication status

### 13.3 Draft Management

- "Simpan Konsep" button always available alongside "Terbitkan"
- Drafts are visible only to admins with edit permission
- Drafts listed in the entity list view with "Konsep" badge
- "Buang konsep" action available (reverts to last published version, or deletes if no published version exists)

### 13.4 Form Wizards

Used for multi-step creation flows (e.g., Formula creation):

| Step | Content |
|---|---|
| Step 1: Info Dasar | Name, concentration, family, price |
| Step 2: Pyramid Notes | Top/heart/base note editor (Section 6.2) |
| Step 3: Cerita | Summary text, Rasa's note, inspiration image |
| Step 4: Tinjauan | All field preview, publish toggle |

**Wizard navigation:**
- Step indicator at top: 1 ●──●──●──● 4 (filled circles completed, current highlighted, empty for future)
- "Kembali" and "Lanjut" buttons
- "Simpan Konsep" available at any step
- Validation per step before allowing "Lanjut"

---

## 14. Notification System

### 14.1 In-App Notifications

**Bell icon** in top bar, with unread count badge.

**Notification Drawer:** Opens as a dropdown (400×500px max):
- Grouped by "Hari Ini", "Minggu Ini", "Sebelumnya"
- Each item: Icon, title, brief description, timestamp, read/unread dot
- "Tandai semua sudah dibaca" link at top
- Click notification → navigates to relevant entity

**Notification Types:**

| Type (ID) | Type (EN) | Icon | Trigger |
|---|---|---|---|
| Pesanan Baru | New Order | 📦 | Customer places order |
| Status Pesanan | Order Status | 🔄 | Admin or system changes order status |
| Ulasan Baru | Review Pending | ⭐ | Customer submits review (needs approval) |
| Stok Menipis | Low Stock | ⚠️ | Ingredient stock below threshold |
| Pengguna Baru | New User | 👤 | New customer registration |
| Cadangan Selesai | Backup Complete | ✅ | Scheduled backup finishes |
| Pembayaran Gagal | Failed Payment | ❌ | Payment processing failure |

### 14.2 Email Alerts

Sent for certain events (configurable in Settings → Email Templates):

| Event (ID) | Event (EN) | Recipient | Delay |
|---|---|---|---|
| Pesanan baru masuk | New order placed | Support team | Immediate |
| Pesanan perlu QC | Order requires QC | Perfumer | Immediate |
| Peringatan stok menipis | Low stock alert | Inventory manager | Daily digest |
| Cadangan gagal | Backup failure | Super admin | Immediate |
| Pengguna baru mendaftar | New user registered | Marketing | Weekly digest |
| Refund diproses | Refund processed | Finance | Immediate |

---

## 15. Loading / Empty / Error States

### 15.1 Loading States

| Scenario | Pattern |
|---|---|
| **Page initial load** | Skeleton layout: header placeholder + 3 KPI skeleton cards + table skeleton (5 rows) |
| **Table loading** | Skeleton rows with shimmer. Existing rows replaced entirely (no flash of stale data) |
| **Form loading** | Skeleton fields matching form structure. Fields enabled once data arrives |
| **Chart loading** | Animated placeholder chart (grey line oscillating gently) |
| **Image upload** | Progress bar per file, thumbnail with percentage overlay |
| **Bulk action** | Overlay spinner on affected rows, "Memperbarui X item..." text |

**Shimmer animation:** Linear gradient sweep at 1.5s intervals. Base color `#EFE8DE`, highlight `#F6F2EC`.

### 15.2 Empty States

| Entity | Empty State |
|---|---|
| **Artikel** | "Belum ada artikel. Buat artikel pertamamu untuk mulai berbagi cerita dengan audiens." + "Buat Artikel" button |
| **Pesanan** | "Tidak ada pesanan yang cocok dengan filter." or "Belum ada pesanan." (if truly empty) |
| **Pelanggan** | "Tidak ada pelanggan ditemukan." |
| **Media** | "Pustaka media kosong. Unggah gambar, video, dan dokumen di sini." + "Unggah" button |
| **Formula** | "Belum ada formula. Kunjungi database bahan baku untuk mulai menyusun." + "Buat Formula" |
| **Pencarian** | "Tidak ada hasil untuk '[query]'. Coba kata kunci lain." |
| **Laporan** | "Belum cukup data. Periksa kembali setelah minggu pertama pesanan." |

### 15.3 Error States

| Scenario | Pattern | Recovery |
|---|---|---|
| **API failure (500)** | Centered card: Error icon + "Terjadi kesalahan" + "Server mengalami kendala. Silakan coba lagi." + "Coba Lagi" button | Retry button re-fetches |
| **Network offline** | Persistent banner at top of page: "Kamu offline. Perubahan mungkin tidak tersimpan." | Auto-dismiss on reconnect |
| **Permission denied (403)** | Toast: "Kamu tidak memiliki izin untuk melakukan tindakan ini." + redirect to previous page | Redirect |
| **Validation error** | Inline errors on form fields + scroll-to-first-error | User corrects fields |
| **Delete conflict** | "Tidak dapat menghapus: [Entitas] ini dirujuk oleh [N] item lain." + list of references | User must remove references first |
| **File too large** | Toast: "File melebihi batas unggah 10MB." | User selects smaller file |
| **Rate limited** | Toast: "Terlalu banyak permintaan. Harap tunggu." | Auto-retry after cooldown |

---

## 16. Mobile Responsive

### 16.1 Reduced Sidebar

- Viewport <1024px: Sidebar collapses to icon-only rail (64px)
- Viewport <768px: Sidebar hidden, accessible via hamburger in top bar
- Hamburger opens a full-width overlay drawer (slide from left, 300ms)

### 16.2 Stack Layouts

| Desktop | Mobile |
|---|---|
| 3-column KPI row | Single column, cards stack vertically |
| 2-column form (content + sidebar) | Single column, sidebar fields moved below content |
| Data table | Horizontal scroll within table container, sticky first column |
| Card grid (4-col) | Single column cards |
| Right panel (overlay) | Full-screen overlay (no sidebar gap) |

### 16.3 Touch-Friendly Targets

- All interactive elements: minimum 48×48px (up from 44px on desktop)
- Form inputs: Increased padding, larger font (16px minimum to prevent iOS zoom)
- Dropdowns: Native `<select>` on mobile (better UX than custom dropdowns)
- Swipe gestures:
  - Swipe right on table row → reveal action buttons
  - Swipe left on right panel → close
  - Swipe down on notification drawer → close
- Bottom-anchored action bars for forms (Batal | Simpan) instead of top-right buttons

---

## Visual Design Tokens

```css
:root {
  /* Same brand palette as customer dashboard */
  --bg-primary: #F6F2EC;
  --bg-secondary: #EFE8DE;
  --bg-hover: #E2D8CC;

  --text-primary: #1D1D1B;
  --text-secondary: #7A7368;
  --text-on-dark: #F6F2EC;

  --btn-primary: #26231F;
  --btn-primary-hover: #3A3632;
  --btn-destructive: #8B3A3A;
  --btn-success: #4A7C59;

  --status-amber: #A67C52;
  --status-sage: #4A7C59;
  --status-slate: #7A9EB1;
  --status-red: #8B3A3A;

  /* Admin-specific */
  --sidebar-bg: #1D1D1B;
  --sidebar-text: #7A7368;
  --sidebar-active: #F6F2EC;
  --topbar-bg: #26231F;
  --topbar-text: #F6F2EC;

  /* Typography */
  --font-heading: 'IvyPresto', serif;
  --font-body: 'Inter', sans-serif;
  --font-editorial: 'Cormorant Garamond', serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Layout */
  --sidebar-width: 240px;
  --sidebar-collapsed: 64px;
  --topbar-height: 64px;
  --max-width: 1600px;
  --grid-gutter: 24px;

  /* Shadows */
  --shadow-card: 0 2px 8px rgba(29,29,27,0.04);
  --shadow-dropdown: 0 8px 24px rgba(29,29,27,0.12);
  --shadow-modal: 0 16px 48px rgba(29,29,27,0.18);

  /* Radius */
  --radius-card: 12px;
  --radius-button: 8px;
  --radius-input: 6px;
}
```

---

## Accessibility Requirements

- All admin functionality must be operable via keyboard alone
- Focus management: When modals open, focus traps inside; when they close, focus returns to trigger
- Data tables: Proper `<th>` scope, `aria-sort` on sortable columns, `aria-label` on action buttons
- Form validation errors: Announced via `aria-live="polite"` region
- Color contrast meets WCAG AA at minimum (AAA preferred for form labels and error text)
- Status changes (order status, publish state) announced via live region
- All icons have `aria-hidden="true"` + text equivalents for screen readers
- Charts: Data tables as fallback for screen readers (not just visual chart)
- Focus order follows logical reading order (left to right, top to bottom)

---

## Performance & Security

| Requirement | Standard |
|---|---|
| API response time (p95) | <500ms for list views, <200ms for single entity |
| Page load (admin) | <3s TTI |
| Session timeout | 4 hours inactivity, 30min warning |
| Audit log retention | 2 years |
| Password policy | Min 12 chars, 1 uppercase, 1 number, 1 special |
| 2FA | Required for all admin accounts |
| IP whitelisting | Optional, configurable in Settings |
| Data encryption | AES-256 at rest, TLS 1.3 in transit |
| File upload scan | Virus scan on all uploads, max 10MB per file |

---

## Appendix: API Integration Notes

All CMS views consume a RESTful API (or GraphQL where beneficial) with the following conventions:
- Pagination: `?page=1&per_page=25` → response includes `total`, `page`, `per_page`, `data`
- Filters: `?filters[status]=active&filters[kategori]=floral`
- Sort: `?sort=-created_at` (descending), `?sort=name` (ascending)
- Batch: `POST /api/v1/articles/batch` with `{ action: "publish", ids: [1,2,3] }`
- Errors: Consistent `{ error: { code: "VALIDATION_ERROR", message: "...", details: [...] } }`

---

*This document serves as the definitive UI specification for the Historia Perfumery CMS Admin Panel. All views, workflows, and interactions described above are subject to design review, security audit, and user acceptance testing before production deployment.*
