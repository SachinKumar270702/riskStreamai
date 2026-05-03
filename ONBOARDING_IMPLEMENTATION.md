# Sign Up & Login Flow + Workspace Setup Implementation

## Overview
Complete implementation of the onboarding flow for RiskStream AI, including:
1. Sign Up page with form validation
2. Email verification with OTP
3. Multi-step Workspace Setup wizard (4 steps)
4. Backend API route stubs

---

## 📁 New Files Created

### Pages
- `src/app/signup/page.tsx` - Sign up page with registration form
- `src/app/verify-email/page.tsx` - Email verification with OTP input
- `src/app/workspace-setup/page.tsx` - Multi-step workspace configuration wizard

### API Routes
- `src/app/api/auth/register/route.ts` - POST /auth/register
- `src/app/api/auth/verify/route.ts` - POST /auth/verify
- `src/app/api/suppliers/import/route.ts` - POST /suppliers/import, PUT /suppliers/import
- `src/app/api/org/settings/route.ts` - GET/PATCH /org/settings

### Modified Files
- `src/app/page.tsx` - Added sign up link to login page

---

## 🔄 User Flow

```
1. LANDING PAGE (/)
   ↓
   ├─→ Sign In (existing users)
   │   ↓
   │   Dashboard
   │
   └─→ Sign Up (/signup)
       ↓
       (Fill registration form + validate)
       ↓
       Email Verification (/verify-email)
       ↓
       (Enter OTP sent to email)
       ↓
       Workspace Setup (/workspace-setup)
       ├─→ Step 1: Company Profile (logo, timezone, currency, language)
       ├─→ Step 2: Supplier Import (CSV or manual)
       ├─→ Step 3: Risk Preferences (select categories)
       ├─→ Step 4: Alert Thresholds (set score thresholds)
       ↓
       Dashboard (/dashboard)
```

---

## 🎯 Feature Details

### 1. Sign Up Page (`/signup`)

**Features:**
- Company information collection (name, industry, suppliers count)
- Work email and password entry
- Password validation:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one number
- Real-time error messages for each field
- SSO options (Google, Microsoft, Okta)
- Link to sign in page for existing users

**Form Fields:**
```
- Company Name *
- Industry (dropdown) *
- Number of Suppliers *
- Work Email *
- Password *
- Confirm Password *
- Agree to Terms & Privacy
```

**Validation:**
- All fields required
- Email format validation
- Password strength checking
- Passwords must match
- Number of suppliers must be > 0

---

### 2. Email Verification (`/verify-email`)

**Features:**
- 6-digit OTP input with auto-focus
- Resend code with 60-second countdown
- Error handling with retry logic
- Session storage for email display
- Back button to go back

**OTP Input:**
- Individual input fields for each digit
- Auto-advance to next field
- Backspace support to go back
- Demo code: `123456`

---

### 3. Workspace Setup Wizard (`/workspace-setup`)

**Progress Indicator:**
- Visual progress bar at top
- Step indicator with step numbers
- Dot indicators for current step

#### Step 1: Company Profile
- Logo upload (PNG/JPG, max 5MB)
- Logo preview with remove button
- Timezone selection (UTC, EST, CST, MST, PST, GMT, IST, JST)
- Currency selection (USD, EUR, GBP, CNY, INR, JPY)
- Language selection (English, Spanish, French, German, Chinese, Japanese)

#### Step 2: Supplier Import
- CSV file upload
- Manual supplier entry form:
  - Supplier name
  - Country (dropdown)
  - Tier level (Tier 1, 2, or 3)
  - Category (Electronics, Raw Materials, Logistics, etc.)
  - Annual spend
- Add button to add manual suppliers
- Display list of added suppliers
- Remove individual suppliers
- Validation: At least one supplier required

#### Step 3: Risk Preferences
- 5 risk categories: Financial, Geopolitical, Labor, Compliance, ESG
- Toggle selection with visual feedback
- Checkboxes for selected categories
- Validation: At least one category required

#### Step 4: Alert Thresholds
- Slider for each selected risk category (0-100)
- Real-time threshold display
- Visual slider with gradient
- Helpful tip about alert triggers

**Navigation:**
- Previous/Next buttons
- Disabled Previous on first step
- Disabled Next if validation fails
- Submit button on final step

---

## 🔌 API Routes

### POST /auth/register
```typescript
Request:
{
  companyName: string
  industry: string
  suppliersCount: number
  email: string
  password: string
}

Response:
{
  success: boolean
  message: string
  userId: string
}
```

### POST /auth/verify
```typescript
Request:
{
  email: string
  otp: string
}

Response:
{
  success: boolean
  message: string
  orgId: string
  accessToken: string
}
```

### POST /suppliers/import
```typescript
Request:
{
  orgId: string
  suppliers: Supplier[]
}

Response:
{
  success: boolean
  message: string
  importedCount: number
  totalSuppliers: number
}
```

### PATCH /org/settings
```typescript
Request:
{
  orgId: string
  settings: {
    timezone: string
    currency: string
    language: string
    logoUrl?: string
    riskCategories: string[]
    thresholds: Record<string, number>
  }
}

Response:
{
  success: boolean
  message: string
  settings: object
}
```

---

## 🎨 UI/UX Highlights

### Consistent Design
- Same glass-card style as login page
- Gradient orange accent (#FF4500, #FF8C00)
- Dark mode theme throughout
- Smooth animations and transitions

### User Experience
- Form validation with real-time feedback
- Clear error messages with icons
- Loading states with spinners
- Progress indicators
- Helper text and tooltips
- Auto-focus on first field

### Accessibility
- Proper form labels
- ARIA attributes where needed
- Keyboard navigation support
- High color contrast
- Focus states on all interactive elements

---

## 🔐 Security Considerations

**TODO (Production):**
- Hash passwords with bcrypt before storing
- Implement rate limiting on registration
- Email verification with expiring OTP codes
- CSRF protection
- Input sanitization
- SQL injection prevention
- Password complexity requirements
- Account lockout after failed attempts
- Email domain validation
- Phone verification option

---

## 📊 Database Schema (For Implementation)

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  org_id UUID NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
)

-- Organizations table
CREATE TABLE organizations (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  supplier_count INT,
  timezone VARCHAR(50),
  currency VARCHAR(3),
  language VARCHAR(50),
  logo_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW()
)

-- Suppliers table
CREATE TABLE suppliers (
  id UUID PRIMARY KEY,
  org_id UUID NOT NULL,
  name VARCHAR(255) NOT NULL,
  country VARCHAR(100),
  tier VARCHAR(20),
  category VARCHAR(100),
  annual_spend DECIMAL(15,2),
  created_at TIMESTAMP DEFAULT NOW()
)

-- Risk Preferences table
CREATE TABLE risk_preferences (
  id UUID PRIMARY KEY,
  org_id UUID NOT NULL,
  category VARCHAR(50) NOT NULL,
  threshold INT,
  enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
)
```

---

## 🚀 Testing Guide (Demo Mode)

### Sign Up Flow
1. Visit `/signup`
2. Fill form:
   - Company: "Acme Corp"
   - Industry: "Manufacturing"
   - Suppliers: "50"
   - Email: `test@example.com`
   - Password: `Password123`
3. Click "Create Account"
4. Auto-redirects to `/verify-email`

### Email Verification
1. On verification page, enter: `123456`
2. Click "Verify & Continue"
3. Auto-redirects to `/workspace-setup`

### Workspace Setup
1. **Step 1**: Upload a logo, select timezone/currency
2. **Step 2**: Add 2-3 suppliers manually
3. **Step 3**: Select 3+ risk categories
4. **Step 4**: Adjust thresholds with sliders
5. **Complete**: Redirects to `/dashboard`

---

## 🔗 Integration Notes

### Session Storage
- Signup data stored in sessionStorage during flow
- Cleared after completion
- Safe for demo mode

### localStorage
- Theme preference (from previous improvements)
- Could extend for "remember me" functionality

### Environment Variables Needed
```
NEXT_PUBLIC_API_URL=http://localhost:3000
SMTP_SERVER=your-smtp-server
EMAIL_FROM=noreply@riskstream.ai
JWT_SECRET=your-jwt-secret
```

---

## 📝 Next Steps for Production

1. **Backend Integration**
   - Connect to production database
   - Implement proper authentication
   - Email verification with real SMTP

2. **Validation**
   - Server-side form validation
   - Email domain verification
   - Password strength enforcement

3. **Security**
   - Implement JWT tokens
   - HTTPS enforcement
   - CORS configuration
   - Rate limiting

4. **Analytics**
   - Track signup completion rates
   - Monitor dropoff points
   - User engagement metrics

5. **Notifications**
   - Email confirmations
   - In-app notifications
   - SMS alerts (optional)

6. **Error Handling**
   - Comprehensive error messages
   - Error logging
   - User support workflow

---

## 📱 Responsive Design

All pages are fully responsive:
- **Mobile** (375px): Single column, optimized touch targets
- **Tablet** (768px): Multi-column grids
- **Desktop** (1024px+): Full featured layout

---

## 🎓 Code Quality

- TypeScript for type safety
- React hooks best practices
- Component composition
- DRY principle followed
- Clear comments and structure
- Consistent naming conventions

---

**Version**: 1.0.0
**Status**: ✅ Ready for Integration & Testing
**Last Updated**: 2025-05-03
