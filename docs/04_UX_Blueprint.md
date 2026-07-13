# HISTORIA PERFUMERY
## UX Blueprint Document — Complete User Experience Architecture

---

> **Creator's Note:** This document defines every interaction, every flow, every
> state, and every decision point in the Historia experience. It is the bridge
> between product architecture (Stage 03) and visual design. UI designers must
> be able to create high-fidelity designs from this document without making
> UX decisions.

---

## 1. EXECUTIVE SUMMARY

Historia's user experience is designed around one core principle: **the user
should never feel like they are shopping.** They should feel like they are:

1. Walking into a warm, quiet atelier in Kemang, Jakarta Selatan
2. Sitting down with a master perfumer who listens
3. Writing in a personal journal
4. Opening a gift that someone carefully chose for them
5. Discovering something about themselves they had not articulated

The UX is slow by design. Rushed interactions feel cheap. Every transition,
every animation, every pause is intentional. The platform breathes.

**Key Experience Metrics:**
- Time to first story: < 30 seconds from landing
- Conversation completion rate: target 70%
- Formula to bottle builder: target 50%
- Checkout completion: target 75%
- Repeat story creation: target 35% within 12 months

---

## 2. UX PHILOSOPHY

### The Invisible Interface

The best interface is the one the user does not notice. During the Rasa
conversation, navigation disappears. During formula review, everything
disappears except the formula. The interface reveals itself only when the
user needs it.

### Slow is Smooth, Smooth is Fast

A 1.2-second pause before Rasa responds is not a bug — it is a feature.
It signals thoughtfulness. The user learns to trust the pause. Speed is
for utilities. Historia is not a utility.

### Stories, Not Sessions

The user does not "complete a session." They "tell a story." Stories have
arcs — beginning, middle, end. The UX respects this arc. We never interrupt,
never push, never rush.

### Commerce as a Natural Continuation

The user should never feel the shift from "creating" to "buying." The checkout
is presented as the next page in their story, not as a transaction. "Complete
Your Story" rather than "Place Order."

### Everything is Recoverable

No action is permanent without confirmation. Delete? Soft delete with 5-second
undo. Payment failed? Order saved. Browser crash? Auto-saved. Trust is built
through safety nets.

---

## 3. UX PRINCIPLES

1. **One primary action per screen.** Every page has exactly one thing the
   user should do. Supporting actions are visually and functionally subordinate.

2. **Progressive disclosure.** Show only what the user needs now. Reveal
   complexity at the user's pace. Never overwhelm.

3. **Three clicks to anywhere.** Any page is reachable within three clicks
   from any other page.

4. **Error prevention over error recovery.** Design the form so the user
   cannot make mistakes. Validate inline. Offer suggestions.

5. **Consistency across touchpoints.** The conversation interface, the
   website, the email, the WhatsApp message — all feel like the same brand.

6. **Feedback for every action.** Every click, every swipe, every input
   produces a visual response. Nothing is silent.

7. **The user is never wrong.** If a user makes a mistake, the design failed.
   Guide, never blame.

8. **Reduce cognitive load.** Every additional option is a decision.
   Remove options. Remove decisions.

9. **Natural mapping.** Actions mirror real-world expectations. Swipe to
   delete. Pull to refresh. Click to select.

10. **Recognition over recall.** Show the user what they need. Do not make
    them remember.

11. **Design for patience.** No urgency timers. No scarcity messages.
    No countdowns in shopping.

12. **The emotional arc matters more than the conversion funnel.**
    A user who feels something is worth more than a user who completes
    a purchase.

13. **Whitespace is a design material.** Empty space is not waste — it is
    breathing room. Use it generously.

14. **Every state is designed.** Loading, empty, error, success — every
    possible state of every component is intentional.

15. **The mobile experience is not a trimmed desktop.**
    Mobile-first thinking for every interaction.


---

## 4. CUSTOMER FLOW

### Flow 1: First-Time Visitor to Formula Owner

```
ARRIVAL: User lands on /
         |
         v
     [Decision Point 1: Is this for me?]
      /                              \
     Yes                             Not sure
      |                                |
      v                                v
  CTA: "Start Your Story"      Scroll: Process Section
      |                                |
      v                                v
  [Auth Gate]                    [Decision Point 2: Understand the value?]
   /            \                    /                      \
 Has account   New user             Yes                     No
   |             |                   |                        |
   v             v                   v                        v
  Login        Register            CTA                    Scroll: How AI Works
   |             |                   |                        |
   +------+------+                   v                        v
          |                     [Decision Point 3: Trust AI?]
          v                      /                      \
   [STORY PAGE]                Yes                       No
          |                     |                          |
          v                     v                          v
  Rasa welcomes user        Continue                   Scroll: Testimonials
          |                     |                          |
          v                     v                          v
  [Conversation Begins]   [Decision Point 4: Trust people?]
          |                  /                      \
          v                Yes                       No
  [Emotional Questions]     |                          |
          |                 v                          v
          v              CTA                        Explore Journal / Leave
  [Formula Generated]
          |
          v
  [Decision Point 5: Does this feel like me?]
   /                    \
  Yes                   Not quite
   |                       |
   v                       v
  [Bottle Builder]     [Adjustment Flow]
   |                       |
   v                       v
  [Customization]      Rasa asks 1-2 more questions
   |                       |
   v                       v
  [Decision Point 6: Ready to purchase?]     Formula regenerated
   /                    \                       |
  Yes                   Not now                 v
   |                       |              [Back to Decision Point 5]
   v                       v
  [Checkout]          [Save Formula]
   |                       |
   v                       v
  [Payment (QRIS/VA/E-Wallet/CC/Convenience Store)]           Dashboard / Collection
   |
   v
  [Order Success]
   |
   v
  [Order Tracking (JNE/J&T/Sicepat)]
   |
   v
  [Delivery]
   |
   v
  [Unboxing]
   |
   v
  [Review / Share]
   |
   v
  [Return for new story or reorder]
```

### Flow 2: Returning Customer

```
ARRIVAL: User returns to /
   |
   v
  Auto-detect: Logged in (cookie/session)
   |
   v
  Dashboard: Shows recent story, active order, collection
   |
   v
  [Decision Point: What is their goal?]
   /         |         |         \
  New story Check     Reorder   Browse
   |        order      |         |
   v         v         v         v
  Story    Order      Formula   Collection
  Page     Detail     Detail    Grid
   |         |         |         |
   v         v         v         v
  [Same as  Continue  Add to   Select
  Flow 1]   JNE/J&T   cart     formula
             tracking           |
                         |         |
                         v         v
                      Checkout  [Bottle Builder]
                         |         |
                         v         v
                      [Payment]  [Save or Purchase]
```

### Flow 3: Gift Purchase and Redemption

```
GIFT BUYER:
  /gift or "Gift a Story" CTA
   |
   v
  [Gift Options Page]
   |  - Standard (Rp 750.000): Story session only
   |  - Premium (Rp 1.200.000): Story + 50ml bottle
   |  - Wedding (Rp 2.500.000): Couple session + 2 bottles
   v
  [Gift Form]
   |  - Recipient name, email, phone (WhatsApp)
   |  - Occasion (birthday, wedding, anniversary, just because)
   |  - Personal message (textarea, max 300 chars)
   |  - Delivery date (send immediately or schedule)
   v
  [Checkout] -> [Payment (QRIS/VA/E-Wallet/CC/Convenience Store)] -> [Confirmation]
   |
   v
  WhatsApp + Email sent to recipient:
    Message: "[Buyer Name] gifted you a story"
    Body: Warm message explaining the gift
    CTA: "Redeem Your Story"

GIFT RECIPIENT:
  Opens WhatsApp/Email -> Clicks "Redeem Your Story"
   |
   v
  [Gift Redemption Page] (/gift/[code])
   |  - Warm welcome from gift buyer
   |  - "Someone wants you to be heard"
   |  - Gift code pre-filled
   v
  [Auth Gate]
   |  - Register (new user) or Login (existing)
   v
  [Story Page]
   |  - Rasa knows this is a gift session
   |  - "This story is a gift from [buyer name]. What memory would you like to share?"
   v
  [Standard Story Flow]
   |
   v
  [Formula + Bottle Builder + Checkout]
   |  - Gift balance auto-applied
   |  - Shipping address defaults to recipient
   v
  [Order ships to recipient via JNE/J&T/Sicepat]


---

## 5. COMPLETE WIREFRAMES

### Wireframe 1: Landing Page (/)

```
+------------------------------------------------------------------+
| [Logo]                            [Start Your Story] [Menu icon] |
|                                                                   |
|                                                                   |
|                                                                   |
|                                                                   |
|            Your Story.                                            |
|            Your Scent.                                            |
|            Our Craft.                                             |
|                                                                   |
|                    [Start Your Story]                              |
|                                                                   |
|                        (scroll indicator)                          |
+------------------------------------------------------------------+
|                                                                   |
|     Handcrafted           Personalized           Timeless          |
|     [icon]                [icon]                 [icon]            |
|     Description           Description            Description      |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
|        The Story Process                                          |
|        [Illustration: 4 steps]                                    |
|                                                                   |
|        1. Tell your story  2. AI listens  3. Formula created      |
|        4. Your bottle arrives                                     |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
|        How AI Works                                               |
|        [Simple, non-technical explanation]                        |
|        "Rasa listens to your memories and translates them          |
|         into fragrance notes. No algorithms. No data.              |
|         Just a conversation."                                     |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
|        Featured Formula                                           |
|        [Bottle image]  [Name]  [Mood]  [Notes preview]            |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
|        "I never knew my memory had a scent until Rasa              |
|         showed me." — Maya, Jakarta                                |
|                                                                   |
|        [Testimonial 2]  [Testimonial 3]                           |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
|        Journal Preview                                            |
|        [Article 1]  [Article 2]  [Article 3]                      |
|                                                                   |
+------------------------------------------------------------------+
| Footer                                                            |
+------------------------------------------------------------------+

**Structure:**
- Full-screen hero: centered text, no image behind (or minimal texture)
- Below fold: 3-column value props
- Process section: 4-step illustration with text
- How AI Works: single column, centered, warm explanation
- Featured Formula: card with bottle image
- Testimonials: 3 cards
- Journal: 3 article cards
- Footer: 4 columns

**Interactions:**
- Scroll: content reveals with staggered fade-in (0.8s each section)
- 3-column section: cards scale up slightly on hover
- CTA button: warm hover effect
- Testimonials: subtle parallax on scroll
- Journal cards: click to article
- Navigation: "Start Your Story" is primary CTA, always visible
- Menu icon: slides out navigation panel (full height, right side)

**Mobile Adaptation:**
- Hero text: smaller (48px max), still centered
- 3-column becomes single column, stacked
- Process illustration: horizontal scrollable
- Featured formula: full width card
- Testimonials: single card, swipeable
- Bottom CTA: fixed "Start Your Story" bar on scroll
- Menu icon: replaces full navigation

---

### Wireframe 2: Story Page — New (/stories/new)

```
+------------------------------------------------------------------+
|  < Back  [Progress: 1/8]                    [Save & Exit]         |
|                                                                   |
|                                                                   |
|                                                                   |
|     ________________________________________________________________
|    /                                                                \
|   |  RASA                                                           |
|   |  "Tell me about a memory you never want to forget.              |
|   |   Take your time. I'm listening."                              |
|    \_______________________________________________________________/
|                                                                   |
|     ________________________________________________________________
|    /                                                                \
|   |  YOU                                                           |
|   |  (empty, ready for input)                                      |
|    \_______________________________________________________________/
|                                                                   |
|   [Calm Morning] [First Love] [Rain] [Childhood]                    |
|   [Library] [Ocean] [Forest] [More...]                              |
|                                                                   |
|   __________________________________________________________________
|  | Type your memory here...                              [Enter]   |
|  |__________________________________________________________________|
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Top bar: back button (left), progress indicator (center), save & exit (right)
- Conversation area: centered, max-width 720px
- Messages: left-aligned (Rasa) and right-aligned (User)
- Suggestion chips: horizontally scrollable row below last message
- Input field: bottom, full width within 720px container
- No navigation, no sidebar, no footer — pure conversation

**Conversation Layout Detail:**

Each message bubble:
- Rasa: Left aligned, max-width 560px, rounded corners (16px), background light
- User: Right aligned, max-width 560px, rounded corners (16px), background slightly darker
- Timestamp: Below each message, small, subtle
- Typing indicator: Rasa's position, three dots, slow pulse animation

**States:**

**Initial (Rasa just said hello):**
- Only Rasa bubble visible
- Input field ready with placeholder
- Suggestion chips visible

**User typing:**
- Input field shows typed text
- Suggestions remain visible
- Enter sends the message

**User sent, waiting for Rasa:**
- User bubble visible
- 1.2s pause (empty state, no indicator yet)

**Rasa typing:**
- Typing indicator visible in Rasa's position
- Duration varies by response length (2-5s typical)

**Rasa responding (streaming):**
- Characters appear one by one (15ms per character)
- Auto-scroll follows the text
- User cannot send new message until streaming completes

**Rasa finished:**
- Full response visible
- Input field reactivates
- New suggestion chips may appear (context-dependent)

**Empty state (draft, no messages):**
- First message only, input ready, suggestions visible

**Error state (AI unavailable):**
- Rasa bubble: "I need a moment. Your story is saved. Please try again."
- Retry button

**Mobile Adaptation:**
- Full screen, no top bar visible until scroll-up
- Progress indicator moves to bottom (above input)
- Input field is always at bottom (keyboard avoidance)
- Suggestions are horizontally scrollable, below messages

---

### Wireframe 3: Formula Result (/stories/[id]/formula)

```
+------------------------------------------------------------------+
|  < Back to Story                           [Save] [Share] [...]   |
|                                                                   |
|                                                                   |
|                    [Bottle Silhouette]                            |
|                    (minimal, centered)                             |
|                                                                   |
|                    Morning Light                                   |
|                    (formula name, large serif)                     |
|                                                                   |
|                    "Your memory of dawn in the rice fields,         |
|                     captured in bergamot and vetiver."             |
|                                                                   |
|                     Story Explanation                              |
|                                                                   |
|                    TOP NOTES                                       |
|                    Bergamot  .  .  .  .  .  .  .  .  35%          |
|                    Pink Pepper  .  .  .  .  .  .  .  20%          |
|                                                                   |
|                    HEART NOTES                                     |
|                    Rose  .  .  .  .  .  .  .  .  .  .  25%        |
|                    Jasmine  .  .  .  .  .  .  .  .  .  10%        |
|                                                                   |
|                    BASE NOTES                                      |
|                    Vetiver  .  .  .  .  .  .  .  .  .  5%         |
|                    Sandalwood  .  .  .  .  .  .  .  .  5%         |
|                                                                   |
|                    Character                                       |
|                    Warmth     ●●●●○                                 |
|                    Intensity  ●●●○○                                 |
|                    Longevity  ●●●●○                                 |
|                    Projection ●●●○○                                 |
|                                                                   |
|                    Mood: Peaceful    Season: Spring                |
|                    Occasion: Daily   Gender: Any                   |
|                                                                   |
|                    [Customize My Bottle]                           |
|                                                                   |
|                    Save  |  Start New Story  |  Share               |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Single scrollable page, centered content (max-width 720px)
- No sidebar, no navigation (except back and action buttons at top)
- Elements stack vertically

**Reveal Sequence:**
1. Name types out (0.5s per character, from center)
2. Bottle silhouette fades in from bottom (1s)
3. Story explanation fades in (0.8s)
4. Notes appear staggered top to base (0.3s each line)
5. Character bars fill from left (0.5s each)
6. Tags scale in (0.3s each)
7. Buttons fade in together (0.5s)
Total animation: ~4-6 seconds. The user should feel the formula being "composed."

**Interactive Elements:**
- Each note line: clickable -> shows ingredient card (bottom sheet or tooltip)
  - Ingredient card: name, origin, extraction method, scent description, emotional association
- Character bars: animated, show percentage on hover
- Tags: subtle hover effect

**Mobile Adaptation:**
- Same layout, stacked
- Bottle silhouette smaller
- Notes: full width, no side margins
- CTA button: sticky at bottom of screen
- Ingredient cards: bottom sheet

---

### Wireframe 4: Bottle Builder (/bottles/customize/[formulaId])

```
+------------------------------------------------------------------+
|  < Back to Formula                     [Price: Rp 850.000]        |
|                                                                   |
|  +------------------------------+  +----------------------------+ |
|  |                              |  |  Size                       | |
|  |      [3D Bottle Preview]     |  |  ○ 30ml   Rp 590.000        | |
|  |      (large, centered)       |  |  ● 50ml   Rp 850.000        | |
|  |      (slowly rotating)       |  |  ○ 100ml  Rp 1.350.000      | |
|  |                              |  |                              | |
|  |                              |  |  Bottle Color                | |
|  |                              |  |  [■] [■] [■]               | |
|  |                              |  |  Amber  Clear  Smoky        | |
|  |                              |  |                              | |
|  |                              |  |  Cap Style                   | |
|  |                              |  |  [■] [■] [■]               | |
|  |                              |  |  Wood  Glass  Brass          | |
|  |                              |  |                              | |
|  +------------------------------+  |  Label Style                 | |
|                                     |  ○ Minimal                  | |
|                                     |  ○ Classic                  | |
|                                     |  ○ Illustrated              | |
|  (Idle: bottle rotates slowly)      |                              | |
|  (Hover: bottle stops, tilt)        |  Engraving                   | |
|  (Selection: bottle updates)        |  [________________] 20 chars | |
|                                     |                              | |
|                                     |  Gift Options                | |
|                                     |  [ ] This is a gift          | |
|                                     |                              | |
|                                     |  [Add to Cart]               | |
|                                     |                              | |
|                                     +----------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Desktop: Split layout, 60/40 (preview / controls)
- Mobile: Top (preview) / Bottom (controls, scrollable)
- Preview: 3D bottle rendering, interactive
- Controls: Radio buttons, color swatches, selectors

**3D Preview Behavior:**
- Idle: Bottle rotates slowly (full rotation in 10 seconds)
- Hover: Rotation pauses, bottle tilts slightly toward cursor
- Selection: Bottle updates with 0.3s smooth transition
- Size change: Bottle scales proportionally
- Color change: Glass tint changes
- Cap change: Cap model swaps
- Label change: Label style updates
- Engraving: Text appears on bottle label area

**Control Details:**

Size:
- Three radio buttons with descriptive labels and prices
- Size preview in 3D view (bottle scales)

Bottle Color:
- Three color swatches (visual, not text)
- Selection updates glass tint in preview

Cap Style:
- Three options with small icon previews
- Selection updates cap in preview

Label Style:
- Three options with small previews
- Updates label design in preview

Engraving:
- Text input, max 20 characters
- Character count indicator
- Text appears on bottle preview in real-time

Gift Options:
- Toggle reveals additional fields:
  - Recipient name
  - Gift message (textarea, max 300 chars)
  - Gift wrap option (toggle)
- When gift mode is on:
  - Shipping address becomes recipient's
  - Price includes gift wrap if selected
  - Option to schedule delivery

**States:**

Default: 50ml, clear glass, wood cap, minimal label, no engraving
Selected: Updates preview in real-time
Error: None (all inputs have sensible defaults)
Success: Preview updates immediately

**Mobile Adaptation:**
- Top half: Bottle preview (smaller, rotate via touch drag)
- Bottom half: Controls as collapsible sections (Size, Color, Cap, Label, Engraving, Gift)
- Each section expands when tapped
- CTA button: Fixed at bottom of screen
- Preview responds to touch rotation (drag to rotate)


---

### Wireframe 5: Checkout (/checkout)

```
+------------------------------------------------------------------+
|  Logo                                    [Cart icon]    [Profile]  |
|                                                                   |
|  Step 1: Details  ---  Step 2: Shipping  ---  Step 3: Payment     |
|  ●●●●●○○○○○                                                       |
|                                                                   |
|  +----------------------------+  +------------------------------+ |
|  | ORDER SUMMARY              |  | SHIPPING ADDRESS              | |
|  |                            |  |                              | |
|  |  Formula: Morning Light    |  |  Nama Depan [___________]    | |
|  |  Size: 50ml                |  |  Nama Belakang[___________]  | |
|  |  Bottle: Clear + Wood cap |  |  No. HP +62  [___________]   | |
|  |  Label: Minimal            |  |                              | |
|  |  Engraving: "M.L."        |  |  Provinsi   [▼ Dropdown]     | |
|  |                            |  |  Kota       [▼ Dropdown]     | |
|  |  Harga: Rp 850.000        |  |  Kecamatan  [___________]    | |
|  |  Ongkir: Rp 20.000        |  |  Kelurahan  [___________]    | |
|  |  Total: Rp 870.000        |  |  Alamat     [___________]    | |
|  |                            |  |  Kode Pos   [___________]    | |
|  |  [Edit Customization]      |  |                              | |
|  |                            |  |  [Simpan alamat ini]         | |
|  +----------------------------+  |                              | |
|                                  |  METODE PENGIRIMAN            | |
|                                  |  ● JNE REG (3-7 hr) — Free   | |
|                                  |  ○ J&T Express (1-2 hr)      | |
|                                  |    — Rp 50.000               | |
|                                  |  ○ GoSend (Same day,          | |
|                                  |    Jabodetabek) — Rp 70.000  | |
|                                  |                              | |
|                                  |  OPSI HADIAH                  | |
|                                  |  [ ] Ini hadiah               | |
|                                  |                              | |
|                                  |  VOUCHER                      | |
|                                  |  [________________] [Gunakan] | |
|                                  |                              | |
|                                  |  CATATAN                      | |
|                                  |  [__________________________] | |
|                                  |                              | |
|                                  |  [Lanjut ke Pembayaran]      | |
|                                  |                              | |
|                                  +------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Desktop: Two columns (summary left, form right)
- Mobile: Single column, summary collapsed at top, form below
- Step indicator at top (progress through phases)
- Summary is always visible (left column desktop, collapsible mobile)

**Step Indicator:**
- Three steps: Detail -> Pengiriman -> Pembayaran
- Visual progress bar
- User can click previous steps to edit
- Current step highlighted

**Form Behavior:**
- Shipping: Inline validation on blur
- Saved addresses: Dropdown to pre-fill
- Phone: Auto-format +62 prefix
- Provinsi/Kota: Cascading dropdowns (Indonesian regions)
- Shipping method: Radio buttons, price updates total
- Gift options: Expandable section
- Voucher: Apply updates total immediately
- Order notes: Expanded only if user clicks "Add notes"

**States:**

Loading: Skeleton of summary + form
Default: Empty form, saved address option if available
Validating: Inline validation on field blur
Error: Field-level error messages (warm tone, specific)
Voucher applied: Total updates, success indication
Voucher invalid: "This code could not be applied"
Gift toggled on: Recipient fields appear, shipping label changes
Express selected: Total updates with shipping cost

**Mobile Adaptation:**
- Single column scrollable
- Summary: Top, collapsible (tap to expand/collapse)
- Form: Full width below
- CTA: Sticky at bottom
- Step indicator: Dots instead of text
- Saved address: Bottom sheet picker

---

### Wireframe 6: Payment (/checkout/payment)

```
+------------------------------------------------------------------+
|  Logo                                                             |
|                                                                   |
|  Step 1: Details  ---  Step 2: Shipping  ---  Step 3: Payment     |
|  ●●●●●●●○○○                                                       |
|                                                                   |
|  +----------------------------+  +------------------------------+ |
|  | ORDER SUMMARY (collapsed)  |  | METODE PEMBAYARAN            | |
|  |                            |  |                              | |
|  |  Tap to expand             |  |  [QRIS] [VA] [E-Wallet]     | |
|  |                            |  |  [CC] [Bank Transfer]       | |
|  +----------------------------+  |  [Convenience Store]         | |
|                                  |                              | |
|  +----------------------------+  |  Method-specific content      | |
|  | ✓ Formula: Morning Light   |  |  appears below                | |
|  | ✓ Size: 50ml              |  |                              | |
|  | ✓ Alamat: Jl. Kemang...   |  |  +------------------------+   | |
|  | ✓ Kirim: JNE REG          |  |  | Contoh: QRIS view      |   | |
|  |                            |  |  |                        |   | |
|  |  Total: Rp 870.000        |  |  |  [QR Code Image]       |   | |
|  |                            |  |  |                        |   | |
|  +----------------------------+  |  |  Scan dengan aplikasi  |   | |
|                                  |  |  perbankan atau e-wallet | |
|                                  |  |                        |   | |
|                                  |  |  Kedaluwarsa: 4:32    |   | |
|                                  |  |                        |   | |
|                                  |  |  [Status Pembayaran:   |   | |
|                                  |  |   Menunggu pembayaran]  |   | |
|                                  |  |                        |   | |
|                                  |  +------------------------+   | |
|                                  |                              | |
|                                  |  [ ] Saya setuju dengan       | |
|                                  |      syarat & ketentuan       | |
|                                  |                              | |
|                                  |  [Selesaikan Cerita Saya]    | |
|                                  |                              | |
|                                  +------------------------------+ |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Desktop: Two columns (checklist left, payment form right)
- Mobile: Single column, checklist top, payment below
- Payment method selector: Horizontal tabs or radio buttons

**Method-Specific Content:**

QRIS:
- Large QR code (centered in payment area)
- Countdown timer (5 minutes)
- Instructions in Indonesian
- Auto-detect via webhook (Midtrans/Xendit)
- On timeout: "QR code expired" + refresh button

Virtual Account:
- Bank selector: BCA, Mandiri, BNI, BRI
- Bank name and logo
- VA number (large, with copy button)
- Expected amount
- Instructions
- Countdown (24 hours for VA)
- Manual confirm if webhook not received
- "How to pay via [Bank]" expandable guide

Credit Card:
- Card number input (auto-format with spaces)
- Expiry (MM/YY) + CVV
- Cardholder name
- OTP/2FA via banking app (replaces 3D Secure)
- Saved cards selector
- Installment options: 3/6/12 months (via GoPay Later/Kredivo/Akulaku)

E-wallet:
- Wallet logos: GoPay, OVO, Dana, ShopeePay, LinkAja
- Selected wallet shows redirect button
- Opens wallet app / website
- Return URL handling

Bank Transfer:
- Bank details displayed (BCA/Mandiri/BNI/BRI)
- Upload receipt option (for manual verification)
- Auto-detect via webhook

Convenience Store:
- Selector: Alfamart / Indomaret
- Generate payment code
- Instructions: "Bayar di kasir Alfamart/Indomaret terdekat"
- Countdown (48 hours)

**States:**

Default: Payment method selector, first method selected
Method selected: Method-specific content displayed
Loading: Processing payment (for CC and auto-detect)
Success: Redirect to success page
Failed: Show error, offer alternatives, retry
Timeout: QR code expired, regenerate
OTP required: Show OTP input (sent via bank app notification)

**Mobile Adaptation:**
- Single column
- Payment method selector: Horizontal scrollable tabs
- QR code: Full width
- Countdown: Fixed at top when active
- Complete button: Sticky bottom

---

### Wireframe 7: Order Success (/checkout/success)

```
+------------------------------------------------------------------+
|  Logo                                                             |
|                                                                   |
|                                                                   |
|                                                                   |
|              ✓ Order Complete                                      |
|                                                                   |
|              Your story is now becoming a perfume.                 |
|                                                                   |
|              Order #HST-2026-0001                                  |
|                                                                   |
|                    [Bottle Silhouette]                            |
|                    (slowly rotating, warm glow)                   |
|                                                                   |
|              What happens next:                                    |
|                                                                   |
|              ○ Formula Review ............ Pending                 |
|              ○ Production ................ Starting soon           |
|              ○ Quality Check ............. —                       |
|              ○ Packaging ................. —                       |
|              ○ Shipping (JNE/J&T) ........ —                       |
|                                                                   |
|              Estimated delivery: 14 business days                  |
|                                                                   |
|              A confirmation has been sent via WhatsApp.            |
|                                                                   |
|              [Track My Order]    [Return to Dashboard]             |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Centered layout
- Success indicator at top
- Bottle animation (subtle, warm)
- Timeline preview (first steps active, remaining grayed)
- Estimated delivery date
- Two primary actions

**Success Animation:**
1. Checkmark draws in (0.5s)
2. "Order Complete" text fades in (0.3s)
3. Bottle appears with gentle scale + glow (1s)
4. Timeline items appear staggered (0.2s each)
5. Buttons fade in together (0.4s)
Total: ~3 seconds. User stays on page for at least 2 seconds before CTA is ready.

**Mobile Adaptation:**
- Same layout, single column
- Timeline: vertical list
- Bottle: smaller
- Actions: stacked vertically


---

### Wireframe 8: Order Tracking (/orders/[id])

```
+------------------------------------------------------------------+
|  < Orders                                    Order #HST-2026-0001 |
|                                                                   |
|  Morning Light                                                     |
|  Dibuat: 15 Juli 2026                      Rp 870.000             |
|                                                                   |
|  TIMELINE                                                         |
|                                                                   |
|  ✓ Formula Review                                                  |
|    Your formula has been reviewed and approved.                    |
|    Completed: 15 July 2026, 14:32 WIB                             |
|                                                                   |
|  ● Production (Current)                                            |
|    Rasa is carefully blending your notes.                          |
|    Started: 16 July 2026, 09:15 WIB                               |
|    Estimated completion: 22 July 2026                              |
|                                                                   |
|  ○ Quality Check                                                   |
|    —                                                               |
|                                                                   |
|  ○ Packaging                                                       |
|    —                                                               |
|                                                                   |
|  ○ Shipping (JNE)                                                  |
|    —                                                               |
|                                                                   |
|  ○ Delivered                                                       |
|    —                                                               |
|                                                                   |
|  ESTIMASI PENGIRIMAN: 29 Juli 2026 - 2 Agustus 2026               |
|                                                                   |
|  [Hubungi via WhatsApp]    [Lihat Formula]    [Pesan Lagi]        |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Header: Order number, back button
- Formula info: Name, date, total
- Timeline: Vertical, chronological
- Each stage: Icon (check/spinner/empty), title, description, date
- Current stage: Animated spinner, estimated completion
- Delivery estimate: Below timeline
- Action buttons: Contact via WhatsApp, View Formula, Reorder

**Timeline Animation:**
- Completed stages: Checkmark icon, solid color
- Current stage: Spinning indicator, highlighted
- Future stages: Empty circle, grayed
- Progress line: Solid through completed, dashed through future
- New stage update: Stage slides in from top, checkmark draws, notification if user is on page

**Tracking Integration:**
- When shipped: Show JNE/J&T/Sicepat tracking number
- Click tracking number -> Opens carrier tracking page
- Embedded tracking status from carrier API
- WhatsApp notification on status changes

**Mobile Adaptation:**
- Full width timeline
- Smaller icons
- Actions: Stacked vertically, sticky bottom on scroll

---

### Wireframe 9: Dashboard (/dashboard)

```
+------------------------------------------------------------------+
|  [Logo]                      [Notifications] [Profile]            |
|                                                                   |
|  Welcome back, Maya.                                              |
|                                                                   |
|  +------------------+  +------------------+  +------------------+ |
|  | RECENT STORY      |  | ACTIVE ORDER     |  | COLLECTION        | |
|  |                    |  |                   |  |                    | |
|  | Morning Light      |  | Order #HST-0001   |  | [Bottle 1] [B2]  | |
|  | 15 July 2026       |  | Status: In Prod   |  | [Bottle 3]       | |
|  | Mood: Peaceful     |  | Est: 29 July      |  |                    | |
|  |                    |  |                   |  | 3 in collection    | |
|  | [View Formula]     |  | [Track Order]     |  | [View All]         | |
|  +------------------+  +------------------+  +------------------+ |
|                                                                   |
|  [Start New Story]                                                |
|                                                                   |
|  RECENT FORMULAS                                                   |
|  +----------+  +----------+  +----------+  +----------+          |
|  | Formula  |  | Formula  |  | Formula  |  | Formula  |          |
|  | Name     |  | Name     |  | Name     |  | Name     |          |
|  | Date     |  | Date     |  | Date     |  | Date     |          |
|  | [View]   |  | [View]   |  | [View]   |  | [View]   |          |
|  +----------+  +----------+  +----------+  +----------+          |
|                                                                   |
|  QUICK STATS                                                       |
|  Stories: 3  |  Orders: 2  |  Collection: 3  |  Saved: 1         |
|                                                                   |
+------------------------------------------------------------------+

**Structure:**
- Top: Logo, notifications, profile
- Welcome: Personalized greeting
- 3-card row: Recent story, Active order, Collection
- "Start New Story" CTA (prominent)
- Recent formulas: Horizontal scrollable grid
- Quick stats: Bottom row

**States:**

New user (no data):
- Welcome: "Welcome to Historia. Your story is waiting."
- No recent story card
- No active order card
- Empty collection: "Your collection will grow here"
- CTA: "Start Your Story" (even more prominent)
- No formulas grid
- Quick stats: all zeros

Returning user (has data):
- Welcome with name
- Recent story card (latest)
- Active order card (if any)
- Collection preview
- Formula grid (scrollable)
- Stats

Loading:
- Skeleton cards
- Greeting skeleton

Error:
- "Could not load your dashboard" + retry

---

### Wireframe 10: Profile (/profile)

```
+------------------------------------------------------------------+
|  [Back]                                       [Save]              |
|                                                                   |
|  [Avatar]                                                         |
|  Maya                                                              |
|  maya@email.com                                                    |
|                                                                   |
|  [My Stories]    [Collection]    [Orders]    [Saved Formulas]      |
|                                                                   |
|  (Content area for selected tab)                                   |
|                                                                   |
|  SETTINGS                                                          |
|  > Edit Profile                                                     |
|  > Addresses (Indonesia)                                            |
|  > Payment Methods                                                  |
|  > Notifications (WhatsApp/Email)                                   |
|                                                                   |
|  LOYALTY                                                           |
|  > Rewards                                                         |
|  > Referral Program (Rp 100.000 per referral)                      |
|  > Membership                                                       |
|                                                                   |
|  ACCOUNT                                                           |
|  > Security                                                        |
|  > Privacy (UU PDP)                                                |
|  > Delete Account                                                   |
|                                                                   |
+------------------------------------------------------------------+

**Structure (Desktop):**
- Left sidebar: Avatar, name, email, menu (Settings, Loyalty, Account)
- Right content area: Selected section content

**Structure (Mobile):**
- Top: Avatar + name
- Content sections: Scrollable list
- Each section: Tappable, navigates to detail

---

### Wireframe 11: CMS Dashboard (/cms)

```
+------------------------------------------------------------------+
|  [Logo]              Search...                     [Profile]      |
|                                                                   |
|  +----------------------------------------------------------------+
|  |                                                               |
|  |  Welcome back, [Name]                                          |
|  |                                                               |
|  |  +--------+  +---------+  +--------+  +---------+              |
|  |  | Pending |  | In Prod |  | Today  |  | Revenue |              |
|  |  | Orders  |  | Orders  |  | Shipped |  | This Mo |              |
|  |  |   12    |  |    8    |  |    3   |  | Rp 12.5M|              |
|  |  +--------+  +---------+  +--------+  +---------+              |
|  |                                                               |
|  |  PENDING FORMULAS                                              |
|  |  +--+-------+-------+------+-------+-------+                  |
|  |  |ID | Name  | Status| Date | Action|       |                  |
|  |  +--+-------+-------+------+-------+-------+                  |
|  |  |1  | M.L.  |Review |15/07 | [A/R] |       |                  |
|  |  |2  | E.W.  |Review |15/07 | [A/R] |       |                  |
|  |  |3  | S.R.  |Review |14/07 | [A/R] |       |                  |
|  |  +--+-------+-------+------+-------+-------+                  |
|  |                                                               |
|  |  RECENT ORDERS                                                 |
|  |  (table: order, customer, status, date, total, action)         |
|  |                                                               |
|  |  ALERTS                                                        |
|  |  - Low stock: Bergamot (2 units remaining)                    |
|  |  - Shipping delay: Order #HST-0004 (JNE)                      |
|  |  - BPOM registration pending for Formula #12                  |
|  |                                                               |
|  +----------------------------------------------------------------+
|                                                               |  |
|  [Sidebar: Dashboard, Orders, Formulas, Production, Inventory,   |  |
|   Customers, Journal, Pages, Campaigns, Reports, Settings,      |  |
|   Compliance (BPOM/PSE/Kominfo)]                                |  |
|                                                               |  |
+------------------------------------------------------------------+

**Structure:**
- Left sidebar: Navigation (collapsible)
- Top bar: Logo, search, alerts, profile
- Main area: Dashboard widgets, tables, actions
- Quick stats row: 4 cards (in IDR)
- Pending formulas: Table with approve/reject actions
- Recent orders: Sortable table
- Alerts: Low stock, shipping issues, compliance items


---

## 6. INTERACTION ARCHITECTURE

### 6.1 Navigation Behavior

**Public Navigation:**
```
Position: Top of screen, 72px height
Background: Transparent (on hero) -> #F6F2EC (on scroll after 100px)
Transition: 0.3s background change

Elements (left to right):
  [Logo] - links to /
  [Start Your Story] - primary CTA button, right-aligned
  [Menu icon] - hamburger, opens slide-in panel

Slide-in panel (right side, full height, 320px wide):
  - Start Your Story (primary)
  - Journal
  - About
  - Craftsmanship
  - FAQ
  - Collection (public gallery)
  - Login / Register
  - Close button
  Panel animation: slide from right, 0.3s, blur background behind
```

**Authenticated Navigation:**
```
Position: Top of screen, 72px height
Background: #F6F2EC, always solid
Sticky: Yes, on scroll

Elements (left to right):
  [Logo] - links to /dashboard
  
  Search icon (magnifying glass) - expands to search bar on click
  
  [My Collection] - link
  [My Stories] - link
  [Orders] - link
  
  [Cart icon] - badge showing count
  
  [Profile avatar] - dropdown menu:
    - Dashboard
    - My Stories
    - My Collection
    - Orders
    - Saved Formulas
    - Wishlist
    - Referrals (Rp 100.000)
    - Membership
    - Settings
    - Sign Out
  
  Dropdown: 280px wide, appears below avatar, 0.2s fade + slight translate
```

**Footer Navigation:**
```
Footer is not visible during core flows:
  - Story page (conversation): No footer
  - Formula result: No footer
  - Bottle builder: No footer
  - Checkout: No footer (except terms links)
  - Payment: No footer

Footer appears on:
  - Landing page
  - Journal pages
  - Static pages (About, Craft, FAQ, Contact)
  - Legal pages (Privacy, Terms)
  - Dashboard (after content)
  - Profile pages (after content)
  - Order history (after content)

Footer layout: 4 columns, generous spacing
Back to top: Floating button appears after scrolling past viewport height
```

**Context Navigation (Story Page):**
```
During conversation:
  - Top bar: < Back (left), Progress (center), Save & Exit (right)
  - No sidebar, no other navigation
  - The conversation IS the page
```

**Context Navigation (Formula Page):**
```
After conversation (formula result):
  - Top bar: < Back to Story (left), Save/Share actions (right)
  - No sidebar, no footer
  - The formula IS the page
```

**Context Navigation (Bottle Builder):**
```
  - Top bar: < Back to Formula (left), Price (right)
  - No sidebar, no footer
  - The customization IS the page
```

**Context Navigation (Checkout):**
```
  - Top bar: Logo (left), secure indicator (right)
  - Step indicator (below top bar, three steps)
  - No sidebar, no footer
```

### 6.2 Form Behavior

**General Form Rules:**
- Labels above inputs (not inside, not placeholder-only)
- Placeholder text provides example or hint
- Inline validation on blur (not on keypress)
- Submit button disabled until all required fields valid
- Enter key submits form (single-field forms) or advances to next field
- Tab order follows visual order (left to right, top to bottom)
- Error messages appear below the field, not in a banner at top
- Success is subtle (no confetti for form completion)

**Input Types and Behavior:**

Text Input:
```
States:
  Default: Label + placeholder, border #DDD4C6
  Focused: Border darkens, subtle glow
  Filled: Border remains default
  Error: Border changes, error message appears below
  Disabled: Opacity 0.5, no interaction

Behavior:
  - Character count shown for fields with limits
  - Auto-capitalize for names (sentence case)
  - Auto-format for phone numbers (+62 8XX-XXXX-XXXX)
  - "Clear" button appears when field has content
```

Textarea:
```
Same as text input, plus:
  - Auto-resize (grows up to 4 lines, then scrollable)
  - Character count in bottom right
  - Placeholder disappears on type
```

Select / Dropdown:
```
States:
  Default: Current value or placeholder, chevron icon
  Focused: Border darkens, options appear below
  Selected: Value shown, checkmark next to selected option
  Disabled: Opacity 0.5

Options panel:
  - Searchable if > 8 options
  - Scrollable (max 6 visible)
  - Click to select, closes panel
  - Click outside closes panel
```

Radio Buttons:
```
- Circle style (not square)
- Selected: Filled circle
- Unselected: Empty circle with border
- Grouped with vertical layout
- Click label or circle to select
```

Checkboxes:
```
- Square with rounded corners
- Selected: Checkmark inside
- Unselected: Empty box
- Indeterminate: Horizontal line (for nested options)
```

Switches / Toggles:
```
- Pill shape
- On: Background filled
- Off: Background empty
- Smooth slide animation (0.2s)
```

### 6.3 Search Behavior

**Global Search (Customer Portal):**
```
Trigger: Click search icon or press Cmd+K / Ctrl+K

Overlay:
  - Full screen overlay
  - Search bar at top, auto-focused
  - Background blur (glass effect)
  
Behavior:
  - As user types, results appear below search bar (debounced 300ms)
  - Results grouped by category (Stories, Formulas, Orders, Journal)
  - Each result: title, preview snippet, category badge, date
  - Keyboard navigation: Up/Down arrows, Enter to select, Escape to close
  - Empty state: "We couldn't find what you're looking for"
  - Recent searches: Shown when search bar is empty (up to 5)

Close:
  - Escape key
  - Click outside search panel
  - Submit a search (navigate to results page)
```

**CMS Search:**
```
Position: Top bar, always visible
Scope: All CMS entities

Behavior:
  - Search bar expands on click (200px -> 400px)
  - Results show in a dropdown below search bar
  - Each result: type icon, name, ID, link
  - "View all results" at bottom for full results page
  - Advanced filters available on results page
```

### 6.4 Modal & Dialog Behavior

**Modals:**
```
Types:
  - Center modal (confirmation, form)
  - Side panel (details, settings)
  - Full screen (search overlay)

Center Modal:
  - Width: 480px (max 90vw on mobile)
  - Background blur behind
  - Close: X button (top right), Escape key, click outside (with caution)

  Enter animation:
    - Overlay fades in (0.2s)
    - Modal scales from 0.95 to 1 + fades in (0.3s)
  
  Exit animation:
    - Overlay fades out (0.2s)
    - Modal scales to 0.95 + fades out (0.2s)

  Focus trap: Tab cycles within modal
  First focusable element auto-focused
  Last focus: Close button
```

**Dialogs (Confirmation):**
```
Structure:
  - Icon (warning, delete, info)
  - Title (bold)
  - Description
  - Two buttons: Cancel (left, secondary), Confirm (right, primary/danger)

  Delete confirmation:
    - "Are you sure?"
    - "This action can be undone within 30 days."
    - [Cancel] [Delete]
```

**Toast Notifications:**
```
Position: Top right (desktop), top center (mobile)
Stack: Max 3 visible
Duration: 4 seconds default, 6 seconds for errors
Dismiss: Click or swipe right

Types:
  - Success: Green icon, white text
  - Error: Red icon, white text
  - Info: Gray icon, dark text
  - Warning: Yellow icon, dark text

Enter: Slide in from top (0.4s)
Exit: Slide up + fade (0.3s)
```

### 6.5 Card Behavior

**Formula Card (Grid):**
```
Default: 
  - Bottle image (top 60%)
  - Name (below image)
  - Date, mood tags
  - Subtle shadow

Hover:
  - Scale: 1.015
  - Shadow deepens
  - "View" button appears (bottom overlay, 0.3s fade)

Click:
  - Navigate to formula detail
  - Scale: 0.985 on click
```

**Order Card (Dashboard):**
```
Default:
  - Formula name (left)
  - Status badge (right)
  - Shipping carrier (JNE/J&T/Sicepat)
  - Progress bar (thin, below name)
  - Estimated date

Hover:
  - Shadow deepens
  - Subtle background change

Click:
  - Navigate to order detail
```

**Story Card:**
```
Default:
  - Story name
  - Date, mood
  - Dominant notes preview (text, small)
  - "View Formula" button

Hover:
  - Scale: 1.015
  - Shadow deepens

Click:
  - Navigate to story detail
```


---

## 7. STATE BEHAVIOR

### 7.1 Loading States

```
Skeleton Screens:
  - Match the content layout (same structure, but grayed)
  - Pulse animation: 2s cycle, opacity 0.3 -> 0.6 -> 0.3
  - No text, no images, only structural blocks

  Story skeleton:
    - 2 bubble skeletons (one left, one right)
    - Input field skeleton at bottom
  
  Formula skeleton:
    - Large circle (bottle position) at top
    - 3 text line skeletons below
    - 6 horizontal bar skeletons (notes)
    - 4 small bar skeletons (character)
    - 3 small square skeletons (tags)
    - Button skeleton at bottom
  
  Order skeleton:
    - 5 timeline item skeletons (circle + text line + sub-line)
    - Each staggered vertically
  
  Collection skeleton:
    - 3 card skeletons in grid
    - Each: rectangle (image area) + 2 text lines

Progressive Loading:
  - Hero image/text loads first (above the fold)
  - Below-fold content loads progressively
  - Each section reveals as it loads (not all at once)

Streaming (AI response):
  - Characters appear one by one
  - 15ms per character (adjustable by response length)
  - No loading indicator during streaming (the text IS the indicator)
  - User cannot interact until streaming completes
```

### 7.2 Empty States

```
No Stories:
  Illustration: Open notebook with blank page
  Title: "Every story begins with a single memory."
  Description: "Your stories are the heart of Historia. Share one, and Rasa will transform it into a scent that belongs only to you."
  CTA: "Start Your Story"

No Orders:
  Illustration: Empty bottle silhouette
  Title: "Your collection is waiting to begin."
  Description: "When you create your first perfume, it will appear here. Each bottle is a memory preserved."
  CTA: "Create Your First Scent"

No Collection:
  Illustration: Empty shelf
  Title: "Every bottle tells a story."
  Description: "The perfumes you bring to life will live here — your personal archive of memories in scent."
  CTA: "Start Your Story"

No Wishlist:
  Illustration: Simple heart outline
  Title: "Save your favorites here."
  Description: "When you find a formula you love, add it to your wishlist to revisit later."
  No CTA (contextual: will become visible after first formula)

No Notifications:
  No illustration (too heavy for this context)
  Title: "No notifications yet."
  Description: "We will let you know when your order updates or when something new arrives."

No Search Results:
  Illustration: Simple magnifying glass with question mark
  Title: "We couldn't find what you're looking for."
  Description: "Try a different search term or browse our collections."
  Suggestions: [Suggested searches / browse all]

Cart Empty:
  Illustration: Simple bag outline
  Title: "Your cart is waiting for a story."
  Description: "A perfume begins with a memory. Start yours."
  CTA: "Start Your Story"
```

### 7.3 Error States

```
Payment Failed:
  Title: "Something interrupted your payment."
  Description: "Your order is saved. No charges were made. You can try again or use a different payment method."
  Actions: [Try Again] [Different Method] [Contact Support]

Connection Lost:
  Title: "You seem to be offline."
  Description: "Your work is saved. We will reconnect when you're back online."
  (Shows cached content if available)

AI Timeout:
  Title: "Rasa needs a moment."
  Description: "Your story is saved. Please try again in a few moments. Good stories are worth the wait."
  Actions: [Try Again] [Save Draft & Exit]

Server Error (500):
  Title: "Something unexpected happened."
  Description: "Our team has been notified. Please try again. If the issue persists, contact us."
  Actions: [Try Again] [Contact Support]

Not Found (404):
  Title: "This page doesn't exist."
  Description: "But your story does. Let's find our way back."
  Actions: [Return Home] [Start Your Story]

Access Denied (403):
  Title: "This area requires access."
  Description: "If you believe this is a mistake, please contact our support team."
  Actions: [Return Home] [Contact Support]

Form Validation:
  - Field-level error below the specific field
  - Warm tone: "A name is required to personalize your bottle"
  - Not: "This field is required"
  - Multiple errors: Show first error, scroll to that field
  - Errors appear on blur and on submit

AI Generation Error:
  Title: "Rasa had trouble creating your formula."
  Description: "This is rare. Your story is saved. Please try again, and Rasa will compose something new."
  Actions: [Try Again] [Save Story & Try Later]

QRIS Expired:
  Title: "QR code has expired."
  Description: "Please refresh to get a new QR code."
  Actions: [Refresh QR]

VA Payment Pending:
  Title: "Waiting for payment."
  Description: "Transfer the amount to the Virtual Account number shown. This may take a few minutes to confirm."
  Actions: [Check Payment Status]
```

### 7.4 Success States

```
Story Saved:
  Toast: "Story saved" + undo option (5 seconds)
  In-app: Subtle animation on save icon

Formula Generated:
  Full page reveal animation (see Wireframe 3)
  Toast: None needed (the reveal IS the success)

Order Completed:
  Full success page (see Wireframe 7)
  Confirmation sent via WhatsApp + Email
  Toast: None needed

Payment Success:
  Redirect to Order Success page
  Animated checkmark + bottle rotation
  No toast

Profile Updated:
  Toast: "Profile updated" (3 seconds)
  Subtle success indicator on saved field

Formula Saved to Collection:
  Toast: "Added to collection" (3 seconds)
  Quick undo option

Wishlist Updated:
  Toast: "Added to wishlist" / "Removed from wishlist" (3 seconds)
  Heart icon updates immediately (optimistic UI)
```


---

## 8. MOBILE UX

### 8.1 Thumb Reach Zones

```
Screen divided into three zones:
  Top (hard to reach): Navigation, back buttons (use sparingly)
  Middle (moderate): Content, scrolling areas
  Bottom (easy): Primary actions, navigation tabs

Primary actions should ALWAYS be in the bottom zone on mobile:
  - "Send" in conversation -> bottom right
  - "Add to Cart" -> sticky bottom bar
  - "Complete My Story" -> sticky bottom
  - "Start Your Story" -> fixed CTA
```

### 8.2 Bottom Navigation

```
Visible on desktop: No (sidebar or top nav)
Visible on mobile: Yes, 5 tabs

Tabs (left to right):
  1. Home (dashboard icon)
  2. Stories (notebook icon)
  3. Create/Story (center, prominent, "new story" icon)
  4. Orders (package icon)
  5. Profile (person icon)

Behavior:
  - Active tab: filled icon
  - Inactive tab: outline icon
  - Center tab: slightly larger, different background (CTA)
  - Hidden during: conversation, formula view, checkout (full screen flows)
  - Reappears on: back navigation
```

### 8.3 Gestures

```
Swipe right (from left edge): Navigate back
Swipe left: Delete item (with confirmation)
Swipe on card: Archive / save for later
Pull down: Refresh content
Pinch: Not used (no image zoom needed)
Long press: Context menu (copy, share, delete)

Gesture feedback:
  - Visual feedback on touch start (opacity change)
  - Haptic feedback on completion (where supported)
  - Animation follows finger movement (not instant snap)
```

### 8.4 Mobile-Specific Patterns

```
Bottom Sheet:
  - For: Select options, filters, ingredient details
  - Drag handle at top (visual indicator)
  - Can be dismissed by dragging down
  - Background blurs behind

Full Screen Modal:
  - For: Search, image preview
  - Slides up from bottom
  - Close button top-left or swipe down

Fixed Bottom Bar:
  - For: CTA on scrolling pages (bottle builder, checkout)
  - Appears on scroll up, hides on scroll down
  - 64px height

Keyboard Behavior:
  - Input field scrolls into view (keyboard avoidance)
  - Send button moves above keyboard
  - Dismiss keyboard: tap outside input
```

### 8.5 Offline Support (Mobile PWA)

```
Cache strategy:
  - Landing page cached (read-only)
  - Dashboard cached (stale data with timestamp)
  - Conversation draft saved locally (not dependent on connection)
  - Formula results cached (view-only)
  - Orders cached (view-only, last known state)

Offline indicator:
  - Subtle banner at top: "You are offline"
  - Changes to "Back online" when connection restores (toast, 3s)
  - Content still accessible from cache
  - Actions disabled with explanation
```


---

## 9. DESKTOP UX

### 9.1 Keyboard Shortcuts

```
Global:
  Cmd/Ctrl + K: Open search
  Cmd/Ctrl + ,: Open settings
  ?: Show keyboard shortcuts help
  Escape: Close modal / close search / go back

Conversation:
  Enter: Send message
  Shift + Enter: New line
  Up arrow: Edit last message (within 30 seconds)
  Escape: Minimize conversation (show navigation)

Bottle Builder:
  1-3: Select size (30/50/100)
  C: Cycle bottle color
  L: Cycle label style
  Escape: Back to formula

Navigation:
  Cmd/Ctrl + 1-5: Navigate to tabs
  Cmd/Ctrl + B: Back
  Alt + Left: Back (browser history)
  Cmd/Ctrl + Enter: Submit current form
```

### 9.2 Window States

```
Default (1280px+):
  - Full layout with sidebar (where applicable)
  - Multi-column layouts active
  - All content visible without scroll (for most pages)

Compact (1024-1280px):
  - Slightly reduced padding
  - Sidebar collapses to icons only
  - Cards: 3 columns -> 2 columns

Tablet (768-1024px):
  - Single column or 2-column
  - Sidebar becomes top navigation (hamburger)
  - Bottle builder: stacked layout
  - Checkout: single column

Mobile (< 768px):
  - Single column
  - Bottom navigation
  - Full-screen flows
  - Sticky CTAs
```

### 9.3 Multi-Window / Multi-Tab

```
- User can have multiple tabs open
- Each tab maintains independent state
- Data syncs across tabs (same user, same session)
- Conversation: Only one active conversation across tabs
  - Starting conversation in one tab pauses other tab's draft
  - Notification: "Story is being created in another tab"
```


---

## 10. ACCESSIBILITY

### 10.1 Keyboard Navigation

```
All interactive elements reachable via Tab in logical order:
  1. Skip to content link (first focusable element)
  2. Primary navigation
  3. Main content (in reading order)
  4. Secondary content
  5. Footer navigation

Tab order follows visual order (left to right, top to bottom)

Focus indicator:
  - Visible on all interactive elements
  - 2px solid ring, 4px offset
  - Never remove focus outline (unless replaced with custom indicator)
  - Focus visible even on click (some frameworks hide it on click — don't)

Custom components:
  - Modals: Focus trap, first element auto-focused, close on Escape
  - Dropdowns: Arrow keys to navigate, Enter to select, Escape to close
  - Accordions: Enter/Space to toggle, Arrow keys between items
  - Tabs: Arrow keys between tabs, Tab into tab panel
  - Slider: Arrow keys to adjust, Home/End for min/max
```

### 10.2 Screen Reader

```
Landmarks:
  - <header> with aria-label="Primary navigation"
  - <main> with role="main"
  - <nav> with aria-label="Secondary"
  - <footer> with aria-label="Footer"
  - <aside> for sidebar with aria-label

Dynamic content:
  - Conversation updates: aria-live="polite" on chat container
  - Formula generation: aria-live="assertive" on completion
  - Order status changes: aria-live="polite"
  - Error messages: aria-live="assertive"
  - Toast notifications: role="alert"

Images:
  - All images have meaningful alt text
  - Decorative images: alt="" (empty)
  - Icons: aria-label or aria-hidden="true" + visible label

Forms:
  - Every input has associated <label>
  - Error messages linked via aria-describedby
  - Required fields: aria-required="true" + text indicator
  - Autocomplete attributes on address/contact fields

Reduced Motion:
  - Disable all entrance animations
  - Disable scroll reveals
  - Disable parallax
  - Disable hover effects (scale, shadow)
  - Keep: Loading indicators (slowed), focus indicators
  - Page transitions: instant
  - Conversation typing: show full response at once (no streaming)
```

### 10.3 Touch Targets

```
Minimum size:
  - All interactive elements: 44x44px
  - Links in text: minimum 44x44px (padding if needed)
  - Form inputs: minimum 44px height

Spacing:
  - 8px minimum between touch targets
  - 16px minimum between buttons in a group

Touch feedback:
  - Visual feedback on touch (opacity or scale)
  - No delay on touch (no 300ms tap delay)
```

### 10.4 Color and Contrast

```
Text contrast:
  - Body text: minimum 4.5:1
  - Large text (24px+): minimum 3:1
  - UI components: minimum 3:1

Color independence:
  - Never use color alone to convey information
  - Status indicators: icon + color + text
  - Links: underline + color
  - Errors: icon + color + text

Focus indicators:
  - High contrast mode: visible indicator
  - Dark backgrounds: light indicator
  - Never rely on color change alone for focus
```

### 10.5 Responsive Accessibility

```
Zoom:
  - All content accessible at 200% zoom
  - No horizontal scroll at 200% zoom
  - Text does not clip or overlap

Orientation:
  - All layouts support both portrait and landscape
  - Content reflows (no fixed width at small sizes)

Font scaling:
  - All text uses relative units (rem/em)
  - No text truncation with ellipsis on zoom
  - Buttons expand to fit text
```


---

## 11. FLOWCHARTS

### Flowchart 1: Landing to Story

```
[Landing Load]
       |
       v
[Display Hero + Content]
       |
       v
[User Action]
   |         |         |
 Scroll    Click     Click
 below     "Start"  [Menu]
   |         |         |
[Content  [Auth     [Open
 Reveal]  Check]    Menu]
   |         |         |
 Continue  ----    User selects
          |    |   navigation
      Logged  Not
        in    logged
          |      |
          v      v
   [Story   [Register/
    Page]    Login]
               |
               v
          [Story Page]
```

### Flowchart 2: Story Conversation

```
[Story Page Load]
       |
       v
[Rasa Welcome Message (typing)]
       |
       v
[Input Ready + Suggestions Show]
       |
       v
[User Types or Taps Suggestion]
       |
       v
[Message Sent (right aligned)]
       |
       v
[1.2s Pause]
       |
       v
[Typing Indicator (3 dots)]
       |
       v
[Rasa Responds (streaming)]
       |
       v
[Response Complete]
       |
       v
[Input Ready Again]
   |              |
 Next         Last
 Question     Question
   |              |
   v              v
[Repeat]    [Rasa: "Let me compose"]
   |              |
                 [Typing: 3-5s]
                      |
                      v
              [Formula Reveal Page]
```

### Flowchart 3: Checkout Flow

```
[Cart Ready]
       |
       v
[Checkout Page]
       |
       v
[Step 1: Order Summary (review)]
       |
       v
[Step 2: Shipping Details (Indonesia format)]
       |
       v
[Step 3: Shipping Method (JNE/JET/Sicepat/GoSend)]
       |
       v
[Step 4: Gift Options (if toggled)]
       |
       v
[Step 5: Voucher (optional)]
       |
       v
[Step 6: Payment Method (QRIS/VA/E-Wallet/CC/Bank Transfer/Convenience Store)]
       |
       v
[Confirm and Pay]
       |
       v
[Processing Payment via Midtrans/Xendit]
   |              |
 Success         Fail
   |              |
   v              v
[Order        [Error Message]
 Success]      |        |
   |         Retry   Change
   v          |      Method
[Redirect      v        v
 to Order]  [Retry   [Change
            Pay]    Method]
```

### Flowchart 4: Order Fulfillment (Internal)

```
[Order Placed]
       |
       v
[Quality Review]
   |              |
 Approve       Reject
   |              |
   v              v
[Production   [Notify Customer]
 Queue]           |
   |            [Regenerate]
   v                |
[Ingredient        v
 Allocation]   [Back to Review]
       |
       v
[Blending]
       |
       v
[QC Check 1]
   |              |
   v              v
 Pass            Fail
   |              |
   v              v
[Bottling]    [Adjust + Reblend]
       |              |
       v              v
[Labeling]       [QC Check 1]
  (BPOM#)
       |
       v
[QC Check 2]
   |              |
 Pass            Fail
   |              |
   v              v
[Packaging]    [Repackage/Fix]
       |
       v
[Shipping Handoff (JNE/J&T/Sicepat/GoSend)]
       |
       v
[Customer Notified via WhatsApp]
       |
       v
[Tracking Updates (auto via carrier API)]
       |
       v
[Delivered]
       |
       v
[Follow-up WhatsApp (3 days later)]
```


---

## 12. UX RECOMMENDATIONS

### Priority 1: Must Implement Before Launch

1. **Auto-save every exchange** — Users will close browsers, lose connections,
   and switch devices. The conversation must survive everything.

2. **Streaming responses for Rasa** — Showing characters one by one creates
   the feeling of a real person composing a response. Batch responses feel
   robotic.

3. **1.2s natural pause** — Before Rasa responds. This is the most important
   timing decision in the product. It signals thoughtfulness.

4. **Skeleton screens everywhere** — Never show a blank page or a generic
   spinner. Every load state should show the structure of the content.

5. **Error messages in brand voice** — Every error must be warm, helpful,
   and never blame the user. "Something interrupted us" not "Payment failed."

6. **Empty states with illustration + CTA** — Every empty state should guide
   the user to the next action. Never show a blank page.

7. **Keyboard shortcuts for desktop** — Cmd+K for search, Enter to send,
   Escape to close. Power users expect this.

8. **Progressive disclosure in checkout** — Show one section at a time.
   Never show the full checkout form at once.

9. **Optimistic UI for wishlist, saves, favorites** — Update the UI instantly,
   sync in the background. The user should never wait for a heart icon to fill.

10. **Reduced motion support** — Detect prefers-reduced-motion and disable
    all animations. Some users need this; all users should be able to use
    the product.

### Priority 2: High Value, Post-Launch

11. **Voice input for story** — Allow users to speak their memories. Voice
    is more natural than typing for emotional content. Implementation:
    browser Speech-to-Text API.

12. **Continue on mobile** — User starts story on desktop, continues on mobile
    (synced via account). Requires real-time state sync.

13. **Undo send** — Within 5 seconds of sending a message, allow the user to
    edit or retract it. Important for emotional conversations where users
    may overshare.

14. **Shareable formula cards** — Generate beautiful, shareable images of
    formulas that users can post to social media (with privacy controls).

15. **Auto-scroll to read** — In long conversations, allow tap-to-scroll-to-top
    (double-tap status bar on iOS).

### Priority 3: Future Enhancement

16. **Haptic feedback on mobile** — Light tap for button press, gentle pulse
    for success, short buzz for error.

17. **Camera AR bottle preview** — Let users see the bottle in their space
    through the camera (ARKit/ARCore).

18. **Siri/Google Assistant integration** — "Hey Siri, start a new story with
    Historia."

19. **Ambient mode** — When on the conversation page for more than 30 seconds
    without typing, enter a calm ambient state (darken slightly, slow breathing
    animation on Rasa's avatar).

20. **Conversation speed preference** — Allow users to adjust Rasa's response
    speed (thoughtful, normal, quick). Hidden in accessibility settings.


---

**Document prepared by Oracle Create**
**UX Blueprint Document — Version 2.0 (Indonesia Market)**
**Date: July 2026**
**Primary Studio: Jl. Kemang Raya No. 42, Jakarta Selatan**
**Hours: Mon-Sat 09:00-18:00 WIB**
**Phone: +62 8XX-XXXX-XXXX (WhatsApp)**
**Language: id (primary), en (secondary)**
