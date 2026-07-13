# [017] - Order & Fulfillment Workflow

## Overview
Implement the complete order lifecycle from placement through fulfillment, including admin order management, payment confirmation, shipping updates, and automated notifications.

## Objective
Build an end-to-end order workflow with status transitions (pending -> confirmed -> processing -> shipped -> delivered), payment confirmation via Midtrans webhook, Berita Acara (BA) document generation, RajaOngkir shipping label generation, and multi-channel notifications.

## Requirements
- [ ] Order status machine: pending_payment -> confirmed -> in_production -> quality_check -> shipped -> delivered. Cancellation possible at pending_payment or confirmed. Return flow: return_requested -> return_approved -> returned
- [ ] Order creation on checkout confirmation: generate order number HTR-YYYYMMDD-XXXXX, create order and order_items records, set status to pending_payment
- [ ] Payment confirmation via Midtrans webhook: update payment status, transition order to confirmed on successful payment, handle failure/expiry
- [ ] Payment status: unpaid, paid, expired, failed, refunded
- [ ] Admin order processing: view order queue, update status, add internal notes, upload BA document (PDF)
- [ ] Berita Acara (BA) document: auto-generated PDF with order details, customer info, formula breakdown (for custom perfumes), quality check signature fields. BA type ENUM from docs/12: quality_check, production_batch, shipping_handover
- [ ] Shipping label generation via RajaOngkir: generate AWB number, print label with order and address info
- [ ] Order timeline: automated timeline_events creation on each status change with actor (system, admin, customer), timestamp, description, metadata
- [ ] Notifications on status change: email (transactional via SendGrid/Mailgun), WhatsApp (via Twilio WABA/WA API), in-app notification (dashboard)
- [ ] Email templates: order confirmation ("Pesanan Dikonfirmasi"), shipping notification ("Pesanan Dikirim"), delivery confirmation, return status
- [ ] WhatsApp message templates: order confirmation, shipping update with AWB number, delivery confirmation
- [ ] Admin order detail page: order info, customer info, items, payment status, shipping info, timeline, BA documents, internal notes
- [ ] Order cancellation flow: admin cancel with reason selection (stok habis, alamat tidak valid, pembayaran gagal, pesanan duplikat), system auto-cancel after 24h unpaid
- [ ] Return/refund flow: customer requests return from dashboard (reason, photo), admin reviews and approves/rejects, refund processed via Midtrans

## Dependencies
- [ ] DEP-008: Admin dashboard (order management UI)
- [ ] DEP-013: Checkout flow (order creation)
- [ ] DEP-014: Customer dashboard (order viewing, return request)
- [ ] DEP-016: WebSocket for real-time order updates

## Source Documents
- `C:\Historia\docs\06_UX_Flow.md` - Order flow and admin workflow
- `C:\Historia\docs\07_CMS_Workflow.md` - Order management workflow
- `C:\Historia\docs\13_API_Specification.md` - Order and payment API endpoints
- `C:\Historia\docs\20_Production_Implementation.md` - Order volume projections, notification strategy

## Files to Create
- `backend/src/domain/order/OrderStatusMachine.ts` - State machine with all transitions and guards
- `backend/src/application/services/OrderWorkflowService.ts` - Order workflow orchestration
- `backend/src/application/services/OrderStatusService.ts` - Status transitions with validation
- `backend/src/application/services/BADocumentService.ts` - BA PDF generation
- `backend/src/application/services/ShippingLabelService.ts` - RajaOngkir label generation
- `backend/src/application/services/NotificationOrchestrator.ts` - Multi-channel notifications
- `backend/src/infrastructure/notifications/EmailService.ts` - Transactional email
- `backend/src/infrastructure/notifications/WhatsAppService.ts` - WhatsApp messaging
- `backend/src/infrastructure/pdf/BADocumentGenerator.ts` - PDF generation for BA
- `backend/src/presentation/webhooks/midtrans.ts` - Midtrans payment webhook handler
- `backend/src/presentation/webhooks/rajaongkir.ts` - RajaOngkir shipping webhook
- `backend/src/presentation/routes/admin/orderRoutes.ts` - Admin order management routes
- `backend/email-templates/order-confirmation.html` - Order confirmation email template
- `backend/email-templates/shipping-notification.html` - Shipping notification template
- `backend/email-templates/return-status.html` - Return status template

## Database Changes
None (uses existing orders, order_items, payments, shipping, timeline_events, notifications tables)

## API Endpoints
- `PUT /api/admin/orders/:id/status` - Update order status
- `POST /api/admin/orders/:id/notes` - Add internal note
- `POST /api/admin/orders/:id/ba` - Upload BA document
- `POST /api/admin/orders/:id/cancel` - Cancel order
- `POST /api/admin/orders/:id/return/approve` - Approve return
- `POST /api/admin/orders/:id/return/reject` - Reject return
- `POST /api/dashboard/orders/:id/return` - Customer return request
- `POST /api/webhooks/midtrans` - Midtrans payment notification
- `POST /api/webhooks/rajaongkir` - RajaOngkir shipping update

### Frontend Components
None (admin and dashboard already cover UI in tasks 008 and 014)

### Backend Services
- OrderWorkflowService: Order lifecycle orchestration
- OrderStatusService: Status transition with business rules
- BADocumentService: Berita Acara PDF generation
- ShippingLabelService: RajaOngkir label and AWB
- NotificationOrchestrator: Multi-channel notification dispatch
- EmailService: SendGrid/Mailgun integration
- WhatsAppService: Twilio WABA integration

### Tests Required
- Unit: Test all valid status transitions (state machine)
- Unit: Test invalid transitions are rejected (e.g. delivered -> cancelled)
- Unit: Test BA PDF generation with correct data
- Integration: Test Midtrans webhook updates payment and order status
- Integration: Test auto-cancel after 24h unpaid
- Integration: Test return request -> approve flow
- Integration: Test email/WhatsApp notification dispatch

### Acceptance Criteria
1. Order status machine enforces valid transitions only
2. Midtrans webhook correctly processes payment success/failure
3. BA document generates with order details and signature fields
4. Shipping label generates with AWB number via RajaOngkir
5. Timeline events created for every status change
6. Email notification sent on order confirmation and shipping
7. WhatsApp notification sent on order confirmation and shipping
8. Auto-cancel triggers after 24h unpaid
9. Return flow: customer request -> admin approve/reject -> refund

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Security reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
