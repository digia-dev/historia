# HISTORIA PERFUMERY — UX Flow Specification

> *"Your Story. Your Scent. Our Craft."*

---

## 1. Purpose

This document defines every user flow within the Historia Perfumery digital experience. It serves as the single source of truth for:

- **Product managers** validating feature completeness
- **UX designers** designing screens and interactions
- **Developers** building frontend flows and backend API orchestration
- **QA engineers** writing test cases
- **Content writers** crafting copy at every step

Every flow follows a consistent notation and accounts for happy paths, error states, loading states, empty states, and edge cases. The flows are platform-agnostic but assume a responsive web application as the primary interface, with progressive enhancement for mobile.

---

## 2. Flow Notation

Each flow step is documented using this structure:

```
[Step #] [Type] Description
         → System Response
         → Available Actions
         → Decision Points
```

**Flow Types:**
| Icon | Type | Description |
|---|---|---|
| `[A]` | Action | User performs an explicit action (click, type, swipe) |
| `[S]` | System | System processes, responds, or transitions automatically |
| `[D]` | Decision | Branching point based on user input or system logic |
| `[V]` | Validation | Input is checked for correctness |
| `[E]` | Error | Something went wrong — recovery path |
| `[L]` | Load | Loading state with spinner or skeleton |
| `[N]` | Notification | Push notification, email, SMS, or in-app message |
| `[T]` | Timeout | A time-based trigger or expiry |

**State annotations:**
- `[Loading]` — Show skeleton/spinner
- `[Empty]` — Show empty state with illustration
- `[Error]` — Show error message with recovery action
- `[Success]` — Show success confirmation with next action

---

## 3. Core Flow: New User Onboarding

**Entry points:** Homepage "Start Your Story" CTA, Instagram ad, Google ad, Referral link, WhatsApp share

```
[01] [A] User clicks primary CTA: "Start Your Story"
     → S: Scrolls smoothly to a brief intro section
     → A: "Let's Begin" or "Learn More First"

[02] [A] User clicks "Let's Begin"
     → S: Full-screen overlay fades in with mood-setting animation
       (warm gradient, slow particle animation of floating scent molecules)
     → A: User reads: "Find a quiet moment. Close your eyes. Breathe."
     → A: "I'm Ready" button

[03] [S] System checks for existing session/account
     → D: Is user logged in?
       ├── YES → Skip to [05]
       └── NO → Continue to [04]

[04] [A] Account prompt (soft — not mandatory yet)
     → S: "To save your story, we recommend signing up. Or continue as a guest."
     → A: "Sign Up" / "Continue as Guest" / "Sign In"
     → D: User choice
       ├── Sign Up → Trigger Account Creation Flow (Core Flow 10)
       ├── Sign In → Trigger Account Login Flow (Core Flow 10)
       └── Guest → Continue to [05]

[05] [S] Rasa introduction animation
     → S: Text types out letter by letter:
       "Hello. I'm Rasa. I craft perfumes from memories.
        I'll ask you a few questions. Answer as little or as much as you like.
        There are no wrong answers — only your story."
     → A: "I Understand" button

[06] [A] User clicks "I Understand"
     → S: First prompt appears with soft fade-in
     → S: Background shifts to a deep warm color
     → A: Text input area appears with placeholder: "Type your answer here..."

[07] → Transition to Story Conversation Flow (Core Flow 4)
```

**Error states:**
- `[Network error at [02]]` → Show "Connection lost. Your story will be saved when you return." + retry button
- `[Session timeout during intro]` → Save progress, next visit shows "Welcome back — continue your story?"

---

## 4. Core Flow: Story Conversation

**This is the heart of the Historia experience.** Rasa guides the user through a branched narrative conversation to build a fragrance brief.

```
[01] [A] User enters first response to Rasa's opening prompt
     → S: Text is sent to AI inference endpoint
     → L: Rasa "thinking" animation (animated ink swirl, 2–4 seconds)
     → S: Sentiment analysis runs on the response
     → D: Sentiment category: Joy / Nostalgia / Melancholy / Peace / Excitement

[02] [S] Rasa responds with empathy and follow-up question
     → S: Response generated based on:
       • Detected sentiment
       • Keywords extracted (places, people, objects, colors, weather, emotions)
       • Conversation depth counter
     → A: User reads and responds
     → S: Save response to conversation thread

[03] [S] Conversation state machine increments counter
     → D: Counter value:
       ├── < 5 exchanges → Continue to [04]
       ├── 5 exchanges → Offer "Explore Deeper" or "Create My Scent"
       ├── 10+ exchanges → Rasa synthesizes and offers to conclude
       └── User uses "Create My Scent" phrase → Skip to [10]

[04] [D] Branching based on detected keywords
     → System maintains a "memory map" of mentioned concepts
     → Example branches:
       • "Rain" → "Do you mean the smell of rain on dry earth (petrichor), or rain on a city street?"
       • "Grandmother" → "What did her kitchen smell like? Her garden? Her hands?"
       • "Forest" → "Was it a dense pine forest, a tropical jungle, or an oak woodland?"
       • "Ocean" → "A stormy sea or a calm Mediterranean morning?"
     → A: User selects a path or describes in their own words

[05] [V] Input validation
     → S: Check for empty submission, profanity, or gibberish
     → D: Is input valid?
       ├── YES → Continue to [06]
       └── NO → "I didn't quite catch that. Could you tell me more?" (User retries)

[06] [S] Sentiment re-evaluation (every 3 exchanges)
     → S: Running sentiment score updated
     → S: Emotional arc tracked (e.g., "started joyful, shifted to reflective")
     → D: If sentiment drops sharply (distress detected):
       └── Rasa offers gentle shift: "Would you like to tell me a happy memory instead?"

[07] [A] User continues conversation (loop [01]–[06])
     → S: Conversation context window grows
     → S: Rasa builds internal formula representation:
       • Note families detected (citrus, floral, woody, oriental, fresh, gourmand)
       • Intensity preferences (subtle ↔ bold)
       • Gender association (if mentioned, but not default)
       • Season/time association
       • Occasion association

[08] [S] At exchange 3, 5, and 8 — Rasa offers "interim reflection"
     → S: "Here's what I'm sensing so far..." with animated visual card
     → A: User can agree ("That's right"), correct ("Not quite"), or continue

[09] [D] User triggers "Create My Scent"
     → S: Rasa responds: "I'd love to create your scent. Before I do, is there anything
       you'd like to add about your memory?"
     → A: User adds final thoughts or confirms "I'm ready"

[10] [S] Rasa synthesis phase
     → S: "Thank you for sharing your story. Give me a moment to dream your scent..."
     → L: Synthesis animation (60–120 seconds):
       • Stage 1: "Reading your memory" (30s)
       • Stage 2: "Choosing the notes" (30s)
       • Stage 3: "Composing the blend" (30s)
       • Stage 4: "Naming your signature" (15s)
     → Transition to Formula Generation Flow (Core Flow 5)
```

**Error states:**
- `[API timeout during synthesis]` → "Your story is being held with care. This sometimes takes a moment longer." + show progress bar
- `[Content filter triggered]` → "I want to make sure our conversation stays comfortable for everyone. Could you rephrase?"
- `[Conversation too short (< 3 exchanges)]` → "I'd love a little more to work with. Could you tell me about one more thing?"
- `[Conversation too long (> 20 exchanges, information-dense)]` → "You've shared so much. Let me focus on the essence of what you've told me."

**Edge cases:**
- `[User writes a novel-length response]` → Truncate to 1000 tokens, show "I received your message. Let me focus on the key images you painted."
- `[User answers in a non-language (emojis, symbols)]` → "Beautiful images. Can you put words to them?"
- `[User switches language mid-conversation]` → Rasa detects and responds in the same language (Indonesian supported as primary)

---

## 5. Core Flow: Formula Generation & Display

```
[01] [S] AI processes full conversation → generates 9-note formula
     → S: Formula structure:
       • 3 Top notes (citrus, light fruits, green, spices)
       • 3 Heart notes (floral, herbal, spicy, fruity)
       • 3 Base notes (wood, resin, musk, amber, vanilla)
     → S: Each note assigned a percentage (sum = 100%)
     → S: Rasa generates "Story of the Formula" prose (3–5 sentences)

[02] [S] Formula goes to human perfumer review queue
     → S: Queue priority: real-time during business hours (Jakarta 09:00–18:00 WIB)
     → D: Business hours?
       ├── YES → Perfumer reviews within 15 minutes (automated flag system)
       └── NO → "Your formula is in our perfumer's queue. You'll have it by [time]."

[03] [S] Perfumer review backend process
     → V: Balance check (top/heart/base ratios within acceptable range)
     → V: Ingredient availability check
     → V: Allergen compliance (EU IFRA standards + BPOM permitted substances)
     → V: Cost-to-price ratio check
     → D: All checks pass?
       ├── YES → Formula approved, proceed to [04]
       └── NO → Perfumer adjusts notes, notes added: "Adjusted by [Perfumer Name]"

[04] [S] Formula reveal animation begins
     → S: Full-screen transition: dark background, gold particles
     → S: Bottle silhouette appears in center (empty)
     → S: Animated liquid fills bottle from bottom up (gradient based on dominant note color)
     → S: Top notes appear first as floating text labels
     → S: Heart notes appear second, partially overlapping
     → S: Base notes appear third, largest type

[05] [S] Formula card renders
     → Visual card layout:
       ┌──────────────────────────────────────────┐
       │  [Bottle illustration]                    │
       │                                           │
       │  YOUR SCENT                               │
       │  "The Memory of [Generated Name]"         │
       │                                           │
       │  TOP NOTES                                │
       │  ● Bergamot (8%)    ● Pink Pepper (5%)   │
       │  ● Green Tea (7%)                         │
       │                                           │
       │  HEART NOTES                              │
       │  ● Rose Absolute (12%) ● Iris (10%)       │
       │  ● Cardamom (8%)                          │
       │                                           │
       │  BASE NOTES                               │
       │  ● Sandalwood (20%) ● Vanilla (15%)      │
       │  ● Amber (10%)   ● Musk (5%)             │
       │                                           │
       │  "Your story of rain and old libraries    │
       │   became a scent of petrichor, iris,      │
       │   and sandalwood — a quiet strength."     │
       │                                           │
       │  [Adjust]  [Love It — Continue]           │
       └──────────────────────────────────────────┘

[06] [A] User clicks "Adjust"
     → S: Slide-out panel appears with controls:
       • "Make it brighter / darker / softer / more complex"
       • "Less [note]" / "More [note]"
       • "I wanted something more [adjective]"
     → A: User provides feedback
     → S: AI regenerates adjusted formula (back to [01])
     → Limit: Maximum 2 adjustments per conversation

[07] [A] User clicks "Love It — Continue"
     → S: Formula saved to cart / user profile (if logged in)
     → S: Transition to Bottle Customization Flow (Core Flow 6)
```

**Error states:**
- `[Ingredient out of stock during review]` → Perfumer substitute + annotation: "We replaced [note] with [alternative] — equally beautiful, and it supports our commitment to [reason]"
- `[Formula exceeds price threshold]` → Adjust blend by reducing costlier ingredients, notify user of minor adjustment
- `[Adjustment loop exceeds limit (3+)]` → "Let's involve a human perfumer to perfect this." → Free perfumer consultation call

---

## 6. Core Flow: Bottle Customization

```
[01] [A] User enters bottle customization interface
     → S: 3D rendered bottle rotates slowly on screen (WebGL or turntable video)
     → S: Default config: 50ml, Clear glass, Gold cap, No engraving
     → A: User sees all customization options in a sidebar or bottom tray

[02] [A] Step 1: Select Size
     → A: Options:
       • 30ml (Rp 590.000) — "For a first chapter"
       • 50ml (Rp 850.000) — "For a lasting story" *most popular*
       • 100ml (Rp 1.350.000) — "For your legacy"
     → S: 3D bottle updates scale in real-time
     → S: Price updates immediately

[03] [A] Step 2: Select Bottle Color
     → A: Options: Clear / Smoked / Amber / Deep Blue / Sage Green / Black
     → S: Bottle color updates in 3D view
     → S: Color name + short story: "Smoked — for memories held in shadow and light"

[04] [A] Step 3: Select Cap Style
     → A: Options:
       • Classic faceted (default) — gold, silver, or black metal
       • Wood turned — walnut or olive wood (Rp 75.000 surcharge)
       • Marble — Carrara marble (Rp 200.000 surcharge, limited availability)
     → S: Cap swaps on 3D model

[05] [A] Step 4: Engraving (optional)
     → A: User types up to 40 characters
     → S: Live preview on bottle (gold foil engraving effect)
     → V: Character limit enforced with counter
     → V: Profanity filter

[06] [A] Step 5: Label Style
     → A: Options:
       • Classic — Minimal, centered text, gold foil
       • Illustrated — Small botanical/geometric illustration + text
       • Handwritten — Script font, more organic layout
     → A: Preview updates live

[07] [A] Step 6: Gift Options (toggle)
     → A: User toggles "This is a gift"
     → S: Additional fields appear:
       • Recipient name (required)
       • Occasion (dropdown: Birthday, Anniversary, Wedding, New Home, Just Because, Other)
       • Personal message (max 200 characters)
       • "Hide price on invoice" checkbox
     → S: Gift option changes packaging (gift box + ribbon + message card)

[08] [S] Summary panel updates in real-time
     → S: Shows:
       • Size + Price
       • Bottle color
       • Cap style
       • Engraving text (if any)
       • Label style
       • Gift status
       • Total price

[09] [A] User clicks "Add to Cart" or "Continue to Checkout"
     → S: Item added to cart
     → D: User actions:
       ├── "View Cart" → Cart page
       └── "Checkout" → Checkout Flow (Core Flow 7)
```

**Error states:**
- `[Engraving includes profanity]` → "Please choose words that capture your story beautifully."
- `[Selected wood cap out of stock]` → "Olive wood is currently resting. Would you like walnut or classic faceted instead?"
- `[3D model fails to load]` → Fallback to high-res static images with multiple angles

---

## 7. Core Flow: Checkout

```
[01] [A] User views cart page
     → S: Cart displays:
       • Product image (customized bottle rendering)
       • Formula name
       • Size + quantity
       • Customizations summary
       • Price
       • Subtotal
       • Estimated shipping (ongkir)
       • Total
     → A: "Proceed to Checkout" button (primary)

[02] [V] Cart validation
     → S: Check: Formula exists, ingredients available, price matches
     → D: Is cart valid?
       ├── YES → Continue
       └── NO → Show specific error + "Contact Support" button

[03] [A] User enters email address
     → S: Email field with validation
     → V: Valid email format
     → D: Does email exist in system?
       ├── YES → "Welcome back, [Name]!" → Pre-fill shipping if saved
       └── NO → Continue as new

[04] [A] User chooses order type
     → A: "Ship to me" / "Pick up in Jakarta (Kemang)" / "Send as gift"
     → D: Based on choice:
       ├── Ship → Show shipping address form [05]
       ├── Pickup → Show pickup info [05a]
       └── Gift → Show recipient address form [05b]

[05] [A] Shipping address form (Indonesian format)
     → S: Fields: Nama Lengkap, No. HP (+62 prefix, auto-format),
       Provinsi (dropdown), Kota/Kabupaten (cascading dropdown),
       Kecamatan, Kelurahan/Desa, Alamat (Jalan, RT/RW),
       Kode Pos
     → V: Required fields marked, format validation per Indonesian standard
     → A: "Use as billing address" checkbox (default checked)

[05a] [S] Pickup information
     → S: "Available for pickup at our Jakarta atelier:
        Jl. Kemang Raya No. 42, Jakarta Selatan
        Monday–Saturday, 09:00–18:00 WIB
        Please allow 14 days for your scent to macerate."
     → A: User selects preferred date range

[05b] [S] Gift flow address
     → S: Same as [05] but labeled "Recipient's Address"
     → S: Gift message displayed as confirmation
     → S: "Hide price" checkbox (default checked)

[06] [A] Shipping method selection
     → S: Options:
       • JNE REG (3–7 business days) — Rp 20.000 / Free over Rp 150.000
       • J&T Express (1–2 business days) — Rp 50.000
       • Sicepat Express (1–2 business days) — Rp 50.000
       • Sicepat BEST (3–7 business days) — Rp 15.000
       • GoSend Same Day (Jabodetabek) — Rp 70.000
       • GrabExpress Same Day (Jabodetabek) — Rp 70.000
       • Pickup (Jakarta) — Free
     → S: Estimated delivery date shown for each, in WIB

[07] [A] User enters billing information
     → S: If billing different from shipping → separate form
     → S: Fields: Nama Lengkap, Alamat (same structure as [05]), NPWP (optional)

[08] [A] Payment method selection
     → A: Options:
       • QRIS (Scan with any e-wallet or banking app)
       • Virtual Account (BCA / Mandiri / BNI / BRI)
       • E-Wallet (GoPay / OVO / Dana / ShopeePay / LinkAja)
       • Credit Card (Visa / Mastercard / JCB)
       • Bank Transfer (Manual — upload receipt)
       • Convenience Store (Alfamart / Indomaret)
       • Installment (GoPay Later / Kredivo / Akulaku / Home Credit — 3/6/12 months)
     → S: If Installment → show breakdown: "3 payments of Rp 290.000"
     → S: Payment form appears based on selection

[09] [A] User enters payment details
     → S: Midtrans Snap / Xendit.js iframe (PCI-compliant)
     → V: Card validation (Luhn check, expiry, CVC)
     → V: OTP/2FA via banking app (replaces 3D Secure)

[10] [A] User reviews order summary
     → S: Full summary with all details:
       • Formula name + story excerpt
       • Bottle customization
       • Shipping address
       • Gift preference
       • Shipping method + cost
       • Subtotal + tax + total
       • Payment method (masked)
     → A: Order notes textarea (optional)

[11] [A] User clicks "Selesaikan Cerita Saya" (Complete My Story)
     → S: Submit to payment processor (Midtrans/Xendit)
     → L: Loading state with message: "Rasa sedang menyiapkan pesananmu..."
     → D: Payment result:
       ├── SUCCESS → Continue to [12]
       ├── DECLINED → Show error with specific reason + retry/different method
       ├── PENDING (QRIS/VA) → Show pending state with instructions
       └── PENDING (OTP) → Handle OTP input

[12] [S] Order confirmation screen
     → S: Confetti animation (subtle)
     → S: "Ceritamu Sedang Diciptakan" (Your Story Is Being Crafted)
     → S: Order details:
       • Order number: HST-[year]-[sequential 5-digit]
       • Formula name
       • Estimated delivery date
       • Link to order tracking page (or QR code)
     → S: Confirmation sent via WhatsApp + Email
     → A: "Track Your Order" / "Continue Shopping" / "Share Your Story"
```

**Error states:**
- `[QRIS expired]` → "QR code telah kedaluwarsa. Silakan refresh untuk mendapatkan kode baru."
- `[Payment declined — insufficient funds]` → "Your card was declined. Try a different card or payment method."
- `[Payment declined — fraud check]` → "For security, please contact your bank or try another method."
- `[OTP/2FA failure]` → "OTP authentication did not complete. Please try again."
- `[Address validation failure]` → "We couldn't verify this address. Suggestions: [corrected address]. Or continue with your entered address."
- `[Out of stock during checkout]` → "One of your chosen notes just sold out. Choose a substitute or we'll select a beautiful alternative."
- `[Server error on order submission]` → "Your order is safe. We'll retry processing. If you see a charge, your order went through." + support contact

**Edge cases:**
- `[User closes browser during payment processing]` → Backend idempotency key ensures no double charge. WhatsApp/Email if order went through.
- `[Country not in shipping list]` → "We currently ship within Indonesia. For international shipping (DHL/FedEx), please contact us."
- `[Cart expires due to formula changes]` → "Your formula has been updated slightly since you added it. Review before purchasing."
- `[Convenience store payment timeout]` → Payment code expires in 48 hours. User can regenerate.

**QRIS Flow Detail:**
```
[08a] [A] User selects QRIS
     → S: Midtrans/Xendit generates QR code image
     → S: Display: QR code (large, centered), amount, merchant name
     → S: Instructions: "Scan dengan aplikasi e-wallet atau mobile banking"
     → S: Countdown timer: 5 minutes
     → S: Webhook listener active for auto-confirmation
     → D: Payment detected?
       ├── YES → Auto-confirm, proceed to [12]
       └── NO → On timeout: "QR code expired" + refresh button
```

**Virtual Account (VA) Flow Detail:**
```
[08b] [A] User selects Virtual Account
     → A: User selects bank: BCA / Mandiri / BNI / BRI
     → S: Generate VA number (unique per transaction)
     → S: Display: Bank logo, VA number (large + copy button), amount, expiry (24h)
     → S: Instructions: "Transfer ke nomor Virtual Account di atas melalui [Bank] mobile banking atau ATM"
     → S: Webhook listener for auto-confirmation
     → D: Payment detected?
       ├── YES → Auto-confirm
       └── NO → After 24h: VA expired, offer alternative method
```

**Convenience Store Flow Detail:**
```
[08c] [A] User selects Convenience Store
     → A: User selects: Alfamart / Indomaret
     → S: Generate payment code
     → S: Display: Store logo, payment code (large), amount, expiry (48h)
     → S: Instructions: "Tunjukkan kode ini ke kasir Alfamart/Indomaret terdekat. Bayar sejumlah Rp [amount]."
     → S: Webhook listener for auto-confirmation
     → D: Payment detected?
       ├── YES → Auto-confirm
       └── NO → After 48h: code expired, offer alternative
```

**Installment Flow Detail:**
```
[08d] [A] User selects Installment
     → A: User selects provider: GoPay Later / Kredivo / Akulaku / Home Credit
     → S: Show installment options: 3 months / 6 months / 12 months
     → S: Show per-month amount: "Rp [total/3]/bulan x 3 bulan"
     → S: Redirect to provider's checkout page
     → S: Return URL handling on completion
     → D: Approval?
       ├── APPROVED → Proceed to [12]
       └── DECLINED → "Installment was not approved. Try another method."
```

---

## 8. Core Flow: Order Tracking

```
[01] [A] User navigates to order tracking
     → S: Entry methods:
       • Order confirmation email → click "Track Your Order"
       • Account dashboard → My Orders → Select order
       • WhatsApp tracking link
       • Manual entry: order number + email

[02] [V] Validate order number + email combination
     → D: Match found?
       ├── YES → Show tracking dashboard [03]
       └── NO → "Order not found. Check your details or contact support."

[03] [S] Order status timeline display
     → S: Vertical timeline with animated nodes
     → S: Each stage shows: Status name, date/time (WIB), description
     → S: Current stage highlighted and pulsing

[04] [S] Stage 1: "Ceritamu Sedang Diinterpretasi" (Days 1–2)
     → S: Display: Rasa icon + text
     → S: "Rasa is reviewing your conversation and refining the formula."
     → S: Optional: "See what Rasa heard" — expandable section with keywords extracted

[05] [S] Stage 2: "Sentuhan Perfumer" (Day 2–3)
     → S: Display: Human hand icon
     → S: "A master perfumer is reviewing your formula and sourcing the finest ingredients."
     → S: Optional: "Meet the perfumer" — link to perfumer bio (randomly assigned)

[06] [S] Stage 3: "Maserasi" (Days 3–17)
     → S: Display: Hourglass / aging icon
     → S: Progress bar over 14 days
     → S: "Your scent is resting and maturing. Good things take time."
     → S: Daily "scent note" — "Day [N]: The rose is deepening. The sandalwood is anchoring."

[07] [S] Stage 4: "Pembotolan" (Days 17–20)
     → S: Display: Bottle icon
     → S: "Your chosen bottle is being filled by hand."
     → S: Optional: Photo of actual bottling process (generic, rotated per batch)

[08] [S] Stage 5: "Kontrol Kualitas" (Day 20–21)
     → S: Display: Checkmark icon
     → S: "Every batch is tested for perfection before it leaves our atelier."

[09] [S] Stage 6: "Pengemasan" (Day 21–22)
     → S: Display: Box icon
     → S: "Your scent is being wrapped with care."

[10] [S] Stage 7: "Dikirim" (Day 22+)
     → S: Display: Truck icon
     → S: Carrier: JNE / J&T / Sicepat (with logo)
     → S: Tracking number + carrier link
     → S: Estimated delivery date
     → S: Real-time carrier tracking embedded via API (JNE/J&T/Sicepat tracking)

[11] [S] Stage 8: "Telah Tiba"
     → S: Display: Home icon with checkmark
     → S: "Your story has arrived."
     → S: A: "Rate Your Experience" button
     → S: A: "Share Your Unboxing" button
     → S: A: "Reorder" button
```

**Error states:**
- `[Carrier tracking API down]` → "Tracking JNE/J&T sedang tidak tersedia sementara. Berikut nomor resi untuk pengecekan manual."
- `[Order stuck in same stage for > 2x expected time]` → "Your order is taking a little longer than expected. We're on it." + support contact (WhatsApp)

---

## 9. Core Flow: Reorder

```
[01] [A] User triggers reorder
     → S: Entry methods:
       • Account dashboard → "Reorder" button on past order
       • WhatsApp reminder → "Your scent is running low" → "Order Again"
       • Bump on delivery page → "Love it? Save your formula."
       • WhatsApp → "Reorder your last scent?"

[02] [S] Display saved formula details
     → S: Formula card (same as original):
       • Name, date created
       • Notes with percentages
       • Story excerpt
       • Original bottle customization
     → S: "This will be the same formula. Each batch may have subtle variation
       due to natural ingredients, but we guarantee the same composition."

[03] [A] User confirms reorder
     → D: Same or different?
       ├── SAME → Skip to bottle selection [04]
       └── DIFFERENT → "Would you like to tell Rasa a new story for a new scent?"

[04] [A] Bottle selection
     → S: Saved configuration pre-selected
     → A: User can change: size, color, cap, engraving, label
     → S: Price updated

[05] [A] "Add to Cart" or "Buy Again"
     → S: Item added to cart
     → A: Proceed to Checkout (Core Flow 7)
```

---

## 10. Core Flow: Account Creation & Login

```
[01] [A] User navigates to Sign Up / Sign In
     → S: Modal or page with two tabs: "Sign In" | "Sign Up"

[02] [A] Sign Up form
     → S: Fields: Nama Lengkap, Email, No. HP (+62), Password (min 8 chars)
     → V: Email format, Password strength (visual indicator)
     → V: Phone format +62
     → A: "Buat Akun" button
     → A: Age confirmation checkbox (17+)

[03] [S] Account creation
     → S: POST /api/auth/register
     → S: UU PDP consent checkbox: "I agree to the processing of my personal data"
     → D: Email already exists?
       ├── YES → "This email is already registered. Sign in instead."
       └── NO → Continue

[04] [S] Send verification via WhatsApp + Email
     → S: "Welcome to Historia" message with verification link
     → S: If user came from story conversation → link story to new account

[05] [A] User verifies email
     → S: Account activated
     → S: Redirect to profile or back to story (if in progress)

[06] [A] Sign In flow
     → S: Fields: Email, Password
     → A: "Sign In" button
     → V: Credential check
     → D: Valid credentials?
       ├── YES → Redirect to dashboard
       └── NO → "Invalid email or password. Try again or reset password."

[07] [A] Password reset
     → S: "Forgot password?" link → email with reset token (expires 1 hour)
     → S: Reset form: New password, Confirm password
     → S: Success → redirect to sign in
```

---

## 11. Core Flow: Journal Reading

```
[01] [A] User navigates to /journal
     → S: Grid of article cards (12-column layout, 3–4 columns depending on viewport)
     → S: Each card: Featured image, Category tag, Title, Excerpt, Date, Read time
     → S: Filters: Category (Ingredient Stories, Perfumer Notes, Memory Essays, Brand News)
     → S: Sort: Newest / Most Read / Editor's Pick

[02] [A] User clicks article card
     → S: Article page loads:
       • Full-width hero image
       • Category + date + read time
       • Title (IvyPresto, large)
       • Byline: "By [Author Name]"
       • Body (Cormorant Garamond, generous leading, max-width 680px centered)
       • Pull quotes styled with decorative opening mark
       • Inline images with captions
       • Related articles at bottom

[03] [A] Reading interactions
     → A: Scroll → reading progress bar at top
     → A: Highlight text? (future — "save this quote")
     → A: "Share this article" — social share buttons
     → A: "Save to read later" — bookmark (requires account)

[04] [S] Recommended articles
     → S: At bottom: "Continue Reading" — 3 articles based on:
       • Same category
       • Related ingredients mentioned in article
       • Most-read by other readers of this article
```

---

## 12. Error Flows

### 12.1 Network Interruption During Story Conversation
```
[01] [S] Client detects network loss (navigator.onLine = false)
     → S: Show persistent banner: "Connection lost. Your story is saved locally."
     → S: Auto-save current conversation to localStorage every 15 seconds
     → S: Disable "Create My Scent" button

[02] [S] Network restored
     → S: Sync local data to server
     → D: Sync successful?
       ├── YES → Hide banner, enable all actions
       └── NO → "We couldn't save your story. Please check your connection and try again."
```

### 12.2 Payment Decline
```
[01] [E] Midtrans/Xendit returns decline code
     → S: Map decline code to user-friendly message:
       • "card_declined" → "Your card was declined. Please try a different card."
       • "insufficient_funds" → "Your card has insufficient funds. Try another method."
       • "fraudulent" → "This transaction was flagged. Please contact your bank."
       • "expired_card" → "Your card has expired. Please use a different card."
       • "processing_error" → "An error occurred. Please try again."
       • "qr_expired" → "QR code has expired. Please refresh."
       • "va_expired" → "Virtual Account has expired. Please try a different method."

[02] [A] User retries or selects different payment method
     → S: Reset payment form
     → S: Offer alternative methods more prominently
```

### 12.3 Formula Generation Failure
```
[01] [E] AI model returns error or invalid output
     → S: Log error with conversation ID for debugging
     → S: "Rasa encountered a moment of reflection. Let me try again."
     → S: Retry up to 2 times
     → D: Retry successful?
       ├── YES → Continue to formula display
       └── NO → Flag for human perfumer to create formula manually (48h SLA)
```

### 12.4 Session Timeout
```
[01] [S] 30 minutes of inactivity detected
     → S: Show modal: "Your story is still here. Do you want to continue?"
     → A: "Continue" / "Save & Leave" / "I'm done"
     → D: User action:
       ├── Continue → Resume from last saved point
       ├── Save & Leave → Save conversation, send WhatsApp: "Your story is waiting"
       └── I'm done → Save as complete, prompt to finish formula
```

---

## 13. Edge Cases

| Edge Case | Handling |
|---|---|
| **Browser close mid-conversation** | Auto-save every 15s to localStorage + server draft. On return: "Welcome back. Continue where you left off?" |
| **User opens two tabs** | Server tracks active session. Second tab shows warning: "You have an active story in another tab." |
| **Ad blocker blocks Rasa API** | Detect failure → fallback to REST polling instead of SSE. Show graceful degradation message. |
| **Very long conversation (> 1 hour)** | "You've shared so much. Would you like to synthesize what we have, or continue?" |
| **User deletes their account** | UU PDP compliance: full delete within 30 days. Formulas anonymized for quality data. |
| **Browser doesn't support WebGL for 3D bottle** | Fallback to high-res video turntable or static image carousel. |
| **Screen reader accessibility** | All animations have `prefers-reduced-motion` fallback. ARIA labels on all interactive elements. |
| **Keyboard-only navigation** | Full tab order, skip-to-content links, no drag-only interactions. |
| **Mobile network interruption during checkout** | Idempotency keys prevent double charge. User can resume checkout on any device. |
| **Ingredient becomes unavailable mid-flow** | Real-time availability check at formula generation. Substitute with explanation. |
| **QRIS/VA/Convenience Store payment pending indefinitely** | Background webhook polling every 30s. After 24h (VA) or 48h (convenience store), auto-expire and notify user. |
| **Convenience store payment code lost** | User can regenerate code via order detail page (within validity period). |
| **WhatsApp API rate limited** | Fall back to SMS/Email for critical notifications. Queue non-urgent messages. |
| **JNE/J&T tracking API timeout** | Show last known status + tracking number for manual lookup on carrier website. |

---

## 14. Flow Diagram Notation (ASCII Art)

### 14.1 Story Conversation Flow

```
                    ┌──────────────────────┐
                    │  User clicks          │
                    │  "Start Your Story"   │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Rasa intro animation │
                    │  + mood setting        │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Rasa asks question   │◄──────────────┐
                    └──────────┬───────────┘                │
                               │                            │
                    ┌──────────▼───────────┐                │
                    │  User responds       │                │
                    └──────────┬───────────┘                │
                               │                            │
                    ┌──────────▼───────────┐                │
                    │  Sentiment analysis   │                │
                    │  + keyword extraction  │               │
                    └──────────┬───────────┘                │
                               │                            │
                    ┌──────────▼───────────┐                │
                    │  Exchange counter     │                │
                    └──────────┬───────────┘                │
                               │                            │
                ┌──────────────┼──────────────┐             │
                │              │              │             │
        ┌───────▼──────┐ ┌────▼─────┐ ┌─────▼──────┐      │
        │  < 5          │ │  5-8      │ │  10+ OR    │      │
        │  exchanges    │ │  exchange │ │  "Create"  │      │
        └───────┬──────┘ └────┬─────┘ └─────┬──────┘      │
                │             │              │             │
                └─────────────┼──────────────┘             │
                              │                            │
                    ┌─────────▼──────────┐                 │
                    │  Offer to conclude │                 │
                    └─────────┬──────────┘                 │
                              │                            │
                    ┌─────────▼──────────┐                 │
                    │  User continues?   │─────── YES ────┘
                    └─────────┬──────────┘
                              │ NO
                    ┌─────────▼──────────┐
                    │  Rasa synthesis    │
                    │  animation         │
                    └─────────┬──────────┘
                              │
                    ┌─────────▼──────────┐
                    │  Formula reveal    │
                    └────────────────────┘
```

### 14.2 Checkout Flow

```
                    ┌──────────────────────┐
                    │  Cart page           │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Cart validation     │
                    └──────────┬───────────┘
                               │ FAIL
                    ┌──────────▼───────────┐
                    │  Show error          │──→ Support
                    └──────────┬───────────┘
                               │ PASS
                    ┌──────────▼───────────┐
                    │  Email entry         │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Returning user?     │
                    └──────────┬───────────┘
                          ┌────┴────┐
                          │         │
                    ┌─────▼──┐ ┌───▼─────┐
                    │ Prefill│ │ New     │
                    │ address│ │ address │
                    └─────┬──┘ └───┬─────┘
                          │         │
                    ┌─────▼─────────▼─────┐
                    │  Shipping method     │
                    │  (JNE/J&T/Sicepat/  │
                    │   GoSend/GrabExpress)│
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Payment method     │
                    │  (QRIS/VA/E-Wallet/ │
                    │   CC/Bank Transfer/ │
                    │   Convenience Store)│
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Payment form       │
                    │  (Midtrans Snap/    │
                    │   Xendit.js)        │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Review + Selesaikan│
                    │  Cerita Saya        │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Payment processor  │
                    └──────────┬──────────┘
                          ┌────┴────┐
                          │         │
                    ┌─────▼──┐ ┌───▼─────┐
                    │ Success│ │ Decline │──→ Retry
                    └─────┬──┘ └─────────┘
                          │
                    ┌─────▼──────────────┐
                    │  Order confirmation│
                    │  (WhatsApp + Email)│
                    └────────────────────┘
```

### 14.3 New User Onboarding Flow

```
                    ┌──────────────────────┐
                    │  Landing page        │
                    └──────────┬───────────┘
                               │ click "Start Your Story"
                    ┌──────────▼───────────┐
                    │  Mood-setting overlay│
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Session check       │
                    └──────────┬───────────┘
                          ┌────┴────┐
                    LOGGED IN    NOT LOGGED IN
                          │         │
                          │    ┌────▼────┐
                          │    │ Prompt  │
                          │    │ Sign Up │──→ Guest
                          │    └────┬────┘
                          │         │
                    ┌─────▼─────────▼─────┐
                    │  Rasa introduction  │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  First prompt       │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Story Conversation │
                    │  (See Flow 14.1)    │
                    └─────────────────────┘
```

### 14.4 QRIS Payment Flow

```
                    ┌──────────────────────┐
                    │  User selects QRIS   │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Generate QR code    │
                    │  (Midtrans/Xendit)   │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  Display QR + timer  │
                    │  (5 min countdown)   │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │  User scans with     │
                    │  e-wallet/banking app│
                    └──────────┬───────────┘
                              ╱ ╲
                             ╱   ╲
                      ┌──────╱     ╲──────┐
                      │ YES │     │ NO    │
                      │ Paid│     │Expired│
                      └──┬──┘     └──┬────┘
                         │           │
                    ┌────▼────┐ ┌────▼──────┐
                    │ Auto-   │ │ Show      │
                    │ confirm │ │ refresh   │
                    │ + next  │ │ button    │
                    └─────────┘ └───────────┘
```


---

**Document prepared by Oracle Create**
**UX Flow Specification — Version 2.0 (Indonesia Market)**
**Date: July 2026**
**Primary Studio: Jl. Kemang Raya No. 42, Jakarta Selatan**
**Hours: Mon-Sat 09:00-18:00 WIB**
**Language: id (primary), en (secondary)**
