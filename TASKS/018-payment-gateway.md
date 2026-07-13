# [018] - Payment Gateway Integration

## Overview
Integrate Midtrans (Next Payment Gateway) for Indonesian payment methods: GoPay, OVO, Dana, QRIS, Virtual Account (BCA, Mandiri, BNI, BRI), and Kartu Kredit.

## Objective
Deliver a seamless payment experience supporting Indonesia's most popular payment methods with Midtrans Snap checkout page, transaction status webhooks, refund processing, and idempotent transaction handling.

## Requirements
- [ ] Midtrans Snap integration: generate transaction token, redirect to Snap page or embed via iframe
- [ ] Payment methods: GoPay, OVO, Dana, QRIS, Virtual Account BCA/Mandiri/BNI/BRI, Kartu Kredit (Visa/Mastercard)
- [ ] Payment method display: logo + name + description in Bahasa Indonesia
- [ ] Virtual Account: display VA number + bank name, countdown timer (24h expiry), copy VA button
- [ ] QRIS: display QR code image, "Scan dengan GoPay/OVO/Dana/QRIS app" instruction
- [ ] GoPay/OVO/Dana: redirect to app or QR code
- [ ] Kartu Kredit: embedded card form with 3DS verification
- [ ] Transaction status polling: poll Midtrans API every 5s until settled/expired/failed, update UI
- [ ] Midtrans webhook handler: verify webhook signature (HMAC SHA512), update transaction status, trigger order workflow
- [ ] Idempotency: prevent duplicate webhook processing via transaction_id unique constraint
- [ ] Refund processing: admin-initiated refund via Midtrans API, partial or full refund
- [ ] Transaction log: store all Midtrans transaction data in payments table, including raw webhook payload
- [ ] Payment expiry handling: 24h for VA, 1h for QRIS/e-wallet, update order status on expiry
- [ ] Split payment support: partial payment via VA + e-wallet (future requirement, architecture ready)
- [ ] Sandbox/production mode switching via environment variable
- [ ] All transactions in IDR currency
- [ ] Error messages in Bahasa Indonesia: "Pembayaran gagal, silakan coba lagi", "Waktu pembayaran habis", "Transaksi tidak ditemukan"

## Dependencies
- [ ] DEP-013: Checkout flow (payment method selection, order placement)
- [ ] DEP-017: Order workflow (webhook triggers order status transitions)

## Source Documents
- `C:\Historia\docs\13_API_Specification.md` - Payment endpoints, webhook specs
- `C:\Historia\docs\20_Production_Implementation.md` - Payment infrastructure, sandbox setup

## Files to Create
- `frontend/src/components/organisms/payment/VirtualAccountDisplay.tsx` - VA number with copy
- `frontend/src/components/organisms/payment/QRISDisplay.tsx` - QR code display
- `frontend/src/components/organisms/payment/EWalletRedirect.tsx` - E-wallet redirect
- `frontend/src/components/organisms/payment/CreditCardForm.tsx` - Card form with 3DS
- `frontend/src/components/organisms/payment/PaymentTimer.tsx` - Countdown timer
- `frontend/src/components/organisms/payment/PaymentStatus.tsx` - Status polling display
- `frontend/src/hooks/usePaymentStatus.ts` - Payment status polling hook
- `backend/src/infrastructure/payment/MidtransClient.ts` - Midtrans API client
- `backend/src/infrastructure/payment/MidtransWebhookVerifier.ts` - Webhook signature verification
- `backend/src/application/services/PaymentProcessingService.ts` - Payment orchestration
- `backend/src/application/services/RefundService.ts` - Refund processing
- `backend/src/presentation/webhooks/midtrans.ts` - Webhook handler (extended from 017)

## Database Changes
None (uses payments table with midtrans_transaction_id, status, raw_response JSONB fields)

## API Endpoints
- `POST /api/payment/create` - Create Midtrans transaction
- `GET /api/payment/:id/status` - Get transaction status
- `POST /api/payment/:id/refund` - Process refund (admin)
- `POST /api/webhooks/midtrans` - Midtrans payment notification

### Frontend Components
VirtualAccountDisplay - Bank logo, VA number, copy button, timer
QRISDisplay - QR code image, scan instructions
EWalletRedirect - Deep link or QR code for GoPay/OVO/Dana
CreditCardForm - Embedded card form with 3DS iframe
PaymentTimer - Countdown display (24h for VA, 1h for e-wallet)
PaymentStatus - Status text with icon (settled, expired, failed)

### Backend Services
- PaymentProcessingService: Transaction creation, status polling, webhook processing
- RefundService: Full/partial refund via Midtrans API
- MidtransClient: Midtrans HTTP API wrapper (create transaction, status, refund)
- MidtransWebhookVerifier: HMAC SHA512 signature verification

### Tests Required
- Unit: Test Midtrans webhook signature verification
- Unit: Test idempotency (duplicate webhook ignored)
- Unit: Test transaction ID generation and uniqueness
- Integration: Test Midtrans Snap token creation (mock)
- Integration: Test webhook processing for all status values (settlement, expiry, failure, deny, cancel)
- Integration: Test refund flow (full and partial)
- Integration: Test payment expiry updates order status correctly

### Acceptance Criteria
1. All payment methods display correctly with logos
2. VA payment shows bank name, VA number, and 24h countdown
3. QRIS displays scannable QR code
4. E-wallet redirects to GoPay/OVO/Dana app
5. Credit card form processes with 3DS verification
6. Payment status polls and updates UI in real-time
7. Midtrans webhook processes all status values correctly
8. Duplicate webhooks are idempotent
9. Refund processes via admin dashboard
10. Error messages in Bahasa Indonesia

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Security reviewed
- [ ] Payment tested in sandbox
- [ ] Documentation updated
- [ ] Deployed to staging
