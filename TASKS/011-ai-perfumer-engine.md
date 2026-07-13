# [011] - AI Perfumer Engine: Formula Generation & Scoring

## Overview
Implement the AI Perfumer Rasa engine that transforms customer quiz responses into perfume formulas using deterministic ingredient-scoring algorithms, constraint-based optimization, and randomized variations.

## Objective
Build a production-ready formula generation system with 200+ Indonesian ingredients (melati, kenanga, cendana, akar wangi, pandan, kopi luwak, cengkeh, pala, kayu manis, sereh, jeruk bali, mangga, durian, kelapa, vanili, cokelat, kopi, teh, jahe, kunyit, daun pandan), weighted mapping from quiz responses to ingredients, constraint validation, and Lotus-inspired scoring (30 distinct evaluation criteria).

## Requirements
- [ ] Ingredient database with 200+ entries, each with: name (Indonesian + Latin), scent family, notes position (top/heart/base), intensity (1-10), sweetness (1-10), warmth (1-10), complexity (1-10), cost multiplier, description for UI, cultural significance tag
- [ ] Quiz-to-ingredient mapping: personality words -> ingredient weights (e.g. "Elegan" -> melati +3, mawar +2, cendana +1), scent memory -> ingredient boost (e.g. "hujan tropis" -> vetiver +3, akar wangi +2), occasion -> ingredient category filter, scent family -> primary note selection
- [ ] Formula generation algorithm: select top ingredients based on weighted scores, ensure pyramid balance (top 30-40%, heart 30-40%, base 20-30%), limit to 3-8 ingredients, ensure total percentage = 100%
- [ ] Refinement engine: intensity slider scales ingredient amounts, sweetness slider boosts sweet ingredients, "tambah sentuhan" adds optional ingredients and adjusts proportions
- [ ] Personality description generator: template-based narrative using quiz answers ("Parfum ini mencerminkan... dengan sentuhan... cocok untuk...")
- [ ] Perfume name generator: deterministic naming based on primary notes + personality (e.g. "Melati Elegan", "Cendana Berani", "Tropical Rain")
- [ ] Lotus-inspired evaluation: 30 criteria in 8 dimensions (Visual Appeal, Storytelling, Scent Identity, Occasion Fit, Personality Match, Uniqueness, Wearability, Overall Impressions), each scored 1-10
- [ ] Caching: formula results cached for 24h by quiz session ID, regenerate uses different random seed
- [ ] Seed-based randomization for reproducibility (same quiz + seed = same formula)
- [ ] All ingredient descriptions in Bahasa Indonesia with cultural context
- [ ] Performance: formula generated in <2s, refinement in <500ms

## Dependencies
- [ ] DEP-003: Database schema (ingredients table with 200+ entries, formulas table)
- [ ] DEP-009: Quiz submission data schema

## Source Documents
- `C:\Historia\docs\16_AI_Perfumer_Engine.md` - Full engine specification (algorithm, constraints, scoring, ingredients)

## Files to Create
- `backend/src/domain/perfumer/Ingredient.ts` - Ingredient entity and value objects
- `backend/src/domain/perfumer/Formula.ts` - Formula entity with constraints
- `backend/src/domain/perfumer/QuizResponse.ts` - Quiz response value object
- `backend/src/domain/perfumer/ScoringCriteria.ts` - Lotus 30 criteria types
- `backend/src/application/services/FormulaGeneratorService.ts` - Main formula generation algorithm
- `backend/src/application/services/ScoringService.ts` - Lotus scoring algorithm
- `backend/src/application/services/NameGeneratorService.ts` - Perfume naming
- `backend/src/application/services/DescriptionGeneratorService.ts` - Narrative generation
- `backend/src/application/services/RefinementService.ts` - Refinement controls
- `backend/src/infrastructure/repositories/IngredientRepository.ts` - Ingredient data access
- `backend/src/infrastructure/repositories/FormulaCache.ts` - Formula caching (Redis)
- `backend/src/infrastructure/perfumer/data/ingredients.ts` - 200+ ingredient dataset
- `backend/src/infrastructure/perfumer/data/personalityMapping.ts` - Quiz-to-ingredient weights
- `backend/src/infrastructure/perfumer/data/scentProfiles.ts` - Scent family definitions
- `backend/tests/unit/perfumer/FormulaGenerator.test.ts` - Generator tests

## Database Changes
None (uses existing ingredients and formulas tables from DEP-003)

## API Endpoints
- `POST /api/engine/generate` - Generate formula from quiz responses
- `POST /api/engine/refine` - Refine existing formula
- `POST /api/engine/regenerate` - Regenerate with new seed
- `GET /api/engine/ingredients` - List all ingredients with metadata
- `GET /api/engine/score/:formulaId` - Get Lotus scoring for a formula

### Frontend Components
None (backend-only engine, consumed by tasks 009, 010 APIs)

### Backend Services
- FormulaGeneratorService: Core algorithm, ingredient selection, pyramid balancing
- ScoringService: 30-criteria Lotus evaluation
- NameGeneratorService: Deterministic naming
- DescriptionGeneratorService: Template narrative generation
- RefinementService: Slider and add-on ingredient processing

### Tests Required
- Unit: Test ingredient selection and weight calculation from quiz input
- Unit: Test pyramid balance constraint (top 30-40%, heart 30-40%, base 20-30%)
- Unit: Test percentage normalization sums to 100%
- Unit: Test all 30 Lotus scoring criteria produce valid 1-10 scores
- Unit: Test seed-based determinism (same input = same output)
- Unit: Test refinement intensity/sweetness calculations
- Unit: Test description generation covers all required sections
- Integration: Test full pipeline: quiz input -> generate -> refine -> score
- Performance: Verify generation completes <2s

### Acceptance Criteria
1. Engine generates formula from valid quiz responses in <2s
2. Formula contains 3-8 ingredients, percentages sum to 100%
3. Pyramid balance: top 30-40%, heart 30-40%, base 20-30%
4. Same quiz + same seed produces identical formula (determinism)
5. Refinement sliders correctly scale ingredient proportions
6. "Tambah sentuhan" adds ingredient and adjusts all percentages
7. Lotus scoring produces 30 criteria scores, each 1-10
8. All 200+ ingredients have complete metadata and Indonesian descriptions
9. Description text in Bahasa Indonesia references cultural context

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Performance verified
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
