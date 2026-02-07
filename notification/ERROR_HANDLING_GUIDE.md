# ERROR MESSAGES & SECURITY ALERTS - IMPLEMENTATION GUIDE

## Overview

This document outlines all error messages, alerts, and security best practices implemented in the application. It specifies which errors are frontend-only and which require backend support.

---

## 📋 ERROR CATEGORIES & IMPLEMENTATION STATUS

### ✅ 1. GENERAL AUTHENTICATION FAILURES

#### Frontend Implementation
```javascript
// File: src/services/errorMessages.js
AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid username or password.',
  LOGIN_FAILED: 'Login failed. Please check your credentials and try again.',
  GENERIC_LOGIN_FAILURE: 'Login details are incorrect.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
}
```

#### Where Used
- [src/components/Login.jsx](src/components/Login.jsx#L1) - Login form error display
- [src/services/errorMessages.js](src/services/errorMessages.js#L1) - Error mapping

#### Backend Responsibility
- Return generic error messages in login response
- Don't reveal whether email exists or not (prevents username enumeration)
- Don't specify if password or email is wrong

#### Status: ✅ IMPLEMENTED (Frontend) | ⏳ PENDING (Backend Enhancement)

---

### ✅ 2. FIELD-SPECIFIC VALIDATION ERRORS

#### Frontend Implementation (Frontend-Only)
```javascript
// File: src/services/errorMessages.js
VALIDATION_ERRORS = {
  INVALID_EMAIL: 'Please enter a valid email address.',
  EMAIL_REQUIRED: 'Email cannot be empty.',
  PASSWORD_REQUIRED: 'Password cannot be empty.',
  OLD_PASSWORD_REQUIRED: 'Old password cannot be empty.',
  NEW_PASSWORD_REQUIRED: 'New password cannot be empty.',
  CONFIRM_PASSWORD_REQUIRED: 'Please confirm your password.',
  PASSWORDS_NOT_MATCH: 'Passwords do not match.',
  OTP_REQUIRED: 'Please enter the OTP.',
  INVALID_OTP_FORMAT: 'OTP must be a 6-digit number.',
  INVALID_OLD_PASSWORD: 'Old password is incorrect.',
}

// File: src/services/errorMessages.js
FRONTEND_VALIDATION = {
  validateEmail: (email) => { ... },
  validatePassword: (password) => { ... },
  validateOTP: (otp) => { ... },
  validatePasswordMatch: (newPass, confirmPass) => { ... }
}
```

#### Where Used
- [src/components/Login.jsx](src/components/Login.jsx#L1) - Form validation before submit
- All password change modals - Password strength validation
- OTP inputs - 6-digit format validation

#### Implementation Details
✅ Email format validation (regex)
✅ Password strength check (uppercase, lowercase, number, special char)
✅ OTP format validation (6 digits only)
✅ Password match validation

#### Status: ✅ FULLY IMPLEMENTED (Frontend-Only)

---

### ✅ 3. SECURITY & ACCOUNT LOCKOUT ALERTS

#### Implementation Status

**3A. Account Lock After 3 Failed Attempts**
```javascript
// Backend Response
{
  "success": false,
  "message": "Account locked for 10 minutes. OTP sent.",
  "accountLocked": true,
  "otpRequired": true,
  "attemptsLeft": 0
}

// Frontend Display
SECURITY_ERRORS.ACCOUNT_LOCKED = 'Your account has been locked. Please verify with OTP to unlock.'
```

✅ Status: IMPLEMENTED
- Backend: Locks after 3 attempts ✅
- Frontend: Shows OTP verification option ✅
- OTP sent to email ✅

**3B. OTP Invalid/Expired**
```javascript
SECURITY_ERRORS = {
  OTP_INVALID: 'Invalid or expired OTP.',
  OTP_EXPIRED: 'OTP has expired. Please request a new one.',
}
```

✅ Status: IMPLEMENTED
- Backend: Validates OTP ✅
- Frontend: Displays error message ✅
- User can request new OTP ✅

**3C. Too Many Attempts Alert**
```javascript
SECURITY_ERRORS.TOO_MANY_ATTEMPTS = 'Too many failed login attempts. Please try again in 15 minutes.'
```

⏳ Status: BACKEND ENHANCEMENT NEEDED
- Frontend: Ready to display ✅
- Backend: Need to implement rate limiting ⏳

#### Where Used
- [src/components/Login.jsx](src/components/Login.jsx#L1) - Login error display
- [src/components/Alerts.jsx](src/components/Alerts.jsx#L1) - Alert components

#### Status: ✅ MOSTLY IMPLEMENTED | ⏳ RATE LIMITING PENDING

---

### ✅ 4. TECHNICAL & SYSTEM ERRORS

#### Frontend Implementation
```javascript
SYSTEM_ERRORS = {
  SYSTEM_UNAVAILABLE: 'The system is currently unavailable. Please try again in a few minutes.',
  INTERNAL_SERVER_ERROR: '500 Internal Server Error. Please contact support.',
  UNAUTHORIZED_ACCESS: '401 Unauthorized: Access Denied.',
  TOO_MANY_REQUESTS: '429 Too Many Requests. Please wait a moment and try again.',
  NETWORK_ERROR: 'A network error has occurred. Please check your internet connection.',
  CONNECTION_FAILED: 'Failed to connect to server. Check your internet connection.',
}
```

#### Where Used
- [src/services/authService.js](src/services/authService.js#L1) - API call error handling
- All async operations - Network failure handling

#### Error Mapping
```javascript
// File: src/services/errorMessages.js
mapBackendError(backendMessage) {
  // Maps backend responses to user-friendly messages
  // Prevents security leaks from error messages
}
```

#### Implementation Examples

**Network Error (Frontend-Only)**
```javascript
try {
  const response = await authService.login(email, password);
} catch (err) {
  setError('Failed to connect to server. Check your internet connection.');
}
```

**HTTP Status Error (Backend Response)**
```javascript
// Backend sends HTTP 429 (Too Many Requests)
// Frontend catches and displays appropriate message
```

#### Status: ✅ IMPLEMENTED

---

### ✅ 5. ACCOUNT STATUS & SESSION ERRORS

#### Implemented

**5A. Session Expired**
```javascript
ACCOUNT_ERRORS.SESSION_EXPIRED = 'Your session has expired. Please login again.'
```

✅ Status: IMPLEMENTED
- Frontend: Clears localStorage on logout ✅
- Frontend: Checks user before rendering protected routes ✅
- Backend: Session token validation (can be added) ⏳

**5B. Email Not Verified**
```javascript
ACCOUNT_ERRORS.EMAIL_NOT_VERIFIED = 'Your email is not verified. Please check your inbox.'
```

⏳ Status: READY (Needs Backend Support)
- Frontend: Component ready ✅
- Backend: Need to track email_verified status ⏳

#### Pending Implementation

**5C. PASSWORD EXPIRY SYSTEM** ⭐ NEW FEATURE
```javascript
PASSWORD_CONFIG = {
  EXPIRY_DAYS: 60,        // Password expires every 60 days
  WARNING_DAYS: 7,        // Warn 7 days before
}
```

##### Frontend Implementation: ✅ COMPLETE
- [src/services/passwordExpiryService.js](src/services/passwordExpiryService.js#L1) - Service
- [src/components/Alerts.jsx](src/components/Alerts.jsx#L1) - Display component
- [src/components/Dashboard.jsx](src/components/Dashboard.jsx#L1) - Integration
- [src/styles/Alerts.css](src/styles/Alerts.css#L1) - Styling

##### Features Implemented:
✅ Password expiry countdown display
✅ 3 alert levels: Critical (< 1 day), Warning (3 days), Info (7 days)
✅ Auto-show change password modal if critical
✅ "Days remaining" countdown display
✅ Dismiss button (only for non-critical)
✅ Color-coded alerts (red, orange, yellow)

##### Backend Responsibility: ⏳ PENDING
Required fields in login response:
```javascript
{
  "success": true,
  "role": "USER",
  "daysUntilExpiry": 5,          // Number of days until password expires
  "passwordExpiresAt": "2026-03-06T10:30:00Z"  // Optional: ISO timestamp
}
```

Required logic:
- Calculate when password expires (last_password_change + 60 days)
- Include daysUntilExpiry in login response
- Update password_updated_at when password changes
- Block login if password expired (return error)

#### Status: ✅ FRONTEND COMPLETE | ⏳ BACKEND NEEDED

---

## 🎯 PASSWORD EXPIRY - DETAILED SETUP

### How It Works

1. **Initial Login**
   - Backend calculates: `password_expires_at = password_updated_at + 60 days`
   - Backend calculates: `daysUntilExpiry` and sends in response
   - Frontend stores `daysUntilExpiry` with user data

2. **Dashboard Render**
   - Frontend checks `passwordExpiryInfo`
   - Shows appropriate alert based on days remaining:
     - < 0 days: 🔴 CRITICAL (red) - "Password has expired"
     - 0 days: 🔴 CRITICAL (red) - "Expires TODAY"
     - 1 day: 🟠 WARNING (orange) - "Expires TOMORROW"
     - 2-3 days: 🟠 WARNING (orange) - "Expires in X days"
     - 4-7 days: 🟡 INFO (yellow) - "Expires in X days"

3. **User Actions**
   - **Non-critical**: Can dismiss alert
   - **Critical**: Alert cannot be dismissed, must change password
   - Click "Change Password" → Opens password modal
   - After successful change → Backend updates password_updated_at
   - Next login → New expiry countdown starts

### Backend Implementation Required

**Database Fields to Add/Check:**
```sql
ALTER TABLE users ADD COLUMN password_updated_at TIMESTAMP DEFAULT NOW();

-- Calculation (in login endpoint):
daysUntilExpiry = DATEDIFF(day, GETDATE(), 
  DATEADD(day, 60, password_updated_at))
```

**Login Endpoint Response:**
```javascript
{
  "success": true,
  "message": "Login successful",
  "role": "USER",
  "daysUntilExpiry": 5,           // ⭐ ADD THIS
  "passwordExpiresAt": "2026-03-06T10:30:00Z"  // Optional
}
```

**Change Password Endpoint:**
```javascript
// After password change, update:
UPDATE users SET password_updated_at = NOW() WHERE id = user_id;

// Response:
{
  "success": true,
  "message": "Password changed successfully",
  "newExpiryDate": "2026-04-04T10:30:00Z"  // Optional: new expiry date
}
```

**Optional: Block Login if Expired**
```javascript
const daysUntilExpiry = calculateDaysUntilExpiry(user.password_updated_at);
if (daysUntilExpiry < 0) {
  return {
    "success": false,
    "message": "Your password has expired. Please reset it immediately.",
    "passwordExpired": true,
    "daysUntilExpiry": daysUntilExpiry
  };
}
```

---

## 📁 ERROR HANDLING FILE STRUCTURE

```
src/
├── services/
│   ├── errorMessages.js           (✅ All error constants & mapping)
│   ├── passwordExpiryService.js   (✅ Password expiry logic)
│   └── authService.js              (✅ API calls with error handling)
├── components/
│   ├── Alerts.jsx                  (✅ Alert display components)
│   ├── Login.jsx                   (✅ Login with validation & errors)
│   ├── Dashboard.jsx               (✅ Password expiry display)
│   └── dashboards/
│       └── UserDashboard.jsx       (✅ Change password modal)
└── styles/
    └── Alerts.css                  (✅ Alert styling)
```

---

## 🔐 FRONTEND-ONLY ERRORS

These errors are validated on frontend and don't require backend:

✅ Email format validation
✅ Password strength validation (must contain uppercase, lowercase, number, special char)
✅ Password confirmation matching
✅ OTP format (6 digits)
✅ Required field validation
✅ Field length validation

---

## 🔄 BACKEND-DEPENDENT ERRORS

These errors require backend support:

⏳ Account lockout tracking (failed_attempts)
⏳ OTP generation and validation
⏳ Password expiry calculation
⏳ Rate limiting (429 Too Many Requests)
⏳ Email verification status
⏳ Session token validation (JWT/sessions)
⏳ Account status checking

---

## 🛠️ IMPLEMENTATION CHECKLIST

### Frontend (✅ DONE)
- [x] Error message constants defined
- [x] Error mapping function implemented
- [x] Frontend validation implemented
- [x] Alert components created (Error, Success, Warning, Info, PasswordExpiry)
- [x] Alert styling complete
- [x] Password expiry service implemented
- [x] Dashboard password expiry alert integration
- [x] Login form error display
- [x] OTP verification error handling
- [x] Change password modal error handling

### Backend (⏳ TODO)
- [ ] Add password_updated_at to user table
- [ ] Calculate daysUntilExpiry in login endpoint
- [ ] Include daysUntilExpiry in login response
- [ ] Update password_updated_at on password change
- [ ] Add rate limiting for login attempts
- [ ] Block login if password expired (optional)
- [ ] Add email_verified tracking (optional)
- [ ] Implement session timeout (optional)

---

## 📝 USAGE EXAMPLES

### Display Error in Component
```jsx
import { ErrorAlert, WarningAlert, SuccessAlert } from '../components/Alerts';

export default function MyComponent() {
  const [error, setError] = useState('');
  
  return (
    <>
      {error && (
        <ErrorAlert 
          message={error} 
          onClose={() => setError('')}
        />
      )}
    </>
  );
}
```

### Validate Form Input
```jsx
import { FRONTEND_VALIDATION } from '../services/errorMessages';

const emailError = FRONTEND_VALIDATION.validateEmail(email);
if (emailError) {
  setError(emailError);
  return;
}
```

### Map Backend Error
```jsx
import { mapBackendError } from '../services/errorMessages';

try {
  const response = await authService.login(email, password);
  if (!response.success) {
    const userFriendlyError = mapBackendError(response.message);
    setError(userFriendlyError);
  }
} catch (err) {
  setError('Failed to connect to server. Check your internet connection.');
}
```

---

## 🎯 SECURITY BEST PRACTICES IMPLEMENTED

✅ Generic error messages for authentication (prevent user enumeration)
✅ Frontend validation before API calls
✅ Password strength requirements enforced
✅ XSS protection (React auto-escapes)
✅ Session cleanup on logout
✅ Protected routes with ProtectedRoute component
✅ Sensitive info not exposed in error messages
✅ Password fields use type="password"
✅ Password visibility toggle with eye icon

---

## 📞 SUPPORT & NEXT STEPS

### For Backend Developer
1. Review "Backend-Dependent Errors" section
2. Add required fields to login response
3. Implement password expiry tracking
4. Test with frontend using TEST_GUIDE.md

### For Frontend Developer
1. All components ready to use
2. Import Alerts as needed
3. Use error mapping function for API responses
4. Backend ready message will appear when fields added

### For Testing
See [TEST_GUIDE.md](TEST_GUIDE.md) for complete testing scenarios

---

## ❓ FAQ

**Q: Should I include password expiry info on every API response?**
A: No, only needed on login response. Frontend stores it in localStorage.

**Q: What if user doesn't change password before expiry?**
A: Block login and show "Password expired" message. Require password reset.

**Q: Can user dismiss critical alerts?**
A: No, critical alerts (< 1 day) don't have dismiss button.

**Q: Where is session timeout implemented?**
A: Can be added in AuthContext with setTimeout.

**Q: Should I use secure cookies instead of localStorage?**
A: Yes, for production. Update AuthContext to use secure httpOnly cookies.

---

Last Updated: February 4, 2026
Status: ✅ Frontend Complete | ⏳ Backend Pending
