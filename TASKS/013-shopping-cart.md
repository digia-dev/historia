# [013] - Shopping Cart & Checkout Flow

## Overview
Build the shopping cart with full CRUD operations, promo code support, shipping cost calculation for Indonesian cities, and the complete multi-step checkout flow.

## Objective
Create a seamless e-commerce cart and checkout experience supporting standard products and custom AI Perfumer formulas, with Indonesian-specific features: RajaOngkir shipping integration, GoPay/OVO/Dana/QRIS payment methods, and address management for Indonesian provinces.

## Requirements
- [ ] Cart icon in header with item count badge (real-time updates via API)
- [ ] Cart page: product list (image, name, variant, price Rp, quantity +/-), subtotal, promo code input, shipping estimate, total, "Lanjut ke Checkout" button
- [ ] Cart item: quantity selector with +/- buttons, remove button with confirmation dialog, unit price and line total
- [ ] Empty cart state: illustration, "Keranjang Belanjamu Kosong" text, "Belanja Sekarang" CTA
- [ ] Promo code: input field + "Gunakan" button, validation message (Kode promo tidak valid / berhasil digunakan), display discount amount
- [ ] Checkout step 1 - Alamat: address selection (existing saved addresses), add new address form (nama penerima, nomor telepon, provinsi, kota, kecamatan, kelurahan, alamat lengkap, kode pos, RT/RW, catatan kurir), Indonesian province/city dropdown hierarchy
- [ ] Checkout step 2 - Pengiriman: shipping method selection (JNE Reguler, JNE YES, SiCepat REG, SiCepat HALU, GoSend Same Day), each with estimated delivery time and cost
- [ ] Checkout step 3 - Pembayaran: payment method selection (GoPay, OVO, Dana, QRIS, Virtual Account BCA/Mandiri/BNI/BRI, Kartu Kredit), selected method shows relevant info
- [ ] Checkout step 4 - Konfirmasi: order summary (products, shipping, promo, total), "Pesan Sekarang" button
- [ ] RajaOngkir API integration for shipping cost calculation (origin Jakarta, dest city, weight, courier)
- [ ] Midtrans/Next Payment Gateway integration for payment processing
- [ ] Order number generation: HTR-YYYYMMDD-XXXXX format
- [ ] Indonesian phone number validation (+62 format) on address form
- [ ] All prices in IDR with Rp prefix, no decimals
- [ ] Mobile responsive: stacked cart layout, bottom sticky checkout CTA

## Dependencies
- [ ] DEP-004: Authentication (user must be logged in for checkout)
- [ ] DEP-005: Global component library (Stepper, AddressCard, FormField, Modal, Button)
- [ ] DEP-007: Product catalog (products added to cart from catalog)
- [ ] DEP-010: AI Perfumer (custom formula products added to cart)

## Source Documents
- `C:\Historia\docs\05_Customer_Journey.md` - Purchase journey (add to cart, checkout)
- `C:\Historia\docs\06_UX_Flow.md` - Cart and checkout flows
- `C:\Historia\docs\09_Website_UI_Specification.md` - Cart and checkout UI specs
- `C:\Historia\docs\13_API_Specification.md` - Cart, checkout, payment API endpoints

## Files to Create
- `frontend/src/app/(marketing)/keranjang/page.tsx` - Cart page
- `frontend/src/app/(marketing)/checkout/page.tsx` - Checkout container
- `frontend/src/app/(marketing)/checkout/alamat/page.tsx` - Address step
- `frontend/src/app/(marketing)/checkout/pengiriman/page.tsx` - Shipping step
- `frontend/src/app/(marketing)/checkout/pembayaran/page.tsx` - Payment step
- `frontend/src/app/(marketing)/checkout/konfirmasi/page.tsx` - Confirmation step
- `frontend/src/app/(marketing)/pesanan-selesai/page.tsx` - Order success page
- `frontend/src/components/organisms/cart/CartItem.tsx` - Cart item with quantity
- `frontend/src/components/organisms/cart/CartSummary.tsx` - Cart totals sidebar
- `frontend/src/components/organisms/cart/PromoCodeInput.tsx` - Promo code input
- `frontend/src/components/organisms/checkout/AddressForm.tsx` - Address form
- `frontend/src/components/organisms/checkout/ShippingSelector.tsx` - Shipping method selection
- `frontend/src/components/organisms/checkout/PaymentSelector.tsx` - Payment method selection
- `frontend/src/components/organisms/checkout/OrderSummary.tsx` - Order confirmation summary
- `frontend/src/lib/rajaongkir.ts` - RajaOngkir API client
- `frontend/src/lib/midtrans.ts` - Midtrans payment client
- `backend/src/presentation/routes/cartRoutes.ts` - Cart API routes
- `backend/src/presentation/routes/checkoutRoutes.ts` - Checkout API routes
- `backend/src/application/services/CartService.ts` - Cart business logic
- `backend/src/application/services/CheckoutService.ts` - Checkout business logic
- `backend/src/application/services/ShippingService.ts` - RajaOngkir integration
- `backend/src/application/services/PaymentService.ts` - Midtrans integration

## Database Changes
None (uses existing tables: cart_items, orders, order_items, payments, shipping, addresses, shipping_costs, coupons)

## API Endpoints
- `GET /api/cart` - Get current user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:id` - Update item quantity
- `DELETE /api/cart/items/:id` - Remove item from cart
- `POST /api/cart/promo` - Apply promo code
- `DELETE /api/cart/promo` - Remove promo code
- `POST /api/checkout/addresses` - Save address
- `GET /api/checkout/shipping` - Get shipping options
- `POST /api/checkout/payment` - Create payment transaction
- `POST /api/checkout/confirm` - Confirm and place order

### Frontend Components
CartPage, CartItem with quantity +/- controls, CartSummary sidebar, PromoCodeInput with validation, AddressForm with province/city dropdown hierarchy, ShippingSelector with cost/time display, PaymentSelector with method cards, OrderSummary with all details

### Backend Services
- CartService: Add/update/remove items, promo validation
- CheckoutService: Order creation, address validation
- ShippingService: RajaOngkir API integration for shipping costs
- PaymentService: Midtrans payment gateway integration

### Tests Required
- Unit: Test cart quantity validation (min 1, max 99)
- Unit: Test promo code validation logic
- Integration: Test add/update/remove cart items
- Integration: Test address CRUD with Indonesian province/city validation
- Integration: Test shipping cost calculation via RajaOngkir mock
- Integration: Test payment transaction creation via Midtrans mock
- E2E: Add to cart -> apply promo -> checkout -> payment flow

### Acceptance Criteria
1. Cart badge updates in real-time when items added/removed
2. Quantity +/- buttons update line total
3. Promo code validation shows success/error in Bahasa Indonesia
4. Address form validates Indonesian phone (+62) and postal code
5. Province/city dropdown loads from API with correct hierarchy
6. Shipping costs calculated correctly per courier and destination
7. Payment methods show relevant logos and descriptions
8. Order number format matches HTR-YYYYMMDD-XXXXX
9. All UI text in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Security reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
