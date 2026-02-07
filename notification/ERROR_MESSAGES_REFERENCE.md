# ERROR MESSAGES QUICK REFERENCE

## 1️⃣ AUTHENTICATION ERRORS
| Error | Message | Type | Frontend | Backend |
|-------|---------|------|----------|---------|
| Invalid Credentials | "Invalid username or password." | Auth | ✅ Map | ✅ Provide |
| Login Failed | "Login failed. Please check your credentials and try again." | Auth | ✅ Display | ✅ Provide |
| Session Expired | "Your session has expired. Please login again." | Auth | ✅ Check | ✅ Return |
| Unauthorized | "You are not authorized to access this resource." | Auth | ✅ Catch | ✅ Return |

---

## 2️⃣ VALIDATION ERRORS (Frontend-Only)
| Error | Message | Trigger |
|-------|---------|---------|
| Invalid Email | "Please enter a valid email address." | Email format check |
| Email Required | "Email cannot be empty." | Empty field |
| Password Required | "Password cannot be empty." | Empty field |
| Passwords Not Match | "Passwords do not match." | Confirm password != new password |
| OTP Required | "Please enter the OTP." | Empty OTP field |
| Invalid OTP | "OTP must be a 6-digit number." | Non-numeric or length != 6 |
| Password Weak | "Password must contain uppercase, lowercase, number, and special character." | Strength check fails |

---

## 3️⃣ SECURITY & ACCOUNT ERRORS
| Error | Message | Type | Frontend | Backend |
|-------|---------|------|----------|---------|
| Account Locked | "Your account has been locked. Please verify with OTP to unlock." | Security | ✅ Display | ✅ Track attempts |
| OTP Invalid | "Invalid or expired OTP." | Security | ✅ Display | ✅ Validate OTP |
| OTP Expired | "OTP has expired. Please request a new one." | Security | ✅ Display | ✅ Check expiry |
| Too Many Attempts | "Too many failed login attempts. Please try again in 15 minutes." | Security | ✅ Ready | ⏳ Rate limit |
| User Not Found | "This account does not exist. Please check your email." | Security | ✅ Map | ✅ Provide |

---

## 4️⃣ SYSTEM & NETWORK ERRORS
| Error | Message | Type | Frontend | Backend |
|-------|---------|------|----------|---------|
| Network Error | "A network error has occurred. Please check your internet connection." | System | ✅ Catch | N/A |
| Connection Failed | "Failed to connect to server. Check your internet connection." | System | ✅ Catch | N/A |
| Server Error | "500 Internal Server Error. Please contact support." | System | ✅ Map | ✅ Return |
| Unauthorized Access | "401 Unauthorized: Access Denied." | System | ✅ Map | ✅ Return |
| Too Many Requests | "429 Too Many Requests. Please wait a moment and try again." | System | ✅ Map | ⏳ Rate limit |

---

## 5️⃣ PASSWORD & ACCOUNT STATUS
| Error | Message | Type | Frontend | Backend |
|-------|---------|------|----------|---------|
| Password Expired | "🔴 CRITICAL: Your password has expired. Please change it immediately." | Status | ✅ Display | ⏳ Track expiry |
| Password Expiring | "⚠️ Your password expires in X days. Please change it soon." | Status | ✅ Display | ⏳ Calculate expiry |
| Email Not Verified | "Your email is not verified. Please check your inbox." | Status | ✅ Ready | ⏳ Track verification |
| Password Changed | "✓ Password changed successfully." | Success | ✅ Display | ✅ Update DB |

---

## 6️⃣ ALERT TYPES & COLORS

### Alert Level Colors
```
🔴 CRITICAL (Red) - Requires immediate action
   Background: #ffe0e0, Border: #ff4444, Text: #c00

🟠 WARNING (Orange) - Important, should act soon
   Background: #fff4e6, Border: #ffb84d, Text: #ff8800

🟡 INFO (Yellow) - Informational, can dismiss
   Background: #ffd, Border: #ffb, Text: #b7810f

⚪ ERROR (Light Red) - General errors
   Background: #fee, Border: #fcc, Text: #c33

✅ SUCCESS (Green) - Action successful
   Background: #efe, Border: #cfc, Text: #3c3
```

---

## 7️⃣ PASSWORD EXPIRY COUNTDOWN

### Display Format
```
Expires in 60 days (no alert)
Expires in 10 days (no alert)
Expires in 7 days → 🟡 INFO "Expires in 7 days"
Expires in 3 days → 🟠 WARNING "Expires in 3 days"
Expires in 1 day → 🟠 WARNING "Expires TOMORROW"
Expires today → 🔴 CRITICAL "Expires TODAY"
Already expired → 🔴 CRITICAL "Password has EXPIRED"
```

### Alert Behavior
| Days Until | Level | Dismissible | Icon | Can Login |
|-----------|-------|-------------|------|-----------|
| > 7 | None | N/A | None | ✅ |
| 4-7 | Info | ✅ Yes | ℹ️ | ✅ |
| 2-3 | Warning | ❌ No | ⚠️ | ✅ |
| 0-1 | Critical | ❌ No | 🔴 | ✅ |
| < 0 | Critical | ❌ No | 🔴 | ⏳ Optional Block |

---

## 8️⃣ FILE LOCATION REFERENCE

### Error Messages Definition
```
src/services/errorMessages.js
```

### Password Expiry Logic
```
src/services/passwordExpiryService.js
```

### Alert Components
```
src/components/Alerts.jsx
```

### Login Component
```
src/components/Login.jsx
```

### Dashboard Integration
```
src/components/Dashboard.jsx
```

### Alert Styling
```
src/styles/Alerts.css
```

---

## 9️⃣ ERROR HANDLING FLOW

### Login Error Flow
```
User submits form
    ↓
Frontend validation (email, password)
    ↓
API call to backend
    ↓
Backend validation
    ↓
Response (success or error)
    ↓
If error: Map backend message to user-friendly error
    ↓
Display error alert
    ↓
Show attempts left / OTP option if locked
```

### Password Change Error Flow
```
User submits new password
    ↓
Frontend validation (old password, new password match)
    ↓
API call to backend
    ↓
Backend validation (old password correct)
    ↓
Update password_updated_at
    ↓
Response with success/error
    ↓
Display alert and close modal
```

---

## 🔟 BACKEND REQUIREMENTS CHECKLIST

For full error handling support, backend needs:

### Login Endpoint
- [ ] Return generic error for invalid credentials
- [ ] Calculate daysUntilExpiry
- [ ] Include daysUntilExpiry in response
- [ ] Lock account after 3 failed attempts
- [ ] Return accountLocked = true when locked
- [ ] Send OTP when account locked
- [ ] Return otpRequired = true when OTP needed
- [ ] Return attemptsLeft in failed response

### Password Change Endpoint
- [ ] Validate old password first
- [ ] Check new password != old password
- [ ] Hash new password
- [ ] Update password_updated_at = NOW()
- [ ] Reset failed_attempts to 0
- [ ] Return success message

### Forgot Password Endpoint
- [ ] Generate 6-digit OTP
- [ ] Store OTP with 5-minute expiry
- [ ] Send OTP to email
- [ ] Return success message
- [ ] Don't reveal if user exists (security)

### OTP Verification Endpoint
- [ ] Validate OTP format (6 digits)
- [ ] Check OTP hasn't expired
- [ ] Unlock account if valid
- [ ] Reset failed_attempts
- [ ] Return unlocked status

### Reset Password Endpoint
- [ ] Validate OTP first
- [ ] Validate password confirmation match
- [ ] Hash new password
- [ ] Update password_updated_at
- [ ] Reset failed_attempts
- [ ] Invalidate OTP after use

---

## ⭐ PRIORITY UPDATES FOR BACKEND

**High Priority** (Required for full functionality)
1. Add daysUntilExpiry to login response
2. Track password_updated_at in database
3. Calculate expiry date (password_updated_at + 60 days)

**Medium Priority** (Recommended for security)
1. Implement rate limiting for login attempts
2. Add email_verified field tracking
3. Track account_locked status with timestamp

**Low Priority** (Nice to have)
1. Session timeout after inactivity
2. JWT token refresh mechanism
3. Device/IP tracking for login

---

Last Updated: February 4, 2026
All Frontend Components: ✅ READY
Backend Integration: ⏳ PENDING
