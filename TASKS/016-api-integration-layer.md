# [016] - API Integration & Data Layer

## Overview
Build the complete frontend data fetching layer with React Query (TanStack Query), Axios interceptors, server-side rendering (SSR) strategies for marketing pages, and real-time updates for dashboard and admin.

## Objective
Create a robust data layer that handles API communication, caching, error states, optimistic updates, and Indonesian-language error messages — with SSR for SEO-critical pages and ISR for content pages.

## Requirements
- [ ] Axios instance with base URL configuration, JWT token interceptor, error interceptor
- [ ] API error interceptor maps backend error codes to Indonesian messages: "Terjadi kesalahan", "Sesi berakhir, silakan login ulang", "Koneksi terputus"
- [ ] React Query provider with global configuration (staleTime 30s, retry 3, refetchOnWindowFocus)
- [ ] Query hooks for all API endpoints with typed responses
- [ ] Mutation hooks with optimistic updates for cart, wishlist, and profile operations
- [ ] SSR data fetching: marketing pages (landing, collections, product detail, stories) use server-side fetch with React Query hydration
- [ ] ISR for content pages: stories, FAQ, static pages revalidate every 60s
- [ ] Client-side data fetching: dashboard, admin, cart, checkout with loading skeletons
- [ ] Infinite scroll / pagination query hooks for product grid and order history
- [ ] File upload hook with progress tracking for profile images and review photos
- [ ] Debounced search hook (300ms) for autocomplete search
- [ ] WebSocket hook for real-time order status updates on dashboard
- [ ] Cache invalidation strategy: invalidate product list on mutation, refetch order on status update
- [ ] Indonesian number formatting hook: IDR currency (Rp 1.000.000), date (12 Juni 2025), number with thousand separators
- [ ] All API types defined in shared types package

## Dependencies
- [ ] DEP-001: Project scaffolding (Axios, React Query packages)
- [ ] DEP-004: Authentication (JWT token interceptor)
- [ ] DEP-013: Cart API for optimistic updates

## Source Documents
- `C:\Historia\docs\13_API_Specification.md` - All API endpoints, request/response schemas
- `C:\Historia\docs\14_Frontend_Architecture.md` - Data fetching strategy (SSR, ISR, client)
- `C:\Historia\docs\20_Production_Implementation.md` - Caching and performance strategy

## Files to Create
- `frontend/src/lib/api/client.ts` - Axios instance with interceptors
- `frontend/src/lib/api/errors.ts` - Error mapping to Indonesian messages
- `frontend/src/providers/QueryProvider.tsx` - React Query provider
- `frontend/src/lib/api/queryClient.ts` - Query client configuration
- `frontend/src/hooks/queries/useProducts.ts` - Product query hooks
- `frontend/src/hooks/queries/useCollections.ts` - Collection query hooks
- `frontend/src/hooks/queries/useCart.ts` - Cart query + mutation hooks
- `frontend/src/hooks/queries/useOrders.ts` - Order query hooks
- `frontend/src/hooks/queries/useStories.ts` - Story query hooks
- `frontend/src/hooks/queries/useFAQ.ts` - FAQ query hooks
- `frontend/src/hooks/queries/useDashboard.ts` - Dashboard data hooks
- `frontend/src/hooks/queries/useAdmin.ts` - Admin data hooks
- `frontend/src/hooks/queries/useProfile.ts` - Profile query + mutation hooks
- `frontend/src/hooks/queries/useWishlist.ts` - Wishlist query + mutation hooks
- `frontend/src/hooks/queries/useNotifications.ts` - Notification hooks
- `frontend/src/hooks/useDebounce.ts` - Debounce hook
- `frontend/src/hooks/usePagination.ts` - Pagination/infinite scroll hook
- `frontend/src/hooks/useUpload.ts` - File upload hook with progress
- `frontend/src/hooks/useWebSocket.ts` - WebSocket hook
- `frontend/src/hooks/useFormat.ts` - Indonesian formatting (currency, date, number)
- `frontend/src/types/api.ts` - Shared API type definitions
- `frontend/src/types/models.ts` - Shared model type definitions

## Database Changes
None

## API Endpoints
None (consumes all existing API endpoints)

### Frontend Components
None (hooks layer consumed by all page components)

### Backend Services
None (frontend-only layer)

### Tests Required
- Unit: Test Axios interceptor attaches JWT token correctly
- Unit: Test error interceptor maps codes to Indonesian messages
- Unit: Test debounce hook (300ms delay)
- Unit: Test Indonesian formatting: Rp 1.000.000, 12 Juni 2025, 1.234.567
- Unit: Test optimistic update rollback on mutation failure
- Integration: Test React Query SSR hydration
- Integration: Test cache invalidation on mutations
- Integration: Test pagination query with load more

### Acceptance Criteria
1. All API requests include JWT token in Authorization header
2. Error responses show Indonesian messages
3. SSR pages render with pre-fetched data (no loading state)
4. ISR pages revalidate within 60 seconds of content change
5. Optimistic updates on cart/wishlist provide instant UI feedback
6. Infinite scroll loads next page when reaching bottom
7. Debounced search fires API call 300ms after last keystroke
8. File upload shows progress percentage
9. WebSocket receives real-time order status updates
10. Indonesian formatters produce correct Rp/date/number output

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Performance verified
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
