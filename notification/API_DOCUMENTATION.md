# 🔐 Complete API Documentation

## Base URL
```
http://localhost:8005
```

---

## 📊 API Endpoints Summary

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---|
| POST | `/login` | User authentication | ❌ No |
| POST | `/verify-otp` | Unlock locked account | ❌ No |
| POST | `/forgot-password` | Send OTP for password reset | ❌ No |
| POST | `/reset-password` | Reset password with OTP | ❌ No |
| POST | `/change-password` | Change password (logged in) | ❌ No* |
| POST | `/logout` | User logout & activity tracking | ✅ Yes |

*Note: No server-side auth, but user must be logged in on frontend

---

## 1️⃣ LOGIN API

### Endpoint
```
POST /login
```

### Purpose
- Authenticate user credentials
- Track failed login attempts
- Lock account after 3 failures
- Return user role

### Request
```json
{
  "email": "rukku1304@gmail.com",
  "password": "Rukmini0103@"
}
```

### Response - Success
```json
{
  "success": true,
  "message": "Login successful",
  "attemptsLeft": 3,
  "accountLocked": false,
  "otpRequired": false,
  "role": "USER"
}
```

### Response - Invalid Password (First/Second Attempt)
```json
{
  "success": false,
  "message": "Invalid credentials. Attempts left: 2",
  "attemptsLeft": 2,
  "accountLocked": false,
  "otpRequired": false
}
```

### Response - Account Locked (3rd Attempt)
```json
{
  "success": false,
  "message": "Account locked for 10 minutes. OTP sent.",
  "attemptsLeft": 0,
  "accountLocked": true,
  "otpRequired": true
}
```

### Response - User Not Found
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Frontend Implementation
```javascript
// In src/services/authService.js
authService.login(email, password)

// In src/components/Login.jsx
const response = await authService.login(email, password);
if (response.success) {
  login({ email, role: response.role });
  // Redirect to dashboard
} else {
  // Show error
}
```

### Error Handling
```javascript
// Handle locked account
if (response.accountLocked && response.otpRequired) {
  setShowOtpVerification(true);
}

// Handle normal failure
if (!response.success) {
  setError(response.message);
  setAttemptsLeft(response.attemptsLeft);
}
```

---

## 2️⃣ VERIFY OTP API

### Endpoint
```
POST /verify-otp
```

### Purpose
- Unlock account after failed login attempts
- Verify OTP validity
- Reset login attempts counter

### Request
```json
{
  "email": "rukku1304@gmail.com",
  "otp": "123456"
}
```

### Response - Success
```json
{
  "success": true,
  "message": "Account unlocked successfully. Please login now.",
  "attemptsLeft": 3,
  "accountLocked": false,
  "otpRequired": false
}
```

### Response - Invalid/Expired OTP
```json
{
  "success": false,
  "message": "Invalid or expired OTP"
}
```

### Frontend Implementation
```javascript
// In src/services/authService.js
authService.verifyOtp(email, otp)

// In src/components/Login.jsx (VerifyOtp component)
const response = await authService.verifyOtp(email, otp);
if (response.success) {
  setSuccess('Account unlocked!');
  // Redirect to login after 1.5s
  setTimeout(() => onBack(), 1500);
}
```

### Validation
```javascript
// OTP must be 6 digits
const otp = value.slice(0, 6); // Max 6 characters
if (otp.length < 6) {
  return; // Invalid
}
```

---

## 3️⃣ FORGOT PASSWORD API

### Endpoint
```
POST /forgot-password
```

### Purpose
- Initiate password reset flow
- Send OTP to user email
- No authentication required

### Request
```json
{
  "email": "rukku1304@gmail.com"
}
```

### Response - Success
```json
{
  "success": true,
  "message": "OTP sent to registered email"
}
```

### Response - User Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### Frontend Implementation
```javascript
// In src/services/authService.js
authService.forgotPassword(email)

// In src/components/Login.jsx (ForgotPassword component)
const response = await authService.forgotPassword(email);
if (response.success) {
  setSuccess('OTP sent to your email!');
  setOtpSent(true); // Show ResetPassword form
} else {
  setError(response.message);
}
```

### Email Flow
```
User enters email
    ↓
Backend finds user by email
    ↓
Generates 6-digit OTP
    ↓
Sends OTP via email
    ↓
OTP valid for 5 minutes
    ↓
User receives email
    ↓
Enters OTP for verification
```

---

## 4️⃣ RESET PASSWORD API

### Endpoint
```
POST /reset-password
```

### Purpose
- Reset password after OTP verification
- Validate password match
- Update password in database
- Used in "Forgot Password" flow

### Request
```json
{
  "email": "rukku1304@gmail.com",
  "otp": "123456",
  "newPassword": "NewPass@123",
  "confirmPassword": "NewPass@123"
}
```

### Response - Success
```json
{
  "success": true,
  "message": "Password reset successful. Please login."
}
```

### Response - Password Mismatch
```json
{
  "success": false,
  "message": "Passwords do not match"
}
```

### Response - Invalid/Expired OTP
```json
{
  "success": false,
  "message": "Invalid or expired OTP"
}
```

### Response - User Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### Frontend Implementation
```javascript
// In src/services/authService.js
authService.resetPassword(email, otp, newPassword, confirmPassword)

// In src/components/Login.jsx (ResetPassword component)
const response = await authService.resetPassword(
  email,
  otp,
  newPassword,
  confirmPassword
);
if (response.success) {
  setSuccess('Password reset successful!');
  // Redirect to login after 2s
  setTimeout(() => window.location.href = '/', 2000);
}
```

### Validation Rules
```javascript
// Check password match
if (newPassword !== confirmPassword) {
  throw new Error('Passwords do not match');
}

// Check OTP validity
if (!otp || otp.length !== 6) {
  throw new Error('Invalid OTP');
}

// Check password strength (frontend)
// Backend may have additional rules
const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@!#$%]).{8,}$/;
if (!strongPassword.test(newPassword)) {
  throw new Error('Password must contain uppercase, lowercase, number, special char');
}
```

---

## 5️⃣ CHANGE PASSWORD API

### Endpoint
```
POST /change-password
```

### Purpose
- Change password when user remembers old password
- Verify old password validity
- Validate new password match
- Used when user is logged in

### Request
```json
{
  "email": "rukku1304@gmail.com",
  "oldPassword": "Rukmini0103@",
  "newPassword": "NewPass@123",
  "confirmPassword": "NewPass@123"
}
```

### Response - Success
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

### Response - Old Password Incorrect
```json
{
  "success": false,
  "message": "Old password is incorrect"
}
```

### Response - New Passwords Don't Match
```json
{
  "success": false,
  "message": "Passwords do not match"
}
```

### Response - User Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### Frontend Implementation
```javascript
// In src/services/authService.js
authService.changePassword(email, oldPassword, newPassword, confirmPassword)

// In src/components/dashboards/UserDashboard.jsx
// (ChangePasswordModal component)
const response = await authService.changePassword(
  email,
  oldPassword,
  newPassword,
  confirmPassword
);
if (response.success) {
  setSuccess('Password changed successfully!');
  // Close modal after 1.5s
  setTimeout(() => onClose(), 1500);
}
```

### Step-by-Step Flow
```
1. User logged in → Dashboard
2. Click "Change Password" button
3. Modal opens
4. Enter old password
5. Enter new password
6. Confirm new password
7. Click "Change Password"
8. Frontend validates:
   - Old password not empty
   - New passwords match
   - Passwords meet requirements
9. API call to backend
10. Backend validates:
    - User exists
    - Old password correct
    - New passwords match
    - Password hash updated
11. Success → Close modal
12. User can login with new password next time
```

### Security Considerations
```javascript
// Frontend
- Mask password input (type="password")
- Show/hide toggle with eye icon
- Don't send passwords in URLs
- Use POST (not GET)
- Validate before sending

// Backend (must implement)
- Hash passwords with bcrypt
- Compare old password securely
- Store new password hashed
- Log password change attempts
- Don't return passwords in responses
- Rate limit password attempts
```

---

## 🔄 Complete User Journey

### Journey 1: First Time Login
```
1. Visit app → Login page
2. Enter email: rukku1304@gmail.com
3. Enter password: Rukmini0103@
4. Click Login
5. API: POST /login
6. Response: { success: true, role: "USER" }
7. Redirected to Dashboard
8. LocalStorage: User data saved
```

### Journey 2: Failed Login → Account Lock → Unlock
```
1. Login page
2. Enter email: rukku1304@gmail.com
3. Enter wrong password
4. API: POST /login (attempt 1)
   Response: { success: false, attemptsLeft: 2 }
5. Repeat steps 3-4 (attempt 2)
   Response: { success: false, attemptsLeft: 1 }
6. Repeat steps 3-4 (attempt 3)
   Response: { success: false, accountLocked: true, otpRequired: true }
   OTP sent to email
7. Click "Verify OTP"
8. Enter OTP from email
9. API: POST /verify-otp
   Response: { success: true, accountLocked: false }
10. Account unlocked
11. Can now login with correct password
```

### Journey 3: Forgot Password
```
1. Login page
2. Click "Forgot Password?"
3. Enter email: rukku1304@gmail.com
4. API: POST /forgot-password
   Response: { success: true, message: "OTP sent" }
5. Check email for OTP
6. Enter OTP: 123456
7. Enter new password: NewPass@123
8. Confirm password: NewPass@123
9. API: POST /reset-password
   Response: { success: true }
10. Password changed
11. Redirected to login
12. Login with new password
```

### Journey 4: Change Password (Logged In)
```
1. Logged in → Dashboard
2. Click "🔑 Change Password"
3. Modal opens
4. Enter old password: Rukmini0103@
5. Enter new password: UpdatedPass@123
6. Confirm password: UpdatedPass@123
7. Click "Change Password"
8. API: POST /change-password
   Response: { success: true }
9. Modal closes
10. Next login: use UpdatedPass@123
```

---

## 🧪 Testing Endpoints with cURL

### Test Login
```bash
curl -X POST http://localhost:8005/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com",
    "password": "Rukmini0103@"
  }'
```

### Test Forgot Password
```bash
curl -X POST http://localhost:8005/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com"
  }'
```

### Test Reset Password
```bash
curl -X POST http://localhost:8005/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com",
    "otp": "123456",
    "newPassword": "NewPass@123",
    "confirmPassword": "NewPass@123"
  }'
```

### Test Change Password
```bash
curl -X POST http://localhost:8005/change-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com",
    "oldPassword": "Rukmini0103@",
    "newPassword": "UpdatedPass@123",
    "confirmPassword": "UpdatedPass@123"
  }'
```

### Test Verify OTP
```bash
curl -X POST http://localhost:8005/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com",
    "otp": "123456"
  }'
```

---

## 📝 Request/Response Best Practices

### Always Include
- Content-Type: application/json
- Proper error handling
- Success validation before action

### Never Include
- Passwords in URLs
- Sensitive data in logs
- Unnecessary headers

### Error Handling
```javascript
try {
  const response = await fetch(url, options);
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'API Error');
  }
  
  return data;
} catch (error) {
  console.error('API Error:', error);
  throw error;
}
```

---

## 🔒 Security Checklist

✅ Never store plain passwords
✅ Always hash passwords
✅ Use HTTPS in production
✅ Implement rate limiting
✅ Validate all inputs
✅ Sanitize error messages
✅ Log security events
✅ Use secure cookies (not localStorage for production)
✅ Implement CSRF protection
✅ Add request signing/verification

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (invalid input) |
| 401 | Unauthorized (invalid credentials) |
| 403 | Forbidden (account locked) |
| 404 | Not Found (user not found) |
| 500 | Server Error |

---

## 🚀 Production Recommendations

1. **Enable HTTPS** - All endpoints
2. **Add Rate Limiting** - Max 5 attempts per IP per minute
3. **Implement CSRF Tokens** - For all state-changing requests
4. **Add Logging** - Log all authentication attempts
5. **Monitor Failed Logins** - Alert on suspicious activity
6. **Add Email Verification** - For new accounts
7. **Implement Account Recovery** - Security questions or backup codes
8. **Add 2FA** - Two-factor authentication for enhanced security
9. **Use Secure Cookies** - httpOnly, Secure, SameSite flags
10. **Add Session Management** - Timeout inactive sessions

---

## 📞 Support

For API issues:
1. Check request format in cURL test
2. Verify backend is running
3. Check backend logs
4. Verify database has user data
5. Check network tab in browser DevTools

All endpoints are fully integrated in the React frontend! 🎉
