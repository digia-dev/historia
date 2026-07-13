---
name: implement-payment
description: Use when integrating payment gateways. Covers Midtrans/Xendit, QRIS/VA/E-Wallet/Convenience Store/BNPL/Credit Card, webhook signature verification.
---

# Implement Payment

## Purpose
Integrate Midtrans (primary) and Xendit (secondary) payment gateways per docs/13 section 8. Supports: QRIS, Virtual Account (BCA/Mandiri/BNI/BRI), E-Wallet (GoPay/OVO/Dana/ShopeePay/LinkAja), Convenience Store (Alfamart/Indomaret), BNPL (GoPay Later/Kredivo/Akulaku), Credit Card.

## Integration
- Midtrans Snap API for checkout page redirect
- Midtrans/Xendit webhooks for payment status updates
- BullMQ queue for payment expiry processing

## Checklist
- [ ] HMAC-SHA256 webhook signature verification (security critical)
- [ ] Idempotency key support on payment creation
- [ ] Payment record: order_id, provider, method, amount, status, provider_data (JSONB)
- [ ] Webhook: pending → settlement → capture/deny/expire
- [ ] Refund flow: POST /payments/:id/refund
- [ ] Payment expiry 24h, auto-cancel via BullMQ job
- [ ] All 15+ payment methods mapped to Midtrans channel enums
- [ ] Indonesian defaults: QRIS, GoPay, BCA VA, Alfamart as top options
