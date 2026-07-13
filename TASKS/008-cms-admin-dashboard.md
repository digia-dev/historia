# [008] - CMS Admin Dashboard

## Overview
Build the complete CMS admin dashboard with 5 modules: product management, order management, customer management, content management (stories, articles, FAQ), and analytics dashboard.

## Objective
Create a comprehensive admin interface for Historia staff to manage products, formulas, orders, customers, and content — with role-based access (admin, super_admin), bulk operations, data tables with sorting/filtering, and visual analytics.

## Requirements
- [ ] Admin layout: sidebar navigation, top header with search, user menu, responsive collapse
- [ ] Sidebar menu items: Dashboard, Pesanan (Orders), Produk (Products), Formulas, Bahan (Ingredients), Pelanggan (Customers), Artikel & Cerita, FAQ, Halaman (Pages), Kupon (Coupons), Analytics, Pengaturan (Settings)
- [ ] Dashboard page: KPI cards (total orders today, revenue today, active users, pending orders), line charts for revenue 7d/30d, bar chart for product performance
- [ ] Product management: table with columns (image, name, SKU, price, stock, status, actions), inline edit for stock, bulk status change, create/edit product form with image upload, variant management, ingredient selection from 200+ list
- [ ] Order management: table with columns (order number, customer, status, total, date), status filter (all statuses from docs/12 ENUM), order detail drawer/modal with timeline, payment info, shipping address, BA document upload
- [ ] Customer management: table with columns (name, email, phone, orders count, total spent, registered date), customer detail with order history, address book, wishlist
- [ ] Content management: rich text editor (Tiptap) for stories and articles, WYSIWYG editing, image upload, publish/draft scheduling, SEO metadata fields (meta title, meta description, slug)
- [ ] FAQ management: sortable list, create/edit with question (Indonesian), answer (rich text), category, active toggle
- [ ] Analytics: charts for revenue (line), orders (bar), top products (bar), customer growth (line), export to CSV
- [ ] All tables: sort by column, filter by status/date, search by keyword, pagination 25/50/100
- [ ] Bulk operations: select multiple rows, bulk status change, bulk delete (with confirmation)
- [ ] Admin role: access to Orders, Products, Customers, Content. Super admin: access to Formulas, Analytics, Settings, Coupons, all admin permissions
- [ ] Indonesian language throughout: "Tambah Produk", "Edit Pesanan", "Ekspor CSV", "Simpan"

## Dependencies
- [ ] DEP-002: Design tokens (admin color palette: dark sidebar #1D1D1B, white content area)
- [ ] DEP-004: Authentication with RBAC (admin and super_admin roles)
- [ ] DEP-005: Global component library (Table, Modal, FormField, Button, Badge)
- [ ] DEP-014: API endpoints for products, orders, customers, content

## Source Documents
- `C:\Historia\docs\07_CMS_Workflow.md` - CMS workflows for all modules
- `C:\Historia\docs\10_Customer_Dashboard_UI.md` - Admin UI reference
- `C:\Historia\docs\11_CMS_Admin_UI.md` - Admin dashboard layout, tables, forms

## Files to Create
- `frontend/src/app/(admin)/admin/layout.tsx` - Admin layout with sidebar
- `frontend/src/app/(admin)/admin/page.tsx` - Dashboard with KPI cards + charts
- `frontend/src/app/(admin)/admin/produk/` - Product management pages
- `frontend/src/app/(admin)/admin/pesanan/` - Order management pages
- `frontend/src/app/(admin)/admin/pelanggan/` - Customer management pages
- `frontend/src/app/(admin)/admin/konten/` - Content management pages
- `frontend/src/app/(admin)/admin/faq/` - FAQ management pages
- `frontend/src/app/(admin)/admin/analytics/` - Analytics dashboard pages
- `frontend/src/components/organisms/admin/DataTable.tsx` - Reusable admin table
- `frontend/src/components/organisms/admin/Sidebar.tsx` - Admin sidebar navigation
- `frontend/src/components/organisms/admin/KPICard.tsx` - KPI metric card
- `frontend/src/components/organisms/admin/StatusBadge.tsx` - Order status badge
- `frontend/src/hooks/useAdminData.ts` - Admin data fetching hooks
- `backend/src/presentation/routes/adminRoutes.ts` - Admin API routes
- `backend/src/application/services/AdminService.ts` - Admin business logic

## Database Changes
None (uses existing tables from DEP-003)

## API Endpoints
- `GET /api/admin/dashboard` - KPI data and chart data
- `GET /api/admin/products` - Product list with filters
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Order list with filters
- `PUT /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/customers` - Customer list
- `GET /api/admin/customers/:id` - Customer detail
- `GET /api/admin/analytics/revenue` - Revenue chart data
- `GET /api/admin/analytics/products` - Top products data
- `GET /api/admin/content` - Content list
- `POST /api/admin/content` - Create content
- `PUT /api/admin/content/:id` - Update content
- `POST /api/admin/faq` - Create FAQ
- `PUT /api/admin/faq/:id` - Update FAQ
- `DELETE /api/admin/faq/:id` - Delete FAQ

### Frontend Components
DataTable (reusable sorting/filtering/pagination), KPICard, StatusBadge, Sidebar, AdminModal, BulkActionBar, RichTextEditor, ImageUploader

### Backend Services
- AdminDashboardService: KPI calculations and chart data aggregation
- AdminProductService: Product CRUD with bulk operations
- AdminOrderService: Order management with status workflow
- AdminContentService: Content CRUD with scheduling
- AnalyticsService: Revenue and performance analytics queries

### Tests Required
- Unit: Verify RBAC middleware blocks non-admin users
- Unit: Verify DataTable sorting and filtering logic
- Integration: Verify admin API endpoints with valid/invalid auth
- Integration: Verify bulk operations (status change, delete)
- E2E: Admin login -> dashboard -> manage product -> update order status flow

### Acceptance Criteria
1. Admin sidebar navigation shows all modules and collapses on mobile
2. Dashboard KPI cards display correct live data
3. Product table supports sort by name, price, stock, status
4. Order detail shows complete timeline, payment, shipping info
5. Rich text editor creates and saves content with formatting
6. Analytics charts render with correct data and time ranges
7. Bulk operations work on selected rows
8. All text in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Design reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
