# Test Credentials & Flow Guide

## 🔑 Available Users

### 1. USER Role
```
Email: rukku1304@gmail.com
Password: Rukmini0103@
Role: USER
```

### 2. HR Role
```
Email: hr@company.com
Password: HR@12345
Role: HR
```

### 3. MANAGER Role
```
Email: manager@company.com
Password: Manager@12345
Role: MANAGER
```

### 4. ACCOUNTANT Role
```
Email: accountant@company.com
Password: Accountant@12345
Role: ACCOUNTANT
```

---

## 🧪 Test Scenarios

### Scenario 1: Successful Login
1. Go to login page
2. Email: `rukku1304@gmail.com`
3. Password: `Rukmini0103@`
4. Click Login
5. ✓ Redirected to USER Dashboard

**Expected Result:**
```json
{
  "success": true,
  "message": "Login successful",
  "role": "USER"
}
```

### Scenario 2: Invalid Password (First Attempt)
1. Email: `rukku1304@gmail.com`
2. Password: `wrongPassword`
3. Click Login
4. ✓ Error message with "Attempts left: 2"

**Expected Result:**
```json
{
  "success": false,
  "message": "Invalid credentials. Attempts left: 2",
  "attemptsLeft": 2,
  "accountLocked": false
}
```

### Scenario 3: Invalid Password (Third Attempt - Account Lock)
1. Try wrong password 3 times
2. ✓ Account locked error
3. ✓ OTP sent message
4. ✓ "Verify OTP" button appears

**Expected Result:**
```json
{
  "success": false,
  "message": "Account locked for 10 minutes. OTP sent.",
  "accountLocked": true,
  "otpRequired": true,
  "attemptsLeft": 0
}
```

### Scenario 4: Unlock Account with OTP
1. After account locked, click "Verify OTP"
2. Email: `rukku1304@gmail.com`
3. OTP: Check email for 6-digit code
4. Click "Verify OTP"
5. ✓ Account unlocked, redirect to login

**Expected Result:**
```json
{
  "success": true,
  "message": "Account unlocked successfully. Please login now.",
  "attemptsLeft": 3,
  "accountLocked": false
}
```

### Scenario 5: Forgot Password Flow
1. Click "Forgot Password?"
2. Email: `rukku1304@gmail.com`
3. ✓ "OTP sent to your email"
4. Enter OTP from email
5. New Password: `NewPass@123`
6. Confirm Password: `NewPass@123`
7. Click "Reset Password"
8. ✓ Success, redirect to login
9. Login with new password

**Expected Result:**
```json
{
  "success": true,
  "message": "OTP sent to registered email"
}
// Then after OTP verification:
{
  "success": true,
  "message": "Password reset successful. Please login."
}
```

### Scenario 6: Change Password (Logged In)
1. Login with `rukku1304@gmail.com` / `Rukmini0103@`
2. On Dashboard, click "🔑 Change Password"
3. Old Password: `Rukmini0103@`
4. New Password: `UpdatedPass@123`
5. Confirm Password: `UpdatedPass@123`
6. Click "Change Password"
7. ✓ Success message
8. Can login with new password

**Expected Result:**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

### Scenario 7: Test Different Roles
1. Login as HR: `hr@company.com` / `HR@12345`
2. ✓ Redirected to HR Dashboard
3. See HR-specific features
4. Logout
5. Repeat for MANAGER and ACCOUNTANT roles

---

## 🎯 Dashboard Features

### USER Dashboard
- Welcome message
- Account status
- Change password button
- Last login info

### HR Dashboard
- Employee management (127 employees)
- Leave requests (12 pending)
- Recruitment (8 open positions)
- Attendance tracking (95.2%)
- Payroll management
- Performance reviews

### MANAGER Dashboard
- Team members (15 people)
- Active projects (6 projects)
- Task tracking (42 tasks)
- Performance metrics (92%)
- Pending approvals (5)
- Team announcements

### ACCOUNTANT Dashboard
- Monthly revenue (₹125.5L)
- Monthly expenses (₹45.2L)
- Net profit (₹80.3L)
- Invoice management (234 invoices)
- Payment tracking (156 pending)
- Financial reports
- Bank account management
- Ledger view

---

## ⚡ Quick Test Commands

### Test Login with curl (from backend)
```bash
curl -X POST http://localhost:8005/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com",
    "password": "Rukmini0103@"
  }'
```

### Test OTP Verification
```bash
curl -X POST http://localhost:8005/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rukku1304@gmail.com",
    "otp": "123456"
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

---

## 📊 API Response Codes

| Status | Meaning |
|--------|---------|
| `{ "success": true }` | Operation successful |
| `{ "success": false }` | Operation failed |
| Network Error | Backend not running |

---

## 🔍 Debugging Tips

### Check Console (F12)
- See API request details
- Check response data
- Spot error messages

### Check Network Tab
- See all API calls
- View request/response body
- Check response status (200, 400, 500, etc.)

### Check LocalStorage
- DevTools → Application → LocalStorage
- Look for user data
- Verify session persistence

### Backend Logs
- Check terminal where backend runs
- See incoming requests
- Spot validation errors

---

## ✅ Validation Rules

### Email
- Must be valid email format
- Must have @ symbol
- Example: `user@company.com`

### Password
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character (@, !, #, $, %, etc.)
- Minimum 8 characters

### OTP
- 6-digit number
- Valid for 5 minutes
- Case-insensitive

### Attempts
- Maximum 3 failed attempts
- Account locks after 3rd attempt
- Lock duration: 10 minutes

---

## 🎬 Complete Happy Path

1. **Start** → Login page
2. **Enter Credentials** → `rukku1304@gmail.com` / `Rukmini0103@`
3. **Click Login** → Redirected to Dashboard
4. **View Dashboard** → See "USER" role
5. **Change Password** → Click button, enter details, confirm
6. **Logout** → Redirected to login page
7. **Login Again** → With new password
8. ✅ **Success!**

---

## 🚨 Error Messages & Fixes

| Message | Cause | Fix |
|---------|-------|-----|
| Invalid credentials | Wrong email/password | Check spelling |
| Account locked | 3+ failed attempts | Verify OTP |
| Invalid or expired OTP | Wrong OTP or expired | Get new OTP |
| Passwords do not match | Mismatch | Confirm password |
| User not found | Email doesn't exist | Check email |
| Network error | Backend not running | Start backend on port 8005 |

---

## 💾 Test Data Location

**Database File**: Check your backend configuration
**Hashed Password Format**: bcrypt (10 rounds)

Test User:
```
ID: 1
Email: rukku1304@gmail.com
Password Hash: $2b$10$caGhM2ovCGkf4LXHz5yRlejR1X6YoRILY/peIjyGjhCifTmN8jbEe
Role: USER
```

---

## 🎓 Learning Path

**Beginner:**
1. Test successful login
2. Test invalid password
3. Test forgot password

**Intermediate:**
4. Test account lock/unlock
5. Test change password
6. Test different roles

**Advanced:**
7. Check API responses in DevTools
8. Test offline behavior
9. Test session persistence
10. Test responsiveness on mobile

---

Done! You're ready to test the entire authentication system. 🎉
