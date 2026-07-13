# [009] - AI Perfumer Rasa: Personality Quiz & Onboarding

## Overview
Build the 5-step interactive personality quiz that captures customer preferences (gender, scent memories, occasions, personality traits, style) and generates the foundation data for AI-powered perfume creation.

## Objective
Create an emotionally engaging onboarding experience that translates customer life stories into scent profiles, using Indonesia-specific cultural references in questions, images, and scent associations.

## Requirements
- [ ] 5-step quiz with progress bar (Langkah 1/5, etc.)
- [ ] Step 1 - Gender & Style: "Pilih identitas parfummu" with 2-3 options (maskulin, feminine, netral), each with illustration and subtitle
- [ ] Step 2 - Scent Memory: "Aroma apa yang mengingatkanmu pada..." with 6 image cards (hujan tropis, pasar tradisional, kebun melati, pantai senja, kopi pagi, kue ibu). Each card shows illustration + scent name. Select up to 3
- [ ] Step 3 - Occasion: "Kapan kamu akan memakainya?" with cards (Sehari-hari, Acara Spesial, Kencan Malam, Hadiah)
- [ ] Step 4 - Personality: "Pilih kata yang paling menggambarkanmu" with options (Elegan, Berani, Lembut, Misterius, Ceria, Klasik, Modern, Alami). Select up to 3
- [ ] Step 5 - Style: "Gaya parfum favoritmu?" with scent family cards (Fresh & Citrus, Floral, Woody & Earthy, Oriental & Spicy, Green & Aromatic). Select primary + secondary
- [ ] Questions and options in Bahasa Indonesia with culturally relevant references
- [ ] Each step has smooth animated transitions (Framer Motion, duration 300ms, ease-out)
- [ ] Back/Next navigation buttons, skip option on Step 2-4
- [ ] Results summary before submission: "Ringkasan Preferensimu" showing all selections
- [ ] Submit button: "Buat Parfumku" with loading state
- [ ] API sends quiz responses to AI engine for formula generation
- [ ] Step indicators show completed, current, and upcoming steps
- [ ] Indonesian scent memory references: melati (jasmine), kenanga (ylang-ylang), cendana (sandalwood), akar wangi (vetiver), pandan, kopi luwak, cengkeh
- [ ] Mobile-optimized: full-screen cards, bottom navigation buttons, swipe support

## Dependencies
- [ ] DEP-005: Global component library (Stepper, Button, Card, ProgressBar)
- [ ] DEP-016: AI Perfumer engine API for formula generation

## Source Documents
- `C:\Historia\docs\06_UX_Flow.md` - AI Perfumer flow (steps 1-5)
- `C:\Historia\docs\09_Website_UI_Specification.md` - Quiz UI specs
- `C:\Historia\docs\16_AI_Perfumer_Engine.md` - AI engine input schema

## Files to Create
- `frontend/src/app/(marketing)/ai-perfumer/page.tsx` - AI Perfumer landing/onboarding
- `frontend/src/app/(marketing)/ai-perfumer/quiz/page.tsx` - Quiz flow container
- `frontend/src/components/organisms/quiz/QuizStep1Gender.tsx` - Gender selection
- `frontend/src/components/organisms/quiz/QuizStep2Memory.tsx` - Scent memory cards
- `frontend/src/components/organisms/quiz/QuizStep3Occasion.tsx` - Occasion selection
- `frontend/src/components/organisms/quiz/QuizStep4Personality.tsx` - Personality tags
- `frontend/src/components/organisms/quiz/QuizStep5Style.tsx` - Scent family selection
- `frontend/src/components/organisms/quiz/QuizSummary.tsx` - Results review
- `frontend/src/components/molecules/QuizProgressBar.tsx` - Step progress indicator
- `frontend/src/components/molecules/QuizCard.tsx` - Reusable quiz option card
- `frontend/src/hooks/useQuizState.ts` - Quiz state management hook
- `frontend/src/lib/quiz/quizData.ts` - Quiz questions, options, images data
- `frontend/src/lib/quiz/scentMapping.ts` - Maps quiz answers to ingredients
- `backend/src/presentation/routes/quizRoutes.ts` - Quiz API routes
- `backend/src/application/services/QuizService.ts` - Quiz submission processing

## Database Changes
- Create quiz_responses table (user_id, session_id, responses JSONB, created_at)
- Create user_preferences table linking user to perfume profile

## API Endpoints
- `POST /api/quiz/submit` - Submit quiz answers for formula generation
- `GET /api/quiz/questions` - Fetch quiz questions (for i18n)
- `GET /api/quiz/scent-images` - Fetch scent memory images

### Frontend Components
QuizStep1Gender - Grid of gender cards with illustrations
QuizStep2Memory - Multi-select image cards (up to 3)
QuizStep3Occasion - Single-select occasion cards
QuizStep4Personality - Multi-select tag buttons (up to 3)
QuizStep5Style - Primary/secondary scent family selection
QuizSummary - Review all selections before submission
QuizProgressBar - 5-step progress indicator

### Backend Services
- QuizService: Validate and process quiz responses, map to ingredient weights, trigger AI engine

### Tests Required
- Unit: Test quiz validation (max 3 selections on step 2, required fields)
- Unit: Test scent mapping logic (responses -> ingredients with weights)
- Integration: Test quiz submission and formula generation trigger
- Integration: Test progress bar calculation (0%, 20%, 40%, 60%, 80%, 100%)
- E2E: Complete 5-step quiz -> review -> submit flow

### Acceptance Criteria
1. 5-step quiz renders with correct questions and options in Bahasa Indonesia
2. Progress bar updates correctly as user advances through steps
3. Back navigation preserves previous selections
4. Scent memory cards show culturally Indonesian references (melati, kenanga, cendana, etc.)
5. Summary screen shows all selections before final submission
6. Submission triggers AI formula generation successfully
7. Quiz works on mobile (375px) with touch-friendly card sizes
8. Animations between steps are smooth (300ms ease-out)

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Design reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
