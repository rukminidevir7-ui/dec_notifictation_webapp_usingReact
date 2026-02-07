# 🛠️ Logic Implementation Guide

This guide provides the code logic for the strict lockout rules and the new logout API.

## 1. Backend Logic (Pseudo-code)

Implement this logic in your backend (Node.js/Express) to handle the new constraints.

### A. Login Flow (Strict Lockout)
**Rule:** Allow OTP unlock only once per day. If failed 3 times again after unlock, show "Contact Admin".

```javascript
async function login(email, password) {
  const user = await getUser(email);
  
  // 1. Check if Hard Locked (Contact Admin state)
  if (user.is_hard_locked) {
    return { 
      success: false, 
      message: "Account blocked. Contact Admin.", 
      contactAdmin: true 
    };
  }

  // 2. Validate Password
  if (user.password !== password) {
    user.failed_attempts += 1;
    
    // 3. Check Attempts
    if (user.failed_attempts >= 3) {
      // Check if they already used their 1 allowed OTP unlock today
      if (user.otp_unlocks_today >= 1) {
        // Second time failing 3 times -> Permanent Lock
        user.is_hard_locked = true; 
        return { 
          success: false, 
          message: "Account blocked due to suspicious activity. Contact Admin.", 
          contactAdmin: true 
        };
      } else {
        // First time failing 3 times -> Soft Lock (OTP allowed)
        return { 
          success: false, 
          message: "Account locked. Verify OTP to unlock.", 
          accountLocked: true, 
          otpRequired: true 
        };
      }
    }
    return { success: false, attemptsLeft: 3 - user.failed_attempts };
  }
  
  // 4. Success
  user.failed_attempts = 0;
  user.is_active = true; // Mark as active
  return { success: true, role: user.role };
}
```

### B. Forgot Password (Limit Attempts)
**Rule:** Only 2 attempts allowed to get OTP.

```javascript
async function forgotPassword(email) {
  const user = await getUser(email);
  
  // Check daily limit
  if (user.forgot_pass_attempts_today >= 2) {
     return { 
       success: false, 
       message: "Too many attempts. Contact Admin.",
       contactAdmin: true
     };
  }
  
  user.forgot_pass_attempts_today += 1;
  await sendOtp(email);
  return { success: true };
}
```

### C. Logout API
**Rule:** Track active/inactive status.

```javascript
async function logout(email) {
  const user = await getUser(email);
  user.is_active = false;
  user.last_logout = new Date();
  await saveUser(user);
  return { success: true };
}
```

---

## 2. Frontend Logic Updates

### A. Update `src/services/authService.js`
Add the logout function to your service.

```javascript
// Add this to your authService object
logout: async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return response.json();
  } catch (error) {
    return { success: false, message: error.message };
  }
}
```

### B. Update `src/components/Login.jsx`
Update the error handling to check for `contactAdmin`.

```javascript
// Inside your handleLogin function
const handleLogin = async (e) => {
  e.preventDefault();
  // ...
  const response = await authService.login(email, password);

  if (!response.success) {
    // NEW: Check for Contact Admin flag
    if (response.contactAdmin) {
      setError("🚫 " + response.message);
      setAccountLocked(true); // Disable inputs
      return;
    }
    // ... existing error handling (accountLocked, attemptsLeft)
  }
};
```