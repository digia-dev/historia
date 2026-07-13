# [014] - Customer Dashboard

## Overview
Build the authenticated customer dashboard with order history, profile management, address book, saved formulas, wishlist, notifications, and review submission.

## Objective
Create a comprehensive self-service portal where customers can track orders, manage their perfume formulas, write reviews, and control account settings — all with Bahasa Indonesia interface.

## Requirements
- [ ] Dashboard layout: sidebar navigation (Ringkasan, Pesanan Saya, Profil Saya, Alamat Saya, Formula Saya, Wishlist, Ulasan Saya, Notifikasi, Pengaturan)
- [ ] Ringkasan (Overview): KPI cards (total pesanan, wishlist count, formula tersimpan, ulasan), recent orders table (last 5), quick action buttons
- [ ] Pesanan Saya (Orders): table (order number, date, status badge, total, payment status), click to expand order detail with items, shipping info, timeline, payment status
- [ ] Order status display: badge with color per status (Pending dibayar, Diproses, Dikirim, Selesai, Dibatalkan), timeline showing each status change with date
- [ ] Profil Saya (Profile): view/edit nama_lengkap, email (verified badge), nomor telepon, tanggal lahir, jenis kelamin, foto profil
- [ ] Alamat Saya (Addresses): list of saved addresses with set-as-default, edit, delete. Add new address form with province/city dropdown
- [ ] Formula Saya (My Formulas): saved AI Perfumer formulas, each showing name, ingredients preview, date created, "Pesan Lagi" and "Edit" buttons
- [ ] Wishlist: grid of wishlist items (product image, name, price, in-stock indicator, "Tambah ke Keranjang" button, remove button)
- [ ] Ulasan Saya (My Reviews): list of submitted reviews with product image, rating, review text, date, edit/delete options
- [ ] Notifikasi (Notifications): notification list with read/unread state, mark as read, clear all, category filter (pesanan, promo, sistem)
- [ ] Pengaturan (Settings): notification preferences toggles (email notif, WhatsApp notif, promo updates), language preference (Indonesia/English), delete account
- [ ] Empty states for each section: "Belum ada pesanan", "Belum ada formula tersimpan", "Wishlist masih kosong"
- [ ] All text in Bahasa Indonesia with proper formatting

## Dependencies
- [ ] DEP-004: Authentication (user must be logged in)
- [ ] DEP-005: Global component library (Table, Card, Badge, FormField, Modal, Button)
- [ ] DEP-007: Product catalog (wishlist product display)
- [ ] DEP-010: AI Perfumer formulas (saved formulas display)

## Source Documents
- `C:\Historia\docs\06_UX_Flow.md` - Dashboard navigation flow
- `C:\Historia\docs\10_Customer_Dashboard_UI.md` - Complete dashboard UI specification

## Files to Create
- `frontend/src/app/(dashboard)/dashboard/layout.tsx` - Dashboard sidebar layout
- `frontend/src/app/(dashboard)/dashboard/page.tsx` - Overview page
- `frontend/src/app/(dashboard)/dashboard/pesanan/page.tsx` - Orders list
- `frontend/src/app/(dashboard)/dashboard/pesanan/[id]/page.tsx` - Order detail
- `frontend/src/app/(dashboard)/dashboard/profil/page.tsx` - Profile edit
- `frontend/src/app/(dashboard)/dashboard/alamat/page.tsx` - Address book
- `frontend/src/app/(dashboard)/dashboard/formula/page.tsx` - Saved formulas
- `frontend/src/app/(dashboard)/dashboard/wishlist/page.tsx` - Wishlist
- `frontend/src/app/(dashboard)/dashboard/ulasan/page.tsx` - Reviews
- `frontend/src/app/(dashboard)/dashboard/notifikasi/page.tsx` - Notifications
- `frontend/src/app/(dashboard)/dashboard/pengaturan/page.tsx` - Settings
- `frontend/src/components/organisms/dashboard/OrderTimeline.tsx` - Status timeline
- `frontend/src/components/organisms/dashboard/NotificationList.tsx` - Notifications
- `frontend/src/components/organisms/dashboard/AddressBook.tsx` - Address management
- `frontend/src/hooks/useDashboard.ts` - Dashboard data fetching hooks
- `backend/src/presentation/routes/dashboardRoutes.ts` - Dashboard API routes
- `backend/src/application/services/DashboardService.ts` - Dashboard business logic

## Database Changes
None (uses existing tables)

## API Endpoints
- `GET /api/dashboard/summary` - Overview KPI data
- `GET /api/dashboard/orders` - Order list
- `GET /api/dashboard/orders/:id` - Order detail with timeline
- `GET /api/dashboard/profile` - Get profile
- `PUT /api/dashboard/profile` - Update profile
- `GET /api/dashboard/addresses` - Address list
- `POST /api/dashboard/addresses` - Add address
- `PUT /api/dashboard/addresses/:id` - Update address
- `DELETE /api/dashboard/addresses/:id` - Delete address
- `GET /api/dashboard/formulas` - Saved formulas
- `GET /api/dashboard/wishlist` - Wishlist items
- `POST /api/dashboard/wishlist` - Add to wishlist
- `DELETE /api/dashboard/wishlist/:id` - Remove from wishlist
- `GET /api/dashboard/reviews` - My reviews
- `POST /api/dashboard/reviews` - Submit review
- `PUT /api/dashboard/reviews/:id` - Edit review
- `GET /api/dashboard/notifications` - Notification list
- `PUT /api/dashboard/notifications/:id/read` - Mark as read
- `PUT /api/dashboard/notifications/read-all` - Mark all as read

### Frontend Components
DashboardOverview with KPI cards, OrderList with expandable rows, OrderTimeline component, ProfileForm, AddressBook with CRUD, FormulaList with cards, WishlistGrid, ReviewList with edit, NotificationList with filters, SettingsForm with notification toggles

### Backend Services
- DashboardService: Aggregated dashboard data
- OrderQueryService: Order history and detail
- AddressService: Address CRUD
- NotificationService: Notification list and read status

### Tests Required
- Unit: Test profile validation (email, phone +62, date format)
- Unit: Test notification read/unread state management
- Integration: Test order history with status filters
- Integration: Test address CRUD with Indonesian province validation
- E2E: Dashboard overview -> view orders -> update profile -> manage addresses flow

### Acceptance Criteria
1. Dashboard overview shows correct KPI data
2. Order table is sortable by status and date
3. Order detail shows complete timeline with status changes
4. Profile form validates and saves changes
5. Address book supports add/edit/delete/set-default
6. Saved formulas display with reorder button
7. Wishlist add/remove updates in real-time
8. Notifications show read/unread state with bulk mark-read
9. Settings save notification preferences
10. All text in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
