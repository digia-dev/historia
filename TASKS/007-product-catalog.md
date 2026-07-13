# [007] - Product Catalog & Collection Pages

## Overview
Build product catalog with collection listing, product detail page, advanced filtering, search, and Indonesian-language full-text search.

## Objective
Create a rich product discovery experience where customers browse by collection (5 collections: Classic Heritage, Modern Muse, Tropical Escape, Artisan Reserve, Custom Creation), filter by 200+ ingredients, price range, and scent profile, and view detailed product pages with AI-powered ingredient descriptions.

## Requirements
- [ ] Collection listing page: grid of 5 collection cards with image, name, description, product count
- [ ] Collection detail page: collection header + filtered product grid with pagination (20 products/page)
- [ ] Product detail page: image gallery (main image + 3-4 thumbnails), product name, description, price Rp, rating, review count, ingredient list with accordion, "Buat Versimu" button for AI Perfumer, "Tambah ke Keranjang" button, "Tambah ke Wishlist" heart icon
- [ ] Search bar in navigation: autocomplete dropdown with product suggestions, full-text search across product name, description, ingredients
- [ ] Filter sidebar: price range slider (Rp 50.000 - Rp 5.000.000), ingredients multi-select, scent profile (floral, woody, citrus, oriental, fresh)
- [ ] Sort options: Terbaru, Terlaris, Termurah, Termahal, Rating Tertinggi
- [ ] Pagination: 20 products per page with load more or pagination controls
- [ ] Indonesian full-text search with GIN indexes using 'indonesian' text search config
- [ ] Typo-tolerant search using pg_trgm fuzzy matching
- [ ] Breadcrumb navigation: Beranda > Koleksi > [Collection Name] > [Product Name]
- [ ] SEO: dynamic metadata per collection and product (title, description, og:image)
- [ ] Empty state: "Produk tidak ditemukan" with illustration and suggestion to adjust filters

## Dependencies
- [ ] DEP-003: Database schema (products, collections, collection_formulas, ingredients tables)
- [ ] DEP-005: Global component library (ProductCard, FilterBar, SearchBar, Breadcrumb)
- [ ] DEP-006: Navigation menu linking to catalog

## Source Documents
- `C:\Historia\docs\04_UX_Blueprint.md` - Product discovery strategy
- `C:\Historia\docs\05_Customer_Journey.md` - Browse and consider phases
- `C:\Historia\docs\06_UX_Flow.md` - Catalog browsing flow
- `C:\Historia\docs\09_Website_UI_Specification.md` - Collection and product page specs

## Files to Create
- `frontend/src/app/(marketing)/koleksi/page.tsx` - Collection listing
- `frontend/src/app/(marketing)/koleksi/[slug]/page.tsx` - Collection detail
- `frontend/src/app/(marketing)/produk/[slug]/page.tsx` - Product detail
- `frontend/src/app/(marketing)/cari/page.tsx` - Search results page
- `frontend/src/components/organisms/ProductFilter.tsx` - Filter sidebar
- `frontend/src/components/organisms/ProductSort.tsx` - Sort dropdown
- `frontend/src/components/organisms/ImageGallery.tsx` - Product image gallery
- `frontend/src/components/molecules/IngredientList.tsx` - Ingredient accordion
- `backend/src/presentation/routes/productRoutes.ts` - Product API routes
- `backend/src/application/services/CatalogService.ts` - Catalog business logic
- `backend/src/infrastructure/repositories/ProductRepository.ts` - Product queries with FTS

## Database Changes
None (schema from DEP-003 already includes products, collections, ingredients)

## API Endpoints
- `GET /api/collections` - List all collections
- `GET /api/collections/:slug` - Collection detail with products
- `GET /api/products` - Product listing with filters, sort, pagination
- `GET /api/products/:slug` - Product detail
- `GET /api/products/search?q=` - Full-text search with autocomplete
- `GET /api/ingredients` - Ingredient list for filter options

### Frontend Components
CollectionGrid, ProductGrid with ProductCard, ImageGallery, FilterBar, SearchBar with autocomplete, SortDropdown, Pagination, Breadcrumb, IngredientAccordion

### Backend Services
- CatalogService: Collection and product queries, filtering, sorting
- SearchService: Full-text search with GIN indexes and trigram fuzzy matching

### Tests Required
- Unit: Verify filter query construction (price range, ingredients, scent)
- Unit: Verify sort ordering (price asc/desc, rating, newest)
- Integration: Verify full-text search returns relevant Indonesian-language results
- Integration: Verify pagination returns correct page slices
- E2E: Browse collections -> filter -> view product detail flow

### Acceptance Criteria
1. Collection listing shows all 5 collections with correct product counts
2. Product grid supports filtering by price range, ingredients, scent profile
3. Search with Indonesian terms (e.g. "parfum mawar") returns relevant results
4. Typo-tolerant search corrects common misspellings (e.g. "melati" vs "melathy")
5. Product detail page shows full ingredient list with accordion
6. Pagination works correctly at 20 items per page
7. Breadcrumb shows correct hierarchy

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] SEO reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
