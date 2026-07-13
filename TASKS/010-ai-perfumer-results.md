# [010] - AI Perfumer Rasa: Formula Results & Refinement

## Overview
Build the AI-generated formula results page showing the custom perfume composition with ingredient breakdown, scent profile visualization, interactive notes pyramid, and refinement controls.

## Objective
Transform quiz responses into an immersive results experience where customers see their personalized formula (top 3-5 ingredients with percentages), visualize the scent pyramid (top/heart/base notes), and refine their creation before ordering.

## Requirements
- [ ] Loading state: animated perfume bottle filling animation (2-3s) while AI generates formula
- [ ] Results header: custom perfume name (AI-generated based on personality), customer name, creation date
- [ ] Scent pyramid visualization: interactive 3-tier pyramid (top notes, heart notes, base notes) with 2-3 ingredients each, percentage bars, hover to reveal ingredient details
- [ ] Main ingredient breakdown: list of 5-8 ingredients with percentage bars, ingredient name, short description in Bahasa Indonesia ("Melati: memberikan kesan manis dan elegan pada parfum.")
- [ ] Scent profile radar chart: 5 axes (Freshness, Sweetness, Warmth, Intensity, Complexity) with AI score 1-10
- [ ] Scent personality summary: 3-4 sentences describing the perfume in Bahasa Indonesia, generated from quiz responses ("Parfum ini mencerminkan kepribadianmu yang elegan dan berani, dengan sentuhan melati yang lembut...")
- [ ] Refinement controls: intensity slider (1-10, default from AI), sweetness slider, "tambah sentuhan" buttons (add extra ingredients: vanilla, oud, citrus, musk, amber) each with description
- [ ] Price display: base price + additional ingredient costs, total in IDR (Rp)
- [ ] "Pesan Sekarang" CTA button -> add to cart flow
- [ ] "Simpan untuk Nanti" button -> save to wishlist/profile
- [ ] "Coba Lagi" button -> regenerate with different random seed
- [ ] Share button: copy link or share to WhatsApp with custom message
- [ ] Mobile responsive: stacked layout on mobile, side-by-side on desktop

## Dependencies
- [ ] DEP-009: Quiz submission endpoint providing user preferences
- [ ] DEP-016: AI Perfumer engine returning formula results

## Source Documents
- `C:\Historia\docs\06_UX_Flow.md` - Results display flow
- `C:\Historia\docs\09_Website_UI_Specification.md` - Results page UI specs
- `C:\Historia\docs\16_AI_Perfumer_Engine.md` - AI output schema (formula, pyramid, scores)

## Files to Create
- `frontend/src/app/(marketing)/ai-perfumer/hasil/page.tsx` - Results page
- `frontend/src/components/organisms/perfumer/ScentPyramid.tsx` - Interactive notes pyramid
- `frontend/src/components/organisms/perfumer/IngredientBreakdown.tsx` - Ingredient percentage list
- `frontend/src/components/organisms/perfumer/ScentRadarChart.tsx` - Radar chart visualization
- `frontend/src/components/organisms/perfumer/PerfumeSummary.tsx` - AI-generated description
- `frontend/src/components/organisms/perfumer/RefinementControls.tsx` - Slider + extra ingredients
- `frontend/src/components/organisms/perfumer/PriceBreakdown.tsx` - Price calculation display
- `frontend/src/components/molecules/perfumer/BottleLoading.tsx` - Animated loading state
- `frontend/src/hooks/useFormulaResults.ts` - Formula results fetching/state
- `backend/src/presentation/routes/formulaRoutes.ts` - Formula API routes
- `backend/src/application/services/FormulaService.ts` - Formula business logic

## Database Changes
- Create formulas table (user_id, quiz_session_id, name, description, pyramid_data JSONB, scores JSONB, price, status ENUM: draft, saved, ordered, created_at)

## API Endpoints
- `GET /api/formula/:id` - Get formula detail
- `POST /api/formula/:id/save` - Save formula to user profile
- `PUT /api/formula/:id/refine` - Update formula with refinement params
- `POST /api/formula/:id/regenerate` - Regenerate with new random seed
- `POST /api/formula/:id/add-to-cart` - Add formula to cart as custom product

### Frontend Components
ScentPyramid - Interactive 3-tier pyramid with hover ingredient details
IngredientBreakdown - List with percentage bars and descriptions
ScentRadarChart - 5-axis radar chart (canvas/SVG)
PerfumeSummary - AI-generated narrative text
RefinementControls - Sliders for intensity/sweetness, add-on ingredient buttons
PriceBreakdown - Base + additions price display (Rp)

### Backend Services
- FormulaService: Fetch, save, refine, regenerate formulas
- PriceCalculatorService: Calculate base and custom ingredient pricing

### Tests Required
- Unit: Test ingredient percentage sum equals 100%
- Unit: Test price calculation (base + additional ingredients)
- Unit: Test refinement slider constraints (1-10 range)
- Integration: Test save/load formula from database
- Integration: Test regeneration creates different formula
- E2E: Quiz -> loading animation -> results -> refine -> save flow

### Acceptance Criteria
1. Loading animation plays for 2-3 seconds during formula generation
2. Scent pyramid shows 3 tiers with correct ingredients and percentages
3. Radar chart renders with 5 axes and correct scores (1-10)
4. Ingredient percentages sum to 100%
5. Refinement sliders update price in real-time
6. "Tambah Sentuhan" buttons add extra ingredients with cost
7. Save/regenerate/add-to-cart buttons work correctly
8. All text in Bahasa Indonesia with culturally relevant descriptions
9. Mobile layout stacks vertically with readable text

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Design reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
