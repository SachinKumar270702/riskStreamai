# Quick Reference: Routes & Navigation

## Entry Points

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `page.tsx` | Login page (updated with sign up link) |
| `/signup` | `signup/page.tsx` | User registration |
| `/verify-email` | `verify-email/page.tsx` | Email verification with OTP |
| `/workspace-setup` | `workspace-setup/page.tsx` | Multi-step onboarding wizard |
| `/dashboard` | `dashboard/page.tsx` | Main dashboard (after setup) |

---

## Navigation Flow

```mermaid
graph TD
    A["/"] -->|Sign In| B["Login"]
    A -->|Sign Up| C["/signup"]
    B -->|Success| D["/dashboard"]
    C -->|Register| E["/verify-email"]
    E -->|OTP Valid| F["/workspace-setup"]
    F -->|Complete| D
    E -->|Back| C
    F -->|Back| F
    F -->|Next| F
```

---

## Demo Credentials

**For Testing:**
- Email: `admin@riskstream.ai` (existing account)
- Password: `admin123`

**OTP Code for Verification:**
- Code: `123456`

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/verify` - Verify OTP
- `POST /api/auth/login` - Sign in (existing)

### Suppliers
- `POST /api/suppliers/import` - Import suppliers
- `PUT /api/suppliers/import` - Update supplier

### Organization
- `GET /api/org/settings` - Get org settings
- `PATCH /api/org/settings` - Update org settings

---

## Key Features Implemented

✅ Sign Up with validation
✅ Email OTP verification
✅ 4-step workspace wizard
✅ Company profile setup
✅ Supplier import (CSV + manual)
✅ Risk category selection
✅ Alert threshold configuration
✅ API route stubs
✅ Full responsive design
✅ Dark mode theme
✅ Loading states
✅ Error handling
✅ Session management

---

## Component Props & Dependencies

### SignUpPage
- Dependencies: `lucide-react`, `next/navigation`
- State: Form data, errors, loading, SSO state
- Features: Real-time validation, SSO buttons

### VerifyEmailPage
- Dependencies: `lucide-react`, `next/navigation`
- State: OTP digits, error, resend timer
- Features: Auto-focus, backspace support, resend countdown

### WorkspaceSetupPage
- Dependencies: `lucide-react`, `next/navigation`
- State: Step, form data, suppliers, risk categories, thresholds
- Features: Multi-step form, progress bar, file upload, sliders

---

## Customization Points

### Colors & Branding
- Orange gradient: `#FF4500` → `#FF8C00`
- Text colors defined in CSS
- Can be customized in `globals.css`

### Industries & Categories
Located in component files:
- `src/app/signup/page.tsx` - Industries list
- `src/app/workspace-setup/page.tsx` - Countries, categories, timezones

### Email Templates
- Need to be created for: Welcome, OTP, Setup confirmation
- Add to backend email service

### Validation Rules
- Can be adjusted in form handlers
- Create shared validation utility for reuse

---

## Performance Considerations

- Lazy loading components (via Next.js)
- Optimized animations (300-500ms)
- Minimal re-renders with useState
- CSS transitions instead of animations
- Image optimization for logo uploads

---

## Accessibility Features

✅ Proper form labels
✅ Error messages linked to fields
✅ Keyboard navigation
✅ Focus management
✅ ARIA attributes
✅ Color contrast compliance
✅ Mobile touch targets (44px+)

---

## Testing Checklist

- [ ] Sign up → Verify → Workspace → Dashboard flow
- [ ] Form validation (all fields)
- [ ] Error messages display correctly
- [ ] Loading states work
- [ ] Navigation buttons work
- [ ] Back button functionality
- [ ] Mobile responsiveness
- [ ] SSO button clicks
- [ ] CSV file upload
- [ ] Manual supplier add/remove
- [ ] Risk category toggle
- [ ] Threshold slider adjustment
- [ ] Session data persistence

---

**Created**: 2025-05-03
**Status**: Ready for Integration
