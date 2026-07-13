# [020] - Newsletter & Notification System

## Overview
Build the email newsletter system with subscription management, automated transactional emails, push notifications, and in-app notification center.

## Objective
Create a multi-channel communication system handling newsletter campaigns (subscriber management, email templates, unsubscribe), transactional notifications (order confirmations, shipping updates, password resets), and in-app notifications with user preferences.

## Requirements
- [ ] Newsletter subscription: email input + consent checkbox on landing page, validation (valid email, not duplicate), double opt-in confirmation email
- [ ] Newsletter unsubscribe: one-click unsubscribe link in email, preference center (frequency: daily/weekly/monthly, categories: produk baru, promo, cerita, tips)
- [ ] Email template system: Handlebars templates, inline CSS for email client compatibility, preview mode in admin
- [ ] Transactional email templates: welcome email (verification link), order confirmation, shipping notification, delivery confirmation, password reset, review invitation (7 days after delivery)
- [ ] Email sending via SendGrid/Mailgun API with open/click tracking
- [ ] WhatsApp notifications: order confirmation, shipping update with AWB, delivery confirmation, via Twilio WABA (WhatsApp Business API)
- [ ] Template message approval for WhatsApp: submit templates to Meta for approval (order_confirmation, shipping_update, delivery_confirmation)
- [ ] In-app notification center (dashboard): notification list, read/unread state, categories (pesanan, promo, sistem), click-to-action (link to order detail)
- [ ] Notification preferences: email toggle, WhatsApp toggle, push toggle per category, saved in notification_preferences table
- [ ] Push notifications (future): service worker registration, push permission request (after purchase), notification payload handling
- [ ] Notification throttling: max 5 emails/day per user, max 3 WhatsApp messages/day per user
- [ ] Unsubscribe management: global unsubscribe, per-category unsubscribe, preference sync across channels
- [ ] Email deliverability: SPF, DKIM, DMARC configured, bounce handling, complaint feedback loop
- [ ] All email content in Bahasa Indonesia with brand styling (warm earth tones, logo header, footer with social links)

## Dependencies
- [ ] DEP-004: Authentication (user email for notifications)
- [ ] DEP-017: Order workflow (triggers for transactional notifications)

## Source Documents
- `C:\Historia\docs\06_UX_Flow.md` - Notification triggers and flows
- `C:\Historia\docs\09_Website_UI_Specification.md` - Newsletter signup component
- `C:\Historia\docs\10_Customer_Dashboard_UI.md` - Notification center preferences
- `C:\Historia\docs\13_API_Specification.md` - Notification API endpoints

## Files to Create
- `backend/src/application/services/NewsletterService.ts` - Subscription management
- `backend/src/application/services/EmailNotificationService.ts` - Email delivery
- `backend/src/application/services/WhatsAppNotificationService.ts` - WhatsApp delivery
- `backend/src/application/services/NotificationPreferencesService.ts` - User preferences
- `backend/src/application/services/NotificationThrottleService.ts` - Rate limiting
- `backend/src/infrastructure/email/MailgunClient.ts` - Mailgun API client
- `backend/src/infrastructure/email/EmailTemplateEngine.ts` - Handlebars template rendering
- `backend/src/infrastructure/whatsapp/TwilioWABAClient.ts` - Twilio WABA client
- `backend/email-templates/welcome.html` - Welcome/verification email
- `backend/email-templates/order-confirmation.html` - Order confirmation
- `backend/email-templates/shipping-notification.html` - Shipping update
- `backend/email-templates/delivery-confirmation.html` - Delivery confirmed
- `backend/email-templates/password-reset.html` - Password reset
- `backend/email-templates/review-invitation.html` - Review request
- `backend/email-templates/newsletter-confirmation.html` - Double opt-in
- `backend/email-templates/unsubscribe.html` - Unsubscribe confirmation
- `backend/whatsapp-templates/order-confirmation.json` - WhatsApp template
- `backend/whatsapp-templates/shipping-update.json` - WhatsApp template
- `backend/whatsapp-templates/delivery-confirmation.json` - WhatsApp template
- `frontend/src/app/(marketing)/unsubscribe/page.tsx` - Unsubscribe/preferences page
- `frontend/src/components/molecules/NewsletterForm.tsx` - Newsletter signup form

## Database Changes
- Create newsletter_subscribers table (email, is_verified, subscribed_at, unsubscribed_at, preferences JSONB)
- notification_preferences table from DEP-003

## API Endpoints
- `POST /api/newsletter/subscribe` - Subscribe with double opt-in
- `GET /api/newsletter/confirm?token=` - Confirm subscription
- `POST /api/newsletter/unsubscribe` - Unsubscribe with token
- `PUT /api/newsletter/preferences` - Update subscription preferences
- `GET /api/dashboard/notifications` - In-app notifications
- `PUT /api/dashboard/notifications/:id/read` - Mark as read
- `PUT /api/dashboard/notifications/read-all` - Mark all as read
- `PUT /api/dashboard/notification-preferences` - Update notification preferences

### Frontend Components
NewsletterForm - Email input + consent checkbox on landing page (task 006)
UnsubscribePage - Preference center with category toggles and frequency
NotificationCenter - Notification list with filters (task 014)

### Backend Services
- NewsletterService: Subscribe, confirm, unsubscribe, preferences
- EmailNotificationService: Send transactional and campaign emails
- WhatsAppNotificationService: Send transactional WhatsApp messages
- NotificationPreferencesService: Per-user channel/category preferences
- NotificationThrottleService: Rate limit enforcement per channel

### Tests Required
- Unit: Test email validation (valid format, disposable email detection)
- Unit: Test notification throttle (max 5 emails/day, 3 WhatsApp/day)
- Unit: Test double opt-in token generation and verification
- Integration: Test newsletter subscription and confirmation flow
- Integration: Test transactional email trigger on order status change
- Integration: Test unsubscribe flow across channels

### Acceptance Criteria
1. Newsletter signup with double opt-in works end-to-end
2. Unsubscribe link in email redirects to preference center
3. Transactional email sent on order confirmation (Bahasa Indonesia)
4. Transactional email sent on shipping update with AWB number
5. WhatsApp message sent on order confirmation
6. In-app notification created on order status change
7. Notification preferences saved and enforced per channel
8. Rate limiting prevents notification spam
9. All emails render correctly in major email clients (tested via Litmus/Email on Acid)

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Email templates reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
