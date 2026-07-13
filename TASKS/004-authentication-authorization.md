# [004] - Authentication & Authorization

## Overview
Implement secure authentication system with Supabase Auth (email/password, Google OAuth), role-based access control (member, admin, super_admin), JWT session management, and Indonesian phone number login.

## Objective
Deliver a seamless auth experience supporting email registration, Google OAuth, WhatsApp OTP login (+62 phone format), secure session handling with HTTP-only cookies, and RBAC enforced at API middleware and database RLS levels.

## Requirements
- [ ] Set up Supabase Auth with email/password registration and login
- [ ] Implement Google OAuth integration
- [ ] Implement WhatsApp OTP login using API endpoint + OTP verification
- [ ] Phone number format: +62XXXXXXXXXX (Indonesian format)
- [ ] JWT session stored in HTTP-only, Secure, SameSite=Lax cookies
- [ ] Role-based access: member, admin, super_admin
- [ ] Session refresh mechanism (7d expiry, refresh token rotation)
- [ ] Password requirements: min 8 chars, at least 1 uppercase, 1 number
- [ ] Email verification flow (welcome email with verification link)
- [ ] Forgot password / reset password flow
- [ ] RBAC middleware for API routes (requireRole('admin'))
- [ ] Frontend auth context with user state, login/logout/register methods
- [ ] Protected route component (redirects unauthenticated users to /login)
- [ ] Login page UI: email/password tab, OAuth buttons (Google + Google icon), WhatsApp OTP tab
- [ ] Registration page with name (nama_lengkap), email, phone, password, password confirmation
- [ ] Indonesian error messages: "Email sudah terdaftar", "Kata sandi minimal 8 karakter", "Nomor WhatsApp tidak valid"

## Dependencies
- [ ] DEP-001: Project scaffolding
- [ ] DEP-003: Database schema (users table with roles)

## Source Documents
- `C:\Historia\docs\06_UX_Flow.md` - Auth flow (login, register, forgor password)
- `C:\Historia\docs\09_Website_UI_Specification.md` - Login/register page UI (figma references, sections 2.1-2.2)
- `C:\Historia\docs\13_API_Specification.md` - Auth endpoints documentation

## Files to Create
- `frontend/src/lib/supabase.ts` - Supabase client configuration
- `frontend/src/contexts/AuthContext.tsx` - Auth context provider
- `frontend/src/middleware.ts` - Next.js middleware for protected routes
- `frontend/src/app/(auth)/login/page.tsx` - Login page
- `frontend/src/app/(auth)/register/page.tsx` - Register page
- `frontend/src/app/(auth)/forgot-password/page.tsx` - Forgot password page
- `frontend/src/app/(auth)/reset-password/page.tsx` - Reset password page
- `frontend/src/components/molecules/LoginForm.tsx` - Login form molecule
- `frontend/src/components/molecules/RegisterForm.tsx` - Registration form
- `frontend/src/components/molecules/WhatsAppOTPForm.tsx` - WhatsApp OTP form
- `frontend/src/components/atoms/ProtectedRoute.tsx` - Route guard component
- `backend/src/presentation/middleware/auth.ts` - Auth middleware for API
- `backend/src/presentation/middleware/rbac.ts` - RBAC middleware
- `backend/src/application/services/AuthService.ts` - Auth business logic
- `backend/src/infrastructure/auth/SupabaseAdapter.ts` - Supabase adapter

## Database Changes
- Add auth-related columns to users table if not present
- Create sessions table for refresh token tracking

## API Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/google` - Google OAuth callback
- `POST /api/auth/whatsapp/request-otp` - Request WhatsApp OTP
- `POST /api/auth/whatsapp/verify-otp` - Verify WhatsApp OTP
- `POST /api/auth/logout` - Logout and invalidate session
- `POST /api/auth/refresh` - Refresh session token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Confirm password reset
- `PUT /api/auth/profile` - Update profile (nama_lengkap, phone, etc.)

### Frontend Components
- LoginForm molecule with email/password fields
- RegisterForm molecule with validation
- WhatsAppOTPForm molecule with phone input (+62 prefix)
- ProtectedRoute atom wrapping authenticated pages

### Backend Services
- AuthService: Registration, login, OAuth, OTP, session management
- SupabaseAdapter: Supabase client wrapper for auth operations

### Tests Required
- Unit: Test password validation logic (min 8 chars, uppercase, number)
- Unit: Test RBAC role hierarchy (super_admin > admin > member)
- Integration: Test registration flow (create user, send verification email)
- Integration: Test login flow (valid credentials, invalid credentials)
- Integration: Test WhatsApp OTP request and verify
- Integration: Test session refresh and expiry
- E2E: Complete login -> access protected route -> logout flow

### Acceptance Criteria
1. User can register with email, password, nama_lengkap, phone (+62)
2. User can login with email/password or Google OAuth
3. User can login with WhatsApp OTP (phone verification)
4. JWT session is stored in HTTP-only cookie and auto-refreshed
5. RBAC middleware blocks unauthorized access (member vs admin routes)
6. All error messages are in Bahasa Indonesia
7. Protected routes redirect unauthenticated users to /login

### Definition of Done
- [ ] Code complete
- [ ] Tests pass
- [ ] Security reviewed
- [ ] QA reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
